import { useState } from "react";
import { Link, useNavigate, Navigate } from "react-router-dom";
import {
  User,
  Mail,
  Lock,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Eye,
  EyeOff,
} from "lucide-react";
import { api } from "../api/client";
import heroImg from "../assets/hero.jpg";
import LoadingPage from "./LoadingPage";

export default function SignupPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isAlreadyAuth] = useState(() => {
    const token = localStorage.getItem("agriai_token");
    const user = localStorage.getItem("agriai_user");
    return Boolean(token && user);
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const data = await api.register({
        name: form.name,
        email: form.email,
        password: form.password,
      });

      if (data.error) throw new Error(data.error);

      localStorage.setItem("agriai_token", data.token);
      localStorage.setItem("agriai_user", JSON.stringify(data.user));

      navigate("/dashboard", { replace: true });
    } catch (err) {
      setLoading(false);
      setError(err.message || "Failed to create account. Please try again.");
    }
  };

  if (isAlreadyAuth) {
    return <Navigate to="/dashboard" replace />;
  }

  if (loading) {
    return (
      <LoadingPage
        title="AgriAI"
        message="Creating your account & preparing dashboard... Please wait"
      />
    );
  }

  return (
    <div className="max-w-[1020px] mx-auto mt-2 sm:mt-5 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center">
      <div className="text-left">
        <div className="inline-flex items-center gap-2 bg-primary-500/12 text-primary-500 text-[11.5px] md:text-[13px] font-semibold px-2.5 py-1 md:px-3.5 md:py-1.5 rounded-full mb-3 border border-primary-500/20">
          <ShieldCheck size={14} />
          <span>Join 10,000+ Smart Farmers</span>
        </div>
        <h1 className="text-[28px] sm:text-[32px] md:text-[36px] font-extrabold mb-3 sm:mb-4 leading-[1.2]">
          Start Your AI Farming <br />
          <span className="text-primary-500">Journey Free</span>
        </h1>

        <div className="hidden sm:flex flex-col gap-3 mb-5 md:mb-7">
          {[
            "Instant AI leaf disease diagnosis with treatment recommendations.",
            "FAO dataset crop yield predictor & live weather advisory.",
            "Multilingual farmer chatbot in English, Hindi, and Bengali.",
          ].map((benefit, idx) => (
            <div
              key={idx}
              className="flex items-start gap-2.5 text-[14.5px] md:text-[15px] text-text-muted"
            >
              <CheckCircle2
                size={20}
                className="text-primary-500 shrink-0 mt-0.5"
              />
              <span>{benefit}</span>
            </div>
          ))}
        </div>

        <div className="hidden md:block rounded-md overflow-hidden border border-border-theme shadow-[var(--shadow-md)]">
          <img
            src={heroImg}
            alt="Smart Farming"
            className="w-full max-h-[200px] object-cover"
          />
        </div>
      </div>

      <div className="bg-bg-card border border-border-theme shadow-[var(--shadow-md)] backdrop-blur-xl rounded-md p-5 sm:p-7 md:p-9 transition-all duration-250 ease-out hover:border-primary-400">
        <h2 className="text-[22px] sm:text-[24px] font-bold mb-1.5 sm:mb-2 text-left">
          Create Free Account
        </h2>
        <p className="text-[13.5px] sm:text-[14px] text-text-muted mb-5 sm:mb-6 text-left">
          Get instant access to all AgriAI prediction tools & smart advisories.
        </p>

        {error && (
          <div className="px-[18px] py-3.5 rounded-sm text-[14px] font-medium flex items-start gap-3 mt-4 bg-accent-error/12 border border-accent-error/30 text-accent-error !mb-5 !mt-0">
            <AlertTriangle size={18} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="flex flex-col gap-2 mb-5 text-left">
            <label className="text-[14px] font-semibold text-text-main flex items-center gap-1.5 [&_svg]:text-primary-500 [&_svg]:shrink-0">
              <User size={16} /> Full Name
            </label>
            <div className="relative flex items-center">
              <User size={18} className="absolute left-3.5 text-text-muted pointer-events-none" />
              <input
                type="text"
                required
                className="w-full px-4 py-3 bg-bg-input border border-border-theme rounded-sm text-text-main font-sans text-[14.5px] outline-none transition-all duration-200 focus:border-border-focus focus:shadow-[0_0_0_3px_rgba(16,185,129,0.15)] max-md:min-h-[44px] max-md:text-[15px] !pl-11"
                placeholder="John"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 mb-5 text-left">
            <label className="text-[14px] font-semibold text-text-main flex items-center gap-1.5 [&_svg]:text-primary-500 [&_svg]:shrink-0">
              <Mail size={16} /> Email Address
            </label>
            <div className="relative flex items-center">
              <Mail size={18} className="absolute left-3.5 text-text-muted pointer-events-none" />
              <input
                type="email"
                required
                className="w-full px-4 py-3 bg-bg-input border border-border-theme rounded-sm text-text-main font-sans text-[14.5px] outline-none transition-all duration-200 focus:border-border-focus focus:shadow-[0_0_0_3px_rgba(16,185,129,0.15)] max-md:min-h-[44px] max-md:text-[15px] !pl-11"
                placeholder="farmer@agriai.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 mb-5 text-left">
            <label className="text-[14px] font-semibold text-text-main flex items-center gap-1.5 [&_svg]:text-primary-500 [&_svg]:shrink-0">
              <Lock size={16} /> Password
            </label>
            <div className="relative flex items-center">
              <Lock size={18} className="absolute left-3.5 text-text-muted pointer-events-none" />
              <input
                type={showPassword ? "text" : "password"}
                required
                className="w-full px-4 py-3 bg-bg-input border border-border-theme rounded-sm text-text-main font-sans text-[14.5px] outline-none transition-all duration-200 focus:border-border-focus focus:shadow-[0_0_0_3px_rgba(16,185,129,0.15)] max-md:min-h-[44px] max-md:text-[15px] !pl-11 !pr-11"
                placeholder="Create strong password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
              <button
                type="button"
                className="absolute right-3 bg-transparent border-0 text-text-muted cursor-pointer inline-flex items-center justify-center p-1.5 rounded-sm transition-all duration-200 hover:text-primary-500 hover:bg-primary-500/8 active:scale-92"
                onClick={() => setShowPassword(!showPassword)}
                title={showPassword ? "Hide password" : "Show password"}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button type="submit" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-br from-primary-600 to-primary-500 text-white font-heading font-bold text-[15px] border-0 rounded-sm cursor-pointer shadow-[0_4px_14px_rgba(16,185,129,0.3)] transition-all duration-250 ease-out w-full no-underline relative overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(16,185,129,0.45)] hover:from-primary-500 hover:to-primary-400 active:translate-y-0 active:scale-[0.98] active:shadow-[0_2px_8px_rgba(16,185,129,0.3)] disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none max-md:min-h-[44px] mt-3" disabled={loading}>
            <span>Create Account & Get Started</span>
            <ArrowRight size={18} />
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-border-theme text-center text-[14px] text-text-muted">
          Already registered?{" "}
          <Link
            to="/login"
            className="text-primary-500 font-bold no-underline hover:underline"
          >
            Log In Here
          </Link>
        </div>
      </div>
    </div>
  );
}
