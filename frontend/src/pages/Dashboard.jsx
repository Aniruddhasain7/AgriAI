import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  Scan,
  TrendingUp,
  CloudSun,
  Bot,
  FlaskConical,
  LineChart,
  Sprout,
  ArrowRight,
  Sparkles,
  Zap,
  Activity,
  Cpu,
  Globe2,
  Calendar,
  Compass,
  Lightbulb,
} from "lucide-react";

const TOOLS_CONFIG = [
  {
    to: "/disease",
    key: "disease",
    category: "diagnostics",
    icon: Scan,
    defaultBadge: "Computer Vision",
    defaultTags: ["Leaf Scanner", "Pathology", "Treatment Guide"],
    defaultDesc:
      "Scan crop leaves to detect plant pathologies instantly with organic and chemical remedies.",
  },
  {
    to: "/yield",
    key: "yield",
    category: "diagnostics",
    icon: TrendingUp,
    defaultBadge: "ML Regressor",
    defaultTags: ["Yield Forecast", "Rainfall Metric", "Tons / Hectare"],
    defaultDesc:
      "Predict harvest yields based on country, annual rainfall, average temperatures, and pesticide inputs.",
  },
  {
    to: "/weather",
    key: "weather",
    category: "market-weather",
    icon: CloudSun,
    defaultBadge: "Live Telemetry",
    defaultTags: ["GPS Sync", "3-Day Advisory", "Spraying Windows"],
    defaultDesc:
      "Real-time field weather radar and smart agricultural recommendations tailored to current conditions.",
  },
  {
    to: "/chatbot",
    key: "chatbot",
    category: "diagnostics",
    icon: Bot,
    defaultBadge: "AI Agronomist",
    defaultTags: ["Multi-Language", "AI Advisory", "24/7 Consultation"],
    defaultDesc:
      "Interactive agricultural AI assistant for pest management, irrigation schedules, and plant health.",
  },
  {
    to: "/soil",
    key: "soil",
    category: "soil-crop",
    icon: FlaskConical,
    defaultBadge: "Nutrient Rules",
    defaultTags: ["N-P-K Analysis", "pH Balancer", "Fertilizer Dosing"],
    defaultDesc:
      "Evaluate Nitrogen, Phosphorus, Potassium, and pH balance to generate tailored fertilizer dosage plans.",
  },
  {
    to: "/crop",
    key: "crop",
    category: "soil-crop",
    icon: Sprout,
    defaultBadge: "Smart Classifier",
    defaultTags: ["Soil Matching", "Climate Adaptation", "Optimal Variety"],
    defaultDesc:
      "Identify the highest-performing crop varieties suited for your specific soil chemistry and climate.",
  },
  {
    to: "/market",
    key: "market",
    category: "market-weather",
    icon: LineChart,
    defaultBadge: "Price Predictor",
    defaultTags: ["Multi-Day Forecast", "Peak Price Alert", "AI Selling Advice"],
    defaultDesc:
      "Forecast multi-day crop prices across APMC mandis with AI-guided selling windows and peak profit recommendations.",
  },
];

export default function Dashboard() {
  const { t, i18n } = useTranslation();
  const [activeCategory, setActiveCategory] = useState("all");

  const storedUserRaw = localStorage.getItem("agriai_user");
  let userName = t("nav.farmer", "Farmer Partner");
  try {
    if (storedUserRaw) {
      const parsed = JSON.parse(storedUserRaw);
      userName =
        parsed.name ||
        parsed.username ||
        parsed.email?.split("@")[0] ||
        t("nav.farmer", "Farmer Partner");
    }
  } catch {
    userName = t("nav.farmer", "Farmer Partner");
  }

  const localeMap = { en: "en-US", hi: "hi-IN", bn: "bn-BD" };
  const currentLang = i18n.language?.split("-")[0] || "en";
  const currentDate = new Date().toLocaleDateString(
    localeMap[currentLang] || "en-US",
    {
      weekday: "long",
      month: "short",
      day: "numeric",
      year: "numeric",
    }
  );

  const categories = [
    { id: "all", label: t("dashboard.cat_all", "All Tools") },
    {
      id: "diagnostics",
      label: t("dashboard.cat_diagnostics", "AI & Advisory"),
    },
    {
      id: "soil-crop",
      label: t("dashboard.cat_soil_crop", "Soil & Crop Planning"),
    },
    {
      id: "market-weather",
      label: t("dashboard.cat_market_weather", "Weather & Market"),
    },
  ];

  const filteredTools =
    activeCategory === "all"
      ? TOOLS_CONFIG
      : TOOLS_CONFIG.filter((item) => item.category === activeCategory);

  return (
    <div className="flex flex-col gap-[22px] md:gap-9 max-w-[1240px] mx-auto pb-6">
      <section className="bg-bg-card border border-border-theme shadow-[var(--shadow-md)] backdrop-blur-xl rounded-sm sm:rounded-md transition-all duration-250 ease-out hover:border-primary-400 !bg-[image:var(--hero-bg)] !border-[var(--hero-border)] p-4 md:p-9 !p-[22px_18px] md:!p-[36px_36px_32px] flex flex-col gap-3.5 md:gap-5 relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-start justify-between gap-3.5 md:gap-5 flex-wrap">
          <div className="text-left">
            <div className="inline-flex items-center gap-2 bg-primary-500/12 text-primary-500 text-[11.5px] md:text-[13px] font-semibold px-2.5 py-1 md:px-3.5 md:py-1.5 rounded-full mb-3 border border-primary-500/20">
              <Sparkles size={14} />
              <span>
                {t("dashboard.badge", "Smart Agriculture Command Center")}
              </span>
            </div>
            <h1 className="text-[26px] md:text-[clamp(26px,4vw,36px)] font-extrabold tracking-[-0.8px] mt-2 mb-1.5 text-text-main">
              {t("dashboard.welcome", "Welcome back,")}{" "}
              <span className="text-primary-500">{userName}</span> 👋
            </h1>
            <p className="text-[15px] text-text-muted max-w-[600px] leading-[1.55]">
              {t(
                "dashboard.subtitle",
                "Deploy real-time deep learning diagnostics, climate-informed crop forecasting, and precision soil analytics to optimize farm productivity."
              )}
            </p>
          </div>

          <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-start w-full md:w-auto gap-2 flex-wrap">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-bg-input border border-border-theme rounded-full text-[12.5px] font-semibold text-text-muted">
              <Calendar size={14} />
              <span>{currentDate}</span>
            </div>
            <div className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-primary-500">
              <span className="w-2 h-2 rounded-full bg-primary-500 shadow-[0_0_0_3px_rgba(16,185,129,0.25)] animate-dot-pulse" />
              <span>
                {t("dashboard.status_active", "All 7 AI Models Active")}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 md:gap-[18px]">
        <div className="bg-bg-card border border-border-theme shadow-[var(--shadow-md)] backdrop-blur-xl rounded-sm sm:rounded-md p-3 sm:p-5 md:p-7 transition-all duration-250 ease-out hover:border-primary-400 !p-[12px_10px] sm:!p-[14px_16px] md:!p-[20px_22px] flex items-center gap-2.5 sm:gap-3 md:gap-4 hover:-translate-y-0.5 hover:border-primary-500">
          <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-sm flex items-center justify-center shrink-0 bg-primary-500/12 text-primary-500">
            <Activity size={22} className="w-[18px] h-[18px] sm:w-[22px] sm:h-[22px]" />
          </div>
          <div>
            <div className="text-[16px] sm:text-[18px] md:text-[20px] font-extrabold text-text-main leading-tight">99.5%</div>
            <div className="text-[11px] sm:text-[11.5px] md:text-[12.5px] text-text-muted font-medium leading-tight">
              {t("dashboard.kpi_accuracy", "Pathology Accuracy")}
            </div>
          </div>
        </div>

        <div className="bg-bg-card border border-border-theme shadow-[var(--shadow-md)] backdrop-blur-xl rounded-sm sm:rounded-md p-3 sm:p-5 md:p-7 transition-all duration-250 ease-out hover:border-primary-400 !p-[12px_10px] sm:!p-[14px_16px] md:!p-[20px_22px] flex items-center gap-2.5 sm:gap-3 md:gap-4 hover:-translate-y-0.5 hover:border-primary-500">
          <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-sm flex items-center justify-center shrink-0 bg-accent-blue/12 text-accent-blue">
            <Zap size={22} className="w-[18px] h-[18px] sm:w-[22px] sm:h-[22px]" />
          </div>
          <div>
            <div className="text-[16px] sm:text-[18px] md:text-[20px] font-extrabold text-text-main leading-tight">&lt; 1.2s</div>
            <div className="text-[11px] sm:text-[11.5px] md:text-[12.5px] text-text-muted font-medium leading-tight">
              {t("dashboard.kpi_latency", "Inference Latency")}
            </div>
          </div>
        </div>

        <div className="bg-bg-card border border-border-theme shadow-[var(--shadow-md)] backdrop-blur-xl rounded-sm sm:rounded-md p-3 sm:p-5 md:p-7 transition-all duration-250 ease-out hover:border-primary-400 !p-[12px_10px] sm:!p-[14px_16px] md:!p-[20px_22px] flex items-center gap-2.5 sm:gap-3 md:gap-4 hover:-translate-y-0.5 hover:border-primary-500">
          <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-sm flex items-center justify-center shrink-0 bg-purple-500/12 text-purple-500">
            <Cpu size={22} className="w-[18px] h-[18px] sm:w-[22px] sm:h-[22px]" />
          </div>
          <div>
            <div className="text-[16px] sm:text-[18px] md:text-[20px] font-extrabold text-text-main leading-tight">7</div>
            <div className="text-[11px] sm:text-[11.5px] md:text-[12.5px] text-text-muted font-medium leading-tight">
              {t("dashboard.kpi_tools", "Active Modules")}
            </div>
          </div>
        </div>

        <div className="bg-bg-card border border-border-theme shadow-[var(--shadow-md)] backdrop-blur-xl rounded-sm sm:rounded-md p-3 sm:p-5 md:p-7 transition-all duration-250 ease-out hover:border-primary-400 !p-[12px_10px] sm:!p-[14px_16px] md:!p-[20px_22px] flex items-center gap-2.5 sm:gap-3 md:gap-4 hover:-translate-y-0.5 hover:border-primary-500">
          <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-sm flex items-center justify-center shrink-0 bg-accent-warning/12 text-accent-warning">
            <Globe2 size={22} className="w-[18px] h-[18px] sm:w-[22px] sm:h-[22px]" />
          </div>
          <div>
            <div className="text-[16px] sm:text-[18px] md:text-[20px] font-extrabold text-text-main leading-tight">3</div>
            <div className="text-[11px] sm:text-[11.5px] md:text-[12.5px] text-text-muted font-medium leading-tight">
              {t("dashboard.kpi_lang", "EN • HI • BN")}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-bg-card border border-border-theme shadow-[var(--shadow-md)] backdrop-blur-xl rounded-sm sm:rounded-md p-3 sm:p-5 md:p-7 transition-all duration-250 ease-out hover:border-primary-400 !p-4 md:!p-[20px_24px] flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 md:gap-5 flex-wrap">
        <div className="flex items-center gap-2 text-[14px] font-bold text-text-main">
          <Compass size={18} className="text-primary-500" />
          <span>{t("dashboard.quick_actions", "Quick Actions:")}</span>
        </div>
        <div className="grid grid-cols-2 md:flex items-center gap-2 md:gap-3 w-full md:w-auto flex-wrap">
          <Link
            to="/disease"
            className="inline-flex items-center justify-center gap-1.5 md:gap-[7px] px-1.5 sm:px-3 md:px-4 py-2.5 md:py-2 rounded-sm bg-bg-input border border-border-theme text-text-main no-underline text-[12px] sm:text-[12.5px] md:text-[13px] font-semibold transition-all duration-200 hover:bg-primary-500/10 hover:border-primary-500 hover:text-primary-500 hover:-translate-y-px"
          >
            <Scan size={14} className="text-primary-500" />
            <span>{t("dashboard.quick_scan", "Scan Leaf")}</span>
          </Link>
          <Link
            to="/weather"
            className="inline-flex items-center justify-center gap-1.5 md:gap-[7px] px-1.5 sm:px-3 md:px-4 py-2.5 md:py-2 rounded-sm bg-bg-input border border-border-theme text-text-main no-underline text-[12px] sm:text-[12.5px] md:text-[13px] font-semibold transition-all duration-200 hover:bg-primary-500/10 hover:border-primary-500 hover:text-primary-500 hover:-translate-y-px"
          >
            <CloudSun size={14} className="text-accent-blue" />
            <span>{t("dashboard.quick_radar", "Live Radar")}</span>
          </Link>
          <Link
            to="/soil"
            className="inline-flex items-center justify-center gap-1.5 md:gap-[7px] px-1.5 sm:px-3 md:px-4 py-2.5 md:py-2 rounded-sm bg-bg-input border border-border-theme text-text-main no-underline text-[12px] sm:text-[12.5px] md:text-[13px] font-semibold transition-all duration-200 hover:bg-primary-500/10 hover:border-primary-500 hover:text-primary-500 hover:-translate-y-px"
          >
            <FlaskConical size={14} className="text-primary-500" />
            <span>{t("dashboard.quick_soil", "Test Soil NPK")}</span>
          </Link>
          <Link
            to="/chatbot"
            className="inline-flex items-center justify-center gap-1.5 md:gap-[7px] px-1.5 sm:px-3 md:px-4 py-2.5 md:py-2 rounded-sm bg-bg-input border border-border-theme text-text-main no-underline text-[12px] sm:text-[12.5px] md:text-[13px] font-semibold transition-all duration-200 hover:bg-primary-500/10 hover:border-primary-500 hover:text-primary-500 hover:-translate-y-px"
          >
            <Bot size={14} className="text-accent-lime" />
            <span>{t("dashboard.quick_ask", "Ask AgriAI")}</span>
          </Link>
        </div>
      </section>

      <section>
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3.5 md:gap-4 mb-[18px] md:mb-6 flex-wrap">
          <div>
            <h2 className="text-[22px] font-extrabold tracking-[-0.4px] text-text-main mb-1">
              {t("dashboard.tools_heading", "Decision & Diagnostic Tools")}
            </h2>
            <p className="text-[13.5px] text-text-muted">
              {t(
                "dashboard.tools_subheading",
                "Select an intelligent agricultural tool to launch real-time ML inference"
              )}
            </p>
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto md:overflow-visible flex-nowrap md:flex-wrap pb-1.5 md:pb-0 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`shrink-0 px-3.5 py-2 md:px-4 md:py-[7px] rounded-full border text-[12.5px] md:text-[13px] font-semibold cursor-pointer transition-all duration-200 whitespace-nowrap ${
                  activeCategory === cat.id
                    ? "bg-primary-500 border-primary-500 text-white shadow-[0_2px_10px_rgba(16,185,129,0.3)]"
                    : "bg-bg-card border-border-theme text-text-muted hover:text-text-main hover:border-primary-500"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[repeat(auto-fill,minmax(320px,1fr))] gap-4 md:gap-6">
          {filteredTools.map((tItem) => {
            const Icon = tItem.icon;
            const translatedTags = t(
              `tools.${tItem.key}.tags`,
              { returnObjects: true, defaultValue: tItem.defaultTags }
            );
            const tags = Array.isArray(translatedTags)
              ? translatedTags
              : tItem.defaultTags;

            return (
              <Link
                key={tItem.to}
                to={tItem.to}
                className="group bg-bg-card border border-border-theme shadow-[var(--shadow-md)] backdrop-blur-xl p-3 sm:p-5 md:p-7 transition-all duration-250 ease-out hover:border-primary-400 !p-[20px_18px] md:!p-[26px] h-full flex flex-col justify-between rounded-md no-underline text-inherit relative overflow-hidden hover:-translate-y-1 hover:border-primary-500 hover:shadow-[var(--shadow-lg)]"
              >
                <div>
                  <div className="flex items-center justify-between mb-[18px]">
                    <div className="w-12 h-12 rounded-sm flex items-center justify-center bg-primary-500/10 border border-primary-500/20 text-primary-500 transition-all duration-250 group-hover:bg-primary-500 group-hover:text-white group-hover:scale-105">
                      <Icon size={24} />
                    </div>
                    <span className="text-[11.5px] font-bold px-2.5 py-1 rounded-full bg-bg-input border border-border-theme text-primary-500 tracking-[0.2px]">
                      {t(`tools.${tItem.key}.badge`, tItem.defaultBadge)}
                    </span>
                  </div>

                  <h3 className="text-[19px] font-bold text-text-main mb-2 tracking-[-0.3px]">
                    {t(`nav.${tItem.key}`, tItem.key)}
                  </h3>

                  <p className="text-[13.5px] text-text-muted leading-[1.55] mb-[18px]">
                    {t(`tools.${tItem.key}.desc`, tItem.defaultDesc)}
                  </p>

                  <div className="flex items-center gap-1.5 flex-wrap mb-5">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-semibold px-2 py-[3px] rounded-[4px] bg-primary-500/8 text-primary-500"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-border-theme flex items-center justify-between text-primary-500 font-bold text-[13.5px] group-hover:text-primary-600">
                  <span>{t("dashboard.launch_tool", "Launch Tool")}</span>
                  <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="p-[18px_16px] md:p-[24px_28px] flex items-start gap-3.5 md:gap-5 bg-gradient-to-br from-primary-500/8 to-primary-600/2 border border-primary-500/25 rounded-md">
        <div className="w-9 h-9 md:w-[42px] md:h-[42px] rounded-[10px] bg-primary-500/15 flex items-center justify-center text-primary-500 shrink-0">
          <Lightbulb size={22} />
        </div>
        <div>
          <h4 className="text-[16px] font-bold text-text-main mb-1">
            {t("dashboard.tip_title", "Smart Agronomy Advisory Tip")}
          </h4>
          <p className="text-[14px] text-text-muted leading-[1.55]">
            {t(
              "dashboard.tip_desc",
              "For maximum pesticide and foliar fertilizer efficiency, spray when wind speeds are below 12 km/h and relative humidity is between 50%–70%. Check the live Weather Radar before applying treatments to avoid rain wash-off."
            )}
          </p>
        </div>
      </section>
    </div>
  );
}
