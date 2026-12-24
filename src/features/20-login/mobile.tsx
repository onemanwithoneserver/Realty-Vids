import { useState, type FormEvent } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import AppleIcon from "@mui/icons-material/Apple";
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

export default function LoginMobile({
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
  const [mode, setMode] = useState<"login" | "reset">("login");
  const [resetSent, setResetSent] = useState(false);
  const [error, setError] = useState<{ field: "identifier" | "password"; message: string } | null>(
    null,
  );

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const issue = validateLoginForm(identifier, password);
    if (issue) {
      setError(issue);
      return;
    }
    setError(null);
    onLoginSuccess(identifier.trim());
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

  return (
    <section className="relative min-h-screen w-full px-5 py-7 flex flex-col justify-between bg-transparent overflow-hidden">
      <AuthPageBackdrop />

      <div className="relative z-[1] space-y-5 max-w-[400px] w-full mx-auto">
        <div className="flex flex-col items-center text-center pt-1">
          <div className="w-full flex items-center justify-between gap-3 mb-2">
            <span className="rv-brand-logo h-11">
              <img src={brand.logo} alt="Realty Vids" />
            </span>
            <AuthThemeToggle />
          </div>
          <LoginAnimatedIllustration compact />
          <h1 className="text-[22px] font-bold text-[var(--text-primary)] tracking-[-0.02em] mt-2">
            {mode === "login" ? "Welcome back" : "Reset password"}
          </h1>
          <p className="text-[12.5px] text-[var(--text-secondary)] mt-0.5">
            {mode === "login"
              ? "Sign in to watch verified property stories."
              : "Enter your email or mobile to restore access."}
          </p>
        </div>

        <AnimatePresence mode="wait">
          {mode === "login" ? (
            <m.form
              key="m-login"
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: RV_EASE }}
              onSubmit={handleSubmit}
              className="space-y-3"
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
                    className="w-8 h-8 rounded-full grid place-items-center text-[var(--text-tertiary)] bg-transparent border-0"
                  >
                    {showPassword ? (
                      <VisibilityOffRoundedIcon sx={{ fontSize: 18 }} />
                    ) : (
                      <VisibilityRoundedIcon sx={{ fontSize: 18 }} />
                    )}
                  </button>
                }
              />

              {error && <p className="text-[12px] font-medium text-[#c81e32] pl-1">{error.message}</p>}

              <div className="flex justify-end px-0.5">
                <button
                  type="button"
                  onClick={() => {
                    setError(null);
                    setResetSent(false);
                    setMode("reset");
                  }}
                  className="text-[12px] font-bold text-[#c81e32] bg-transparent border-0 p-0"
                >
                  Forgot password?
                </button>
              </div>

              <div className="flex justify-center pt-1">
                <button
                  type="submit"
                  className="h-10.5 min-w-[176px] px-8 rounded-[8px] bg-[#c81e32] text-white text-[13.5px] font-bold shadow-[0_8px_20px_rgba(200,30,50,0.24)] border-0"
                >
                  Log in
                </button>
              </div>

              <div className="flex items-center gap-3 py-1.5">
                <span className="h-px flex-1 bg-[var(--border-subtle)]" />
                <span className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[var(--text-tertiary)]">
                  or continue with
                </span>
                <span className="h-px flex-1 bg-[var(--border-subtle)]" />
              </div>

              <div className="flex items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onLoginSuccess("google-user@realtyvids.in")}
                  className="h-10 min-w-[116px] px-4.5 rounded-[8px] bg-white dark:bg-[#161a29] shadow-[0_2px_10px_rgba(15,23,42,0.04)] text-[13px] font-bold text-[var(--text-primary)] inline-flex items-center justify-center gap-2 border-0"
                >
                  <GoogleMarkSvg size={15} />
                  <span>Google</span>
                </button>
                <button
                  type="button"
                  onClick={() => onLoginSuccess("apple-user@realtyvids.in")}
                  className="h-10 min-w-[116px] px-4.5 rounded-[8px] bg-white dark:bg-[#161a29] shadow-[0_2px_10px_rgba(15,23,42,0.04)] text-[13px] font-bold text-[var(--text-primary)] inline-flex items-center justify-center gap-2 border-0"
                >
                  <AppleIcon sx={{ fontSize: 17 }} />
                  <span>Apple</span>
                </button>
              </div>
            </m.form>
          ) : (
            <m.form
              key="m-reset"
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: RV_EASE }}
              onSubmit={handleReset}
              className="space-y-3"
              noValidate
            >
              {resetSent ? (
                <div className="rounded-[8px] bg-[#0d7a3e]/10 p-4 text-center space-y-1">
                  <CheckCircleRoundedIcon sx={{ fontSize: 24, color: "#0d7a3e" }} />
                  <strong className="block text-[13.5px] font-bold text-[var(--text-primary)]">
                    Reset link sent
                  </strong>
                  <span className="block text-[12px] text-[var(--text-secondary)]">
                    Check {identifier.trim()} to continue.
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
                    <p className="text-[12px] font-medium text-[#c81e32] pl-1">{error.message}</p>
                  )}
                  <div className="flex justify-center pt-1">
                    <button
                      type="submit"
                      className="h-10.5 min-w-[176px] px-7 rounded-[8px] bg-[#c81e32] text-white text-[13.5px] font-bold border-0"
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
                  className="h-9.5 px-5 rounded-[8px] bg-transparent text-[13px] font-bold text-[var(--text-primary)] border-0"
                >
                  Back to log in
                </button>
              </div>
            </m.form>
          )}
        </AnimatePresence>

        <p className="text-center text-[13px] text-[var(--text-secondary)]">
          New to Realty Vids?{" "}
          <button
            type="button"
            onClick={onGoToCreateAccount}
            className="font-bold text-[#c81e32] bg-transparent border-0 p-0"
          >
            Create account
          </button>
        </p>
      </div>

      <div className="relative z-[1] pt-5">
        <AuthFooter align="center" />
      </div>
    </section>
  );
}
