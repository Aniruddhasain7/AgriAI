import { useState, useEffect } from "react";
import { api } from "../api/client";
import {
  Sprout,
  Layers,
  TestTube,
  FlaskConical,
  Thermometer,
  Droplets,
  Info,
  CloudRain,
  RefreshCw,
  AlertTriangle,
  Award,
  Sparkles,
  BarChart3,
  History,
} from "lucide-react";

export default function CropRecommendation() {
  const [form, setForm] = useState({
    nitrogen: "",
    phosphorus: "",
    potassium: "",
    temperature: "",
    humidity: "",
    ph: "",
    rainfall: "",
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [historyLogs, setHistoryLogs] = useState([]);

  const fetchHistory = async () => {
    try {
      const data = await api.getCropHistory();
      if (data && Array.isArray(data.history)) {
        setHistoryLogs(data.history);
      }
    } catch (err) {
      console.error("Failed to load crop recommendation history:", err);
    }
  };

  useEffect(() => {
    let isMounted = true;
    api
      .getCropHistory()
      .then((data) => {
        if (isMounted && data && Array.isArray(data.history)) {
          setHistoryLogs(data.history);
        }
      })
      .catch((err) => {
        console.error("Failed to load crop recommendation history:", err);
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

    const missingFields = Object.keys(form).filter((k) => !form[k]);
    if (missingFields.length > 0) {
      setError(`Please fill in all parameters: ${missingFields.join(", ")}`);
      setLoading(false);
      return;
    }

    try {
      const numericForm = Object.fromEntries(
        Object.entries(form).map(([k, v]) => [k, Number(v)]),
      );
      const data = await api.recommendCrop(numericForm);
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
    <div style={{ maxWidth: "860px", margin: "0 auto" }}>
      <div className="mb-4 sm:mb-5 md:mb-8 text-left">
        <div className="inline-flex items-center gap-2 bg-primary-500/12 text-primary-500 text-[11.5px] md:text-[13px] font-semibold px-2.5 py-1 md:px-3.5 md:py-1.5 rounded-full mb-3 border border-primary-500/20">
          <Sprout size={14} />
          <span>Optimal Crop Matcher</span>
        </div>
        <h1 className="text-[clamp(20px,6vw,24px)] sm:text-[26px] md:text-[32px] font-extrabold mb-2 text-text-main">Smart Crop Recommendation</h1>
        <p className="text-text-muted text-[13px] sm:text-[14px] md:text-[16px]">
          Input your soil nutrients and local environmental conditions to find the highest-yielding crop for your land.
        </p>
      </div>

      <div className="bg-bg-card border border-border-theme shadow-[var(--shadow-md)] backdrop-blur-xl rounded-sm sm:rounded-md p-3 sm:p-5 md:p-7 transition-all duration-250 ease-out hover:border-primary-400">
        <form onSubmit={handleSubmit}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "20px",
            }}
          >
            <div className="flex flex-col gap-2 mb-5 text-left">
              <label className="text-[14px] font-semibold text-text-main flex items-center gap-1.5 [&_svg]:text-primary-500 [&_svg]:shrink-0">
                <Layers size={16} style={{ color: "var(--primary-500)" }} />
                Nitrogen (N)
              </label>
              <div className="relative flex items-center">
                <Layers size={18} className="absolute left-3.5 text-text-muted pointer-events-none" />
                <input
                  name="nitrogen"
                  type="number"
                  className="w-full px-4 py-3 bg-bg-input border border-border-theme rounded-sm text-text-main font-sans text-[14.5px] outline-none transition-all duration-200 focus:border-border-focus focus:shadow-[0_0_0_3px_rgba(16,185,129,0.15)] max-md:min-h-[44px] max-md:text-[15px] !pl-11"
                  placeholder="e.g. 90"
                  value={form.nitrogen}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2 mb-5 text-left">
              <label className="text-[14px] font-semibold text-text-main flex items-center gap-1.5 [&_svg]:text-primary-500 [&_svg]:shrink-0">
                <TestTube size={16} style={{ color: "#3b82f6" }} />
                Phosphorus (P)
              </label>
              <div className="relative flex items-center">
                <TestTube size={18} className="absolute left-3.5 text-text-muted pointer-events-none" />
                <input
                  name="phosphorus"
                  type="number"
                  className="w-full px-4 py-3 bg-bg-input border border-border-theme rounded-sm text-text-main font-sans text-[14.5px] outline-none transition-all duration-200 focus:border-border-focus focus:shadow-[0_0_0_3px_rgba(16,185,129,0.15)] max-md:min-h-[44px] max-md:text-[15px] !pl-11"
                  placeholder="e.g. 42"
                  value={form.phosphorus}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2 mb-5 text-left">
              <label className="text-[14px] font-semibold text-text-main flex items-center gap-1.5 [&_svg]:text-primary-500 [&_svg]:shrink-0">
                <FlaskConical size={16} style={{ color: "#f59e0b" }} />
                Potassium (K)
              </label>
              <div className="relative flex items-center">
                <FlaskConical size={18} className="absolute left-3.5 text-text-muted pointer-events-none" />
                <input
                  name="potassium"
                  type="number"
                  className="w-full px-4 py-3 bg-bg-input border border-border-theme rounded-sm text-text-main font-sans text-[14.5px] outline-none transition-all duration-200 focus:border-border-focus focus:shadow-[0_0_0_3px_rgba(16,185,129,0.15)] max-md:min-h-[44px] max-md:text-[15px] !pl-11"
                  placeholder="e.g. 43"
                  value={form.potassium}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2 mb-5 text-left">
              <label className="text-[14px] font-semibold text-text-main flex items-center gap-1.5 [&_svg]:text-primary-500 [&_svg]:shrink-0">
                <Thermometer size={16} style={{ color: "#ef4444" }} />
                Temperature (°C)
              </label>
              <div className="relative flex items-center">
                <Thermometer size={18} className="absolute left-3.5 text-text-muted pointer-events-none" />
                <input
                  name="temperature"
                  type="number"
                  step="0.1"
                  className="w-full px-4 py-3 bg-bg-input border border-border-theme rounded-sm text-text-main font-sans text-[14.5px] outline-none transition-all duration-200 focus:border-border-focus focus:shadow-[0_0_0_3px_rgba(16,185,129,0.15)] max-md:min-h-[44px] max-md:text-[15px] !pl-11"
                  placeholder="e.g. 20.8"
                  value={form.temperature}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2 mb-5 text-left">
              <label className="text-[14px] font-semibold text-text-main flex items-center gap-1.5 [&_svg]:text-primary-500 [&_svg]:shrink-0">
                <Droplets size={16} style={{ color: "#0ea5e9" }} />
                Humidity (%)
              </label>
              <div className="relative flex items-center">
                <Droplets size={18} className="absolute left-3.5 text-text-muted pointer-events-none" />
                <input
                  name="humidity"
                  type="number"
                  step="0.1"
                  className="w-full px-4 py-3 bg-bg-input border border-border-theme rounded-sm text-text-main font-sans text-[14.5px] outline-none transition-all duration-200 focus:border-border-focus focus:shadow-[0_0_0_3px_rgba(16,185,129,0.15)] max-md:min-h-[44px] max-md:text-[15px] !pl-11"
                  placeholder="e.g. 82.0"
                  value={form.humidity}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2 mb-5 text-left">
              <label className="text-[14px] font-semibold text-text-main flex items-center gap-1.5 [&_svg]:text-primary-500 [&_svg]:shrink-0">
                <Info size={16} style={{ color: "var(--accent-lime)" }} />
                Soil pH
              </label>
              <div className="relative flex items-center">
                <Info size={18} className="absolute left-3.5 text-text-muted pointer-events-none" />
                <input
                  name="ph"
                  type="number"
                  step="0.1"
                  className="w-full px-4 py-3 bg-bg-input border border-border-theme rounded-sm text-text-main font-sans text-[14.5px] outline-none transition-all duration-200 focus:border-border-focus focus:shadow-[0_0_0_3px_rgba(16,185,129,0.15)] max-md:min-h-[44px] max-md:text-[15px] !pl-11"
                  placeholder="e.g. 6.5"
                  value={form.ph}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2 mb-5 text-left">
              <label className="text-[14px] font-semibold text-text-main flex items-center gap-1.5 [&_svg]:text-primary-500 [&_svg]:shrink-0">
                <CloudRain size={16} style={{ color: "var(--primary-400)" }} />
                Annual Rainfall (mm)
              </label>
              <div className="relative flex items-center">
                <CloudRain size={18} className="absolute left-3.5 text-text-muted pointer-events-none" />
                <input
                  name="rainfall"
                  type="number"
                  step="0.1"
                  className="w-full px-4 py-3 bg-bg-input border border-border-theme rounded-sm text-text-main font-sans text-[14.5px] outline-none transition-all duration-200 focus:border-border-focus focus:shadow-[0_0_0_3px_rgba(16,185,129,0.15)] max-md:min-h-[44px] max-md:text-[15px] !pl-11"
                  placeholder="e.g. 202.9"
                  value={form.rainfall}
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
                  <span>Evaluating Crop Suitability...</span>
                </>
              ) : (
                <>
                  <Sprout size={18} />
                  <span>Recommend Optimal Crop</span>
                </>
              )}
            </button>
          </div>
        </form>

        {error && (
          <div className="px-[18px] py-3.5 rounded-sm text-[14px] font-medium flex items-start gap-3 mt-4 bg-accent-error/12 border border-accent-error/30 text-accent-error" style={{ marginTop: "24px" }}>
            <AlertTriangle size={20} />
            <div>
              <strong>Evaluation Error</strong>
              <p style={{ fontSize: "13px" }}>{error}</p>
            </div>
          </div>
        )}

        {result && result.recommended_crop && (
          <div style={{ marginTop: "36px", display: "flex", flexDirection: "column", gap: "24px" }}>
            <div
              className="bg-bg-card border border-border-theme shadow-[var(--shadow-md)] backdrop-blur-xl rounded-sm sm:rounded-md transition-all duration-250 ease-out hover:border-primary-400 !bg-[image:var(--hero-bg)] !border-[var(--hero-border)] p-4 md:p-9"
              style={{
                padding: "32px 28px",
                borderRadius: "var(--radius-md)",
                border: "1px solid var(--primary-500)",
                position: "relative",
                overflow: "hidden",
                textAlign: "left",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "12px",
                  marginBottom: "16px",
                }}
              >
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    color: "var(--primary-500)",
                    fontWeight: 700,
                    fontSize: "14.5px",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                  }}
                >
                  <Award size={20} />
                  <span>#1 Optimal Match Recommended</span>
                </div>

                {result.confidence != null && (
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      background: "rgba(16, 185, 129, 0.15)",
                      color: "var(--primary-500)",
                      padding: "6px 14px",
                      borderRadius: "var(--radius-full)",
                      fontWeight: 700,
                      fontSize: "14px",
                      border: "1px solid rgba(16, 185, 129, 0.3)",
                    }}
                  >
                    <Sparkles size={16} />
                    <span>{result.confidence}% Match Confidence</span>
                  </div>
                )}
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  margin: "8px 0 12px 0",
                }}
              >
                <div
                  style={{
                    fontSize: "36px",
                    background: "rgba(16, 185, 129, 0.1)",
                    width: "68px",
                    height: "68px",
                    borderRadius: "var(--radius-md)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "1px solid rgba(16, 185, 129, 0.2)",
                    color: "var(--primary-500)",
                  }}
                >
                  <Sprout size={36} />
                </div>
                <div>
                  <h2
                    style={{
                      fontSize: "38px",
                      fontWeight: 800,
                      textTransform: "capitalize",
                      color: "var(--text-main)",
                      margin: 0,
                      lineHeight: 1.1,
                    }}
                  >
                    {result.recommended_crop}
                  </h2>
                  <span
                    style={{
                      fontSize: "14px",
                      color: "var(--text-muted)",
                      fontWeight: 500,
                    }}
                  >
                    Highest predicted suitability for your soil and weather profile
                  </span>
                </div>
              </div>
            </div>

            {result.top_recommendations && result.top_recommendations.length > 0 && (
              <div
                className="bg-bg-card border border-border-theme shadow-[var(--shadow-md)] backdrop-blur-xl rounded-sm sm:rounded-md p-3 sm:p-5 md:p-7 transition-all duration-250 ease-out hover:border-primary-400"
                style={{
                  padding: "24px 28px",
                  borderRadius: "var(--radius-md)",
                  border: "1px solid var(--border-color)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
                  <BarChart3 size={20} style={{ color: "var(--primary-500)" }} />
                  <h3 style={{ fontSize: "18px", fontWeight: 700, margin: 0, color: "var(--text-main)" }}>
                    Top 3 Crop Suitability Ranking
                  </h3>
                </div>
                <p style={{ fontSize: "13.5px", color: "var(--text-muted)", marginBottom: "20px" }}>
                  AI machine learning model probability distribution for your soil nutrient (N-P-K) and climatic conditions:
                </p>

                <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  {result.top_recommendations.map((item, idx) => {
                    const rankThemes = [
                      { badge: "var(--primary-500)", bg: "rgba(16, 185, 129, 0.12)", border: "rgba(16, 185, 129, 0.35)", bar: "var(--primary-500)" },
                      { badge: "#3b82f6", bg: "rgba(59, 130, 246, 0.1)", border: "rgba(59, 130, 246, 0.25)", bar: "#3b82f6" },
                      { badge: "#f59e0b", bg: "rgba(245, 158, 11, 0.1)", border: "rgba(245, 158, 11, 0.25)", bar: "#f59e0b" },
                    ];
                    const currentTheme = rankThemes[idx] || rankThemes[2];
                    const rankLabel = idx === 0 ? "Best Match" : idx === 1 ? "Strong Alternative" : "Viable Alternative";

                    return (
                      <div
                        key={idx}
                        style={{
                          padding: "16px 20px",
                          borderRadius: "var(--radius-sm)",
                          background: currentTheme.bg,
                          border: `1px solid ${currentTheme.border}`,
                          transition: "all 0.2s ease",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            flexWrap: "wrap",
                            gap: "8px",
                            marginBottom: "8px",
                          }}
                        >
                          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                            <span
                              style={{
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                width: "26px",
                                height: "26px",
                                borderRadius: "50%",
                                background: currentTheme.badge,
                                color: "#ffffff",
                                fontSize: "13px",
                                fontWeight: 800,
                              }}
                            >
                              {idx + 1}
                            </span>
                            <div>
                              <span
                                style={{
                                  fontSize: "16px",
                                  fontWeight: 700,
                                  textTransform: "capitalize",
                                  color: "var(--text-main)",
                                }}
                              >
                                {item.crop}
                              </span>
                              <span
                                style={{
                                  marginLeft: "8px",
                                  fontSize: "12px",
                                  color: "var(--text-muted)",
                                  fontWeight: 500,
                                }}
                              >
                                ({rankLabel})
                              </span>
                            </div>
                          </div>

                          <div
                            style={{
                              fontSize: "15px",
                              fontWeight: 800,
                              color: currentTheme.badge,
                            }}
                          >
                            {item.probability}%
                          </div>
                        </div>

                        <div
                          style={{
                            height: "8px",
                            width: "100%",
                            borderRadius: "var(--radius-full)",
                            background: "rgba(0, 0, 0, 0.08)",
                            overflow: "hidden",
                            marginTop: "6px",
                          }}
                        >
                          <div
                            style={{
                              height: "100%",
                              width: `${Math.max(item.probability, 1.5)}%`,
                              background: currentTheme.bar,
                              borderRadius: "var(--radius-full)",
                              transition: "width 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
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
                  Crop Recommendation History
                </h3>
                <p className="text-[12.5px] text-text-muted">
                  Saved records from database table <code className="px-1.5 py-0.5 rounded bg-primary-500/10 text-primary-500 text-[11.5px]">crop_recommendation_history</code>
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
                  <th className="px-4 py-3 font-semibold whitespace-nowrap">Recommended Crop</th>
                  <th className="px-4 py-3 font-semibold whitespace-nowrap">Confidence</th>
                  <th className="px-4 py-3 font-semibold whitespace-nowrap">N / P / K</th>
                  <th className="px-4 py-3 font-semibold whitespace-nowrap">Climate &amp; pH</th>
                  <th className="px-4 py-3 font-semibold whitespace-nowrap">Alternatives</th>
                </tr>
              </thead>
              <tbody>
                {historyLogs.map((log) => {
                  const dateStr = log.created_at
                    ? new Date(log.created_at).toLocaleString(undefined, {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })
                    : "—";
                  const alts = Array.isArray(log.top_recommendations)
                    ? log.top_recommendations
                        .slice(1)
                        .map((a) => `${a.crop} (${a.probability}%)`)
                        .join(", ")
                    : "—";
                  return (
                    <tr
                      key={log.id}
                      className="border-b border-border-theme last:border-b-0 even:bg-primary-500/[0.03] hover:bg-primary-500/[0.06] transition-colors"
                    >
                      <td className="px-4 py-3 text-text-muted whitespace-nowrap">{dateStr}</td>
                      <td className="px-4 py-3 font-bold capitalize text-primary-500 whitespace-nowrap">
                        {log.recommended_crop}
                      </td>
                      <td className="px-4 py-3 font-semibold text-text-main whitespace-nowrap">
                        {Number(log.confidence).toFixed(1)}%
                      </td>
                      <td className="px-4 py-3 text-text-muted whitespace-nowrap">
                        {log.nitrogen} / {log.phosphorus} / {log.potassium}
                      </td>
                      <td className="px-4 py-3 text-text-muted whitespace-nowrap">
                        {log.temperature}°C · {log.humidity}% · pH {log.ph} · {log.rainfall}mm
                      </td>
                      <td className="px-4 py-3 text-text-muted capitalize">
                        {alts || "—"}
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
