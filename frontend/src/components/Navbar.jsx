import { Link, useNavigate, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  LayoutDashboard,
  LogIn,
  UserPlus,
  LogOut,
  User as UserIcon,
  Menu,
  X,
  ArrowLeft,
} from "lucide-react";
import { useState } from "react";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeToggle from "./ThemeToggle";
import logoImg from "../assets/logo.png";

const getStoredUser = () => {
  try {
    const u = localStorage.getItem("agriai_user");
    return u ? JSON.parse(u) : null;
  } catch {
    return null;
  }
};

export default function Navbar() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const user = getStoredUser();
  const token = localStorage.getItem("agriai_token");
  const isAuthenticated = Boolean(user && token);
  const isLandingPage = location.pathname === "/";
  const isDashboard = location.pathname === "/dashboard" || isLandingPage;

  const handleLogout = () => {
    localStorage.removeItem("agriai_token");
    localStorage.removeItem("agriai_user");
    setMobileOpen(false);
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-[100] bg-bg-nav backdrop-blur-xl border-b border-border-theme">
      <div className="max-w-[1240px] mx-auto px-5 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          <Link
            to={isAuthenticated ? "/dashboard" : "/"}
            onClick={() => setMobileOpen(false)}
            className="no-underline inline-flex items-center gap-2 shrink-0"
          >
            <img
              src={logoImg}
              alt="AgriAI Logo"
              className="w-[34px] h-[34px] object-contain drop-shadow-[0_3px_8px_rgba(16,185,129,0.28)] shrink-0"
            />
            <span className="font-heading font-extrabold text-[22px] tracking-[-0.5px] text-text-main">
              Agri<span className="text-primary-500">AI</span>
            </span>
          </Link>

          {isAuthenticated && !isDashboard && (
            <>
              <div className="hidden md:flex items-center gap-4">
                <div className="w-px h-[22px] bg-border-theme" />

                <nav className="flex items-center gap-2">
                  <Link
                    to="/dashboard"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm no-underline text-[13.5px] font-semibold text-primary-500 bg-primary-500/12 border border-primary-500/25 transition-all duration-200 hover:bg-primary-500/20"
                  >
                    <ArrowLeft size={15} />
                    <span>{t("nav.dashboard")}</span>
                  </Link>
                </nav>
              </div>

              <Link
                to="/dashboard"
                aria-label="Back to Dashboard"
                className="flex md:hidden items-center justify-center w-[34px] h-[34px] rounded-sm no-underline text-primary-500 bg-primary-500/12 border border-primary-500/25 shrink-0"
              >
                <ArrowLeft size={16} />
              </Link>
            </>
          )}
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <LanguageSwitcher />
          <ThemeToggle />

          <div className="hidden md:flex">
            {isAuthenticated ? (
              <div className="flex items-center gap-2.5">
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-bg-input border border-border-theme text-[13.5px] font-semibold text-text-main">
                  <UserIcon size={15} className="text-primary-500" />
                  <span>{user?.name || t("nav.farmer", "Farmer")}</span>
                </div>

                <button
                  onClick={handleLogout}
                  title={t("nav.logout", "Log Out")}
                  className="inline-flex items-center gap-1.5 px-3.5 py-[7px] rounded-sm border border-border-theme bg-bg-input text-accent-error cursor-pointer text-[13.5px] font-semibold transition-colors hover:bg-accent-error/10 hover:border-accent-error"
                >
                  <LogOut size={15} />
                  <span>{t("nav.logout", "Log Out")}</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm border border-border-theme bg-bg-input text-text-main no-underline text-[13.5px] font-semibold transition-colors hover:border-primary-500 hover:text-primary-500"
                >
                  <LogIn size={15} />
                  <span>{t("nav.login", "Log In")}</span>
                </Link>

                <Link
                  to="/signup"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-gradient-to-br from-primary-600 to-primary-500 text-white no-underline text-[13.5px] font-bold shadow-[0_4px_14px_rgba(16,185,129,0.35)] transition-all hover:-translate-y-0.5 hover:shadow-[0_6px_18px_rgba(16,185,129,0.45)]"
                >
                  <UserPlus size={15} />
                  <span>{t("nav.signup", "Sign Up")}</span>
                </Link>
              </div>
            )}
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            className="flex md:hidden items-center justify-center w-[38px] h-[38px] bg-bg-input border border-border-theme rounded-sm text-text-main cursor-pointer"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="flex md:hidden flex-col gap-3 px-5 pt-4 pb-6 bg-bg-nav border-b border-border-theme">
          {isAuthenticated ? (
            <>
              <div className="flex items-center gap-2 font-bold pb-3 border-b border-border-theme">
                <UserIcon size={16} className="text-primary-500" />
                <span>{user?.name || t("nav.farmer", "Farmer")}</span>
              </div>

              <Link
                to="/dashboard"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-br from-primary-600 to-primary-500 text-white font-heading font-bold text-[15px] border-0 rounded-sm cursor-pointer shadow-[0_4px_14px_rgba(16,185,129,0.3)] transition-all duration-250 ease-out w-full no-underline relative overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(16,185,129,0.45)] hover:from-primary-500 hover:to-primary-400 active:translate-y-0 active:scale-[0.98] active:shadow-[0_2px_8px_rgba(16,185,129,0.3)] disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none max-md:min-h-[44px] !justify-start !px-4 !py-3"
              >
                <LayoutDashboard size={18} />
                <span>{t("nav.go_dashboard", "Go to Dashboard")}</span>
              </Link>

              <button
                onClick={handleLogout}
                className="flex items-center gap-2.5 w-full px-4 py-3 rounded-sm border border-border-theme bg-accent-error/10 text-accent-error cursor-pointer font-semibold text-[14.5px] transition-colors hover:border-accent-error hover:bg-accent-error/15"
              >
                <LogOut size={18} />
                <span>{t("nav.logout", "Log Out")}</span>
              </button>
            </>
          ) : (
            <div className="flex flex-col gap-2.5">
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-bg-input border border-border-theme text-text-main font-heading font-semibold text-[14.5px] rounded-sm cursor-pointer no-underline transition-all duration-250 ease-out hover:-translate-y-0.5 hover:border-primary-500 hover:text-primary-500 hover:bg-primary-500/8 hover:shadow-[0_6px_18px_rgba(16,185,129,0.15)] active:translate-y-0 active:scale-[0.98] max-md:min-h-[44px] max-md:text-[15px] max-md:w-full w-full"
              >
                <LogIn size={18} />
                <span>{t("nav.login", "Log In")}</span>
              </Link>

              <Link
                to="/signup"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-br from-primary-600 to-primary-500 text-white font-heading font-bold text-[15px] border-0 rounded-sm cursor-pointer shadow-[0_4px_14px_rgba(16,185,129,0.3)] transition-all duration-250 ease-out w-full no-underline relative overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(16,185,129,0.45)] hover:from-primary-500 hover:to-primary-400 active:translate-y-0 active:scale-[0.98] active:shadow-[0_2px_8px_rgba(16,185,129,0.3)] disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none max-md:min-h-[44px]"
              >
                <UserPlus size={18} />
                <span>{t("nav.signup", "Sign Up")}</span>
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
