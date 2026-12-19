import { useState, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Globe, ChevronDown, Check } from "lucide-react";

const LANGUAGES = [
  { code: "en", label: "English", nativeName: "English" },
  { code: "hi", label: "Hindi", nativeName: "हिन्दी" },
  { code: "bn", label: "Bengali", nativeName: "বাংলা" },
];

export default function LanguageSwitcher({ direction = "down" }) {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const currentCode = (i18n.resolvedLanguage || i18n.language || "en").split("-")[0];
  const currentLang = LANGUAGES.find((l) => l.code === currentCode) || LANGUAGES[0];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, []);

  const handleSelect = (code) => {
    i18n.changeLanguage(code);
    setIsOpen(false);
  };

  return (
    <div className="relative inline-block select-none" ref={dropdownRef}>
      <button
        type="button"
        className={`inline-flex items-center justify-center md:justify-start gap-0 md:gap-[7px] w-9 h-9 md:w-auto md:h-auto p-0 md:px-3 md:py-1.5 bg-bg-input border rounded-sm text-text-main font-sans text-[13.5px] font-semibold cursor-pointer outline-none transition-all duration-200 shadow-[0_1px_3px_rgba(0,0,0,0.05)] hover:border-primary-500 hover:bg-primary-500/8 hover:shadow-[0_0_0_3px_rgba(16,185,129,0.12)] ${
          isOpen
            ? "border-primary-500 bg-primary-500/8 shadow-[0_0_0_3px_rgba(16,185,129,0.12)]"
            : "border-border-theme"
        }`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        title="Select Language"
        aria-label="Select Language"
      >
        <Globe size={18} className="text-primary-500 shrink-0" />
        <span className="hidden md:inline tracking-[-0.2px]">{currentLang.nativeName}</span>
        <ChevronDown
          size={14}
          className={`hidden md:inline text-text-muted transition-transform duration-250 shrink-0 ${
            isOpen ? "rotate-180 text-primary-500" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div
          role="listbox"
          className={`absolute right-0 min-w-[155px] bg-bg-card dark:bg-[rgba(10,28,22,0.95)] backdrop-blur-xl border border-border-theme dark:border-[rgba(52,211,153,0.25)] rounded-sm shadow-[0_12px_30px_rgba(0,0,0,0.2),0_2px_8px_rgba(16,185,129,0.1)] dark:shadow-[0_14px_34px_rgba(0,0,0,0.5),0_0_0_1px_rgba(52,211,153,0.15)] p-1.5 z-[150] flex flex-col gap-0.5 ${
            direction === "up"
              ? "bottom-[calc(100%+8px)] animate-lang-dropup"
              : "top-[calc(100%+6px)] animate-lang-dropdown"
          }`}
        >
          <div className="text-[10.5px] font-bold uppercase tracking-[0.6px] text-text-light px-2 pt-1 pb-1.5 border-b border-primary-500/10 mb-0.5">
            Language
          </div>
          {LANGUAGES.map((lang) => {
            const isSelected = lang.code === currentLang.code;
            return (
              <button
                key={lang.code}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => handleSelect(lang.code)}
                className={`flex items-center justify-between gap-2.5 px-2.5 py-2 border-0 rounded-[6px] font-sans text-[13.5px] cursor-pointer text-left w-full transition-all duration-150 ${
                  isSelected
                    ? "bg-primary-500/15 text-primary-500 font-bold"
                    : "bg-transparent text-text-main font-medium hover:bg-primary-500/10 hover:text-primary-500 hover:translate-x-0.5"
                }`}
              >
                <div className="flex items-baseline gap-1.5">
                  <span className="text-[13.5px]">{lang.nativeName}</span>
                  {lang.code !== "en" && (
                    <span className="text-[11.5px] text-text-muted font-normal">({lang.label})</span>
                  )}
                </div>
                {isSelected && <Check size={14} className="text-primary-500 shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
