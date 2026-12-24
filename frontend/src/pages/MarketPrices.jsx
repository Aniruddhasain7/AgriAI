import { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { api } from "../api/client";
import {
  TrendingUp,
  TrendingDown,
  Sprout,
  Building2,
  Calendar,
  RefreshCw,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  MapPin,
  BarChart2,
  Sparkles,
  Clock,
  Crown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const SLIDE_SIZE = 7;
const W = 760;
const H = 250;
const PAD_L = 60;
const PAD_R = 24;
const PAD_T = 30;
const PAD_B = 48;

const LEGEND_ITEMS = [
  { key: "market.legend_rising", label: "Rising", color: "bg-[#10b981]" },
  { key: "market.legend_falling", label: "Falling", color: "bg-[#f43f5e]" },
  { key: "market.legend_stable", label: "Stable", color: "bg-[#6366f1]" },
  { key: "market.legend_peak", label: "Peak Day", color: "bg-[#f59e0b]" },
];

function BarChart({
  data,
  currentPrice,
  peakPrice,
  activeSlide = 0,
  setActiveSlide,
  viewMode = "carousel",
  setViewMode,
}) {
  const { t } = useTranslation();
  const [tooltip, setTooltip] = useState(null);

  if (!data || data.length === 0) return null;

  const isMultiSlide = data.length > SLIDE_SIZE;
  const totalSlides = Math.ceil(data.length / SLIDE_SIZE);
  const isCarousel = viewMode === "carousel" && isMultiSlide;
  const visibleData = isCarousel
    ? data.slice(activeSlide * SLIDE_SIZE, Math.min((activeSlide + 1) * SLIDE_SIZE, data.length))
    : data;

  const allVals = [currentPrice, ...data.map((d) => d.predicted_price)];
  const minVal = Math.floor(Math.min(...allVals) * 0.98);
  const maxVal = Math.ceil(Math.max(...allVals) * 1.02);
  const valRange = Math.max(1, maxVal - minVal);

  const barCount = visibleData.length;
  const chartW = W - PAD_L - PAD_R;
  const slotW = chartW / barCount;
  const barW = Math.max(14, Math.min(42, Math.floor(slotW * (isCarousel ? 0.45 : 0.65))));

  const toY = (v) => PAD_T + (1 - (v - minVal) / valRange) * (H - PAD_T - PAD_B);
  const toX = (i) => PAD_L + (i + 0.5) * slotW;
  const yTicks = Array.from({ length: 5 }, (_, i) => Math.round(minVal + (i / 4) * valRange));
  const labelStep = isCarousel || barCount <= 7 ? 1 : barCount <= 14 ? 2 : 5;

  const tooltipX = tooltip ? Math.min(Math.max(tooltip.x - 65, PAD_L), W - PAD_R - 130) : 0;
  const tooltipY = tooltip ? Math.max(PAD_T, tooltip.y - 60) : 0;

  return (
    <div className="relative w-full">
      {isMultiSlide && (
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2.5 rounded-sm border border-border-theme bg-white/[0.03] px-3 py-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-500/12 px-2.5 py-0.5 text-[12px] font-bold text-primary-400">
              {isCarousel ? (
                <>
                  <Calendar size={13} />
                  {visibleData[0]?.day_label} – {visibleData[visibleData.length - 1]?.day_label}
                  <span className="ml-0.5 font-medium opacity-75">
                    ({visibleData[0]?.date} – {visibleData[visibleData.length - 1]?.date})
                  </span>
                </>
              ) : (
                <>
                  <BarChart2 size={13} />
                  {t("market.all_days_overview", {
                    count: data.length,
                    defaultValue: `All ${data.length} Days Overview`,
                  })}
                </>
              )}
            </span>

            {isCarousel && (
              <span className="text-[11.5px] font-medium text-text-muted">
                {t("market.slide", "Slide")} {activeSlide + 1} {t("market.of", "of")} {totalSlides}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <div className="inline-flex rounded-[6px] border border-border-theme bg-black/18 p-0.5">
              {[
                { id: "carousel", label: t("market.carousel_mode", "7-Day") },
                { id: "all", label: t("market.all_days_mode", "All Days") },
              ].map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setViewMode(mode.id)}
                  className={`cursor-pointer rounded-[4px] border-0 px-2.5 py-1 text-[11px] transition-all duration-150 ${
                    viewMode === mode.id
                      ? "bg-primary-500 font-bold text-white"
                      : "bg-transparent font-medium text-text-muted"
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>

            {isCarousel && (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setActiveSlide((prev) => Math.max(0, prev - 1))}
                  disabled={activeSlide === 0}
                  title={t("market.prev_slide", "Previous Slide")}
                  className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[6px] border border-border-theme bg-white/8 text-text-main disabled:cursor-not-allowed disabled:bg-transparent disabled:text-text-muted disabled:opacity-35"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSlide((prev) => Math.min(totalSlides - 1, prev + 1))}
                  disabled={activeSlide === totalSlides - 1}
                  title={t("market.next_slide", "Next Slide")}
                  className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[6px] border border-border-theme bg-white/8 text-text-main disabled:cursor-not-allowed disabled:bg-transparent disabled:text-text-muted disabled:opacity-35"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="relative w-full overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${H}`} className="block w-full min-w-[480px]">
          <defs>
            <linearGradient id="barUp" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#059669" stopOpacity="0.85" />
            </linearGradient>
            <linearGradient id="barPeak" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#d97706" stopOpacity="0.9" />
            </linearGradient>
            <linearGradient id="barDown" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f43f5e" />
              <stop offset="100%" stopColor="#be123c" stopOpacity="0.85" />
            </linearGradient>
            <linearGradient id="barNeutral" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.85" />
            </linearGradient>
          </defs>

          {yTicks.map((tick, i) => {
            const y = toY(tick);
            return (
              <g key={i}>
                <line
                  x1={PAD_L} y1={y} x2={W - PAD_R} y2={y}
                  stroke="var(--border-color)" strokeWidth={0.8} strokeDasharray="4 4" opacity={0.6}
                />
                <text x={PAD_L - 8} y={y + 4} textAnchor="end" fontSize={10} fontWeight="500" fill="var(--text-muted)">
                  ₹{tick.toLocaleString("en-IN")}
                </text>
              </g>
            );
          })}

          <line
            x1={PAD_L} y1={toY(currentPrice)} x2={W - PAD_R} y2={toY(currentPrice)}
            stroke="#0284c7" strokeWidth={1.5} strokeDasharray="4 3"
          />
          <rect
            x={PAD_L - 56} y={toY(currentPrice) - 8} width={50} height={16} rx={3}
            fill="rgba(2, 132, 199, 0.15)" stroke="#0284c7" strokeWidth={0.8}
          />
          <text x={PAD_L - 31} y={toY(currentPrice) + 4} textAnchor="middle" fontSize={8.5} fontWeight="700" fill="#0284c7">
            ₹{Math.round(currentPrice).toLocaleString("en-IN")}
          </text>

          {visibleData.map((row, i) => {
            const x = toX(i);
            const y = toY(row.predicted_price);
            const barH = Math.max(4, H - PAD_B - y);
            const isPeak = row.predicted_price === peakPrice && peakPrice > currentPrice;
            const fill = isPeak
              ? "url(#barPeak)"
              : row.trend === "up"
                ? "url(#barUp)"
                : row.trend === "down"
                  ? "url(#barDown)"
                  : "url(#barNeutral)";
            const isHovered = tooltip?.idx === i;
            const showLabel = isCarousel || i % labelStep === 0 || i === barCount - 1;

            return (
              <g key={row.day || i}>
                {isHovered && (
                  <rect x={x - slotW / 2 + 2} y={PAD_T} width={slotW - 4} height={H - PAD_T - PAD_B} fill="rgba(16, 185, 129, 0.05)" rx={4} />
                )}
                <rect
                  x={x - barW / 2} y={y} width={barW} height={barH} rx={4} fill={fill}
                  className="cursor-pointer transition-opacity duration-150"
                  opacity={isHovered ? 0.88 : 1}
                  onMouseEnter={() => setTooltip({ idx: i, row, x, y: Math.max(PAD_T + 10, y - 10), isPeak })}
                  onMouseLeave={() => setTooltip(null)}
                />
                {barCount <= 8 && (
                  <text x={x} y={y - 6} textAnchor="middle" fontSize={10} fontWeight="700" fill={isPeak ? "#f59e0b" : "var(--text-main)"}>
                    ₹{Math.round(row.predicted_price)}
                  </text>
                )}
                {showLabel && (
                  <g>
                    <text x={x} y={H - PAD_B + 14} textAnchor="middle" fontSize={isCarousel ? 10.5 : 9.5} fontWeight="700" fill="var(--text-main)">
                      {t("market.th_day", "Day")} {row.day_num || row.day || i + 1}
                    </text>
                    <text x={x} y={H - PAD_B + 26} textAnchor="middle" fontSize={isCarousel ? 9.5 : 8.5} fill="var(--text-muted)">
                      {row.date}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {tooltip && (
            <g>
              <rect
                x={tooltipX} y={tooltipY} width={130} height={54} rx={6}
                fill="var(--bg-card)" stroke={tooltip.isPeak ? "#f59e0b" : "var(--border-color)"} strokeWidth={1.2}
              />
              <text x={tooltipX + 10} y={tooltipY + 16} fontSize={10.5} fontWeight="700" fill="var(--text-main)">
                {t("market.th_day", "Day")} {tooltip.row.day_num || tooltip.row.day || tooltip.idx + 1} ({tooltip.row.date})
              </text>
              <text x={tooltipX + 10} y={tooltipY + 32} fontSize={12} fontWeight="800" fill={tooltip.isPeak ? "#f59e0b" : "var(--primary-400)"}>
                ₹{Number(tooltip.row.predicted_price).toLocaleString("en-IN")}{t("market.per_qtl", "/qtl")}
              </text>
              <text x={tooltipX + 10} y={tooltipY + 46} fontSize={9} fill="var(--text-muted)">
                {t("market.range", "Range")}: ₹{tooltip.row.min_expected_price} – ₹{tooltip.row.max_expected_price}
              </text>
            </g>
          )}
        </svg>
      </div>

      {isMultiSlide && isCarousel && totalSlides > 1 && (
        <div className="mt-2.5 mb-1.5 flex flex-wrap items-center justify-center gap-1.5">
          {Array.from({ length: totalSlides }, (_, idx) => {
            const sStart = idx * SLIDE_SIZE + 1;
            const sEnd = Math.min((idx + 1) * SLIDE_SIZE, data.length);
            const isCurrent = idx === activeSlide;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveSlide(idx)}
                className={`cursor-pointer rounded-[14px] border px-2.5 py-1 text-[11px] transition-all duration-150 ${
                  isCurrent
                    ? "border-primary-500 bg-primary-500/20 font-bold text-primary-400"
                    : "border-border-theme bg-white/[0.04] font-medium text-text-muted"
                }`}
              >
                {t("market.days", "Days")} {sStart}–{sEnd}
              </button>
            );
          })}
        </div>
      )}

      <div className="mt-2.5 flex flex-wrap justify-center gap-4 text-[11px] text-text-muted">
        {LEGEND_ITEMS.map((item) => (
          <span key={item.key} className="flex items-center gap-1.5">
            <span className={`inline-block h-2.5 w-2.5 rounded-[2px] ${item.color}`} />
            {t(item.key, item.label)}
          </span>
        ))}
        <span className="flex items-center gap-1.5">
          <svg width={16} height={6}>
            <line x1={0} y1={3} x2={16} y2={3} stroke="#0284c7" strokeWidth={1.5} strokeDasharray="3 2" />
          </svg>
          {t("market.legend_benchmark", "Today's Benchmark")} (₹{currentPrice.toLocaleString("en-IN")})
        </span>
      </div>
    </div>
  );
}

const CARD_CLASS =
  "bg-bg-card border border-border-theme shadow-[var(--shadow-md)] backdrop-blur-xl rounded-sm sm:rounded-md transition-all duration-250 ease-out hover:border-primary-400";
const SELECT_CLASS =
  "w-full px-4 py-3 bg-bg-input border border-border-theme rounded-sm text-text-main font-sans text-[14.5px] outline-none transition-all duration-200 focus:border-border-focus focus:shadow-[0_0_0_3px_rgba(16,185,129,0.15)] max-md:min-h-[44px] max-md:text-[15px]";
const LABEL_CLASS =
  "text-[13px] font-bold text-text-main flex items-center gap-1.5 [&_svg]:shrink-0";

const REC_STYLE_MAP = {
  HOLD: {
    badge: "bg-[#10b981]/12 text-[#10b981] border-[#10b981]/35",
    borderL: "border-l-[#10b981]",
    icon: TrendingUp,
    labelKey: "market.rec_hold",
    labelDefault: "HOLD",
  },
  "SELL NOW": {
    badge: "bg-[#f43f5e]/12 text-[#f43f5e] border-[#f43f5e]/35",
    borderL: "border-l-[#f43f5e]",
    icon: TrendingDown,
    labelKey: "market.rec_sell_now",
    labelDefault: "SELL NOW",
  },
  "MONITOR MARKET": {
    badge: "bg-[#6366f1]/12 text-[#6366f1] border-[#6366f1]/35",
    borderL: "border-l-[#6366f1]",
    icon: Clock,
    labelKey: "market.rec_monitor",
    labelDefault: "MONITOR",
  },
};

const TREND_MAP = {
  up: { icon: ArrowUpRight, className: "text-[#10b981] font-semibold", key: "market.trend_rise", label: "Rise" },
  down: { icon: ArrowDownRight, className: "text-[#ef4444] font-semibold", key: "market.trend_fall", label: "Fall" },
  stable: { icon: Minus, className: "text-[#6b7280]", key: "market.trend_stable", label: "Stable" },
};

export default function MarketPrices() {
  const { t } = useTranslation();
  const [selectedCrop, setSelectedCrop] = useState("Wheat");
  const [selectedMandi, setSelectedMandi] = useState("");
  const [period, setPeriod] = useState(7);

  const [commoditiesList, setCommoditiesList] = useState([]);
  const [mandisList, setMandisList] = useState([]);

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [activeSlide, setActiveSlide] = useState(0);
  const [chartViewMode, setChartViewMode] = useState("carousel");
  const [tableFilter, setTableFilter] = useState("all");
  const cropRequestRef = useRef(0);

  const fetchPrediction = async (crop, mandi, p) => {
    if (!crop || !mandi) return;
    setLoading(true);
    setError("");
    try {
      const data = await api.getMarketPrediction(crop, mandi, p);
      setResult(data);
    } catch (err) {
      setError(err.message || "Failed to load price prediction.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    api
      .getMarketCommodities()
      .then((res) => {
        if (active && res?.commodities?.length > 0) {
          setCommoditiesList(res.commodities);
          const found = res.commodities.find((c) => c.name.toLowerCase() === "wheat");
          const defaultCrop = found ? found.name : res.commodities[0].name;
          setSelectedCrop(defaultCrop);

          api.getMarketMandis(defaultCrop).then((mRes) => {
            if (!active || !mRes?.mandis?.length) return;
            setMandisList(mRes.mandis);
            const defaultMandi = mRes.mandis[0].market;
            setSelectedMandi(defaultMandi);
            fetchPrediction(defaultCrop, defaultMandi, 7);
          });
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedMandi) {
      setError(t("market.select_mandi_error", "Please select an APMC mandi to view price forecast."));
      return;
    }
    fetchPrediction(selectedCrop, selectedMandi, period);
  };

  const handleCropChange = (newCrop) => {
    setSelectedCrop(newCrop);
    setActiveSlide(0);
    setError("");
    const requestId = ++cropRequestRef.current;
    api.getMarketMandis(newCrop).then((res) => {
      if (requestId !== cropRequestRef.current || !res?.mandis) return;
      setMandisList(res.mandis);
      setSelectedMandi((prev) =>
        prev && res.mandis.some((m) => m.market.toLowerCase() === prev.toLowerCase()) ? prev : "",
      );
    });
  };

  const currentPrice = Number(result?.current_price || 0);
  const peakPrice = Number(result?.peak_price || result?.forecast_price || 0);
  const gainAmount = Number(result?.expected_gain_amount || 0);
  const gainPct = Number(result?.expected_gain_pct || 0);

  const recConfig = REC_STYLE_MAP[result?.recommendation] || REC_STYLE_MAP.HOLD;
  const RecIcon = recConfig.icon;
  const forecastRows = result?.forecast_table || [];
  const visibleRows =
    tableFilter === "carousel" && forecastRows.length > 7
      ? forecastRows.slice(activeSlide * 7, Math.min((activeSlide + 1) * 7, forecastRows.length))
      : forecastRows;

  const getLocalizedRecommendation = () => {
    if (!result) return "";
    const rec = result.recommendation;
    const params = {
      crop: selectedCrop,
      pct: gainPct,
      gain: gainAmount,
      date: result.peak_date,
      peak: peakPrice,
      price: currentPrice,
      period,
      defaultValue: result.recommendation_text,
    };
    if (rec === "HOLD") return t("market.rec_hold_text", params);
    if (rec === "SELL NOW") return t("market.rec_sell_text", params);
    if (rec === "MONITOR MARKET" || rec === "MONITOR") return t("market.rec_monitor_text", params);
    return result.recommendation_text;
  };

  return (
    <div className="mx-auto max-w-[920px] pb-12">
      <div className="mb-[22px] text-left">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary-500/20 bg-primary-500/12 px-2.5 py-1 text-[11.5px] font-semibold text-primary-500 md:px-3.5 md:py-1.5 md:text-[13px]">
          <Sparkles size={14} />
          <span>{t("market.badge", "Market Price Predictor")}</span>
        </div>
        <h1 className="mb-2 text-[clamp(20px,6vw,24px)] font-extrabold text-text-main sm:text-[26px] md:text-[32px]">
          {t("market.title", "Crop Market Price Prediction")}
        </h1>
        <p className="text-[13px] text-text-muted sm:text-[14px] md:text-[16px]">
          {t("market.subtitle", "Select your crop and mandi to view multi-day price forecasts, price trends, and AI selling advice.")}
        </p>
      </div>

      <div className={`${CARD_CLASS} mb-5 rounded-md p-4 sm:mb-6 sm:p-5 md:p-6`}>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(210px,1fr))] gap-4">
            <div className="flex flex-col gap-2 text-left">
              <label className={LABEL_CLASS}>
                <Sprout size={15} className="text-primary-500" />
                {t("market.crop_commodity", "Crop Commodity")}
              </label>
              <select className={SELECT_CLASS} value={selectedCrop} onChange={(e) => handleCropChange(e.target.value)}>
                {commoditiesList.map((c) => (
                  <option key={c.name} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-2 text-left">
              <label className={LABEL_CLASS}>
                <Building2 size={15} className="text-[#3b82f6]" />
                {t("market.state_label", "State")}
              </label>
              <select
                className={SELECT_CLASS}
                value={selectedMandi}
                onChange={(e) => {
                  setSelectedMandi(e.target.value);
                  setError("");
                }}
              >
                <option value="">
                  {mandisList.length > 0
                    ? t("market.select_state", "Select state...")
                    : t("market.loading_states", "Loading states...")}
                </option>
                {mandisList.map((m) => (
                  <option key={m.market} value={m.market}>
                    {m.market === m.state || !m.state ? m.market : `${m.market} (${m.state})`}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-2 text-left">
              <label className={LABEL_CLASS}>
                <Calendar size={15} className="text-[#f59e0b]" />
                {t("market.forecast_period", "Forecast Period")}
              </label>
              <select
                className={SELECT_CLASS}
                value={period}
                onChange={(e) => {
                  setPeriod(Number(e.target.value));
                  setActiveSlide(0);
                }}
              >
                <option value={7}>{t("market.period_7", "7 Days (Recommended)")}</option>
                <option value={14}>{t("market.period_14", "14 Days")}</option>
                <option value={30}>{t("market.period_30", "30 Days")}</option>
              </select>
            </div>
          </div>

          <div className="mt-4 flex justify-end sm:mt-[18px]">
            <button
              type="submit"
              disabled={loading}
              className="relative inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-sm border-0 bg-gradient-to-br from-primary-600 to-primary-500 px-6 py-3 font-heading text-[15px] font-bold text-white no-underline shadow-[0_4px_14px_rgba(16,185,129,0.3)] transition-all duration-250 ease-out hover:-translate-y-0.5 hover:from-primary-500 hover:to-primary-400 hover:shadow-[0_8px_24px_rgba(16,185,129,0.45)] active:translate-y-0 active:scale-[0.98] disabled:transform-none disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none sm:w-auto sm:min-w-[180px]"
            >
              <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
              {loading ? t("market.predicting", "Predicting...") : t("market.predict_btn", "Predict Prices")}
            </button>
          </div>
        </form>
      </div>

      {error && (
        <div className="mb-5 flex items-center gap-2.5 rounded-md border border-[#ef4444]/30 bg-[#ef4444]/10 px-4 py-3 text-[13px] text-[#ef4444]">
          <AlertTriangle size={16} />
          <span>{error}</span>
        </div>
      )}

      {result && (
        <div className="flex flex-col gap-5">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-3.5">
            <div className={`${CARD_CLASS} border-l-4 border-l-primary-500 px-[18px] py-4`}>
              <div className="mb-1.5 text-[11px] font-bold uppercase text-text-muted">
                {t("market.current_price", "Current Market Price")}
              </div>
              <div className="text-[26px] font-extrabold text-text-main">
                ₹{currentPrice.toLocaleString("en-IN")}
                <span className="ml-1 text-[12px] font-medium text-text-muted">{t("market.per_qtl", "/qtl")}</span>
              </div>
              <div className="mt-1.5 flex items-center gap-1 text-[11.5px] text-text-muted">
                <MapPin size={12} className="text-primary-500" />
                <span>{result.mandi && result.mandi !== result.state ? `${result.mandi}, ${result.state}` : result.state}</span>
              </div>
            </div>

            <div className={`${CARD_CLASS} border-l-4 px-[18px] py-4 ${gainAmount >= 0 ? "border-l-[#10b981]" : "border-l-[#f43f5e]"}`}>
              <div className="mb-1.5 text-[11px] font-bold uppercase text-text-muted">
                {t("market.projected_peak", "Projected Peak Price")}
              </div>
              <div className="text-[26px] font-extrabold text-text-main">
                ₹{peakPrice.toLocaleString("en-IN")}
                <span className="ml-1 text-[12px] font-medium text-text-muted">{t("market.per_qtl", "/qtl")}</span>
              </div>
              <div className={`mt-1.5 flex items-center gap-[3px] text-[12px] font-bold ${gainAmount >= 0 ? "text-[#10b981]" : "text-[#ef4444]"}`}>
                {gainAmount >= 0 ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
                {gainAmount >= 0 ? "+" : ""}₹{gainAmount} ({gainAmount >= 0 ? "+" : ""}{gainPct}%)
              </div>
            </div>

            <div className={`${CARD_CLASS} border-l-4 px-[18px] py-4 ${recConfig.borderL}`}>
              <div className="mb-2 text-[11px] font-bold uppercase text-text-muted">
                {t("market.ai_recommendation", "AI Recommendation")}
              </div>
              <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[12.5px] font-extrabold ${recConfig.badge}`}>
                <RecIcon size={14} />
                {t(recConfig.labelKey, recConfig.labelDefault)}
              </span>
              <div className="mt-2 text-[11px] text-text-muted">
                {t("market.target_window", "Target Window")}: {result.peak_date} ({t("market.th_day", "Day")} {String(result.peak_day || "").replace("Day ", "")})
              </div>
            </div>
          </div>

          <div className={`${CARD_CLASS} px-[22px] py-5`}>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[15px] font-bold text-text-main">
                <BarChart2 size={18} className="text-primary-500" />
                {t("market.chart_title", { period, defaultValue: `${period}-Day Market Price Forecast Chart` })}
              </div>
              <div className="flex items-center gap-1 text-[11.5px] text-text-muted">
                <Crown size={12} className="text-[#f59e0b]" />
                <span>
                  {t("market.peak_rate", "Peak Rate")}: ₹{peakPrice}{t("market.per_qtl", "/qtl")} ({result.peak_date})
                </span>
              </div>
            </div>

            <BarChart
              data={forecastRows}
              currentPrice={currentPrice}
              peakPrice={peakPrice}
              activeSlide={activeSlide}
              setActiveSlide={setActiveSlide}
              viewMode={chartViewMode}
              setViewMode={setChartViewMode}
            />
          </div>

          <div className={`${CARD_CLASS} border-l-4 px-5 py-[18px] ${recConfig.borderL}`}>
            <div className="mb-1.5 flex items-center gap-1.5 text-[14px] font-bold text-text-main">
              <Sparkles size={16} className="text-primary-500" />
              {t("market.recommendation_advice", "Market Recommendation Advice")}
            </div>
            <div className="text-[13px] leading-normal text-text-muted">
              {getLocalizedRecommendation()}
            </div>
          </div>

          {forecastRows.length > 0 && (
            <div className={`${CARD_CLASS} px-5 py-[18px]`}>
              <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-1.5 text-[14px] font-bold text-text-main">
                  <Calendar size={16} className="text-primary-500" />
                  {t("market.daily_breakdown", "Daily Price Breakdown")}
                </div>

                {forecastRows.length > 7 && (
                  <div className="flex items-center gap-1.5">
                    {[
                      {
                        id: "all",
                        label: t("market.all_days", {
                          count: forecastRows.length,
                          defaultValue: `All (${forecastRows.length} Days)`,
                        }),
                      },
                      {
                        id: "carousel",
                        label: t("market.active_week", {
                          start: activeSlide * 7 + 1,
                          end: Math.min((activeSlide + 1) * 7, forecastRows.length),
                          defaultValue: `Active Week (Days ${activeSlide * 7 + 1}–${Math.min((activeSlide + 1) * 7, forecastRows.length)})`,
                        }),
                      },
                    ].map((btn) => (
                      <button
                        key={btn.id}
                        type="button"
                        onClick={() => setTableFilter(btn.id)}
                        className={`cursor-pointer rounded-[4px] border border-border-theme px-[9px] py-[3px] text-[11px] ${
                          tableFilter === btn.id
                            ? "bg-primary-500 font-bold text-white"
                            : "bg-white/5 font-medium text-text-muted"
                        }`}
                      >
                        {btn.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="w-full overflow-x-auto">
                <table className="w-full min-w-[480px] border-collapse text-[12px] sm:text-[12.5px]">
                  <thead>
                    <tr className="border-b border-border-theme text-left text-[11px] uppercase text-text-muted">
                      <th className="px-2.5 py-2">{t("market.th_day", "Day")}</th>
                      <th className="px-2.5 py-2">{t("market.th_date", "Date")}</th>
                      <th className="px-2.5 py-2">{t("market.th_predicted", "Predicted Price")}</th>
                      <th className="px-2.5 py-2">{t("market.th_range", "Expected Range")}</th>
                      <th className="px-2.5 py-2 text-center">{t("market.th_trend", "Trend")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleRows.map((row, i) => {
                      const isPeak = row.predicted_price === peakPrice && peakPrice > currentPrice;
                      const trend = TREND_MAP[row.trend] || TREND_MAP.stable;
                      const TrendIcon = trend.icon;
                      return (
                        <tr
                          key={row.day || i}
                          className={`border-b border-border-theme ${isPeak ? "bg-[#f59e0b]/[0.04]" : ""}`}
                        >
                          <td className="px-2.5 py-[9px] text-text-muted">
                            {t("market.th_day", "Day")} {row.day_num || row.day || i + 1}
                          </td>
                          <td className="px-2.5 py-[9px] font-semibold text-text-main">
                            {row.date}
                            {isPeak && (
                              <span className="ml-1.5 rounded-[3px] bg-[#f59e0b]/20 px-[5px] py-[1px] text-[9.5px] font-bold text-[#f59e0b]">
                                {t("market.peak", "Peak")}
                              </span>
                            )}
                          </td>
                          <td className={`px-2.5 py-[9px] font-bold ${isPeak ? "text-[#f59e0b]" : "text-text-main"}`}>
                            ₹{Number(row.predicted_price).toLocaleString("en-IN")}{t("market.per_qtl", "/qtl")}
                          </td>
                          <td className="px-2.5 py-[9px] text-text-muted">
                            ₹{row.min_expected_price} – ₹{row.max_expected_price}
                          </td>
                          <td className="px-2.5 py-[9px] text-center">
                            <span className={`inline-flex items-center gap-0.5 text-[11.5px] ${trend.className}`}>
                              <TrendIcon size={12} /> {t(trend.key, trend.label)}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
