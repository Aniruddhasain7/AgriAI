import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  Scan,
  TrendingUp,
  CloudSun,
  Bot,
  ArrowRight,
  ArrowUp,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Cpu,
  Layers,
  Award,
  Mail,
  Lock,
  X,
  FileText,
  Check,
  Compass,
  Info,
  Share2,
} from "lucide-react";
import heroImg from "../assets/hero.jpg";
import logoImg from "../assets/logo.png";

export default function LandingPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [activeModal, setActiveModal] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const highlights = [
    {
      title: t("landing.feat_disease_title", "AI Foliage Disease Scanner"),
      icon: Scan,
      badge: t("landing.feat_disease_badge", "Computer Vision Model"),
      desc: t(
        "landing.feat_disease_desc",
        "Computer vision diagnosis of plant leaf infections with actionable organic and chemical treatment advice.",
      ),
    },
    {
      title: t("landing.feat_yield_title", "Crop Harvest Yield Estimation"),
      icon: TrendingUp,
      badge: t("landing.feat_yield_badge", "Harvest Yield Predictor"),
      desc: t(
        "landing.feat_yield_desc",
        "Predict harvest yields per hectare based on historical rainfall, climate, and pesticide inputs.",
      ),
    },
    {
      title: t("landing.feat_weather_title", "Live Weather Advisory"),
      icon: CloudSun,
      badge: t("landing.feat_weather_badge", "Real-Time Meteo Radar"),
      desc: t(
        "landing.feat_weather_desc",
        "Real-time field weather observations and 3-day customized recommendations to optimize spraying & irrigation.",
      ),
    },
    {
      title: t("landing.feat_chat_title", "Multilingual Farmer AI"),
      icon: Bot,
      badge: t("landing.feat_chat_badge", "Multilingual AI Advisor"),
      desc: t(
        "landing.feat_chat_desc",
        "Instant agricultural consultation in English, Hindi, and Bengali for crop health and fertilizer questions.",
      ),
    },
  ];

  const steps = [
    {
      step: "01",
      title: t("landing.step1_title", "Input Farm & Soil Data"),
      desc: t(
        "landing.step1_desc",
        "Upload a crop leaf photograph or input your local soil N-P-K, pH, and climate parameters into our secure portal.",
      ),
      icon: Layers,
    },
    {
      step: "02",
      title: t("landing.step2_title", "AI Neural Network Evaluation"),
      desc: t(
        "landing.step2_desc",
        "Our computer vision and intelligent machine learning models process your input in real time.",
      ),
      icon: Cpu,
    },
    {
      step: "03",
      title: t("landing.step3_title", "Receive Smart Action Plan"),
      desc: t(
        "landing.step3_desc",
        "Get instant disease diagnoses, yield forecasts, market price trends, and customized farming advice.",
      ),
      icon: CheckCircle2,
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const scrollToHowItWorks = () => {
    const el = document.getElementById("how-it-works");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleEmptyLink = (e) => {
    if (!e.currentTarget.getAttribute("href")) {
      e.preventDefault();
    }
  };

  const handleGetStarted = (e) => {
    e?.preventDefault();
    const token = localStorage.getItem("agriai_token");
    const user = localStorage.getItem("agriai_user");
    if (token && user) {
      navigate("/dashboard");
    } else {
      navigate("/signup");
    }
  };

  return (
    <>
      <div style={{ display: "flex", flexDirection: "column", gap: "56px" }}>
        <section
          className="bg-bg-card border border-border-theme shadow-[var(--shadow-md)] backdrop-blur-xl rounded-sm sm:rounded-md transition-all duration-250 ease-out hover:border-primary-400 !bg-[image:var(--hero-bg)] !border-[var(--hero-border)] p-4 md:p-9"
          style={{
            padding: "52px 36px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "40px",
            alignItems: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div style={{ textAlign: "left" }}>
            <div className="inline-flex items-center gap-2 bg-primary-500/12 text-primary-500 text-[11.5px] md:text-[13px] font-semibold px-2.5 py-1 md:px-3.5 md:py-1.5 rounded-full mb-3 border border-primary-500/20">
              <Sparkles size={14} />
              <span>
                {t(
                  "landing.hero_badge",
                  "AI-Powered Smart Agriculture Platform",
                )}
              </span>
            </div>

            <h1
              style={{
                fontSize: "clamp(34px, 5vw, 52px)",
                fontWeight: 800,
                lineHeight: 1.15,
                marginBottom: "20px",
                letterSpacing: "-1.5px",
              }}
            >
              {t("landing.hero_title_prefix", "Smarter Farming with")} <br />
              <span style={{ color: "var(--primary-500)" }}>
                {t("landing.hero_title_highlight", "Artificial Intelligence")}
              </span>
            </h1>

            <p
              style={{
                fontSize: "17px",
                color: "var(--text-muted)",
                marginBottom: "32px",
                lineHeight: 1.65,
              }}
            >
              {t(
                "landing.hero_desc",
                "AgriAI combines deep learning computer vision, random forest yield predictors, live meteorological forecasts, and interactive AI consultation to maximize crop yields.",
              )}
            </p>

            <div
              style={{
                display: "flex",
                gap: "16px",
                flexWrap: "wrap",
                alignItems: "center",
              }}
            >
              <button
                onClick={handleGetStarted}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-br from-primary-600 to-primary-500 text-white font-heading font-bold text-[15px] border-0 rounded-sm cursor-pointer shadow-[0_4px_14px_rgba(16,185,129,0.3)] transition-all duration-250 ease-out w-full no-underline relative overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(16,185,129,0.45)] hover:from-primary-500 hover:to-primary-400 active:translate-y-0 active:scale-[0.98] active:shadow-[0_2px_8px_rgba(16,185,129,0.3)] disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none max-md:min-h-[44px]"
                style={{
                  width: "auto",
                  padding: "14px 36px",
                  fontSize: "16px",
                  cursor: "pointer",
                  border: "none",
                }}
              >
                <span>{t("landing.get_started", "Get Started Free")}</span>
                <ArrowRight size={18} />
              </button>
            </div>

            <div
              style={{
                display: "flex",
                gap: "28px",
                marginTop: "40px",
                paddingTop: "24px",
                borderTop: "1px solid var(--border-color)",
              }}
            >
              <div>
                <p
                  style={{
                    fontSize: "26px",
                    fontWeight: 800,
                    color: "var(--primary-500)",
                  }}
                >
                  99.5%
                </p>
                <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>
                  {t("landing.stat_accuracy", "ML Accuracy")}
                </p>
              </div>
              <div
                className="hidden md:block w-px bg-border-theme"
              />
              <div>
                <p
                  style={{
                    fontSize: "26px",
                    fontWeight: 800,
                    color: "var(--accent-lime)",
                  }}
                >
                  20k+
                </p>
                <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>
                  {t("landing.stat_dataset", "PlantVillage Dataset")}
                </p>
              </div>
              <div
                className="hidden md:block w-px bg-border-theme"
              />
              <div>
                <p
                  style={{
                    fontSize: "26px",
                    fontWeight: 800,
                    color: "#3b82f6",
                  }}
                >
                  3 Lang
                </p>
                <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>
                  {t("landing.stat_lang", "Multilingual AI")}
                </p>
              </div>
            </div>
          </div>

          <div style={{ position: "relative" }}>
            <div
              style={{
                position: "relative",
                borderRadius: "var(--radius-lg)",
                overflow: "hidden",
                boxShadow: "0 20px 50px rgba(0, 0, 0, 0.45)",
                border: "2px solid var(--border-color)",
              }}
            >
              <img
                src={heroImg}
                alt="AgriAI Smart Agriculture"
                style={{
                  width: "100%",
                  height: "100%",
                  maxHeight: "440px",
                  objectFit: "cover",
                  display: "block",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(180deg, transparent 50%, rgba(6, 21, 16, 0.85) 100%)",
                }}
              />

              <div
                style={{
                  position: "absolute",
                  bottom: "20px",
                  left: "20px",
                  right: "20px",
                  background: "rgba(15, 41, 32, 0.85)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid rgba(16, 185, 129, 0.3)",
                  padding: "16px",
                  borderRadius: "var(--radius-md)",
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  textAlign: "left",
                }}
              >
                <img
                  src={logoImg}
                  alt="AgriAI Logo"
                  style={{
                    width: "42px",
                    height: "42px",
                    objectFit: "contain",
                    filter: "drop-shadow(0 4px 10px rgba(16, 185, 129, 0.3))",
                    flexShrink: 0,
                  }}
                />
                <div>
                  <p
                    style={{
                      fontSize: "15px",
                      fontWeight: 700,
                      color: "#ffffff",
                    }}
                  >
                    {t(
                      "landing.hero_banner_title",
                      "AgriAI Precision Platform",
                    )}
                  </p>
                  <p
                    style={{ fontSize: "12.5px", color: "var(--primary-400)" }}
                  >
                    {t(
                      "landing.hero_banner_sub",
                      "Real-Time Field Intelligence & Advisory",
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div style={{ textAlign: "left", marginBottom: "28px" }}>
            <h2
              style={{ fontSize: "28px", fontWeight: 800, marginBottom: "8px" }}
            >
              {t(
                "landing.highlights_title",
                "Platform Details & Core Intelligence",
              )}
            </h2>
            <p style={{ color: "var(--text-muted)", fontSize: "16px" }}>
              {t(
                "landing.highlights_sub",
                "Explore how artificial intelligence optimizes every phase of agricultural decision making.",
              )}
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "24px",
            }}
          >
            {highlights.map((h, idx) => {
              const Icon = h.icon;
              return (
                <div
                  key={idx}
                  className="bg-bg-card border border-border-theme shadow-[var(--shadow-md)] backdrop-blur-xl rounded-sm sm:rounded-md p-3 sm:p-5 md:p-7 transition-all duration-250 ease-out hover:border-primary-400"
                  style={{
                    textAlign: "left",
                    padding: "28px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginBottom: "16px",
                      }}
                    >
                      <div
                        style={{
                          width: "44px",
                          height: "44px",
                          borderRadius: "var(--radius-sm)",
                          background: "rgba(16, 185, 129, 0.12)",
                          border: "1px solid rgba(16, 185, 129, 0.2)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "var(--primary-500)",
                        }}
                      >
                        <Icon size={22} />
                      </div>
                      <span
                        style={{
                          fontSize: "11.5px",
                          fontWeight: 700,
                          padding: "3px 8px",
                          borderRadius: "var(--radius-full)",
                          background: "var(--bg-input)",
                          border: "1px solid var(--border-color)",
                          color: "var(--primary-400)",
                        }}
                      >
                        {h.badge}
                      </span>
                    </div>

                    <h3
                      style={{
                        fontSize: "19px",
                        fontWeight: 700,
                        marginBottom: "8px",
                      }}
                    >
                      {h.title}
                    </h3>
                    <p
                      style={{
                        fontSize: "14px",
                        color: "var(--text-muted)",
                        lineHeight: 1.55,
                      }}
                    >
                      {h.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section id="how-it-works" style={{ textAlign: "center" }}>
          <div style={{ maxWidth: "600px", margin: "0 auto 36px" }}>
            <div className="inline-flex items-center gap-2 bg-primary-500/12 text-primary-500 text-[11.5px] md:text-[13px] font-semibold px-2.5 py-1 md:px-3.5 md:py-1.5 rounded-full mb-3 border border-primary-500/20" style={{ margin: "0 auto 12px" }}>
              <ShieldCheck size={14} />
              <span>
                {t("landing.workflow_badge", "Simple 3-Step Process")}
              </span>
            </div>
            <h2
              style={{ fontSize: "32px", fontWeight: 800, marginBottom: "8px" }}
            >
              {t("landing.workflow_title", "How AgriAI Works")}
            </h2>
            <p style={{ color: "var(--text-muted)", fontSize: "16px" }}>
              {t(
                "landing.workflow_sub",
                "From diagnosis to harvest predictions, get actionable agricultural guidance in seconds.",
              )}
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "24px",
            }}
          >
            {steps.map((s, idx) => {
              const Icon = s.icon;
              return (
                <div
                  key={idx}
                  className="bg-bg-card border border-border-theme shadow-[var(--shadow-md)] backdrop-blur-xl rounded-sm sm:rounded-md p-3 sm:p-5 md:p-7 transition-all duration-250 ease-out hover:border-primary-400"
                  style={{
                    textAlign: "left",
                    padding: "32px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginBottom: "20px",
                      }}
                    >
                      <div
                        style={{
                          width: "44px",
                          height: "44px",
                          borderRadius: "var(--radius-sm)",
                          background: "rgba(16, 185, 129, 0.12)",
                          color: "var(--primary-500)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Icon size={22} />
                      </div>
                      <span
                        style={{
                          fontSize: "24px",
                          fontWeight: 800,
                          color: "var(--primary-500)",
                          opacity: 0.5,
                        }}
                      >
                        {s.step}
                      </span>
                    </div>

                    <h3
                      style={{
                        fontSize: "20px",
                        fontWeight: 700,
                        marginBottom: "8px",
                      }}
                    >
                      {s.title}
                    </h3>
                    <p
                      style={{
                        fontSize: "14px",
                        color: "var(--text-muted)",
                        lineHeight: 1.6,
                      }}
                    >
                      {s.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section
          className="bg-bg-card border border-border-theme shadow-[var(--shadow-md)] backdrop-blur-xl rounded-sm sm:rounded-md transition-all duration-250 ease-out hover:border-primary-400 !bg-[image:var(--hero-bg)] !border-[var(--hero-border)] p-4 md:p-9"
          style={{
            padding: "48px 32px",
            textAlign: "center",
            border: "1px solid var(--primary-500)",
          }}
        >
          <div style={{ maxWidth: "600px", margin: "0 auto" }}>
            <Award
              size={36}
              style={{ color: "var(--primary-500)", marginBottom: "16px" }}
            />
            <h2
              style={{
                fontSize: "32px",
                fontWeight: 800,
                marginBottom: "12px",
              }}
            >
              {t(
                "landing.cta_heading",
                "Ready to Transform Your Harvest Yields?",
              )}
            </h2>
            <p
              style={{
                fontSize: "16px",
                color: "var(--text-muted)",
                marginBottom: "28px",
              }}
            >
              {t(
                "landing.cta_desc",
                "Join thousands of farmers using artificial intelligence to optimize field health and decision making.",
              )}
            </p>

            <button
              onClick={handleGetStarted}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-br from-primary-600 to-primary-500 text-white font-heading font-bold text-[15px] border-0 rounded-sm cursor-pointer shadow-[0_4px_14px_rgba(16,185,129,0.3)] transition-all duration-250 ease-out w-full no-underline relative overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(16,185,129,0.45)] hover:from-primary-500 hover:to-primary-400 active:translate-y-0 active:scale-[0.98] active:shadow-[0_2px_8px_rgba(16,185,129,0.3)] disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none max-md:min-h-[44px]"
              style={{
                width: "auto",
                padding: "14px 36px",
                fontSize: "16px",
                margin: "0 auto",
                cursor: "pointer",
                border: "none",
              }}
            >
              <span>{t("landing.cta_btn", "Get Started Free Now")}</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </section>

        <footer className="w-full mt-4 bg-bg-card dark:bg-[rgba(11,26,20,0.75)] backdrop-blur-xl border border-border-theme dark:border-[rgba(52,211,153,0.16)] rounded-xl shadow-[0_16px_40px_-12px_rgba(0,0,0,0.08)] dark:shadow-[0_20px_48px_-12px_rgba(0,0,0,0.4)] overflow-visible relative transition-all duration-300">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[70%] h-[180px] bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.12)_0%,transparent_70%)] pointer-events-none z-0" />

          <div className="relative z-10 p-[28px_20px_24px] sm:p-[36px_32px_28px] lg:p-[36px_44px_28px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-7 sm:gap-[36px_28px] lg:gap-8 text-left items-start">
            <div className="flex flex-col sm:col-span-2 lg:col-span-1 sm:pb-2 lg:pb-0">
              <Link to="/" className="inline-flex items-center gap-2.5 no-underline mb-2.5 md:mb-3.5 w-fit" onClick={scrollToTop}>
                <img
                  src={logoImg}
                  alt="AgriAI Logo"
                  className="w-9 h-9 object-contain shrink-0 drop-shadow-[0_4px_10px_rgba(16,185,129,0.25)]"
                />
                <span className="font-heading font-extrabold text-[20px] md:text-[22px] tracking-[-0.5px] text-text-main">
                  Agri<span className="text-primary-500">AI</span>
                </span>
              </Link>

              <p className="text-[13px] md:text-[13.5px] text-text-muted leading-[1.55] md:leading-[1.6] max-w-full lg:max-w-[320px] mb-4 lg:mb-0 text-pretty">
                {t(
                  "footer.desc",
                  "Next-generation precision agriculture platform combining deep learning crop diagnostics, yield prediction, and multilingual AI advisory.",
                )}
              </p>

              <div className="mt-5">
                <h4 className="font-heading text-[11px] sm:text-[11.5px] md:text-[12px] font-bold uppercase tracking-[0.08em] text-text-main mb-3 flex items-center gap-[7px]">
                  <Share2 size={15} className="text-primary-500 shrink-0" />
                  <span>{t("footer.connect_with_us", "Connect with Us")}</span>
                </h4>
                <div className="flex items-center gap-[18px] md:gap-3">
                  <a
                    href=""
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center w-9 h-9 text-text-muted no-underline bg-bg-input border border-border-theme p-0 rounded-sm transition-all duration-200 cursor-pointer hover:text-primary-500 hover:border-primary-500/40 hover:bg-primary-500/8 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(16,185,129,0.18)]"
                    title="AgriAI on GitHub"
                    aria-label="AgriAI on GitHub"
                    onClick={handleEmptyLink}
                  >
                    <svg
                      width="17"
                      height="17"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                    </svg>
                  </a>

                  <a
                    href=""
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center w-9 h-9 text-text-muted no-underline bg-bg-input border border-border-theme p-0 rounded-sm transition-all duration-200 cursor-pointer hover:text-primary-500 hover:border-primary-500/40 hover:bg-primary-500/8 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(16,185,129,0.18)]"
                    title="AgriAI on X / Twitter"
                    aria-label="AgriAI on X"
                    onClick={handleEmptyLink}
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>

                  <a
                    href=""
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center w-9 h-9 text-text-muted no-underline bg-bg-input border border-border-theme p-0 rounded-sm transition-all duration-200 cursor-pointer hover:text-primary-500 hover:border-primary-500/40 hover:bg-primary-500/8 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(16,185,129,0.18)]"
                    title="AgriAI on LinkedIn"
                    aria-label="AgriAI on LinkedIn"
                    onClick={handleEmptyLink}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect x="2" y="9" width="4" height="12" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col">
              <h4 className="font-heading text-[11px] sm:text-[11.5px] md:text-[12px] font-bold uppercase tracking-[0.08em] text-text-main mb-2.5 sm:mb-3.5 md:mb-4 flex items-center gap-[7px]">
                <Compass size={15} className="text-primary-500 shrink-0" />
                <span>{t("footer.nav_title", "Navigation")}</span>
              </h4>
              <ul className="list-none p-0 m-0 flex flex-col gap-2.5 md:gap-3">
                <li>
                  <Link to="/" onClick={scrollToTop} className="text-text-muted no-underline text-[12.5px] sm:text-[13px] md:text-[13.5px] font-medium inline-block py-0.5 transition-all duration-200 hover:text-primary-500 hover:translate-x-[3px]">
                    {t("footer.home", "Home")}
                  </Link>
                </li>
                <li>
                  <Link to="/dashboard" onClick={scrollToTop} className="text-text-muted no-underline text-[12.5px] sm:text-[13px] md:text-[13.5px] font-medium inline-block py-0.5 transition-all duration-200 hover:text-primary-500 hover:translate-x-[3px]">
                    {t("footer.tools_dashboard", "Tools Dashboard")}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="flex flex-col">
              <h4 className="font-heading text-[11px] sm:text-[11.5px] md:text-[12px] font-bold uppercase tracking-[0.08em] text-text-main mb-2.5 sm:mb-3.5 md:mb-4 flex items-center gap-[7px]">
                <Info size={15} className="text-primary-500 shrink-0" />
                <span>{t("footer.about_title", "About")}</span>
              </h4>
              <ul className="list-none p-0 m-0 flex flex-col gap-2.5 md:gap-3">
                <li>
                  <button onClick={() => setActiveModal("data")} className="text-text-muted no-underline text-[12.5px] sm:text-[13px] md:text-[13.5px] font-medium inline-block bg-transparent border-0 py-0.5 cursor-pointer font-sans text-left transition-all duration-200 hover:text-primary-500 hover:translate-x-[3px]">
                    {t("footer.about_agriai", "About AgriAI")}
                  </button>
                </li>
                <li>
                  <button onClick={scrollToHowItWorks} className="text-text-muted no-underline text-[12.5px] sm:text-[13px] md:text-[13.5px] font-medium inline-block bg-transparent border-0 py-0.5 cursor-pointer font-sans text-left transition-all duration-200 hover:text-primary-500 hover:translate-x-[3px]">
                    {t("footer.how_it_works", "How It Works")}
                  </button>
                </li>
              </ul>
            </div>

            <div className="flex flex-col">
              <h4 className="font-heading text-[11px] sm:text-[11.5px] md:text-[12px] font-bold uppercase tracking-[0.08em] text-text-main mb-2.5 sm:mb-3.5 md:mb-4 flex items-center gap-[7px]">
                <Mail size={15} className="text-primary-500 shrink-0" />
                <span>{t("footer.contact_title", "Contact")}</span>
              </h4>
              <ul className="list-none p-0 m-0 flex flex-col gap-2.5 md:gap-3">
                <li>
                  <a href="" onClick={handleEmptyLink} className="text-text-muted no-underline text-[12.5px] sm:text-[13px] md:text-[13.5px] font-medium inline-block py-0.5 transition-all duration-200 hover:text-primary-500 hover:translate-x-[3px]">
                    {t("footer.contact_us", "Contact Us")}
                  </a>
                </li>
                <li>
                  <a href="" onClick={handleEmptyLink} className="text-text-muted no-underline text-[12.5px] sm:text-[13px] md:text-[13.5px] font-medium inline-block py-0.5 transition-all duration-200 hover:text-primary-500 hover:translate-x-[3px]">
                    {t("footer.feedback_issues", "Feedback & Issues")}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="relative z-10 p-[16px_16px_20px] sm:p-[20px_24px] lg:p-[16px_40px] flex flex-col lg:flex-row items-center justify-between gap-3.5 lg:gap-[18px] border-t border-border-theme bg-black/[0.015] dark:bg-black/20 text-[12.5px] text-text-light flex-wrap rounded-b-xl">
            <div className="flex items-center justify-center lg:justify-start gap-1.5 md:gap-2 text-center lg:text-left font-medium text-text-muted text-[11px] md:text-[12.5px] whitespace-normal lg:whitespace-nowrap leading-snug order-1 lg:order-none">
              <span>
                &copy; {new Date().getFullYear()}{" "}
                {t(
                  "footer.copyright",
                  "AgriAI Platform Inc. All rights reserved.",
                )}
              </span>
            </div>

            <div className="flex items-center justify-center gap-4 flex-wrap w-full lg:w-auto order-2 lg:order-none">
              <div className="flex flex-row flex-wrap items-center justify-center gap-[4px_8px] sm:gap-[6px_12px] md:gap-2.5">
                <button onClick={() => setActiveModal("privacy")} className="bg-transparent border-0 p-[2px_4px] text-text-muted text-[11px] sm:text-[11.5px] md:text-[12px] font-sans font-medium cursor-pointer rounded-sm transition-colors duration-200 hover:text-primary-500">
                  {t("footer.privacy_policy", "Privacy Policy")}
                </button>
                <span className="text-text-light opacity-35 text-[10px]">&bull;</span>
                <button onClick={() => setActiveModal("terms")} className="bg-transparent border-0 p-[2px_4px] text-text-muted text-[11px] sm:text-[11.5px] md:text-[12px] font-sans font-medium cursor-pointer rounded-sm transition-colors duration-200 hover:text-primary-500">
                  {t("footer.terms_of_service", "Terms of Service")}
                </button>
                <span className="text-text-light opacity-35 text-[10px]">&bull;</span>
                <button onClick={() => setActiveModal("data")} className="bg-transparent border-0 p-[2px_4px] text-text-muted text-[11px] sm:text-[11.5px] md:text-[12px] font-sans font-medium cursor-pointer rounded-sm transition-colors duration-200 hover:text-primary-500">
                  {t("footer.documentation", "Documentation")}
                </button>
              </div>
            </div>
          </div>
        </footer>
      </div>

      <button
        type="button"
        onClick={scrollToTop}
        className={`fixed bottom-4 sm:bottom-5 md:bottom-7 right-3.5 sm:right-[18px] md:right-7 w-[38px] h-[38px] sm:w-10 sm:h-10 md:w-[42px] md:h-[42px] rounded-full bg-gradient-to-br from-primary-600 to-primary-500 text-white border border-white/30 dark:border-primary-400/30 shadow-[0_8px_24px_rgba(16,185,129,0.35)] dark:shadow-[0_8px_24px_rgba(16,185,129,0.25)] flex items-center justify-center cursor-pointer z-[99] transition-all duration-250 ease-out hover:-translate-y-[3px] hover:scale-[1.06] hover:shadow-[0_10px_28px_rgba(16,185,129,0.5)] hover:from-primary-500 hover:to-primary-400 active:translate-y-0 active:scale-95 ${
          showScrollTop
            ? "opacity-100 visible translate-y-0 scale-100"
            : "opacity-0 invisible translate-y-4 scale-85"
        }`}
        aria-label="Back to top"
        title="Back to top"
      >
        <ArrowUp size={18} />
      </button>

      {activeModal && (
        <div
          className="fixed inset-0 bg-black/65 backdrop-blur-sm z-[1000] flex items-center justify-center p-5 animate-modal-fade"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="bg-bg-card border border-border-theme rounded-md shadow-[var(--shadow-lg)] max-w-[600px] w-full max-h-[85vh] flex flex-col overflow-hidden animate-modal-scale text-left"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <div className="p-[18px_22px] border-b border-border-theme flex items-center justify-between">
              <h3 className="font-heading text-[19px] font-bold text-text-main flex items-center gap-2.5">
                {activeModal === "privacy" && (
                  <>
                    <Lock size={20} />
                    <span>{t("footer.privacy_policy", "Privacy Policy")}</span>
                  </>
                )}
                {activeModal === "terms" && (
                  <>
                    <FileText size={20} />
                    <span>
                      {t("footer.terms_of_service", "Terms of Service")}
                    </span>
                  </>
                )}
                {activeModal === "security" && (
                  <>
                    <Lock size={20} />
                    <span>{t("footer.security", "Security")}</span>
                  </>
                )}
                {activeModal === "data" && (
                  <>
                    <FileText size={20} />
                    <span>{t("footer.about_agriai", "About AgriAI")}</span>
                  </>
                )}
              </h3>
              <button
                className="bg-bg-input border border-border-theme text-text-muted w-8 h-8 rounded-sm flex items-center justify-center cursor-pointer transition-all duration-200 hover:text-text-main hover:border-primary-500"
                onClick={() => setActiveModal(null)}
                aria-label="Close dialog"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-[22px] overflow-y-auto text-[14px] text-text-muted leading-[1.6] flex flex-col gap-3.5 [&_h4]:text-[15px] [&_h4]:font-bold [&_h4]:text-text-main [&_h4]:mt-1.5">
              {activeModal === "privacy" && (
                <>
                  <p>
                    At AgriAI, we believe farmers own their farm data. We are
                    committed to transparency, data minimization, and
                    industry-grade security protocols.
                  </p>
                  <h4>1. Information We Collect</h4>
                  <p>
                    We collect crop leaf images, meteorological coordinates, and
                    soil NPK values strictly to execute real-time machine
                    learning inference and provide tailored agricultural
                    recommendations.
                  </p>
                  <h4>2. Zero Commercial Data Reselling</h4>
                  <p>
                    AgriAI never sells, rents, or commercializes personal farmer
                    identities or specific field yields to third-party
                    advertisers or speculative trading commodities.
                  </p>
                  <h4>3. Data Retention &amp; Erasure</h4>
                  <p>
                    You can request complete deletion of your account, diagnosis
                    history, and uploaded photographs at any time from the
                    account settings.
                  </p>
                </>
              )}

              {activeModal === "terms" && (
                <>
                  <p>
                    By using AgriAI, agree to these Terms of Service designed to
                    foster safe, informed, and responsible artificial
                    intelligence usage in agriculture.
                  </p>
                  <h4>1. AI Advisory Scope</h4>
                  <p>
                    AgriAI models provide diagnostic estimations and management
                    suggestions based on computer vision and regression
                    benchmarks. They serve as supportive tools alongside
                    standard agronomic practices.
                  </p>
                  <h4>2. Responsible Input Submission</h4>
                  <p>
                    Users agree to upload genuine botanical photographs and
                    accurate field parameters to ensure high-fidelity diagnostic
                    performance.
                  </p>
                  <h4>3. Free Platform Guarantee</h4>
                  <p>
                    Core diagnostics (disease scanner, yield estimates, weather
                    advisory, and multilingual chat) remain accessible to
                    independent smallholder farmers worldwide.
                  </p>
                </>
              )}

              {activeModal === "security" && (
                <>
                  <p>
                    AgriAI is built with a modern React frontend and a Python
                    Flask backend, designed for fast inference and reliable
                    agricultural recommendations.
                  </p>
                  <h4>Machine Learning Models</h4>
                  <p>
                    Our plant disease detector utilizes Convolutional Neural
                    Networks (CNNs) trained on verified crop leaf datasets for
                    accurate pathogen identification.
                  </p>
                  <h4>Backend &amp; Data Security</h4>
                  <p>
                    All requests between the frontend interface and backend APIs
                    are processed securely with input sanitization and safe file
                    handling.
                  </p>
                  <h4>Weather Telemetry</h4>
                  <p>
                    Real-time meteorological forecasts are synchronized with
                    reliable Open-Meteo APIs to deliver timely field updates.
                  </p>
                </>
              )}

              {activeModal === "data" && (
                <>
                  <p>
                    AgriAI is an open-access precision agriculture platform
                    designed to assist farmers with AI-driven diagnostics,
                    weather forecasting, and crop advisory tools.
                  </p>
                  <h4>1. Disease Detection</h4>
                  <p>
                    Upload leaf photos to identify plant pathologies with
                    instant organic and chemical treatment recommendations.
                  </p>
                  <h4>2. Yield &amp; Weather Advisory</h4>
                  <p>
                    Estimate harvest yields per hectare and receive live weather
                    insights tailored for pesticide spraying and irrigation.
                  </p>
                  <h4>3. Multilingual Support</h4>
                  <p>
                    Ask questions in English, Hindi, or Bengali to get instant
                    smart agronomy assistance anytime.
                  </p>
                </>
              )}
            </div>

            <div className="p-[14px_22px] border-t border-border-theme flex justify-end">
              <button
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-br from-primary-600 to-primary-500 text-white font-heading font-bold text-[15px] border-0 rounded-sm cursor-pointer shadow-[0_4px_14px_rgba(16,185,129,0.3)] transition-all duration-250 ease-out w-full no-underline relative overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(16,185,129,0.45)] hover:from-primary-500 hover:to-primary-400 active:translate-y-0 active:scale-[0.98] active:shadow-[0_2px_8px_rgba(16,185,129,0.3)] disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none max-md:min-h-[44px]"
                onClick={() => setActiveModal(null)}
              >
                <Check size={16} />
                <span>{t("footer.got_it", "Got It")}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
