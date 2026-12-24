import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ClipboardEvent, type FormEvent, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import AppleIcon from "@mui/icons-material/Apple";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import VisibilityOffRoundedIcon from "@mui/icons-material/VisibilityOffRounded";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import { RV_EASE, RV_SPRING, RV_SPRING_SOFT } from "../../components/common";
import { AnimatedAuthField } from "../20-login/auth-field";
import {
  ACCOUNT_ROLE_OPTIONS,
  REGISTRATION_STEPS,
  checkUsernameStatus,
  generateUsernameSuggestions,
  getPasswordChecks,
  getPasswordStrength,
  maskEmail,
  maskPhone,
  sanitizeHandle,
  validateStep1,
  validateStep2,
  validateStep3,
  type AccountRoleId,
  type RegistrationStep,
} from "./data";
import { GoogleSignupMarkSvg } from "./illustrations";

export interface RegistrationState {
  step: RegistrationStep;
  direction: 1 | -1;
  fullName: string;
  email: string;
  phone: string;
  role: AccountRoleId;
  username: string;
  password: string;
  confirmPassword: string;
  emailOtp: string;
  phoneOtp: string;
  emailVerified: boolean;
  phoneVerified: boolean;
  completed: boolean;
}

function StepProgressRail({
  step,
  completed,
  onJump,
}: {
  step: RegistrationStep;
  completed: boolean;
  onJump: (target: RegistrationStep) => void;
}) {
  return (
    <div className="space-y-2" role="navigation" aria-label="Registration steps">
      <div className="grid grid-cols-4 gap-2">
        {REGISTRATION_STEPS.map((item) => {
          const isDone = completed || item.step < step;
          const isActive = !completed && item.step === step;
          return (
            <button
              key={item.step}
              type="button"
              disabled={!isDone}
              onClick={() => isDone && onJump(item.step)}
              aria-current={isActive ? "step" : undefined}
              className={`group flex flex-col gap-1.5 bg-transparent border-0 p-0 text-left ${
                isDone ? "cursor-pointer" : "cursor-default"
              }`}
            >
              <span className="relative block h-1.5 w-full rounded-full bg-black/[0.08] dark:bg-white/[0.12] overflow-hidden">
                <m.span
                  initial={false}
                  animate={{ scaleX: isDone || isActive ? 1 : 0 }}
                  transition={RV_SPRING}
                  style={{ originX: 0 }}
                  className={`absolute inset-0 rounded-full ${
                    isDone ? "bg-[#0d7a3e]" : "bg-[#c81e32]"
                  }`}
                />
              </span>
              <span
                className={`text-[10.5px] font-bold truncate transition-colors ${
                  isActive
                    ? "text-[#c81e32]"
                    : isDone
                      ? "text-[#0d7a3e] dark:text-[#34d399]"
                      : "text-[var(--text-tertiary)]"
                }`}
              >
                {item.shortLabel}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

interface FloatingMenuCoords {
  top?: number;
  bottom?: number;
  left: number;
  width: number;
  maxHeight: number;
  placement: "bottom" | "top";
}

function RoleDropdown({
  value,
  onChange,
}: {
  value: AccountRoleId;
  onChange: (next: AccountRoleId) => void;
}) {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState<FloatingMenuCoords | null>(null);
  const [highlightedIndex, setHighlightedIndex] = useState(() =>
    Math.max(0, ACCOUNT_ROLE_OPTIONS.findIndex((item) => item.id === value)),
  );
  const rootRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const reduceMotion = useReducedMotion();
  const current = ACCOUNT_ROLE_OPTIONS.find((item) => item.id === value) ?? ACCOUNT_ROLE_OPTIONS[0];

  const updatePosition = useCallback(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    const gap = 8;
    const edgePad = 12;
    const spaceBelow = Math.max(0, window.innerHeight - rect.bottom - gap - edgePad);
    const spaceAbove = Math.max(0, rect.top - gap - edgePad);
    const preferredHeight = 276;
    const openAbove = spaceBelow < preferredHeight && spaceAbove > spaceBelow;
    const available = openAbove ? spaceAbove : spaceBelow;
    const width = Math.min(Math.max(rect.width, 280), window.innerWidth - edgePad * 2);
    const left = Math.max(edgePad, Math.min(rect.left, window.innerWidth - width - edgePad));

    setCoords({
      placement: openAbove ? "top" : "bottom",
      top: openAbove ? undefined : rect.bottom + gap,
      bottom: openAbove ? window.innerHeight - rect.top + gap : undefined,
      left,
      width,
      maxHeight: Math.max(140, Math.min(340, available)),
    });
  }, []);

  useLayoutEffect(() => {
    if (!open) return;
    updatePosition();
  }, [open, updatePosition]);

  useEffect(() => {
    if (!open) return;
    const selectedIdx = Math.max(0, ACCOUNT_ROLE_OPTIONS.findIndex((item) => item.id === value));
    setHighlightedIndex(selectedIdx);

    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (rootRef.current?.contains(target) || menuRef.current?.contains(target)) return;
      setOpen(false);
    };
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    const onViewportChange = () => updatePosition();

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onViewportChange);
    window.addEventListener("scroll", onViewportChange, true);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onViewportChange);
      window.removeEventListener("scroll", onViewportChange, true);
    };
  }, [open, updatePosition, value]);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => {
      optionRefs.current[highlightedIndex]?.focus();
    }, 20);
    return () => window.clearTimeout(timer);
  }, [highlightedIndex, open]);

  const selectOption = (nextRole: AccountRoleId) => {
    onChange(nextRole);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const handleTriggerKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      updatePosition();
      setOpen(true);
    }
  };

  const handleOptionKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = ACCOUNT_ROLE_OPTIONS.length;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightedIndex((index + 1) % count);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightedIndex((index - 1 + count) % count);
    } else if (e.key === "Home") {
      e.preventDefault();
      setHighlightedIndex(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setHighlightedIndex(count - 1);
    }
  };

  const portalTarget =
    typeof document !== "undefined"
      ? (rootRef.current?.closest(".rv-shell") as HTMLElement | null) ?? document.body
      : null;

  return (
    <m.div
      ref={rootRef}
      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, delay: 0.12, ease: RV_EASE }}
      className="relative"
    >
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="I am joining as"
        onClick={() => {
          if (!open) updatePosition();
          setOpen((v) => !v);
        }}
        onKeyDown={handleTriggerKeyDown}
        className={`relative w-full h-[52px] px-3.5 pt-1.5 pb-1 rounded-[8px] bg-white dark:bg-[#161a29] border text-left flex flex-col justify-center cursor-pointer transition shadow-[0_2px_10px_rgba(15,23,42,0.04)] overflow-hidden ${
          open
            ? "border-[#c81e32]/65 ring-2 ring-[#c81e32]/12"
            : "border-transparent hover:border-[var(--border-subtle)]"
        }`}
      >
        <span
          className={`text-[10.5px] font-bold leading-none transition-colors ${
            open ? "text-[#c81e32]" : "text-[var(--text-secondary)]"
          }`}
        >
          I am joining as
        </span>

        <span className="block text-[13.5px] font-bold text-[var(--text-primary)] leading-snug pr-7 mt-0.5">
          {current.label}
        </span>

        <ExpandMoreRoundedIcon
          sx={{ fontSize: 20 }}
          className={`absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] transition-transform duration-200 ${
            open ? "rotate-180 text-[#c81e32]" : ""
          }`}
        />

        <m.span
          aria-hidden="true"
          initial={false}
          animate={{ scaleX: open ? 1 : 0, opacity: open ? 1 : 0 }}
          transition={{ duration: 0.2, ease: RV_EASE }}
          style={{ originX: 0.5 }}
          className="absolute inset-x-0 bottom-0 h-[2px] bg-[#c81e32] pointer-events-none"
        />
      </button>

      {portalTarget &&
        createPortal(
          <AnimatePresence>
            {open && coords && (
              <m.div
                ref={menuRef}
                role="listbox"
                aria-label="Select your role"
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: coords.placement === "top" ? 6 : -6, scale: 0.98 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={
                  reduceMotion
                    ? undefined
                    : { opacity: 0, y: coords.placement === "top" ? 4 : -4, scale: 0.98 }
                }
                transition={{ duration: 0.16, ease: RV_EASE }}
                style={{
                  position: "fixed",
                  top: coords.top,
                  bottom: coords.bottom,
                  left: coords.left,
                  width: coords.width,
                  maxHeight: coords.maxHeight,
                  zIndex: 200,
                }}
                className="overflow-y-auto rounded-[8px] bg-white dark:bg-[#1a1f32] border border-[var(--border-subtle)] shadow-[0_22px_52px_rgba(15,23,42,0.2)] dark:shadow-[0_24px_56px_rgba(0,0,0,0.58)] p-1.5 space-y-1"
              >
                {ACCOUNT_ROLE_OPTIONS.map((option, index) => {
                  const selected = option.id === value;
                  return (
                    <button
                      key={option.id}
                      ref={(el) => {
                        optionRefs.current[index] = el;
                      }}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => selectOption(option.id)}
                      onKeyDown={(e) => handleOptionKeyDown(e, index)}
                      className={`w-full px-3 py-2.5 rounded-[4px] border-0 flex items-center justify-between gap-3 text-left cursor-pointer transition outline-none ${
                        selected
                          ? "bg-[#c81e32]/10 text-[#c81e32]"
                          : "bg-transparent hover:bg-black/[0.04] focus:bg-black/[0.04] dark:hover:bg-white/[0.06] dark:focus:bg-white/[0.06] text-[var(--text-primary)]"
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <strong className="block text-[13px] font-bold leading-snug">
                          {option.label}
                        </strong>
                        <span className="block text-[11.5px] text-[var(--text-tertiary)] leading-snug mt-0.5 whitespace-normal">
                          {option.description}
                        </span>
                      </div>
                      {selected && <CheckRoundedIcon sx={{ fontSize: 17 }} className="shrink-0" />}
                    </button>
                  );
                })}
              </m.div>
            )}
          </AnimatePresence>,
          portalTarget,
        )}
    </m.div>
  );
}

function OtpDigitRow({
  value,
  onChange,
  disabled = false,
  verified = false,
  label,
}: {
  value: string;
  onChange: (next: string) => void;
  disabled?: boolean;
  verified?: boolean;
  label: string;
}) {
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const reduceMotion = useReducedMotion();
  const digits = Array.from({ length: 6 }, (_, idx) => value[idx] || "");

  const updateAt = (index: number, char: string) => {
    const clean = char.replace(/\D/g, "");
    const next = [...digits];
    if (!clean) {
      next[index] = "";
      onChange(next.join(""));
      return;
    }
    const chars = clean.slice(0, 6 - index).split("");
    chars.forEach((c, offset) => {
      next[index + offset] = c;
    });
    onChange(next.join("").slice(0, 6));
    const focusIndex = Math.min(5, index + chars.length);
    inputRefs.current[focusIndex]?.focus();
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      e.preventDefault();
      inputRefs.current[index - 1]?.focus();
      const next = [...digits];
      next[index - 1] = "";
      onChange(next.join(""));
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pasted) return;
    e.preventDefault();
    onChange(pasted);
    inputRefs.current[Math.min(5, pasted.length - 1)]?.focus();
  };

  return (
    <div className="grid grid-cols-6 gap-2" role="group" aria-label={label}>
      {digits.map((digit, idx) => (
        <m.input
          key={idx}
          ref={(el) => {
            inputRefs.current[idx] = el;
          }}
          initial={reduceMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18, delay: idx * 0.03, ease: RV_EASE }}
          whileFocus={reduceMotion ? undefined : { y: -2 }}
          type="text"
          inputMode="numeric"
          maxLength={6}
          disabled={disabled || verified}
          value={digit}
          aria-label={`${label} digit ${idx + 1}`}
          onChange={(e) => updateAt(idx, e.target.value)}
          onKeyDown={(e) => handleKeyDown(idx, e)}
          onPaste={handlePaste}
          className={`h-11 w-full rounded-[8px] text-center text-[16px] font-bold tabular outline-none transition ${
            verified
              ? "bg-[#0d7a3e]/12 text-[#0d7a3e] dark:text-[#34d399] border border-[#0d7a3e]/35"
              : digit
                ? "bg-white dark:bg-[#161a29] text-[var(--text-primary)] border border-[#c81e32]/55 shadow-[0_2px_8px_rgba(200,30,50,0.08)]"
                : "bg-white dark:bg-[#161a29] text-[var(--text-primary)] border border-transparent shadow-[0_2px_10px_rgba(15,23,42,0.04)] focus:border-[#c81e32]/65 focus:ring-2 focus:ring-[#c81e32]/12"
          }`}
        />
      ))}
    </div>
  );
}

export function RegistrationFlow({
  state,
  onChange,
  onComplete,
  onGoToLogin,
  compact = false,
}: {
  state: RegistrationState;
  onChange: (patch: Partial<RegistrationState>) => void;
  onComplete: (fullName: string, role: AccountRoleId) => void;
  onGoToLogin: () => void;
  compact?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const [error, setError] = useState<string | null>(null);
  const [suggestionSeed, setSuggestionSeed] = useState(0);
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [emailCooldown, setEmailCooldown] = useState(30);
  const [phoneCooldown, setPhoneCooldown] = useState(30);
  const [emailOtpMsg, setEmailOtpMsg] = useState<string | null>(null);
  const [phoneOtpMsg, setPhoneOtpMsg] = useState<string | null>(null);

  useEffect(() => {
    if (state.step !== 4 || state.completed) return;
    const timer = window.setInterval(() => {
      setEmailCooldown((v) => (v > 0 ? v - 1 : 0));
      setPhoneCooldown((v) => (v > 0 ? v - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [state.step, state.completed]);

  const suggestions = useMemo(
    () => generateUsernameSuggestions(state.fullName, state.role, suggestionSeed),
    [state.fullName, state.role, suggestionSeed],
  );

  const usernameStatus = checkUsernameStatus(state.username);
  const passwordStrength = getPasswordStrength(state.password);
  const passwordChecks = getPasswordChecks(state.password, state.confirmPassword);
  const activeStepMeta = REGISTRATION_STEPS[state.step - 1];

  const goStep = (next: RegistrationStep) => {
    setError(null);
    onChange({ step: next, direction: next >= state.step ? 1 : -1 });
  };

  const handleStep1Submit = (e: FormEvent) => {
    e.preventDefault();
    const issue = validateStep1({
      fullName: state.fullName,
      email: state.email,
      phone: state.phone,
      role: state.role,
    });
    if (issue) {
      setError(issue.message);
      return;
    }
    goStep(2);
  };

  const handleStep2Submit = (e: FormEvent) => {
    e.preventDefault();
    const issue = validateStep2(state.username);
    if (issue) {
      setError(issue);
      return;
    }
    goStep(3);
  };

  const handleStep3Submit = (e: FormEvent) => {
    e.preventDefault();
    const issue = validateStep3(state.password, state.confirmPassword);
    if (issue) {
      setError(issue);
      return;
    }
    setEmailCooldown(30);
    setPhoneCooldown(30);
    goStep(4);
  };

  const verifyEmail = (code = state.emailOtp) => {
    const clean = code.replace(/\D/g, "");
    if (clean.length < 6) {
      setEmailOtpMsg("Enter the 6-digit email code.");
      return;
    }
    setEmailOtpMsg(null);
    onChange({ emailOtp: clean, emailVerified: true });
  };

  const verifyPhone = (code = state.phoneOtp) => {
    const clean = code.replace(/\D/g, "");
    if (clean.length < 6) {
      setPhoneOtpMsg("Enter the 6-digit phone code.");
      return;
    }
    setPhoneOtpMsg(null);
    onChange({ phoneOtp: clean, phoneVerified: true });
  };

  const handleFinalSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!state.emailVerified || !state.phoneVerified) {
      setError("Verify both your email and phone number to finish.");
      return;
    }
    setError(null);
    onChange({ completed: true });
    window.setTimeout(() => {
      onComplete(state.fullName.trim() || "Member", state.role);
    }, 900);
  };

  return (
    <div className="space-y-5">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          {state.step > 1 && !state.completed ? (
            <m.button
              type="button"
              whileHover={reduceMotion ? undefined : { x: -2 }}
              whileTap={reduceMotion ? undefined : { scale: 0.96 }}
              onClick={() => goStep((state.step - 1) as RegistrationStep)}
              className="h-8 px-2.5 -ml-2 rounded-[4px] bg-transparent hover:bg-black/[0.05] dark:hover:bg-white/[0.08] text-[12.5px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1 cursor-pointer border-0 transition"
            >
              <ArrowBackRoundedIcon sx={{ fontSize: 16 }} />
              <span>Back</span>
            </m.button>
          ) : (
            <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#c81e32]">
              {state.completed ? "Complete" : `Step ${state.step} of 4`}
            </span>
          )}

          {!state.completed && state.step > 1 && (
            <span className="text-[11px] font-bold text-[var(--text-tertiary)] tabular">
              Step {state.step} / 4
            </span>
          )}
        </div>

        <StepProgressRail
          step={state.step}
          completed={state.completed}
          onJump={(target) => goStep(target)}
        />

        {!state.completed && (
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={`heading-${state.step}`}
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: RV_EASE }}
              className="pt-1"
            >
              <h1
                className={`${
                  compact ? "text-[21px]" : "text-[25px]"
                } font-bold text-[var(--text-primary)] tracking-[-0.02em] leading-tight`}
              >
                {activeStepMeta.title}
              </h1>
              <p className="text-[13px] text-[var(--text-secondary)] mt-1 leading-relaxed">
                {activeStepMeta.subtitle}
              </p>
            </m.div>
          </AnimatePresence>
        )}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {state.completed ? (
          <m.div
            key="reg-done"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={RV_SPRING_SOFT}
            className="py-6 text-center space-y-2.5"
          >
            <m.div
              initial={reduceMotion ? false : { scale: 0.6 }}
              animate={{ scale: 1 }}
              transition={RV_SPRING}
              className="w-14 h-14 mx-auto rounded-[8px] bg-[#0d7a3e]/14 text-[#0d7a3e] grid place-items-center"
            >
              <CheckCircleRoundedIcon sx={{ fontSize: 32 }} />
            </m.div>
            <h2 className="text-[20px] font-bold text-[var(--text-primary)]">
              Welcome, {state.fullName.trim() || "Member"}
            </h2>
            <p className="text-[13px] text-[var(--text-secondary)]">
              @{state.username || "member"} is verified. Opening your feed...
            </p>
          </m.div>
        ) : state.step === 1 ? (
          <m.form
            key="reg-step-1"
            initial={reduceMotion ? false : { opacity: 0, x: state.direction * 22 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, x: state.direction * -22 }}
            transition={{ duration: 0.24, ease: RV_EASE }}
            onSubmit={handleStep1Submit}
            className="space-y-3"
            noValidate
          >
            <AnimatedAuthField
              label="Full Name"
              value={state.fullName}
              onChange={(next) => {
                onChange({ fullName: next });
                if (error) setError(null);
              }}
              autoComplete="name"
              delay={0}
              valid={state.fullName.trim().length >= 2}
              icon={<PersonOutlineRoundedIcon sx={{ fontSize: 18 }} />}
            />

            <AnimatedAuthField
              label="Email Address"
              type="email"
              value={state.email}
              onChange={(next) => {
                onChange({ email: next });
                if (error) setError(null);
              }}
              autoComplete="email"
              delay={0.04}
              valid={/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email.trim())}
              icon={<EmailOutlinedIcon sx={{ fontSize: 17 }} />}
            />

            <AnimatedAuthField
              label="Phone Number"
              type="tel"
              value={state.phone}
              onChange={(next) => {
                onChange({ phone: next });
                if (error) setError(null);
              }}
              autoComplete="tel"
              delay={0.08}
              valid={state.phone.replace(/\D/g, "").length >= 8}
              icon={<PhoneOutlinedIcon sx={{ fontSize: 17 }} />}
            />

            <RoleDropdown
              value={state.role}
              onChange={(nextRole) => {
                onChange({ role: nextRole });
                if (error) setError(null);
              }}
            />

            {error && (
              <m.p
                role="alert"
                initial={reduceMotion ? false : { opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-[12px] font-medium text-[#c81e32] pl-0.5"
              >
                {error}
              </m.p>
            )}

            <div className="flex justify-end pt-1">
              <m.button
                type="submit"
                whileHover={reduceMotion ? undefined : { y: -1 }}
                whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                className="h-10.5 min-w-[152px] px-7 rounded-[8px] bg-[#c81e32] hover:bg-[#ad1729] text-white text-[13.5px] font-bold cursor-pointer transition shadow-[0_8px_22px_rgba(200,30,50,0.24)] border-0"
              >
                Continue
              </m.button>
            </div>

            <div className="flex items-center gap-3 py-1.5">
              <span className="h-px flex-1 bg-[var(--border-subtle)]" />
              <span className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[var(--text-tertiary)]">
                or quick sign up
              </span>
              <span className="h-px flex-1 bg-[var(--border-subtle)]" />
            </div>

            <div className="flex items-center justify-center gap-2.5">
              <m.button
                type="button"
                whileHover={reduceMotion ? undefined : { y: -1 }}
                whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                onClick={() => onComplete("Google Member", state.role)}
                className="h-10 min-w-[114px] px-4.5 rounded-[8px] bg-white dark:bg-[#161a29] hover:bg-[#f8fafc] dark:hover:bg-white/[0.08] shadow-[0_2px_10px_rgba(15,23,42,0.04)] text-[13px] font-bold text-[var(--text-primary)] inline-flex items-center justify-center gap-2 cursor-pointer transition border-0"
              >
                <GoogleSignupMarkSvg size={15} />
                <span>Google</span>
              </m.button>
              <m.button
                type="button"
                whileHover={reduceMotion ? undefined : { y: -1 }}
                whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                onClick={() => onComplete("Apple Member", state.role)}
                className="h-10 min-w-[114px] px-4.5 rounded-[8px] bg-white dark:bg-[#161a29] hover:bg-[#f8fafc] dark:hover:bg-white/[0.08] shadow-[0_2px_10px_rgba(15,23,42,0.04)] text-[13px] font-bold text-[var(--text-primary)] inline-flex items-center justify-center gap-2 cursor-pointer transition border-0"
              >
                <AppleIcon sx={{ fontSize: 17 }} />
                <span>Apple</span>
              </m.button>
            </div>
          </m.form>
        ) : state.step === 2 ? (
          <m.form
            key="reg-step-2"
            initial={reduceMotion ? false : { opacity: 0, x: state.direction * 22 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, x: state.direction * -22 }}
            transition={{ duration: 0.24, ease: RV_EASE }}
            onSubmit={handleStep2Submit}
            className="space-y-4"
            noValidate
          >
            <div className="space-y-1.5">
              <AnimatedAuthField
                label="Choose a username"
                prefix="@"
                boldValue
                value={state.username}
                onChange={(next) => {
                  onChange({ username: sanitizeHandle(next) });
                  if (error) setError(null);
                }}
                autoComplete="username"
                error={usernameStatus === "taken"}
                valid={usernameStatus === "available"}
                rightSlot={
                  usernameStatus === "available" ? (
                    <m.span
                      initial={reduceMotion ? false : { scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={RV_SPRING}
                      className="inline-flex text-[#0d7a3e]"
                    >
                      <CheckCircleRoundedIcon sx={{ fontSize: 19 }} />
                    </m.span>
                  ) : undefined
                }
              />

              <div className="flex items-center justify-between text-[11.5px] px-0.5">
                {usernameStatus === "available" && (
                  <span className="font-bold text-[#0d7a3e] dark:text-[#34d399]">
                    @{state.username} is available
                  </span>
                )}
                {usernameStatus === "taken" && (
                  <span className="font-bold text-[#c81e32]">
                    @{state.username} is already taken
                  </span>
                )}
                {usernameStatus === "short" && (
                  <span className="text-[var(--text-tertiary)]">Use at least 3 characters</span>
                )}
                {usernameStatus === "empty" && (
                  <span className="text-[var(--text-tertiary)]">
                    Leave blank to pick from suggestions below
                  </span>
                )}
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold text-[var(--text-secondary)]">
                  <AutoAwesomeRoundedIcon sx={{ fontSize: 14, color: "#c81e32" }} />
                  Smart suggestions for {state.fullName.trim().split(" ")[0] || "you"}
                </span>
                <m.button
                  type="button"
                  whileTap={reduceMotion ? undefined : { scale: 0.94 }}
                  onClick={() => setSuggestionSeed((s) => s + 1)}
                  className="text-[11.5px] font-bold text-[#c81e32] inline-flex items-center gap-1 bg-transparent border-0 p-0 cursor-pointer hover:underline"
                >
                  <RefreshRoundedIcon sx={{ fontSize: 14 }} />
                  <span>Shuffle</span>
                </m.button>
              </div>

              <div className="flex flex-wrap gap-2">
                {suggestions.map((handle, idx) => {
                  const selected = state.username === handle;
                  return (
                    <m.button
                      key={`${suggestionSeed}-${handle}`}
                      type="button"
                      initial={reduceMotion ? false : { opacity: 0, scale: 0.9, y: 4 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ duration: 0.18, delay: idx * 0.03, ease: RV_EASE }}
                      whileHover={reduceMotion ? undefined : { y: -1 }}
                      whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                      onClick={() => {
                        onChange({ username: handle });
                        setError(null);
                      }}
                      className={`h-8.5 px-3 rounded-[4px] text-[12px] font-bold cursor-pointer border-0 transition ${
                        selected
                          ? "bg-[#c81e32] text-white shadow-[0_6px_14px_rgba(200,30,50,0.22)]"
                          : "bg-white dark:bg-[#161a29] text-[var(--text-primary)] shadow-[0_2px_8px_rgba(15,23,42,0.04)] hover:bg-[#c81e32]/10 hover:text-[#c81e32]"
                      }`}
                    >
                      @{handle}
                    </m.button>
                  );
                })}
              </div>
            </div>

            {error && (
              <p role="alert" className="text-[12px] font-medium text-[#c81e32] pl-0.5">
                {error}
              </p>
            )}

            <div className="flex justify-end pt-1">
              <m.button
                type="submit"
                whileHover={reduceMotion ? undefined : { y: -1 }}
                whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                className="h-10.5 min-w-[152px] px-7 rounded-[8px] bg-[#c81e32] hover:bg-[#ad1729] text-white text-[13.5px] font-bold cursor-pointer transition shadow-[0_8px_22px_rgba(200,30,50,0.24)] border-0"
              >
                Continue
              </m.button>
            </div>
          </m.form>
        ) : state.step === 3 ? (
          <m.form
            key="reg-step-3"
            initial={reduceMotion ? false : { opacity: 0, x: state.direction * 22 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, x: state.direction * -22 }}
            transition={{ duration: 0.24, ease: RV_EASE }}
            onSubmit={handleStep3Submit}
            className="space-y-3.5"
            noValidate
          >
            <AnimatedAuthField
              label="Create Password"
              type={showPass ? "text" : "password"}
              value={state.password}
              onChange={(next) => {
                onChange({ password: next });
                if (error) setError(null);
              }}
              autoComplete="new-password"
              delay={0}
              valid={passwordStrength.score === 4}
              icon={<LockOutlinedIcon sx={{ fontSize: 17 }} />}
              rightSlot={
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  aria-label={showPass ? "Hide password" : "Show password"}
                  className="w-8 h-8 rounded-full grid place-items-center text-[var(--text-tertiary)] hover:text-[var(--text-primary)] bg-transparent border-0 cursor-pointer"
                >
                  {showPass ? (
                    <VisibilityOffRoundedIcon sx={{ fontSize: 18 }} />
                  ) : (
                    <VisibilityRoundedIcon sx={{ fontSize: 18 }} />
                  )}
                </button>
              }
            />

            <AnimatedAuthField
              label="Confirm Password"
              type={showConfirmPass ? "text" : "password"}
              value={state.confirmPassword}
              onChange={(next) => {
                onChange({ confirmPassword: next });
                if (error) setError(null);
              }}
              autoComplete="new-password"
              delay={0.05}
              error={Boolean(state.confirmPassword) && !passwordChecks.matches}
              valid={passwordChecks.matches}
              icon={<LockOutlinedIcon sx={{ fontSize: 17 }} />}
              rightSlot={
                <button
                  type="button"
                  onClick={() => setShowConfirmPass((v) => !v)}
                  aria-label={showConfirmPass ? "Hide confirm password" : "Show confirm password"}
                  className="w-8 h-8 rounded-full grid place-items-center text-[var(--text-tertiary)] hover:text-[var(--text-primary)] bg-transparent border-0 cursor-pointer"
                >
                  {showConfirmPass ? (
                    <VisibilityOffRoundedIcon sx={{ fontSize: 18 }} />
                  ) : (
                    <VisibilityRoundedIcon sx={{ fontSize: 18 }} />
                  )}
                </button>
              }
            />

            <div className="space-y-2 pt-0.5">
              <div className="flex items-center gap-2.5">
                <div className="flex-1 grid grid-cols-4 gap-1.5">
                  {[1, 2, 3, 4].map((bar) => {
                    const filled = bar <= passwordStrength.score;
                    return (
                      <span
                        key={bar}
                        className="relative h-1.5 rounded-full bg-black/[0.08] dark:bg-white/[0.12] overflow-hidden"
                      >
                        <m.span
                          initial={false}
                          animate={{ scaleX: filled ? 1 : 0 }}
                          transition={RV_SPRING}
                          style={{
                            originX: 0,
                            backgroundColor: passwordStrength.color,
                          }}
                          className="absolute inset-0 rounded-full"
                        />
                      </span>
                    );
                  })}
                </div>
                <span
                  style={{ color: passwordStrength.label ? passwordStrength.color : "var(--text-tertiary)" }}
                  className="text-[11px] font-bold w-12 text-right"
                >
                  {passwordStrength.label || "Strength"}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 pt-1 text-[11.5px]">
                {[
                  { ok: passwordChecks.minLength, label: "8+ characters" },
                  { ok: passwordChecks.mixedCase, label: "Upper & lowercase" },
                  { ok: passwordChecks.numberOrSymbol, label: "Number or symbol" },
                  { ok: passwordChecks.matches, label: "Passwords match" },
                ].map((rule) => (
                  <m.div
                    key={rule.label}
                    animate={reduceMotion ? undefined : { scale: rule.ok ? [1, 1.04, 1] : 1 }}
                    transition={{ duration: 0.22 }}
                    className={`flex items-center gap-1.5 transition-colors ${
                      rule.ok
                        ? "text-[#0d7a3e] dark:text-[#34d399] font-bold"
                        : "text-[var(--text-tertiary)]"
                    }`}
                  >
                    <CheckCircleRoundedIcon sx={{ fontSize: 14 }} />
                    <span>{rule.label}</span>
                  </m.div>
                ))}
              </div>
            </div>

            {error && (
              <p role="alert" className="text-[12px] font-medium text-[#c81e32] pl-0.5">
                {error}
              </p>
            )}

            <div className="flex justify-end pt-1">
              <m.button
                type="submit"
                whileHover={reduceMotion ? undefined : { y: -1 }}
                whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                className="h-10.5 min-w-[196px] px-6 rounded-[8px] bg-[#c81e32] hover:bg-[#ad1729] text-white text-[13.5px] font-bold cursor-pointer transition shadow-[0_8px_22px_rgba(200,30,50,0.24)] border-0"
              >
                Send Verification Codes
              </m.button>
            </div>
          </m.form>
        ) : (
          <m.form
            key="reg-step-4"
            initial={reduceMotion ? false : { opacity: 0, x: state.direction * 22 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, x: state.direction * -22 }}
            transition={{ duration: 0.24, ease: RV_EASE }}
            onSubmit={handleFinalSubmit}
            className="space-y-4"
            noValidate
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <EmailOutlinedIcon sx={{ fontSize: 16 }} className="text-[#c81e32] shrink-0" />
                  <div className="min-w-0">
                    <span className="block text-[10.5px] font-bold uppercase tracking-[0.05em] text-[var(--text-secondary)]">
                      Email Verification Code
                    </span>
                    <span className="block text-[12px] font-medium text-[var(--text-primary)] truncate">
                      {maskEmail(state.email || "you@example.com")}
                    </span>
                  </div>
                </div>
                {state.emailVerified ? (
                  <m.span
                    initial={reduceMotion ? false : { scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={RV_SPRING}
                    className="text-[11px] font-bold text-[#0d7a3e] dark:text-[#34d399] inline-flex items-center gap-1 shrink-0"
                  >
                    <CheckCircleRoundedIcon sx={{ fontSize: 14 }} />
                    Verified
                  </m.span>
                ) : (
                  <button
                    type="button"
                    disabled={emailCooldown > 0}
                    onClick={() => setEmailCooldown(30)}
                    className="text-[11px] font-bold text-[#c81e32] disabled:text-[var(--text-tertiary)] bg-transparent border-0 p-0 cursor-pointer disabled:cursor-default shrink-0"
                  >
                    {emailCooldown > 0 ? `Resend ${emailCooldown}s` : "Resend"}
                  </button>
                )}
              </div>

              <OtpDigitRow
                label="Email Verification Code"
                value={state.emailOtp}
                verified={state.emailVerified}
                onChange={(next) => {
                  onChange({ emailOtp: next });
                  if (emailOtpMsg) setEmailOtpMsg(null);
                  if (next.length === 6) verifyEmail(next);
                }}
              />

              {emailOtpMsg ? (
                <p className="text-[11px] text-[#c81e32] font-medium px-0.5">{emailOtpMsg}</p>
              ) : (
                <p className="text-[11px] text-[var(--text-tertiary)] px-0.5">
                  {state.emailVerified ? "Email confirmed." : "Enter the 6-digit code sent to your inbox."}
                </p>
              )}
            </div>

            <div className="h-px bg-[var(--border-subtle)]" />

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <PhoneOutlinedIcon sx={{ fontSize: 16 }} className="text-[#c81e32] shrink-0" />
                  <div className="min-w-0">
                    <span className="block text-[10.5px] font-bold uppercase tracking-[0.05em] text-[var(--text-secondary)]">
                      Phone Verification Code
                    </span>
                    <span className="block text-[12px] font-medium text-[var(--text-primary)] truncate">
                      {maskPhone(state.phone || "9876543210")}
                    </span>
                  </div>
                </div>
                {state.phoneVerified ? (
                  <m.span
                    initial={reduceMotion ? false : { scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={RV_SPRING}
                    className="text-[11px] font-bold text-[#0d7a3e] dark:text-[#34d399] inline-flex items-center gap-1 shrink-0"
                  >
                    <CheckCircleRoundedIcon sx={{ fontSize: 14 }} />
                    Verified
                  </m.span>
                ) : (
                  <button
                    type="button"
                    disabled={phoneCooldown > 0}
                    onClick={() => setPhoneCooldown(30)}
                    className="text-[11px] font-bold text-[#c81e32] disabled:text-[var(--text-tertiary)] bg-transparent border-0 p-0 cursor-pointer disabled:cursor-default shrink-0"
                  >
                    {phoneCooldown > 0 ? `Resend ${phoneCooldown}s` : "Resend"}
                  </button>
                )}
              </div>

              <OtpDigitRow
                label="Phone Verification Code"
                value={state.phoneOtp}
                verified={state.phoneVerified}
                onChange={(next) => {
                  onChange({ phoneOtp: next });
                  if (phoneOtpMsg) setPhoneOtpMsg(null);
                  if (next.length === 6) verifyPhone(next);
                }}
              />

              {phoneOtpMsg ? (
                <p className="text-[11px] text-[#c81e32] font-medium px-0.5">{phoneOtpMsg}</p>
              ) : (
                <p className="text-[11px] text-[var(--text-tertiary)] px-0.5">
                  {state.phoneVerified ? "Phone confirmed." : "Enter the 6-digit SMS code sent to your mobile."}
                </p>
              )}
            </div>

            {error && (
              <p role="alert" className="text-[12px] font-medium text-[#c81e32] pl-0.5">
                {error}
              </p>
            )}

            <div className="flex justify-end pt-1">
              <m.button
                type="submit"
                disabled={!state.emailVerified || !state.phoneVerified}
                whileHover={
                  !state.emailVerified || !state.phoneVerified || reduceMotion
                    ? undefined
                    : { y: -1 }
                }
                whileTap={
                  !state.emailVerified || !state.phoneVerified || reduceMotion
                    ? undefined
                    : { scale: 0.98 }
                }
                className="h-10.5 min-w-[208px] px-6 rounded-[8px] bg-[#0d7a3e] hover:bg-[#0a6332] disabled:bg-black/15 dark:disabled:bg-white/15 disabled:text-[var(--text-tertiary)] text-white text-[13.5px] font-bold cursor-pointer disabled:cursor-not-allowed transition shadow-[0_8px_22px_rgba(13,122,62,0.22)] disabled:shadow-none border-0"
              >
                Finish &amp; Enter Realty Vids
              </m.button>
            </div>
          </m.form>
        )}
      </AnimatePresence>

      {!state.completed && (
        <p className="text-center lg:text-left text-[13.5px] text-[var(--text-secondary)]">
          Already have an account?{" "}
          <button
            type="button"
            onClick={onGoToLogin}
            className="font-bold text-[#c81e32] underline bg-transparent border-0 p-0 cursor-pointer"
          >
            Log in
          </button>
        </p>
      )}
    </div>
  );
}
