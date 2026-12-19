import { useState, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { api } from "../api/client";
import {
  Bot,
  User,
  Send,
  Sparkles,
  RefreshCw,
  MessageSquare,
  Trash2,
  Sprout,
  ShieldAlert,
  Thermometer,
  Bug,
} from "lucide-react";

const sessionId = crypto.randomUUID();

export default function Chatbot() {
  const { t, i18n } = useTranslation();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  const langMap = {
    en: "English",
    hi: "Hindi",
    bn: "Bengali",
  };

  const currentLangCode = (i18n.resolvedLanguage || i18n.language || "en").split("-")[0];
  const activeLanguage = langMap[currentLangCode] || "English";

  const promptSuggestions = [
    {
      id: "fertilizer",
      icon: Sprout,
      text: t("chatbot.chips.fertilizer", "What fertilizer is best for wheat in acidic soil?"),
    },
    {
      id: "disease",
      icon: ShieldAlert,
      text: t("chatbot.chips.disease", "How can I prevent early blight in potatoes?"),
    },
    {
      id: "temperature",
      icon: Thermometer,
      text: t("chatbot.chips.temperature", "What is the ideal sowing temperature for maize?"),
    },
    {
      id: "pest",
      icon: Bug,
      text: t("chatbot.chips.pest", "How to manage whitefly infestation on tomato crops?"),
    },
  ];

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const clearChat = () => {
    setMessages([]);
    setInput("");
  };

  const sendMessage = async (textToSend) => {
    const messageText = textToSend || input;
    if (!messageText.trim() || loading) return;

    setMessages((prev) => [...prev, { role: "user", text: messageText }]);
    if (!textToSend) setInput("");
    setLoading(true);

    try {
      const data = await api.sendChatMessage(
        messageText,
        sessionId,
        activeLanguage,
      );
      if (data.error) throw new Error(data.error);
      setMessages((prev) => [...prev, { role: "bot", text: data.reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: t(
            "chatbot.error",
            "Sorry, I ran into an issue processing your request. Please try again."
          ),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "860px", margin: "0 auto" }}>
      <div className="mb-4 sm:mb-5 md:mb-8 text-left">
        <div className="inline-flex items-center gap-2 bg-primary-500/12 text-primary-500 text-[11.5px] md:text-[13px] font-semibold px-2.5 py-1 md:px-3.5 md:py-1.5 rounded-full mb-3 border border-primary-500/20">
          <Bot size={14} />
          <span>{t("chatbot.badge", "AgriAI Expert Assistant")}</span>
        </div>
        <h1 className="text-[clamp(20px,6vw,24px)] sm:text-[26px] md:text-[32px] font-extrabold mb-2 text-text-main">{t("chatbot.title", "Farmer Assistant")}</h1>
        <p className="text-text-muted text-[13px] sm:text-[14px] md:text-[16px]">
          {t(
            "chatbot.subtitle",
            "Ask any question regarding crop diseases, fertilizers, weather protection, or market decisions in your language."
          )}
        </p>
      </div>

      <div
        className="bg-bg-card border border-border-theme shadow-[var(--shadow-md)] backdrop-blur-xl rounded-sm sm:rounded-md p-3 sm:p-5 md:p-7 transition-all duration-250 ease-out hover:border-primary-400"
        style={{
          padding: "0",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          height: "min(640px, calc(100vh - 200px))",
          minHeight: "440px",
        }}
      >
        <div
          style={{
            padding: "12px 18px",
            borderBottom: "1px solid var(--border-color)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: "var(--bg-card)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "var(--primary-500)",
                display: "inline-block",
                boxShadow: "0 0 8px var(--primary-500)",
              }}
            />
            <span style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-main)" }}>
              {t("chatbot.badge", "AgriAI Expert Assistant")} ({activeLanguage})
            </span>
          </div>

          {messages.length > 0 && (
            <button
              onClick={clearChat}
              style={{
                background: "transparent",
                border: "1px solid var(--border-color)",
                borderRadius: "var(--radius-sm)",
                padding: "4px 10px",
                fontSize: "12px",
                color: "var(--text-muted)",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "5px",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "var(--accent-red, #ef4444)";
                e.currentTarget.style.borderColor = "var(--accent-red, #ef4444)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "var(--text-muted)";
                e.currentTarget.style.borderColor = "var(--border-color)";
              }}
              title={t("chatbot.clear", "Clear Chat")}
            >
              <Trash2 size={12} />
              <span>{t("chatbot.clear", "Clear Chat")}</span>
            </button>
          )}
        </div>

        <div
          style={{
            flex: 1,
            padding: "20px 16px",
            overflowY: "auto",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            background: "var(--bg-app)",
          }}
        >
          {messages.length === 0 && (
            <div style={{ margin: "auto", textAlign: "center", maxWidth: "520px" }}>
              <div
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "50%",
                  background: "rgba(16, 185, 129, 0.15)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 16px",
                  color: "var(--primary-500)",
                }}
              >
                <Sparkles size={32} />
              </div>
              <h3 style={{ fontSize: "20px", marginBottom: "8px", color: "var(--text-main)" }}>
                {t("chatbot.welcome_title", "Welcome to AgriAI Assistant")}
              </h3>
              <p style={{ fontSize: "14px", color: "var(--text-muted)", marginBottom: "24px", lineHeight: 1.5 }}>
                {t(
                  "chatbot.welcome_subtitle",
                  "Select a suggested topic below or type your question in the box to get started."
                )}
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "center" }}>
                {promptSuggestions.map((item) => {
                  const IconComp = item.icon || MessageSquare;
                  return (
                    <button
                      key={item.id}
                      onClick={() => sendMessage(item.text)}
                      style={{
                        background: "var(--bg-input)",
                        border: "1px solid var(--border-color)",
                        borderRadius: "var(--radius-full)",
                        padding: "9px 16px",
                        fontSize: "13px",
                        color: "var(--text-main)",
                        cursor: "pointer",
                        textAlign: "left",
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        transition: "all 0.2s ease",
                        boxShadow: "var(--shadow-xs)",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = "var(--primary-500)";
                        e.currentTarget.style.transform = "translateY(-1px)";
                        e.currentTarget.style.boxShadow = "var(--shadow-sm)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = "var(--border-color)";
                        e.currentTarget.style.transform = "none";
                        e.currentTarget.style.boxShadow = "var(--shadow-xs)";
                      }}
                    >
                      <IconComp size={14} style={{ color: "var(--primary-500)", flexShrink: 0 }} />
                      <span>{item.text}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {messages.map((m, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                gap: "12px",
                justifyContent: m.role === "user" ? "flex-end" : "flex-start",
                alignItems: "flex-start",
              }}
            >
              {m.role === "bot" && (
                <div
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    background: "var(--primary-600)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#ffffff",
                    flexShrink: 0,
                  }}
                >
                  <Bot size={20} />
                </div>
              )}

              <div
                style={{
                  maxWidth: "85%",
                  padding: "14px 18px",
                  borderRadius: m.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                  background:
                    m.role === "user"
                      ? "linear-gradient(135deg, var(--primary-600) 0%, var(--primary-500) 100%)"
                      : "var(--bg-input)",
                  color: m.role === "user" ? "#ffffff" : "var(--text-main)",
                  border: m.role === "user" ? "none" : "1px solid var(--border-color)",
                  boxShadow: "var(--shadow-sm)",
                  fontSize: "14.5px",
                  lineHeight: 1.6,
                }}
              >
                {m.role === "user" ? (
                  <div style={{ whiteSpace: "pre-wrap" }}>{m.text}</div>
                ) : (
                  <div className="text-[14.5px] leading-[1.65] text-text-main break-words">
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      components={{
                        h1: (props) => <h1 className="text-primary-600 dark:text-primary-400 font-heading font-bold text-[18px] mt-3.5 mb-1.5 leading-[1.3]" {...props} />,
                        h2: (props) => <h2 className="text-primary-600 dark:text-primary-400 font-heading font-bold text-[16px] mt-3.5 mb-1.5 leading-[1.3]" {...props} />,
                        h3: (props) => <h3 className="text-primary-600 dark:text-primary-400 font-heading font-bold text-[15px] mt-3.5 mb-1.5 leading-[1.3]" {...props} />,
                        h4: (props) => <h4 className="text-primary-600 dark:text-primary-400 font-heading font-bold text-[14px] mt-3.5 mb-1.5 leading-[1.3]" {...props} />,
                        p: (props) => <p className="my-1.5" {...props} />,
                        ul: (props) => <ul className="my-2 pl-5 list-disc" {...props} />,
                        ol: (props) => <ol className="my-2 pl-5 list-decimal" {...props} />,
                        li: (props) => <li className="mb-1" {...props} />,
                        strong: (props) => <strong className="font-bold text-primary-600 dark:text-primary-400" {...props} />,
                        table: (props) => (
                          <div className="overflow-x-auto my-3 rounded-sm border border-border-theme max-w-full">
                            <table className="w-full min-w-[520px] border-collapse m-0 text-[13.5px] bg-bg-card" {...props} />
                          </div>
                        ),
                        th: (props) => <th className="bg-primary-500/12 text-text-main font-semibold px-3.5 py-2.5 text-left border-b-[1.5px] border-border-theme whitespace-nowrap first:min-w-[130px]" {...props} />,
                        td: (props) => <td className="px-3.5 py-2.5 border-b border-border-theme text-text-main align-top leading-[1.55] first:min-w-[130px] first:font-semibold" {...props} />,
                        tr: (props) => <tr className="even:bg-primary-500/[0.03] last:[&_td]:border-b-0" {...props} />,
                        blockquote: (props) => <blockquote className="border-l-[3px] border-primary-500 my-2.5 px-3 py-1.5 bg-primary-500/[0.06] rounded-r-sm" {...props} />,
                        code: (props) => <code className="bg-black/8 dark:bg-white/10 px-1.5 py-0.5 rounded-[4px] text-[13px]" {...props} />,
                      }}
                    >
                      {typeof m.text === "string"
                        ? m.text
                            .replace(/<br\s*\/?>/gi, "\n\n")
                            .replace(/&nbsp;/gi, " ")
                        : m.text}
                    </ReactMarkdown>
                  </div>
                )}
              </div>

              {m.role === "user" && (
                <div
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    background: "rgba(16, 185, 129, 0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--primary-400)",
                    flexShrink: 0,
                  }}
                >
                  <User size={20} />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  background: "var(--primary-600)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#ffffff",
                }}
              >
                <Bot size={20} />
              </div>
              <div
                style={{
                  padding: "12px 18px",
                  borderRadius: "18px 18px 18px 4px",
                  background: "var(--bg-input)",
                  border: "1px solid var(--border-color)",
                  fontSize: "14px",
                  color: "var(--text-muted)",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <RefreshCw size={16} className="animate-spin" />
                <span>{t("chatbot.thinking", "AgriAI is thinking...")}</span>
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {messages.length > 0 && (
          <div
            style={{
              padding: "8px 16px",
              background: "var(--bg-card)",
              borderTop: "1px solid var(--border-color)",
              display: "flex",
              gap: "8px",
              overflowX: "auto",
              whiteSpace: "nowrap",
              scrollbarWidth: "none",
            }}
          >
            {promptSuggestions.map((item) => {
              const IconComp = item.icon || MessageSquare;
              return (
                <button
                  key={item.id}
                  onClick={() => sendMessage(item.text)}
                  disabled={loading}
                  style={{
                    background: "var(--bg-input)",
                    border: "1px solid var(--border-color)",
                    borderRadius: "var(--radius-full)",
                    padding: "5px 12px",
                    fontSize: "12px",
                    color: "var(--text-muted)",
                    cursor: loading ? "not-allowed" : "pointer",
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "center",
                    gap: "5px",
                    transition: "all 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    if (!loading) {
                      e.currentTarget.style.color = "var(--text-main)";
                      e.currentTarget.style.borderColor = "var(--primary-500)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "var(--text-muted)";
                    e.currentTarget.style.borderColor = "var(--border-color)";
                  }}
                >
                  <IconComp size={12} style={{ color: "var(--primary-500)" }} />
                  <span>{item.text}</span>
                </button>
              );
            })}
          </div>
        )}

        <div
          style={{
            padding: "14px 16px",
            background: "var(--bg-card)",
            borderTop: "1px solid var(--border-color)",
            display: "flex",
            gap: "10px",
            alignItems: "center",
            width: "100%",
          }}
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder={t(
              "chatbot.placeholder",
              "Ask anything about farming, crops, fertilizer, pest control..."
            )}
            style={{
              flex: "1 1 0%",
              minWidth: "0",
              padding: "12px 16px",
              background: "var(--bg-input)",
              border: "1.5px solid var(--border-color)",
              borderRadius: "var(--radius-full)",
              color: "var(--text-main)",
              fontSize: "14.5px",
              outline: "none",
            }}
          />
          <button
            onClick={() => sendMessage()}
            disabled={loading || !input.trim()}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-br from-primary-600 to-primary-500 text-white font-heading font-bold text-[15px] border-0 rounded-sm cursor-pointer shadow-[0_4px_14px_rgba(16,185,129,0.3)] transition-all duration-250 ease-out w-full no-underline relative overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(16,185,129,0.45)] hover:from-primary-500 hover:to-primary-400 active:translate-y-0 active:scale-[0.98] active:shadow-[0_2px_8px_rgba(16,185,129,0.3)] disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none max-md:min-h-[44px] !w-12 !min-w-12 !h-12 !min-h-12 !p-0 !rounded-full !shrink-0"
            aria-label={t("chatbot.send", "Send message")}
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "50%",
              padding: "0",
              flexShrink: 0,
            }}
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
