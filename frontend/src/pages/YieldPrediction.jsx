import { useState, useEffect } from "react";
import { api } from "../api/client";
import {
  TrendingUp,
  Globe,
  Sprout,
  Calendar,
  CloudRain,
  ShieldAlert,
  Thermometer,
  RefreshCw,
  AlertTriangle,
  Award,
  History,
} from "lucide-react";

const safeParse = (val) => {
  if (!val) return {};
  if (typeof val === "object") return val;
  try {
    return JSON.parse(val);
  } catch {
    return {};
  }
};

const CROPS = [
  "Maize",
  "Potatoes",
  "Rice, paddy",
  "Sorghum",
  "Soybeans",
  "Wheat",
  "Cassava",
  "Sweet potatoes",
  "Plantains and others",
  "Yams",
];

export default function YieldPrediction() {
  const [form, setForm] = useState({
    area: "India",
    item: "Rice, paddy",
    year: new Date().getFullYear(),
    rainfall_mm: "",
    pesticides_tonnes: "",
    avg_temp: "",
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [historyLogs, setHistoryLogs] = useState([]);

  const fetchHistory = async () => {
    try {
      const data = await api.getPredictionHistory("yield_prediction");
      if (data && Array.isArray(data.history)) {
        setHistoryLogs(data.history);
      }
    } catch (err) {
      console.error("Failed to load yield prediction history:", err);
    }
  };

  useEffect(() => {
    let isMounted = true;
    api
      .getPredictionHistory("yield_prediction")
      .then((data) => {
        if (isMounted && data && Array.isArray(data.history)) {
          setHistoryLogs(data.history);
        }
      })
      .catch((err) => {
        console.error("Failed to load yield prediction history:", err);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);

    if (!form.area || !form.rainfall_mm || !form.pesticides_tonnes || !form.avg_temp) {
      setError("Please fill in all input parameters.");
      setLoading(false);
      return;
    }

    try {
      const data = await api.predictYield({
        area: form.area,
        item: form.item,
        year: Number(form.year),
        rainfall_mm: Number(form.rainfall_mm),
        pesticides_tonnes: Number(form.pesticides_tonnes),
        avg_temp: Number(form.avg_temp),
      });
      if (data.error) throw new Error(data.error);
      setResult(data);
      fetchHistory();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto" }}>
      <div className="mb-4 sm:mb-5 md:mb-8 text-left">
        <div className="inline-flex items-center gap-2 bg-primary-500/12 text-primary-500 text-[11.5px] md:text-[13px] font-semibold px-2.5 py-1 md:px-3.5 md:py-1.5 rounded-full mb-3 border border-primary-500/20">
          <TrendingUp size={14} />
          <span>Harvest Yield Predictor</span>
        </div>
        <h1 className="text-[clamp(20px,6vw,24px)] sm:text-[26px] md:text-[32px] font-extrabold mb-2 text-text-main">Crop Yield Prediction</h1>
        <p className="text-text-muted text-[13px] sm:text-[14px] md:text-[16px]">
          Estimate harvest yield per hectare based on historical climate, geographical, and pesticide data.
        </p>
      </div>

      <div className="bg-bg-card border border-border-theme shadow-[var(--shadow-md)] backdrop-blur-xl rounded-sm sm:rounded-md p-3 sm:p-5 md:p-7 transition-all duration-250 ease-out hover:border-primary-400">
        <form onSubmit={handleSubmit}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "20px",
            }}
          >
            <div className="flex flex-col gap-2 mb-5 text-left">
              <label className="text-[14px] font-semibold text-text-main flex items-center gap-1.5 [&_svg]:shrink-0">
                <Globe size={16} style={{ color: "#3b82f6" }} /> Country / Region
              </label>
              <div className="relative flex items-center">
                <Globe size={18} className="absolute left-3.5 text-text-muted pointer-events-none" />
                <input
                  name="area"
                  className="w-full px-4 py-3 bg-bg-input border border-border-theme rounded-sm text-text-main font-sans text-[14.5px] outline-none transition-all duration-200 focus:border-border-focus focus:shadow-[0_0_0_3px_rgba(16,185,129,0.15)] max-md:min-h-[44px] max-md:text-[15px] !pl-11"
                  placeholder="e.g. India"
                  value={form.area}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2 mb-5 text-left">
              <label className="text-[14px] font-semibold text-text-main flex items-center gap-1.5 [&_svg]:shrink-0">
                <Sprout size={16} style={{ color: "var(--primary-500)" }} /> Crop Commodity
              </label>
              <select
                name="item"
                className="w-full px-4 py-3 bg-bg-input border border-border-theme rounded-sm text-text-main font-sans text-[14.5px] outline-none transition-all duration-200 focus:border-border-focus focus:shadow-[0_0_0_3px_rgba(16,185,129,0.15)] max-md:min-h-[44px] max-md:text-[15px]"
                value={form.item}
                onChange={handleChange}
              >
                {CROPS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-2 mb-5 text-left">
              <label className="text-[14px] font-semibold text-text-main flex items-center gap-1.5 [&_svg]:shrink-0">
                <Calendar size={16} style={{ color: "#8b5cf6" }} /> Target Harvest Year
              </label>
              <div className="relative flex items-center">
                <Calendar size={18} className="absolute left-3.5 text-text-muted pointer-events-none" />
                <input
                  name="year"
                  type="number"
                  className="w-full px-4 py-3 bg-bg-input border border-border-theme rounded-sm text-text-main font-sans text-[14.5px] outline-none transition-all duration-200 focus:border-border-focus focus:shadow-[0_0_0_3px_rgba(16,185,129,0.15)] max-md:min-h-[44px] max-md:text-[15px] !pl-11"
                  value={form.year}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2 mb-5 text-left">
              <label className="text-[14px] font-semibold text-text-main flex items-center gap-1.5 [&_svg]:shrink-0">
                <CloudRain size={16} style={{ color: "#0ea5e9" }} /> Annual Rainfall (mm)
              </label>
              <div className="relative flex items-center">
                <CloudRain size={18} className="absolute left-3.5 text-text-muted pointer-events-none" />
                <input
                  name="rainfall_mm"
                  type="number"
                  className="w-full px-4 py-3 bg-bg-input border border-border-theme rounded-sm text-text-main font-sans text-[14.5px] outline-none transition-all duration-200 focus:border-border-focus focus:shadow-[0_0_0_3px_rgba(16,185,129,0.15)] max-md:min-h-[44px] max-md:text-[15px] !pl-11"
                  placeholder="e.g. 1083"
                  value={form.rainfall_mm}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2 mb-5 text-left">
              <label className="text-[14px] font-semibold text-text-main flex items-center gap-1.5 [&_svg]:shrink-0">
                <ShieldAlert size={16} style={{ color: "#f59e0b" }} /> Pesticide Usage (tonnes)
              </label>
              <div className="relative flex items-center">
                <ShieldAlert size={18} className="absolute left-3.5 text-text-muted pointer-events-none" />
                <input
                  name="pesticides_tonnes"
                  type="number"
                  className="w-full px-4 py-3 bg-bg-input border border-border-theme rounded-sm text-text-main font-sans text-[14.5px] outline-none transition-all duration-200 focus:border-border-focus focus:shadow-[0_0_0_3px_rgba(16,185,129,0.15)] max-md:min-h-[44px] max-md:text-[15px] !pl-11"
                  placeholder="e.g. 750"
                  value={form.pesticides_tonnes}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2 mb-5 text-left">
              <label className="text-[14px] font-semibold text-text-main flex items-center gap-1.5 [&_svg]:shrink-0">
                <Thermometer size={16} style={{ color: "#ef4444" }} /> Average Temp (°C)
              </label>
              <div className="relative flex items-center">
                <Thermometer size={18} className="absolute left-3.5 text-text-muted pointer-events-none" />
                <input
                  name="avg_temp"
                  type="number"
                  step="0.1"
                  className="w-full px-4 py-3 bg-bg-input border border-border-theme rounded-sm text-text-main font-sans text-[14.5px] outline-none transition-all duration-200 focus:border-border-focus focus:shadow-[0_0_0_3px_rgba(16,185,129,0.15)] max-md:min-h-[44px] max-md:text-[15px] !pl-11"
                  placeholder="e.g. 26.5"
                  value={form.avg_temp}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          <div style={{ marginTop: "24px" }}>
            <button type="submit" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-br from-primary-600 to-primary-500 text-white font-heading font-bold text-[15px] border-0 rounded-sm cursor-pointer shadow-[0_4px_14px_rgba(16,185,129,0.3)] transition-all duration-250 ease-out w-full no-underline relative overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(16,185,129,0.45)] hover:from-primary-500 hover:to-primary-400 active:translate-y-0 active:scale-[0.98] active:shadow-[0_2px_8px_rgba(16,185,129,0.3)] disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none max-md:min-h-[44px]" disabled={loading}>
              {loading ? (
                <>
                  <RefreshCw size={18} className="animate-spin" />
                  <span>Calculating Prediction...</span>
                </>
              ) : (
                <>
                  <TrendingUp size={18} />
                  <span>Predict Yield</span>
                </>
              )}
            </button>
          </div>
        </form>

        {error && (
          <div className="px-[18px] py-3.5 rounded-sm text-[14px] font-medium flex items-start gap-3 mt-4 bg-accent-error/12 border border-accent-error/30 text-accent-error">
            <AlertTriangle size={20} />
            <div>
              <strong>Prediction Error</strong>
              <p style={{ fontSize: "13px" }}>{error}</p>
            </div>
          </div>
        )}

        {result && (
          <div
            style={{
              marginTop: "32px",
              padding: "24px",
              borderRadius: "var(--radius-md)",
              background: "var(--hero-bg)",
              border: "1px solid var(--hero-border)",
              textAlign: "center",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                color: "var(--primary-500)",
                fontWeight: 700,
                fontSize: "14px",
                marginBottom: "8px",
              }}
            >
              <Award size={20} />
              <span>Estimated Harvest Yield</span>
            </div>

            <h2
              style={{
                fontSize: "42px",
                fontWeight: 800,
                color: "var(--text-main)",
                margin: "8px 0",
              }}
            >
              {result.estimated_yield_tons_per_hectare}{" "}
              <span style={{ fontSize: "20px", fontWeight: 600, color: "var(--primary-400)" }}>
                tonnes / hectare
              </span>
            </h2>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "12px",
                fontSize: "13px",
                color: "var(--text-muted)",
                marginTop: "12px",
              }}
            >
              <span>Country: {result.area}</span>
              <span>•</span>
              <span>Crop: {result.item}</span>
            </div>
          </div>
        )}
      </div>

      {historyLogs.length > 0 && (
        <div className="mt-6 bg-bg-card border border-border-theme shadow-[var(--shadow-md)] backdrop-blur-xl rounded-sm sm:rounded-md p-4 sm:p-5 md:p-7 transition-all duration-250 ease-out hover:border-primary-400">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-3 text-left">
              <div className="w-10 h-10 rounded-sm bg-primary-500/12 border border-primary-500/25 flex items-center justify-center text-primary-500 shrink-0">
                <History size={20} />
              </div>
              <div>
                <h3 className="text-[18px] font-bold text-text-main leading-tight">
                  Yield Prediction History
                </h3>
                <p className="text-[12.5px] text-text-muted">
                  Saved records from database table <code className="px-1.5 py-0.5 rounded bg-primary-500/10 text-primary-500 text-[11.5px]">prediction_history</code>
                </p>
              </div>
            </div>
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary-500/12 border border-primary-500/25 text-primary-500 text-[12px] font-semibold">
              {historyLogs.length} Saved Records
            </span>
          </div>

          <div className="w-full max-w-full overflow-x-auto rounded-sm border border-border-theme">
            <table className="w-full border-collapse text-left text-[13px] min-w-[640px]">
              <thead>
                <tr className="bg-primary-500/10 text-text-main border-b border-border-theme">
                  <th className="px-4 py-3 font-semibold whitespace-nowrap">Date</th>
                  <th className="px-4 py-3 font-semibold whitespace-nowrap">Crop &amp; Region</th>
                  <th className="px-4 py-3 font-semibold whitespace-nowrap">Year</th>
                  <th className="px-4 py-3 font-semibold whitespace-nowrap">Estimated Yield</th>
                  <th className="px-4 py-3 font-semibold whitespace-nowrap">Climate &amp; Inputs</th>
                </tr>
              </thead>
              <tbody>
                {historyLogs.map((log) => {
                  const input = safeParse(log.input_data);
                  const res = safeParse(log.result_data);
                  const dateStr = log.created_at
                    ? new Date(log.created_at).toLocaleString(undefined, {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })
                    : "—";
                  const yieldVal = res.estimated_yield_tons_per_hectare;
                  return (
                    <tr
                      key={log.id}
                      className="border-b border-border-theme last:border-b-0 even:bg-primary-500/[0.03] hover:bg-primary-500/[0.06] transition-colors"
                    >
                      <td className="px-4 py-3 text-text-muted whitespace-nowrap">{dateStr}</td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="font-bold text-text-main">{input.item || "—"}</span>
                        <span className="text-text-muted"> · {input.area || "—"}</span>
                      </td>
                      <td className="px-4 py-3 text-text-muted whitespace-nowrap">{input.year ?? "—"}</td>
                      <td className="px-4 py-3 font-bold text-primary-500 whitespace-nowrap">
                        {yieldVal != null ? `${Number(yieldVal).toFixed(2)} t/ha` : "—"}
                      </td>
                      <td className="px-4 py-3 text-text-muted whitespace-nowrap">
                        {input.rainfall_mm ?? "—"}mm · {input.avg_temp ?? "—"}°C · {input.pesticides_tonnes ?? "—"}t pesticides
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
  );
}
