import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import AppleIcon from "@mui/icons-material/Apple";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";
import VisibilityOffRoundedIcon from "@mui/icons-material/VisibilityOffRounded";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import { RV_EASE } from "../../components/common";
import { getThemeBrandAssets } from "../../lib/assets";
import { AnimatedAuthField } from "./auth-field";
import { AuthFooter, AuthPageBackdrop, AuthThemeToggle } from "./auth-footer";
import { validateLoginForm, type LoginPageProps } from "./data";
import { GoogleMarkSvg, LoginAnimatedIllustration } from "./illustrations";
import { LoginTwoFactorPanel } from "./two-factor-panel";

export default function LoginDesktop({
  theme,
  onLoginSuccess,
  onGoToCreateAccount,
  onForgotPassword,
}: LoginPageProps) {
  const reduceMotion = useReducedMotion();
  const brand = getThemeBrandAssets(theme);
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [mode, setMode] = useState<"login" | "2fa" | "reset">("login");
  const [resetSent, setResetSent] = useState(false);
  const [twoFactorVerified, setTwoFactorVerified] = useState(false);
  const [error, setError] = useState<{ field: "identifier" | "password"; message: string } | null>(
    null,
  );
  const loginTimerRef = useRef<number | undefined>(undefined);

  const canProceedTo2FA = Boolean(identifier.trim()) && password.length > 0 && !submitting;

  useEffect(() => {
    return () => {
      if (loginTimerRef.current) window.clearTimeout(loginTimerRef.current);
    };
  }, []);

  const handleCredentialsSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!canProceedTo2FA) return;
    const issue = validateLoginForm(identifier, password);
    if (issue) {
      setError(issue);
      return;
    }
    setError(null);
    setTwoFactorVerified(false);
    setMode("2fa");
  };

  const handleTwoFactorVerified = () => {
    if (twoFactorVerified) return;
    setTwoFactorVerified(true);
    if (loginTimerRef.current) window.clearTimeout(loginTimerRef.current);
    loginTimerRef.current = window.setTimeout(() => {
      onLoginSuccess(identifier.trim());
    }, 520);
  };

  const handleReset = (event: FormEvent) => {
    event.preventDefault();
    if (!identifier.trim()) {
      setError({ field: "identifier", message: "Enter your email or mobile number." });
      return;
    }
    setError(null);
    setResetSent(true);
    onForgotPassword(identifier.trim());
  };

  const headingTitle =
    mode === "login"
      ? "Welcome back"
      : mode === "2fa"
        ? "Two-factor verification"
        : "Reset password";

  const headingSubtitle =
    mode === "login"
      ? "Sign in to continue exploring verified property stories."
      : mode === "2fa"
        ? "Complete verification below to finish signing in."
        : "We will send a secure sign-in link to your inbox or phone.";

  return (
    <section className="relative min-h-[calc(100vh-var(--preview-bar-h))] w-full px-6 md:px-10 py-4 flex flex-col justify-between bg-transparent overflow-hidden">
      <AuthPageBackdrop />

      <div className="relative z-[1] w-full max-w-[1040px] mx-auto flex items-center justify-end pb-1">
        <AuthThemeToggle />
      </div>

      <div className="relative z-[1] my-auto w-full max-w-[1040px] mx-auto py-2 grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-center">
        <div className="hidden lg:block lg:col-span-7">
          <LoginAnimatedIllustration />
        </div>

        <m.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: RV_EASE }}
          className="lg:col-span-5 w-full max-w-[390px] mx-auto space-y-4"
        >
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <span className="rv-brand-logo h-11 mb-2.5">
              <img src={brand.logo} alt="Realty Vids" />
            </span>
            <div className="lg:hidden w-full mb-3">
              <LoginAnimatedIllustration compact />
            </div>
            <h1 className="text-[24px] font-bold text-[var(--text-primary)] tracking-[-0.02em] leading-tight">
              {headingTitle}
            </h1>
            <p className="text-[13px] text-[var(--text-secondary)] mt-0.5 leading-relaxed">
              {headingSubtitle}
            </p>
          </div>

          <AnimatePresence mode="wait">
            {mode === "login" ? (
              <m.form
                key="login-form"
                initial={reduceMotion ? false : { opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, x: -12 }}
                transition={{ duration: 0.2, ease: RV_EASE }}
                onSubmit={handleCredentialsSubmit}
                className="space-y-3.5"
                noValidate
              >
                <AnimatedAuthField
                  label="Phone, username, or email"
                  value={identifier}
                  onChange={(next) => {
                    setIdentifier(next);
                    if (error?.field === "identifier") setError(null);
                  }}
                  autoComplete="username"
                  error={error?.field === "identifier"}
                  icon={<PersonOutlineRoundedIcon sx={{ fontSize: 18 }} />}
                />

                <AnimatedAuthField
                  label="Password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(next) => {
                    setPassword(next);
                    if (error?.field === "password") setError(null);
                  }}
                  autoComplete="current-password"
                  error={error?.field === "password"}
                  delay={0.04}
                  icon={<LockOutlinedIcon sx={{ fontSize: 17 }} />}
                  rightSlot={
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="w-8 h-8 rounded-full grid place-items-center text-[var(--text-tertiary)] hover:text-[var(--text-primary)] cursor-pointer bg-transparent border-0"
                    >
                      {showPassword ? (
                        <VisibilityOffRoundedIcon sx={{ fontSize: 18 }} />
                      ) : (
                        <VisibilityRoundedIcon sx={{ fontSize: 18 }} />
                      )}
                    </button>
                  }
                />

                {error && (
                  <p role="alert" className="text-[12px] font-medium text-[#c81e32] pl-1">
                    {error.message}
                  </p>
                )}

                <div className="flex items-center justify-between gap-2 px-0.5 pt-0.5">
                  <label className="inline-flex items-center gap-2 text-[12.5px] text-[var(--text-secondary)] cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="accent-[#c81e32] w-3.5 h-3.5 rounded-[2px]"
                    />
                    <span>Remember me</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setError(null);
                      setResetSent(false);
                      setMode("reset");
                    }}
                    className="text-[12.5px] font-bold text-[#c81e32] underline bg-transparent border-0 p-0 cursor-pointer"
                  >
                    Forgot password?
                  </button>
                </div>

                <div className="flex justify-center pt-1">
                  <button
                    type="submit"
                    disabled={!canProceedTo2FA}
                    className="h-10.5 min-w-[180px] px-8 rounded-[8px] bg-[#c81e32] hover:bg-[#ad1729] disabled:bg-black/15 dark:disabled:bg-white/15 disabled:text-[var(--text-tertiary)] disabled:cursor-not-allowed disabled:shadow-none text-white text-[13.5px] font-bold cursor-pointer transition shadow-[0_8px_22px_rgba(200,30,50,0.26)] rv-pressable border-0"
                  >
                    Log in
                  </button>
                </div>

                <div className="flex items-center gap-3 py-2">
                  <span className="h-px flex-1 bg-[var(--border-subtle)]" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--text-tertiary)]">
                    or continue with
                  </span>
                  <span className="h-px flex-1 bg-[var(--border-subtle)]" />
                </div>

                <div className="flex items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onLoginSuccess("google-user@realtyvids.in")}
                    className="h-10 min-w-[120px] px-5 rounded-[8px] bg-white dark:bg-[#161a29] hover:bg-[#f8fafc] dark:hover:bg-white/[0.08] shadow-[0_2px_10px_rgba(15,23,42,0.04)] text-[13px] font-bold text-[var(--text-primary)] inline-flex items-center justify-center gap-2 cursor-pointer transition rv-pressable border-0"
                  >
                    <GoogleMarkSvg size={16} />
                    <span>Google</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onLoginSuccess("apple-user@realtyvids.in")}
                    className="h-10 min-w-[120px] px-5 rounded-[8px] bg-white dark:bg-[#161a29] hover:bg-[#f8fafc] dark:hover:bg-white/[0.08] shadow-[0_2px_10px_rgba(15,23,42,0.04)] text-[13px] font-bold text-[var(--text-primary)] inline-flex items-center justify-center gap-2 cursor-pointer transition rv-pressable border-0"
                  >
                    <AppleIcon sx={{ fontSize: 18 }} />
                    <span>Apple</span>
                  </button>
                </div>
              </m.form>
            ) : mode === "2fa" ? (
              <m.div
                key="login-2fa-screen"
                initial={reduceMotion ? false : { opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, x: 14 }}
                transition={{ duration: 0.22, ease: RV_EASE }}
                className="space-y-3.5"
              >
                <div className="flex items-center">
                  <button
                    type="button"
                    onClick={() => {
                      if (loginTimerRef.current) window.clearTimeout(loginTimerRef.current);
                      setSubmitting(false);
                      setTwoFactorVerified(false);
                      setMode("login");
                    }}
                    className="h-8 px-2.5 -ml-2 rounded-[4px] bg-transparent hover:bg-black/[0.05] dark:hover:bg-white/[0.08] text-[12.5px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1 cursor-pointer border-0 transition"
                  >
                    <ArrowBackRoundedIcon sx={{ fontSize: 16 }} />
                    <span>Back</span>
                  </button>
                </div>

                <LoginTwoFactorPanel
                  verified={twoFactorVerified}
                  onVerified={handleTwoFactorVerified}
                />
              </m.div>
            ) : (
              <m.form
                key="reset-form"
                initial={reduceMotion ? false : { opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, x: -12 }}
                transition={{ duration: 0.2, ease: RV_EASE }}
                onSubmit={handleReset}
                className="space-y-3.5"
                noValidate
              >
                {resetSent ? (
                  <div className="rounded-[8px] bg-[#0d7a3e]/10 p-5 text-center space-y-1.5">
                    <CheckCircleRoundedIcon sx={{ fontSize: 28, color: "#0d7a3e" }} />
                    <strong className="block text-[14px] font-bold text-[var(--text-primary)]">
                      Reset link sent
                    </strong>
                    <span className="block text-[12.5px] text-[var(--text-secondary)]">
                      Check {identifier.trim()} to restore access to your account.
                    </span>
                  </div>
                ) : (
                  <>
                    <AnimatedAuthField
                      label="Email, username, or mobile number"
                      value={identifier}
                      onChange={(next) => {
                        setIdentifier(next);
                        if (error) setError(null);
                      }}
                      error={Boolean(error)}
                      icon={<PersonOutlineRoundedIcon sx={{ fontSize: 18 }} />}
                    />
                    {error && (
                      <p role="alert" className="text-[12px] font-medium text-[#c81e32] pl-1">
                        {error.message}
                      </p>
                    )}
                    <div className="flex justify-center pt-1">
                      <button
                        type="submit"
                        className="h-10.5 min-w-[180px] px-7 rounded-[8px] bg-[#c81e32] hover:bg-[#ad1729] text-white text-[13.5px] font-bold cursor-pointer transition border-0 shadow-[0_8px_22px_rgba(200,30,50,0.24)]"
                      >
                        Send login link
                      </button>
                    </div>
                  </>
                )}
                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => {
                      setError(null);
                      setMode("login");
                    }}
                    className="h-9.5 px-5 rounded-[8px] bg-transparent hover:bg-black/[0.04] dark:hover:bg-white/[0.06] text-[13px] font-bold text-[var(--text-primary)] cursor-pointer transition border-0"
                  >
                    Back to log in
                  </button>
                </div>
              </m.form>
            )}
          </AnimatePresence>

          <p className="text-center lg:text-left text-[13.5px] text-[var(--text-secondary)]">
            New to Realty Vids?{" "}
            <button
              type="button"
              onClick={onGoToCreateAccount}
              className="font-bold text-[#c81e32] underline bg-transparent border-0 p-0 cursor-pointer"
            >
              Create account
            </button>
          </p>

          <AuthFooter align="responsive" />
        </m.div>
      </div>
    </section>
  );
}
