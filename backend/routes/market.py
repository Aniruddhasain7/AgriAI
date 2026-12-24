import os
import math
from datetime import datetime, timedelta
from flask import Blueprint, request, jsonify
import joblib
import pandas as pd

market_bp = Blueprint("market", __name__)

_ML_CACHE = {"model": None, "loaded": False}


def _get_model_artifact():
    if _ML_CACHE["loaded"]:
        return _ML_CACHE["model"]

    model_path = os.path.abspath(
        os.path.join(os.path.dirname(__file__), "..", "models", "market_forecast_model.joblib")
    )
    if os.path.exists(model_path):
        try:
            _ML_CACHE["model"] = joblib.load(model_path)
        except Exception as e:
            print(f"[Market ML] Error loading model: {e}")
            _ML_CACHE["model"] = None

    _ML_CACHE["loaded"] = True
    return _ML_CACHE["model"]


@market_bp.route("/commodities", methods=["GET"])
def get_commodities():
    model_artifact = _get_model_artifact()
    if not model_artifact or "latest_state" not in model_artifact:
        return jsonify({"commodities": [], "count": 0})

    df = model_artifact["latest_state"]
    group_col = "Market" if "Market" in df.columns else "State"

    summary = (
        df.groupby("Commodity", observed=True)
        .agg(
            modal_price=("Modal_Price", "mean"),
            regions_count=(group_col, "nunique"),
            state=("State", "first"),
        )
        .reset_index()
    )

    commodities = [
        {
            "id": str(row["Commodity"]).strip().lower().replace(" ", "_"),
            "name": str(row["Commodity"]).strip(),
            "avg_modal_price": round(float(row["modal_price"]), 2),
            "markets_count": int(row["regions_count"]),
            "states_count": int(row["regions_count"]),
            "state": str(row.get("state", "India")),
        }
        for _, row in summary.iterrows()
        if pd.notnull(row["Commodity"]) and float(row["modal_price"]) > 0
    ]
    commodities.sort(key=lambda x: x["states_count"], reverse=True)
    return jsonify({"commodities": commodities, "count": len(commodities)})


@market_bp.route("/mandis", methods=["GET"])
def get_mandis():
    crop = request.args.get("crop", "").strip()
    model_artifact = _get_model_artifact()

    if not model_artifact or "latest_state" not in model_artifact or not crop:
        return jsonify({"mandis": [], "count": 0})

    df = model_artifact["latest_state"]
    matched = df[df["Commodity"].astype(str).str.lower() == crop.lower()]
    if matched.empty:
        matched = df[
            df["Commodity"].astype(str).str.lower().str.contains(crop.lower(), na=False, regex=False)
        ]

    if matched.empty:
        return jsonify({"mandis": [], "count": 0})

    has_market = "Market" in matched.columns
    dedup_col = "Market" if has_market else "State"

    mandis = [
        {
            "market": str(row["Market"] if has_market else row["State"]).strip(),
            "state": str(row["State"]).strip(),
            "district": str(row.get("District", "")).strip() if has_market else "",
            "modal_price": round(float(row["Modal_Price"]), 2),
        }
        for _, row in matched.drop_duplicates(subset=[dedup_col]).iterrows()
    ]
    mandis.sort(key=lambda x: x["modal_price"], reverse=True)
    return jsonify({"mandis": mandis, "count": len(mandis)})


@market_bp.route("/predict", methods=["GET", "POST"])
def predict_price():
    data_json = request.get_json(silent=True) or {}
    crop = str(request.args.get("crop") or data_json.get("crop") or "Wheat").strip()
    location = str(
        request.args.get("state")
        or data_json.get("state")
        or request.args.get("mandi")
        or data_json.get("mandi")
        or ""
    ).strip()

    raw_period = request.args.get("period") or data_json.get("period") or 7
    try:
        period = max(3, min(int(raw_period), 30))
    except Exception:
        period = 7

    model_artifact = _get_model_artifact()
    if not model_artifact or "latest_state" not in model_artifact:
        return jsonify({"error": "Market ML model data not loaded."}), 500

    df = model_artifact["latest_state"]
    models = model_artifact.get("models", {})
    features = model_artifact.get("features", [])
    target_type = model_artifact.get("target_type", "price")
    agg_level = model_artifact.get("aggregation_level", "market")
    has_market = "Market" in df.columns

    matched = df[df["Commodity"].astype(str).str.lower() == crop.lower()]
    if matched.empty:
        matched = df[
            df["Commodity"].astype(str).str.lower().str.contains(crop.lower(), na=False, regex=False)
        ]
    if matched.empty:
        matched = df.head(10)

    selected_row = None
    if location:
        match_col = "Market" if has_market else "State"
        loc_matched = matched[matched[match_col].astype(str).str.lower() == location.lower()]
        if loc_matched.empty and has_market:
            loc_matched = matched[matched["State"].astype(str).str.lower() == location.lower()]
        if loc_matched.empty:
            loc_matched = matched[
                matched[match_col].astype(str).str.lower().str.contains(location.lower(), na=False, regex=False)
            ]
        if not loc_matched.empty:
            selected_row = loc_matched.iloc[0].copy()

    if selected_row is None:
        selected_row = matched.iloc[0].copy()

    crop_name = str(selected_row["Commodity"]).strip()
    state_name = str(selected_row["State"]).strip()
    mandi_name = str(selected_row["Market"]).strip() if has_market else state_name
    modal_price = round(float(selected_row["Modal_Price"]), 2)

    today = datetime.now()
    if "month" in selected_row.index:
        selected_row["month"] = today.month
    if "day_of_week" in selected_row.index:
        selected_row["day_of_week"] = today.weekday()
    if "day_of_month" in selected_row.index:
        selected_row["day_of_month"] = today.day
    if "day_of_year" in selected_row.index:
        selected_row["day_of_year"] = today.timetuple().tm_yday
    if "month_sin" in selected_row.index:
        selected_row["month_sin"] = math.sin(2.0 * math.pi * today.month / 12.0)
    if "month_cos" in selected_row.index:
        selected_row["month_cos"] = math.cos(2.0 * math.pi * today.month / 12.0)

    X = pd.DataFrame([selected_row[features]]) if features else None

    horizon_returns = []
    if models and X is not None:
        for d in range(1, 8):
            if d in models:
                try:
                    raw_val = float(models[d].predict(X)[0])
                    if target_type == "log_return":
                        ret = max(-0.5, min(0.5, raw_val))
                    else:
                        ret = math.log(raw_val / modal_price) if raw_val > 0 and modal_price > 0 else 0.0
                        ret = max(-0.5, min(0.5, ret))
                    horizon_returns.append(ret)
                except Exception:
                    horizon_returns.append(0.0)
            else:
                horizon_returns.append(0.0)
    else:
        horizon_returns = [0.0] * 7

    forecast_dates = []
    forecast_prices = []
    forecast_table = []
    prev_price = modal_price
    ret_7 = horizon_returns[-1] if horizon_returns else 0.0
    daily_drift = ret_7 / 7.0

    for day in range(1, period + 1):
        f_date = today + timedelta(days=day)
        date_str = f_date.strftime("%b %d")
        forecast_dates.append(date_str)

        if day <= 7:
            est_ret = horizon_returns[day - 1]
        else:
            extra_days = day - 7
            damping = 0.6 / (1.0 + 0.05 * extra_days)
            est_ret = max(-0.6, min(0.6, ret_7 + daily_drift * extra_days * damping))

        pred_price = round(modal_price * math.exp(est_ret), 2)
        forecast_prices.append(pred_price)

        spread = max(15.0, round(pred_price * (0.02 + 0.003 * day), 2))
        min_price = round(max(1.0, pred_price - spread), 2)
        max_price = round(pred_price + spread, 2)

        diff = round(pred_price - prev_price, 2)
        trend = "up" if diff > 2.0 else "down" if diff < -2.0 else "stable"

        forecast_table.append({
            "day_num": day,
            "day_label": f"Day {day}",
            "date": date_str,
            "full_date": f_date.strftime("%Y-%m-%d"),
            "predicted_price": pred_price,
            "min_expected_price": min_price,
            "max_expected_price": max_price,
            "trend": trend,
            "daily_change": diff,
        })
        prev_price = pred_price

    peak_price = max(forecast_prices)
    peak_idx = forecast_prices.index(peak_price)
    peak_date = forecast_dates[peak_idx]
    peak_day_num = peak_idx + 1

    lowest_price = min(forecast_prices)
    gain_amount = round(peak_price - modal_price, 2)
    gain_pct = round(((peak_price - modal_price) / modal_price) * 100.0, 2) if modal_price > 0 else 0.0

    if gain_pct >= 1.5:
        recommendation = "HOLD"
        recommendation_text = (
            f"Prices for {crop_name} in {state_name} are expected to rise by +{gain_pct}% (+₹{gain_amount}/qtl), "
            f"peaking around {peak_date} at ~₹{peak_price}/qtl. It is recommended to hold your produce for better returns."
        )
    elif gain_pct <= -1.5 or (forecast_prices[-1] - modal_price) < -15:
        recommendation = "SELL NOW"
        recommendation_text = (
            f"Prices for {crop_name} in {state_name} are projected to decline over the next {period} days. "
            f"Selling at today's rate of ₹{modal_price}/qtl is recommended to maximize your earnings."
        )
    else:
        recommendation = "MONITOR MARKET"
        recommendation_text = (
            f"Prices for {crop_name} in {state_name} are projected to remain relatively steady (within ±{abs(gain_pct)}%). "
            f"You can sell in stages or monitor daily market arrivals."
        )

    return jsonify({
        "crop": crop_name,
        "mandi": mandi_name,
        "state": state_name,
        "aggregation_level": agg_level,
        "model": "XGBRegressor",
        "target_type": target_type,
        "period": period,
        "current_price": modal_price,
        "forecast_price": peak_price,
        "peak_price": peak_price,
        "peak_date": peak_date,
        "peak_day": f"Day {peak_day_num}",
        "lowest_price": lowest_price,
        "expected_gain_amount": gain_amount,
        "expected_gain_pct": gain_pct,
        "recommendation": recommendation,
        "recommendation_text": recommendation_text,
        "forecast_dates": forecast_dates,
        "forecast_prices": forecast_prices,
        "forecast_table": forecast_table,
        "last_updated": today.strftime("%d %b %Y, %I:%M %p"),
    })
