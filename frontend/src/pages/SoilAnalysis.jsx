import { useState } from "react";
import { api } from "../api/client";
import {
  FlaskConical,
  Layers,
  TestTube,
  CheckCircle,
  AlertTriangle,
  RefreshCw,
  Info,
} from "lucide-react";

export default function SoilAnalysis() {
  const [form, setForm] = useState({
    nitrogen: "",
    phosphorus: "",
    potassium: "",
    ph: "",
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);

    if (!form.nitrogen || !form.phosphorus || !form.potassium || !form.ph) {
      setError("Please fill in all soil parameter inputs.");
      setLoading(false);
      return;
    }

    try {
      const data = await api.getSoilRecommendation({
        nitrogen: Number(form.nitrogen),
        phosphorus: Number(form.phosphorus),
        potassium: Number(form.potassium),
        ph: Number(form.ph),
      });
      if (data.error) throw new Error(data.error);
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "780px", margin: "0 auto" }}>
      <div className="mb-4 sm:mb-5 md:mb-8 text-left">
        <div className="inline-flex items-center gap-2 bg-primary-500/12 text-primary-500 text-[11.5px] md:text-[13px] font-semibold px-2.5 py-1 md:px-3.5 md:py-1.5 rounded-full mb-3 border border-primary-500/20">
          <FlaskConical size={14} />
          <span>Soil Health & Fertilizer Advisor</span>
        </div>
        <h1 className="text-[clamp(20px,6vw,24px)] sm:text-[26px] md:text-[32px] font-extrabold mb-2 text-text-main">Soil Analysis & Recommendations</h1>
        <p className="text-text-muted text-[13px] sm:text-[14px] md:text-[16px]">
          Input your soil test laboratory results (N-P-K and pH) to receive tailor-made fertilizer and treatment guidance.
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
                Nitrogen (N) - mg/kg
              </label>
              <div className="relative flex items-center">
                <Layers size={18} className="absolute left-3.5 text-text-muted pointer-events-none" />
                <input
                  name="nitrogen"
                  type="number"
                  className="w-full px-4 py-3 bg-bg-input border border-border-theme rounded-sm text-text-main font-sans text-[14.5px] outline-none transition-all duration-200 focus:border-border-focus focus:shadow-[0_0_0_3px_rgba(16,185,129,0.15)] max-md:min-h-[44px] max-md:text-[15px] !pl-11"
                  placeholder="e.g. 45"
                  value={form.nitrogen}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2 mb-5 text-left">
              <label className="text-[14px] font-semibold text-text-main flex items-center gap-1.5 [&_svg]:text-primary-500 [&_svg]:shrink-0">
                <TestTube size={16} style={{ color: "#3b82f6" }} />
                Phosphorus (P) - mg/kg
              </label>
              <div className="relative flex items-center">
                <TestTube size={18} className="absolute left-3.5 text-text-muted pointer-events-none" />
                <input
                  name="phosphorus"
                  type="number"
                  className="w-full px-4 py-3 bg-bg-input border border-border-theme rounded-sm text-text-main font-sans text-[14.5px] outline-none transition-all duration-200 focus:border-border-focus focus:shadow-[0_0_0_3px_rgba(16,185,129,0.15)] max-md:min-h-[44px] max-md:text-[15px] !pl-11"
                  placeholder="e.g. 25"
                  value={form.phosphorus}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2 mb-5 text-left">
              <label className="text-[14px] font-semibold text-text-main flex items-center gap-1.5 [&_svg]:text-primary-500 [&_svg]:shrink-0">
                <FlaskConical size={16} style={{ color: "#f59e0b" }} />
                Potassium (K) - mg/kg
              </label>
              <div className="relative flex items-center">
                <FlaskConical size={18} className="absolute left-3.5 text-text-muted pointer-events-none" />
                <input
                  name="potassium"
                  type="number"
                  className="w-full px-4 py-3 bg-bg-input border border-border-theme rounded-sm text-text-main font-sans text-[14.5px] outline-none transition-all duration-200 focus:border-border-focus focus:shadow-[0_0_0_3px_rgba(16,185,129,0.15)] max-md:min-h-[44px] max-md:text-[15px] !pl-11"
                  placeholder="e.g. 35"
                  value={form.potassium}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2 mb-5 text-left">
              <label className="text-[14px] font-semibold text-text-main flex items-center gap-1.5 [&_svg]:text-primary-500 [&_svg]:shrink-0">
                <Info size={16} style={{ color: "var(--accent-lime)" }} />
                Soil pH (0 - 14)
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
          </div>

          <div style={{ marginTop: "24px" }}>
            <button type="submit" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-br from-primary-600 to-primary-500 text-white font-heading font-bold text-[15px] border-0 rounded-sm cursor-pointer shadow-[0_4px_14px_rgba(16,185,129,0.3)] transition-all duration-250 ease-out w-full no-underline relative overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(16,185,129,0.45)] hover:from-primary-500 hover:to-primary-400 active:translate-y-0 active:scale-[0.98] active:shadow-[0_2px_8px_rgba(16,185,129,0.3)] disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none max-md:min-h-[44px]" disabled={loading}>
              {loading ? (
                <>
                  <RefreshCw size={18} className="animate-spin" />
                  <span>Analyzing Soil Data...</span>
                </>
              ) : (
                <>
                  <FlaskConical size={18} />
                  <span>Get Recommendation</span>
                </>
              )}
            </button>
          </div>
        </form>

        {error && (
          <div className="px-[18px] py-3.5 rounded-sm text-[14px] font-medium flex items-start gap-3 mt-4 bg-accent-error/12 border border-accent-error/30 text-accent-error">
            <AlertTriangle size={20} />
            <div>
              <strong>Input Error</strong>
              <p style={{ fontSize: "13px" }}>{error}</p>
            </div>
          </div>
        )}

        {result && result.recommendations && (
          <div style={{ marginTop: "32px", paddingTop: "24px", borderTop: "1px solid var(--border-color)", textAlign: "left" }}>
            <h3 style={{ fontSize: "18px", marginBottom: "16px" }}>Soil Advisory & Action Plan</h3>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {result.recommendations.map((tip, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    padding: "16px",
                    borderRadius: "var(--radius-sm)",
                    background: "var(--bg-input)",
                    border: "1px solid var(--border-color)",
                  }}
                >
                  <CheckCircle size={20} style={{ color: "var(--primary-500)", flexShrink: 0 }} />
                  <p style={{ fontSize: "14.5px", color: "var(--text-main)", lineHeight: 1.5 }}>
                    {tip}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
