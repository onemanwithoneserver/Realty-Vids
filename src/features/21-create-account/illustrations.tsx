import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import { RV_EASE, RV_SPRING, RV_SPRING_SOFT } from "../../components/common";
import type { RegistrationStep } from "./data";

export function GoogleSignupMarkSvg({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

const STEP_COPY: Record<RegistrationStep | "done", { heading: string; body: string }> = {
  1: {
    heading: "Build your property identity",
    body: "Join buyers, developers, channel partners, and architects discovering spaces through film.",
  },
  2: {
    heading: "Claim your unique @handle",
    body: "Make it easy for teams and creators to tag, follow, and share curated walkthroughs with you.",
  },
  3: {
    heading: "Protected from day one",
    body: "Your saved tours, watch history, and enquiries stay guarded with strong account security.",
  },
  4: {
    heading: "Dual-verified trust",
    body: "Confirming both email and phone keeps communities authentic and enquiries genuine.",
  },
  done: {
    heading: "You are ready to explore",
    body: "Your personalized Reels, full walkthroughs, and insights feed is all set.",
  },
};

export function SignupStepIllustration({
  step,
  completed = false,
  usernamePreview = "",
  emailVerified = false,
  phoneVerified = false,
  compact = false,
}: {
  step: RegistrationStep;
  completed?: boolean;
  usernamePreview?: string;
  emailVerified?: boolean;
  phoneVerified?: boolean;
  compact?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const activeKey: RegistrationStep | "done" = completed ? "done" : step;
  const copy = STEP_COPY[activeKey];

  return (
    <div
      className={`relative w-full mx-auto select-none flex flex-col items-center ${
        compact ? "max-w-[380px] gap-2" : "max-w-[460px] gap-6"
      }`}
    >
      <div
        className={`relative w-full flex items-center justify-center overflow-visible ${
          compact ? "h-[164px]" : "aspect-[4/3.1]"
        }`}
      >
        <svg
          viewBox="0 0 420 312"
          fill="none"
          className="absolute inset-0 w-full h-full overflow-visible"
          aria-hidden="true"
        >
          <line x1="24" y1="92" x2="396" y2="92" stroke="currentColor" strokeOpacity="0.045" strokeWidth="1" />
          <line x1="24" y1="164" x2="396" y2="164" stroke="currentColor" strokeOpacity="0.045" strokeWidth="1" />
          <line x1="130" y1="20" x2="130" y2="264" stroke="currentColor" strokeOpacity="0.045" strokeWidth="1" />
          <line x1="210" y1="20" x2="210" y2="264" stroke="currentColor" strokeOpacity="0.045" strokeWidth="1" />
          <line x1="290" y1="20" x2="290" y2="264" stroke="currentColor" strokeOpacity="0.045" strokeWidth="1" />

          <rect x="60" y="264" width="300" height="8" rx="2" fill="currentColor" fillOpacity="0.06" />
          <path
            d="M44 264H376"
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>

        <AnimatePresence mode="wait">
          {activeKey === 1 && (
            <m.svg
              key="step-1-art"
              viewBox="0 0 360 272"
              fill="none"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.94, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.95, y: -8 }}
              transition={{ duration: 0.3, ease: RV_EASE }}
              className={`relative z-[1] h-auto ${compact ? "w-[68%]" : "w-[86%]"}`}
              aria-hidden="true"
            >
              <m.path
                d="M84 226V118L150 80L216 118V226"
                fill="var(--bg-elevated)"
                stroke="currentColor"
                strokeOpacity="0.3"
                strokeWidth="1.6"
                strokeLinejoin="round"
                initial={reduceMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.72, ease: RV_EASE }}
              />
              <path
                d="M132 226V168H170V226"
                fill="#0d7a3e"
                fillOpacity="0.12"
                stroke="#0d7a3e"
                strokeOpacity="0.55"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              <m.rect
                x="114"
                y="118"
                width="26"
                height="20"
                rx="2"
                fill="#c81e32"
                fillOpacity="0.2"
                animate={reduceMotion ? undefined : { opacity: [0.4, 0.95, 0.4] }}
                transition={{ duration: 2.6, repeat: Infinity }}
              />
              <m.rect
                x="162"
                y="118"
                width="26"
                height="20"
                rx="2"
                fill="#1d4ed8"
                fillOpacity="0.2"
                animate={reduceMotion ? undefined : { opacity: [0.9, 0.35, 0.9] }}
                transition={{ duration: 2.9, repeat: Infinity }}
              />
              <m.g
                animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
              >
                <rect
                  x="212"
                  y="70"
                  width="96"
                  height="108"
                  rx="8"
                  fill="white"
                  stroke="currentColor"
                  strokeOpacity="0.12"
                  strokeWidth="1"
                />
                <rect x="242" y="92" width="36" height="36" rx="4" fill="#c81e32" fillOpacity="0.14" />
                <rect x="253" y="99" width="14" height="12" rx="3" fill="#c81e32" />
                <path d="M247 122C249 116 271 116 273 122" fill="#c81e32" />
                <rect x="228" y="140" width="64" height="7" rx="2" fill="#111116" fillOpacity="0.16" />
                <rect x="236" y="154" width="48" height="6" rx="2" fill="#0d7a3e" fillOpacity="0.5" />
              </m.g>
              <rect x="284" y="198" width="14" height="28" rx="2" fill="#0d7a3e" fillOpacity="0.22" />
              <rect x="302" y="206" width="10" height="20" rx="2" fill="#0d7a3e" fillOpacity="0.32" />
              <rect x="64" y="202" width="12" height="24" rx="2" fill="#0d7a3e" fillOpacity="0.2" />
            </m.svg>
          )}

          {activeKey === 2 && (
            <m.div
              key="step-2-art"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.94, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.95, y: -8 }}
              transition={RV_SPRING_SOFT}
              className={`relative z-[1] flex flex-col items-center ${
                compact ? "gap-2.5 scale-90" : "gap-4"
              }`}
            >
              <m.div
                animate={reduceMotion ? undefined : { y: [0, -5, 0] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                className="px-5 py-3.5 rounded-[8px] bg-white dark:bg-[#1a1f32] shadow-[0_20px_46px_rgba(15,23,42,0.14)] flex items-center gap-3"
              >
                <m.span
                  animate={reduceMotion ? undefined : { scale: [1, 1.07, 1] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                  className="w-9.5 h-9.5 rounded-[4px] bg-[#c81e32] text-white text-[19px] font-bold grid place-items-center shrink-0"
                >
                  @
                </m.span>
                <span className="text-[18px] font-bold text-[var(--text-primary)] tracking-[-0.01em] max-w-[190px] truncate">
                  {usernamePreview || "choose.handle"}
                </span>
              </m.div>

              <div className="flex items-center gap-2">
                {["homes", "advisor", "studio"].map((tag, idx) => (
                  <m.span
                    key={tag}
                    initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                    animate={
                      reduceMotion
                        ? { opacity: 1, y: 0 }
                        : { opacity: 1, y: [0, idx % 2 === 0 ? -4 : 4, 0] }
                    }
                    transition={
                      reduceMotion
                        ? { duration: 0.2 }
                        : { duration: 3 + idx * 0.5, delay: idx * 0.08, repeat: Infinity, ease: "easeInOut" }
                    }
                    className={`px-3 py-1 rounded-[4px] text-[11px] font-bold ${
                      idx === 0
                        ? "bg-[#0d7a3e]/12 text-[#0d7a3e] dark:text-[#34d399]"
                        : idx === 1
                          ? "bg-[#1d4ed8]/12 text-[#1d4ed8] dark:text-[#60a5fa]"
                          : "bg-[#c81e32]/12 text-[#c81e32]"
                    }`}
                  >
                    .{tag}
                  </m.span>
                ))}
              </div>
            </m.div>
          )}

          {activeKey === 3 && (
            <m.svg
              key="step-3-art"
              viewBox="0 0 320 256"
              fill="none"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.92, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.95, y: -8 }}
              transition={{ duration: 0.3, ease: RV_EASE }}
              className={`relative z-[1] h-auto ${compact ? "w-[50%]" : "w-[68%]"}`}
              aria-hidden="true"
            >
              <m.path
                d="M160 30L244 66V128C244 177.5 208 212.5 160 230C112 212.5 76 177.5 76 128V66L160 30Z"
                fill="var(--bg-elevated)"
                stroke="#0d7a3e"
                strokeOpacity="0.48"
                strokeWidth="2"
                strokeLinejoin="round"
                initial={reduceMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.85, ease: RV_EASE }}
              />
              <m.path
                d="M138 116V100C138 89 147 80 160 80C173 80 182 89 182 100V116"
                stroke="#111116"
                className="dark:stroke-white"
                strokeWidth="5"
                strokeLinecap="round"
                initial={reduceMotion ? false : { y: -7 }}
                animate={{ y: 0 }}
                transition={RV_SPRING_SOFT}
              />
              <rect x="128" y="112" width="64" height="52" rx="8" fill="#c81e32" />
              <rect x="155" y="128" width="10" height="10" rx="2" fill="#ffffff" />
              <rect x="157.5" y="136" width="5" height="14" rx="2" fill="#ffffff" />
              {[0, 1, 2, 3].map((bar) => (
                <m.rect
                  key={bar}
                  x={124 + bar * 19}
                  y="186"
                  width="15"
                  height="5"
                  rx="2"
                  fill="#0d7a3e"
                  animate={
                    reduceMotion
                      ? undefined
                      : { opacity: [0.28, 1, 0.28] }
                  }
                  transition={{ duration: 1.6, delay: bar * 0.18, repeat: Infinity }}
                />
              ))}
            </m.svg>
          )}

          {activeKey === 4 && (
            <m.div
              key="step-4-art"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.94, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.95, y: -8 }}
              transition={RV_SPRING}
              className={`relative z-[1] flex items-center justify-center ${
                compact ? "gap-3.5 scale-90" : "gap-6"
              }`}
            >
              <m.div
                animate={reduceMotion ? undefined : { y: [0, -5, 0] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
                className={`w-[124px] p-4 rounded-[8px] shadow-[0_18px_38px_rgba(15,23,42,0.12)] flex flex-col items-center gap-2 transition-colors ${
                  emailVerified
                    ? "bg-[#0d7a3e] text-white"
                    : "bg-white dark:bg-[#1a1f32] text-[var(--text-primary)]"
                }`}
              >
                <svg width="34" height="26" viewBox="0 0 34 26" fill="none" aria-hidden="true">
                  <rect
                    x="1.5"
                    y="1.5"
                    width="31"
                    height="23"
                    rx="4"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d="M3 4L17 15L31 4"
                    stroke={emailVerified ? "#ffffff" : "#c81e32"}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="text-[11.5px] font-bold">
                  {emailVerified ? "Email Verified" : "Email OTP"}
                </span>
              </m.div>

              <div className="flex items-center gap-1">
                {[0, 1, 2].map((i) => (
                  <m.span
                    key={i}
                    animate={
                      reduceMotion
                        ? undefined
                        : { opacity: [0.25, 1, 0.25] }
                    }
                    transition={{ duration: 1.4, delay: i * 0.2, repeat: Infinity }}
                    className={`w-2.5 h-1 rounded-[1px] ${
                      emailVerified && phoneVerified ? "bg-[#0d7a3e]" : "bg-[#c81e32]"
                    }`}
                  />
                ))}
              </div>

              <m.div
                animate={reduceMotion ? undefined : { y: [0, 5, 0] }}
                transition={{ duration: 3.9, repeat: Infinity, ease: "easeInOut" }}
                className={`w-[124px] p-4 rounded-[8px] shadow-[0_18px_38px_rgba(15,23,42,0.12)] flex flex-col items-center gap-2 transition-colors ${
                  phoneVerified
                    ? "bg-[#0d7a3e] text-white"
                    : "bg-white dark:bg-[#1a1f32] text-[var(--text-primary)]"
                }`}
              >
                <svg width="24" height="32" viewBox="0 0 24 32" fill="none" aria-hidden="true">
                  <rect
                    x="2"
                    y="1.5"
                    width="20"
                    height="29"
                    rx="4"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <rect
                    x="9.5"
                    y="24.5"
                    width="5"
                    height="2.5"
                    rx="1"
                    fill={phoneVerified ? "#ffffff" : "#c81e32"}
                  />
                  <line
                    x1="8.5"
                    y1="5.5"
                    x2="15.5"
                    y2="5.5"
                    stroke="currentColor"
                    strokeOpacity="0.45"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="text-[11.5px] font-bold">
                  {phoneVerified ? "Phone Verified" : "Phone OTP"}
                </span>
              </m.div>
            </m.div>
          )}

          {activeKey === "done" && (
            <m.div
              key="step-done-art"
              initial={reduceMotion ? false : { scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={RV_SPRING_SOFT}
              className="relative z-[1] flex items-center justify-center"
            >
              <div className="p-3 rounded-[8px] bg-[#0d7a3e]/12">
                <div
                  className={`rounded-[8px] bg-[#0d7a3e] text-white grid place-items-center shadow-[0_18px_36px_rgba(13,122,62,0.32)] ${
                    compact ? "w-14 h-14" : "w-20 h-20"
                  }`}
                >
                  <CheckRoundedIcon sx={{ fontSize: compact ? 30 : 40 }} />
                </div>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </div>

      {!compact && (
        <AnimatePresence mode="wait">
          <m.div
            key={activeKey}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: RV_EASE }}
            className="text-center max-w-[360px] space-y-1.5"
          >
            <h2 className="text-[22px] font-bold text-[var(--text-primary)] leading-snug">
              {copy.heading}
            </h2>
            <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed">
              {copy.body}
            </p>
          </m.div>
        </AnimatePresence>
      )}
    </div>
  );
}
