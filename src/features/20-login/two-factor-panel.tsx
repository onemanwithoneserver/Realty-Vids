import { useEffect, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import DevicesOutlinedIcon from "@mui/icons-material/DevicesOutlined";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import FingerprintRoundedIcon from "@mui/icons-material/FingerprintRounded";
import PhonelinkLockOutlinedIcon from "@mui/icons-material/PhonelinkLockOutlined";
import SmsOutlinedIcon from "@mui/icons-material/SmsOutlined";
import VpnKeyOutlinedIcon from "@mui/icons-material/VpnKeyOutlined";
import { Modern3DTabIcon, RV_EASE, RV_SPRING_SOFT } from "../../components/common";
import {
  maskPhoneMiddle,
  useAuthSecurityStore,
  type TwoFactorMethodId,
} from "../../lib/auth-security-store";

interface TwoFactorOptionMeta {
  id: TwoFactorMethodId;
  optionLabel: string;
  helper: string;
  subtitle: string;
  iconBg: string;
  iconColor: string;
  danger?: boolean;
}

const TWO_FACTOR_OPTIONS: readonly TwoFactorOptionMeta[] = [
  {
    id: "passkey",
    optionLabel: "Use passkey",
    helper: "Touch ID, Face ID, or security key",
    subtitle: "Authenticate using your passkey.",
    iconBg: "bg-[#0d7a3e]/12 dark:bg-[#0d7a3e]/20",
    iconColor: "text-[#0d7a3e] dark:text-[#34d399]",
  },
  {
    id: "mobile",
    optionLabel: "Realty Vids Mobile",
    helper: "Tap to approve on trusted device",
    subtitle: "Approve the verification prompt on your mobile device.",
    iconBg: "bg-[#0d7a3e]/12 dark:bg-[#0d7a3e]/20",
    iconColor: "text-[#0d7a3e] dark:text-[#34d399]",
  },
  {
    id: "authenticator",
    optionLabel: "Authenticator app",
    helper: "6-digit time-based code",
    subtitle: "Enter the 6-digit code from your authenticator app.",
    iconBg: "bg-[#1d4ed8]/12 dark:bg-[#1d4ed8]/20",
    iconColor: "text-[#1d4ed8] dark:text-[#60a5fa]",
  },
  {
    id: "sms",
    optionLabel: "SMS Code",
    helper: "One-time code sent by text",
    subtitle: "Enter the 6-digit code sent via SMS.",
    iconBg: "bg-[#d97706]/12 dark:bg-[#d97706]/20",
    iconColor: "text-[#b45309] dark:text-[#fbbf24]",
  },
  {
    id: "recovery",
    optionLabel: "2FA recovery code",
    helper: "Single-use emergency backup key",
    subtitle: "Enter one of your single-use 2FA recovery codes.",
    iconBg: "bg-[#c81e32]/12 dark:bg-[#c81e32]/20",
    iconColor: "text-[#c81e32]",
    danger: true,
  },
] as const;

function MethodGlyph({ id, size = 16 }: { id: TwoFactorMethodId; size?: number }) {
  switch (id) {
    case "passkey":
      return <FingerprintRoundedIcon sx={{ fontSize: size }} />;
    case "mobile":
      return <DevicesOutlinedIcon sx={{ fontSize: size }} />;
    case "authenticator":
      return <PhonelinkLockOutlinedIcon sx={{ fontSize: size }} />;
    case "sms":
      return <SmsOutlinedIcon sx={{ fontSize: size }} />;
    case "recovery":
      return <VpnKeyOutlinedIcon sx={{ fontSize: size }} />;
  }
}

export function LoginTwoFactorPanel({
  verified,
  onVerified,
}: {
  verified: boolean;
  onVerified: (methodLabel: string) => void;
}) {
  const [security] = useAuthSecurityStore();
  const [method, setMethod] = useState<TwoFactorMethodId>("passkey");
  const [moreOpen, setMoreOpen] = useState(false);
  const [code, setCode] = useState("");
  const [recoveryInput, setRecoveryInput] = useState("");
  const [pendingCheck, setPendingCheck] = useState(false);
  const [verifiedVia, setVerifiedVia] = useState<string>("Passkey");
  const [smsCooldown, setSmsCooldown] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (smsCooldown <= 0) return;
    const t = window.setInterval(() => {
      setSmsCooldown((v) => (v > 0 ? v - 1 : 0));
    }, 1000);
    return () => window.clearInterval(t);
  }, [smsCooldown]);

  const currentOption =
    TWO_FACTOR_OPTIONS.find((item) => item.id === method) ?? TWO_FACTOR_OPTIONS[0];
  const otherOptions = TWO_FACTOR_OPTIONS.filter((item) => item.id !== method);

  const completeVerification = (label: string) => {
    setErrorMsg(null);
    setMoreOpen(false);
    setVerifiedVia(label);
    onVerified(label);
  };

  const selectMethod = (next: TwoFactorMethodId) => {
    setMethod(next);
    setMoreOpen(false);
    setCode("");
    setRecoveryInput("");
    setErrorMsg(null);
  };

  const handleDigitCodeChange = (raw: string, label: string) => {
    const clean = raw.replace(/\D/g, "").slice(0, 6);
    setCode(clean);
    if (errorMsg) setErrorMsg(null);
    if (clean.length === 6) {
      completeVerification(label);
    }
  };

  const handleDigitVerifyClick = (label: string) => {
    if (code.length < 6) {
      setErrorMsg("Enter all 6 digits to verify.");
      return;
    }
    completeVerification(label);
  };

  const handleDeviceApprove = (label: string) => {
    setErrorMsg(null);
    setPendingCheck(true);
    window.setTimeout(() => {
      setPendingCheck(false);
      completeVerification(label);
    }, 320);
  };

  const handleRecoveryVerify = () => {
    const clean = recoveryInput.trim().toUpperCase();
    const isSeeded = security.recoveryCodes.includes(clean);
    if (!isSeeded && clean.length < 8) {
      setErrorMsg("Enter an 8-character recovery code.");
      return;
    }
    completeVerification("2FA recovery code");
  };

  const primaryPasskey = security.passkeys[0]?.name || "Passkey";
  const primaryDevice = security.mobileDevices[0]?.name || "Realty Vids Mobile";

  return (
    <div
      className={`rounded-[8px] bg-white/95 dark:bg-[#161a29]/95 backdrop-blur-md border p-4.5 space-y-4 shadow-[0_14px_38px_rgba(15,23,42,0.08)] dark:shadow-[0_18px_44px_rgba(0,0,0,0.44)] transition-colors ${
        verified ? "border-[#0d7a3e]/55" : "border-[var(--border-subtle)]"
      }`}
    >
      <div className="flex items-center gap-3">
        <m.div
          animate={reduceMotion ? undefined : { scale: verified ? [1, 1.08, 1] : 1 }}
          transition={{ duration: 0.35 }}
          className="w-10 h-10 rounded-[8px] grid place-items-center shrink-0"
        >
          <Modern3DTabIcon name="settingsAuthentication" size={26} active={verified} />
        </m.div>

        <div className="min-w-0 flex-1">
          <strong className="block text-[14.5px] font-bold text-[var(--text-primary)] tracking-[-0.01em] leading-snug">
            2FA Verification
          </strong>
          <AnimatePresence mode="wait" initial={false}>
            <m.span
              key={verified ? "verified" : currentOption.id}
              initial={reduceMotion ? false : { opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -3 }}
              transition={{ duration: 0.15, ease: RV_EASE }}
              className="block text-[12px] text-[var(--text-secondary)] leading-snug mt-0.5"
            >
              {verified
                ? `Verified via ${verifiedVia}. Signing you in...`
                : currentOption.subtitle}
            </m.span>
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {verified ? (
          <m.div
            key="2fa-verified"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={RV_SPRING_SOFT}
            className="px-3.5 py-3 rounded-[4px] bg-[#0d7a3e]/10 border border-[#0d7a3e]/25 flex items-center justify-between gap-2.5"
          >
            <div className="flex items-center gap-2 min-w-0">
              <CheckCircleRoundedIcon sx={{ fontSize: 18, color: "#0d7a3e" }} className="shrink-0" />
              <span className="text-[12.5px] font-bold text-[#0d7a3e] dark:text-[#34d399] truncate">
                Authenticated via {verifiedVia}
              </span>
            </div>
          </m.div>
        ) : (
          <m.div
            key={`2fa-method-${method}`}
            initial={reduceMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: RV_EASE }}
            className="space-y-3"
          >
            {method === "passkey" && (
              <m.button
                type="button"
                whileHover={reduceMotion || pendingCheck ? undefined : { y: -1 }}
                whileTap={reduceMotion || pendingCheck ? undefined : { scale: 0.985 }}
                disabled={pendingCheck}
                onClick={() => handleDeviceApprove(primaryPasskey)}
                className="w-full h-11 px-4 rounded-[8px] bg-[#0d7a3e] hover:bg-[#0a6332] disabled:opacity-70 text-white text-[13.5px] font-bold inline-flex items-center justify-center gap-2.5 border-0 cursor-pointer transition shadow-[0_8px_20px_rgba(13,122,62,0.24)]"
              >
                <FingerprintRoundedIcon sx={{ fontSize: 19 }} />
                <span>{pendingCheck ? "Verifying passkey..." : "Use passkey"}</span>
              </m.button>
            )}

            {method === "mobile" && (
              <m.button
                type="button"
                whileHover={reduceMotion || pendingCheck ? undefined : { y: -1 }}
                whileTap={reduceMotion || pendingCheck ? undefined : { scale: 0.985 }}
                disabled={pendingCheck}
                onClick={() => handleDeviceApprove(primaryDevice)}
                className="w-full h-11 px-4 rounded-[8px] bg-[#0d7a3e] hover:bg-[#0a6332] disabled:opacity-70 text-white text-[13.5px] font-bold inline-flex items-center justify-center gap-2.5 border-0 cursor-pointer transition shadow-[0_8px_20px_rgba(13,122,62,0.24)]"
              >
                <DevicesOutlinedIcon sx={{ fontSize: 18 }} />
                <span>
                  {pendingCheck ? "Waiting for approval..." : `Approve on ${primaryDevice}`}
                </span>
              </m.button>
            )}

            {method === "authenticator" && (
              <div className="flex items-center gap-2">
                <div className="relative flex-1 min-w-0">
                  <PhonelinkLockOutlinedIcon
                    sx={{ fontSize: 16 }}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] pointer-events-none"
                  />
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={code}
                    onChange={(e) => handleDigitCodeChange(e.target.value, "Authenticator app")}
                    placeholder="6-digit code"
                    aria-label="6-digit authenticator code"
                    className="w-full h-10.5 pl-9.5 pr-3 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-subtle)] focus:border-[#0d7a3e] text-[14px] font-bold tracking-[0.18em] tabular text-[var(--text-primary)] placeholder:tracking-normal placeholder:font-normal placeholder:text-[12.5px] outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => handleDigitVerifyClick("Authenticator app")}
                  className="h-10.5 px-4.5 rounded-[8px] bg-[#0d7a3e] hover:bg-[#0a6332] text-white text-[12.5px] font-bold border-0 cursor-pointer shrink-0 transition"
                >
                  Verify
                </button>
              </div>
            )}

            {method === "sms" && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] text-[var(--text-tertiary)] px-0.5">
                  <span>Code to {maskPhoneMiddle(security.phoneNumber)}</span>
                  <button
                    type="button"
                    disabled={smsCooldown > 0}
                    onClick={() => setSmsCooldown(30)}
                    className="font-bold text-[#c81e32] disabled:text-[var(--text-tertiary)] bg-transparent border-0 p-0 cursor-pointer disabled:cursor-default"
                  >
                    {smsCooldown > 0 ? `Resend ${smsCooldown}s` : "Send SMS"}
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <div className="relative flex-1 min-w-0">
                    <SmsOutlinedIcon
                      sx={{ fontSize: 16 }}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] pointer-events-none"
                    />
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      value={code}
                      onChange={(e) => handleDigitCodeChange(e.target.value, "SMS Code")}
                      placeholder="6-digit SMS code"
                      aria-label="6-digit SMS verification code"
                      className="w-full h-10.5 pl-9.5 pr-3 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-subtle)] focus:border-[#0d7a3e] text-[14px] font-bold tracking-[0.18em] tabular text-[var(--text-primary)] placeholder:tracking-normal placeholder:font-normal placeholder:text-[12.5px] outline-none"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDigitVerifyClick("SMS Code")}
                    className="h-10.5 px-4.5 rounded-[8px] bg-[#0d7a3e] hover:bg-[#0a6332] text-white text-[12.5px] font-bold border-0 cursor-pointer shrink-0 transition"
                  >
                    Verify
                  </button>
                </div>
              </div>
            )}

            {method === "recovery" && (
              <div className="flex items-center gap-2">
                <div className="relative flex-1 min-w-0">
                  <VpnKeyOutlinedIcon
                    sx={{ fontSize: 16 }}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] pointer-events-none"
                  />
                  <input
                    type="text"
                    value={recoveryInput}
                    onChange={(e) => {
                      setRecoveryInput(e.target.value);
                      if (errorMsg) setErrorMsg(null);
                    }}
                    placeholder="Enter recovery code"
                    aria-label="Recovery code"
                    className="w-full h-10.5 pl-9.5 pr-3 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-subtle)] focus:border-[#c81e32] text-[13px] font-bold uppercase text-[var(--text-primary)] placeholder:normal-case placeholder:font-normal outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleRecoveryVerify}
                  className="h-10.5 px-4.5 rounded-[8px] bg-[#c81e32] hover:bg-[#ad1729] text-white text-[12.5px] font-bold border-0 cursor-pointer shrink-0 transition"
                >
                  Verify
                </button>
              </div>
            )}

            {errorMsg && <p className="text-[11.5px] font-medium text-[#c81e32]">{errorMsg}</p>}

            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              aria-expanded={moreOpen}
              className="w-full h-9.5 px-3.5 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[12.5px] font-bold text-[var(--text-primary)] flex items-center justify-between gap-2 cursor-pointer transition"
            >
              <span>More options</span>
              <ExpandMoreRoundedIcon
                sx={{ fontSize: 18 }}
                className={`text-[var(--text-tertiary)] transition-transform duration-200 ${
                  moreOpen ? "rotate-180 text-[#c81e32]" : ""
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {moreOpen && (
                <m.div
                  initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
                  transition={{ duration: 0.2, ease: RV_EASE }}
                  className="overflow-hidden"
                >
                  <div className="rounded-[8px] divide-y divide-[var(--border-subtle)] overflow-hidden">
                    {otherOptions.map((option, idx) => (
                      <m.button
                        key={option.id}
                        type="button"
                        initial={reduceMotion ? false : { opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.16, delay: idx * 0.03, ease: RV_EASE }}
                        onClick={() => selectMethod(option.id)}
                        className="group w-full px-3 py-2.5 bg-transparent hover:bg-white dark:hover:bg-white/[0.06] border-0 flex items-center justify-between gap-3 text-left cursor-pointer transition-colors"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={`w-7.5 h-7.5 rounded-[4px] grid place-items-center shrink-0 ${option.iconBg} ${option.iconColor}`}
                          >
                            <MethodGlyph id={option.id} size={16} />
                          </span>
                          <div className="min-w-0">
                            <strong
                              className={`block text-[12.5px] font-bold leading-tight truncate ${
                                option.danger ? "text-[#c81e32]" : "text-[var(--text-primary)]"
                              }`}
                            >
                              {option.optionLabel}
                            </strong>
                            <span className="block text-[11px] text-[var(--text-tertiary)] leading-tight mt-0.5 truncate">
                              {option.helper}
                            </span>
                          </div>
                        </div>

                        <ChevronRightRoundedIcon
                          sx={{ fontSize: 17 }}
                          className="text-[var(--text-tertiary)] group-hover:text-[var(--text-primary)] group-hover:translate-x-0.5 transition-all shrink-0"
                        />
                      </m.button>
                    ))}
                  </div>
                </m.div>
              )}
            </AnimatePresence>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
