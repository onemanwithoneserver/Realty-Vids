import { useRef, useState } from "react";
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

function RealisticHouseArtwork() {
  return (
    <svg viewBox="0 0 240 200" fill="none" className="w-full h-full overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id="su-wall-lit" x1="0" y1="0" x2="0.15" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="70%" stopColor="#f1f5f9" />
          <stop offset="100%" stopColor="#e2e8f0" />
        </linearGradient>
        <linearGradient id="su-wall-shade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d5dfed" />
          <stop offset="100%" stopColor="#b8c6db" />
        </linearGradient>
        <linearGradient id="su-roof" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c81e32" />
          <stop offset="100%" stopColor="#881337" />
        </linearGradient>
        <linearGradient id="su-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#bae6fd" />
          <stop offset="50%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>
        <linearGradient id="su-warm" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
        <linearGradient id="su-foliage" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#34d399" />
          <stop offset="100%" stopColor="#065f46" />
        </linearGradient>
        <radialGradient id="su-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0f172a" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="122" cy="176" rx="96" ry="13" fill="url(#su-shadow)" />

      <polygon points="44,86 168,86 168,172 44,172" fill="url(#su-wall-lit)" stroke="#64748b" strokeOpacity="0.32" strokeWidth="1.1" />
      <polygon points="168,86 192,96 192,172 168,172" fill="url(#su-wall-shade)" />

      <polygon points="34,90 106,42 178,90 170,94 106,52 42,94" fill="url(#su-roof)" />
      <polygon points="106,42 178,90 200,99 128,51" fill="#7f1d1d" />
      <rect x="142" y="42" width="13" height="20" rx="2" fill="#334155" />

      <rect x="60" y="100" width="34" height="22" rx="2" fill="url(#su-warm)" stroke="#475569" strokeOpacity="0.35" strokeWidth="1" />
      <line x1="77" y1="100" x2="77" y2="122" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1.2" />

      <rect x="120" y="100" width="34" height="22" rx="2" fill="url(#su-glass)" stroke="#475569" strokeOpacity="0.35" strokeWidth="1" />
      <line x1="126" y1="120" x2="142" y2="102" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="1.5" />

      <rect x="54" y="122" width="106" height="4" rx="1" fill="#94a3b8" fillOpacity="0.55" />

      <rect x="92" y="134" width="28" height="38" rx="2" fill="#1e293b" />
      <rect x="95" y="137" width="22" height="35" rx="1.5" fill="url(#su-warm)" fillOpacity="0.62" />
      <rect x="60" y="136" width="24" height="24" rx="2" fill="url(#su-glass)" />
      <rect x="128" y="136" width="26" height="24" rx="2" fill="url(#su-glass)" />

      <circle cx="32" cy="156" r="13" fill="url(#su-foliage)" />
      <rect x="30" y="164" width="4" height="8" rx="1" fill="#78350f" />
      <circle cx="204" cy="158" r="11" fill="url(#su-foliage)" />
      <rect x="202" y="165" width="3.5" height="7" rx="1" fill="#78350f" />
    </svg>
  );
}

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
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [frontItem, setFrontItem] = useState<string>("primary");
  const activeKey: RegistrationStep | "done" = completed ? "done" : step;
  const copy = STEP_COPY[activeKey];

  return (
    <div
      className={`relative w-full mx-auto select-none flex flex-col items-center ${
        compact ? "max-w-[380px] gap-2" : "max-w-[460px] gap-6"
      }`}
    >
      <div
        ref={stageRef}
        className={`relative w-full flex items-center justify-center overflow-visible ${
          compact ? "h-[176px]" : "aspect-[4/3.1]"
        }`}
      >
        <svg
          viewBox="0 0 420 312"
          fill="none"
          className="absolute inset-0 w-full h-full overflow-visible pointer-events-none"
          aria-hidden="true"
        >
          <line x1="24" y1="92" x2="396" y2="92" stroke="currentColor" strokeOpacity="0.045" strokeWidth="1" />
          <line x1="24" y1="164" x2="396" y2="164" stroke="currentColor" strokeOpacity="0.045" strokeWidth="1" />
          <line x1="130" y1="20" x2="130" y2="264" stroke="currentColor" strokeOpacity="0.045" strokeWidth="1" />
          <line x1="210" y1="20" x2="210" y2="264" stroke="currentColor" strokeOpacity="0.045" strokeWidth="1" />
          <line x1="290" y1="20" x2="290" y2="264" stroke="currentColor" strokeOpacity="0.045" strokeWidth="1" />

          <path
            d="M44 264H376"
            stroke="currentColor"
            strokeOpacity="0.18"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>

        <AnimatePresence mode="wait">
          {activeKey === 1 && (
            <m.div
              key="step-1-art"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96, y: -6 }}
              transition={{ duration: 0.28, ease: RV_EASE }}
              className="relative z-[1] w-full h-full flex items-center justify-center"
            >
              <m.div
                drag
                dragConstraints={stageRef}
                dragElastic={0.08}
                dragMomentum={false}
                whileHover={reduceMotion ? undefined : { scale: 1.02 }}
                whileDrag={reduceMotion ? undefined : { scale: 1.05 }}
                onPointerDown={() => setFrontItem("house")}
                aria-label="Draggable house illustration"
                style={{ zIndex: frontItem === "house" ? 14 : 10 }}
                className={`cursor-grab active:cursor-grabbing touch-none drop-shadow-[0_12px_20px_rgba(15,23,42,0.14)] ${
                  compact ? "w-[176px] h-[146px] -ml-10" : "w-[260px] h-[216px] -ml-14"
                }`}
              >
                <RealisticHouseArtwork />
              </m.div>

              <m.div
                drag
                dragConstraints={stageRef}
                dragElastic={0.08}
                dragMomentum={false}
                whileHover={reduceMotion ? undefined : { scale: 1.03 }}
                whileDrag={reduceMotion ? undefined : { scale: 1.06 }}
                onPointerDown={() => setFrontItem("identity")}
                aria-label="Draggable identity card"
                style={{ zIndex: frontItem === "identity" ? 14 : 12 }}
                className={`absolute cursor-grab active:cursor-grabbing touch-none ${
                  compact ? "right-[8%] top-[14%]" : "right-[6%] top-[14%]"
                }`}
              >
                <m.div
                  animate={reduceMotion ? undefined : { y: [0, -5, 0] }}
                  transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
                  className={`rounded-[8px] bg-white dark:bg-[#1a1f32] border border-[var(--border-subtle)] shadow-[var(--shadow-lg)] flex flex-col items-center ${
                    compact ? "w-[88px] p-2.5 gap-2" : "w-[116px] p-3.5 gap-2.5"
                  }`}
                >
                  <div
                    className={`rounded-[4px] bg-[#c81e32]/12 border border-[#c81e32]/25 grid place-items-center ${
                      compact ? "w-9 h-9" : "w-11 h-11"
                    }`}
                  >
                    <svg width={compact ? 20 : 24} height={compact ? 20 : 24} viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <circle cx="12" cy="8.5" r="4" fill="#c81e32" />
                      <path d="M5 19.5C6.2 15.8 17.8 15.8 19 19.5" fill="#c81e32" />
                    </svg>
                  </div>
                  <div className="w-full space-y-1.5">
                    <div className="h-1.5 w-4/5 mx-auto rounded-[2px] bg-[#111116]/20 dark:bg-white/25" />
                    <div className="h-1.5 w-3/5 mx-auto rounded-[2px] bg-[#0d7a3e]/65" />
                  </div>
                </m.div>
              </m.div>
            </m.div>
          )}

          {activeKey === 2 && (
            <m.div
              key="step-2-art"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.95, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96, y: -6 }}
              transition={RV_SPRING_SOFT}
              className={`relative z-[1] flex flex-col items-center ${
                compact ? "gap-2.5 scale-90" : "gap-4"
              }`}
            >
              <m.div
                drag
                dragConstraints={stageRef}
                dragElastic={0.08}
                dragMomentum={false}
                whileHover={reduceMotion ? undefined : { scale: 1.02 }}
                whileDrag={reduceMotion ? undefined : { scale: 1.05 }}
                onPointerDown={() => setFrontItem("handle")}
                style={{ zIndex: frontItem === "handle" ? 14 : 11 }}
                className="cursor-grab active:cursor-grabbing touch-none"
              >
                <m.div
                  animate={reduceMotion ? undefined : { y: [0, -4, 0] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                  className="px-5 py-3.5 rounded-[8px] bg-white dark:bg-[#1a1f32] border border-[var(--border-subtle)] shadow-[var(--shadow-lg)] flex items-center gap-3"
                >
                  <span className="w-9.5 h-9.5 rounded-[4px] bg-gradient-to-br from-[#c81e32] to-[#8f1222] text-white text-[19px] font-bold grid place-items-center shrink-0 shadow-[var(--shadow-sm)]">
                    @
                  </span>
                  <span className="text-[18px] font-bold text-[var(--text-primary)] tracking-[-0.01em] max-w-[190px] truncate">
                    {usernamePreview || "choose.handle"}
                  </span>
                </m.div>
              </m.div>

              <div className="flex items-center gap-2">
                {["homes", "advisor", "studio"].map((tag, idx) => (
                  <m.span
                    key={tag}
                    drag
                    dragConstraints={stageRef}
                    dragElastic={0.1}
                    dragMomentum={false}
                    whileDrag={reduceMotion ? undefined : { scale: 1.08 }}
                    onPointerDown={() => setFrontItem(tag)}
                    style={{ zIndex: frontItem === tag ? 14 : 10 }}
                    className={`px-3 py-1 rounded-[4px] border text-[11px] font-bold cursor-grab active:cursor-grabbing touch-none shadow-[var(--shadow-xs)] ${
                      idx === 0
                        ? "bg-[#0d7a3e]/12 border-[#0d7a3e]/25 text-[#0d7a3e] dark:text-[#34d399]"
                        : idx === 1
                          ? "bg-[#1d4ed8]/12 border-[#1d4ed8]/25 text-[#1d4ed8] dark:text-[#60a5fa]"
                          : "bg-[#c81e32]/12 border-[#c81e32]/25 text-[#c81e32]"
                    }`}
                  >
                    .{tag}
                  </m.span>
                ))}
              </div>
            </m.div>
          )}

          {activeKey === 3 && (
            <m.div
              key="step-3-art"
              drag
              dragConstraints={stageRef}
              dragElastic={0.08}
              dragMomentum={false}
              whileHover={reduceMotion ? undefined : { scale: 1.02 }}
              whileDrag={reduceMotion ? undefined : { scale: 1.05 }}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.94, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.95, y: -6 }}
              transition={{ duration: 0.28, ease: RV_EASE }}
              className={`relative z-[1] cursor-grab active:cursor-grabbing touch-none drop-shadow-[0_14px_24px_rgba(15,23,42,0.16)] ${
                compact ? "w-[50%]" : "w-[68%]"
              }`}
            >
              <svg viewBox="0 0 320 256" fill="none" className="w-full h-auto" aria-hidden="true">
                <defs>
                  <linearGradient id="su-shield-face" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="100%" stopColor="#e2e8f0" />
                  </linearGradient>
                  <linearGradient id="su-lock-body" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#dc263e" />
                    <stop offset="100%" stopColor="#991b2b" />
                  </linearGradient>
                </defs>
                <path
                  d="M160 30L244 66V128C244 177.5 208 212.5 160 230C112 212.5 76 177.5 76 128V66L160 30Z"
                  fill="url(#su-shield-face)"
                  stroke="#0d7a3e"
                  strokeOpacity="0.5"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d="M160 30L244 66V128C244 177.5 208 212.5 160 230V30Z"
                  fill="#0f172a"
                  fillOpacity="0.045"
                />
                <m.path
                  d="M138 116V100C138 89 147 80 160 80C173 80 182 89 182 100V116"
                  stroke="#1e293b"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  initial={reduceMotion ? false : { y: -6 }}
                  animate={{ y: 0 }}
                  transition={RV_SPRING_SOFT}
                />
                <rect x="128" y="112" width="64" height="52" rx="6" fill="url(#su-lock-body)" />
                <rect x="132" y="116" width="56" height="4" rx="2" fill="#ffffff" fillOpacity="0.22" />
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
                    animate={reduceMotion ? undefined : { opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1.6, delay: bar * 0.18, repeat: Infinity }}
                  />
                ))}
              </svg>
            </m.div>
          )}

          {activeKey === 4 && (
            <m.div
              key="step-4-art"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.95, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96, y: -6 }}
              transition={RV_SPRING}
              className={`relative z-[1] flex items-center justify-center ${
                compact ? "gap-3.5 scale-90" : "gap-6"
              }`}
            >
              <m.div
                drag
                dragConstraints={stageRef}
                dragElastic={0.08}
                dragMomentum={false}
                whileHover={reduceMotion ? undefined : { scale: 1.03 }}
                whileDrag={reduceMotion ? undefined : { scale: 1.06 }}
                onPointerDown={() => setFrontItem("email")}
                style={{ zIndex: frontItem === "email" ? 14 : 11 }}
                className="cursor-grab active:cursor-grabbing touch-none"
              >
                <m.div
                  animate={reduceMotion ? undefined : { y: [0, -4, 0] }}
                  transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
                  className={`w-[124px] p-4 rounded-[8px] border shadow-[var(--shadow-lg)] flex flex-col items-center gap-2 transition-colors ${
                    emailVerified
                      ? "bg-[#0d7a3e] border-[#0d7a3e] text-white"
                      : "bg-white dark:bg-[#1a1f32] border-[var(--border-subtle)] text-[var(--text-primary)]"
                  }`}
                >
                  <svg width="34" height="26" viewBox="0 0 34 26" fill="none" aria-hidden="true">
                    <rect x="1.5" y="1.5" width="31" height="23" rx="4" stroke="currentColor" strokeWidth="2" />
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
              </m.div>

              <div className="flex items-center gap-1 pointer-events-none">
                {[0, 1, 2].map((i) => (
                  <m.span
                    key={i}
                    animate={reduceMotion ? undefined : { opacity: [0.25, 1, 0.25] }}
                    transition={{ duration: 1.4, delay: i * 0.2, repeat: Infinity }}
                    className={`w-2.5 h-1 rounded-[1px] ${
                      emailVerified && phoneVerified ? "bg-[#0d7a3e]" : "bg-[#c81e32]"
                    }`}
                  />
                ))}
              </div>

              <m.div
                drag
                dragConstraints={stageRef}
                dragElastic={0.08}
                dragMomentum={false}
                whileHover={reduceMotion ? undefined : { scale: 1.03 }}
                whileDrag={reduceMotion ? undefined : { scale: 1.06 }}
                onPointerDown={() => setFrontItem("phone")}
                style={{ zIndex: frontItem === "phone" ? 14 : 11 }}
                className="cursor-grab active:cursor-grabbing touch-none"
              >
                <m.div
                  animate={reduceMotion ? undefined : { y: [0, 4, 0] }}
                  transition={{ duration: 3.9, repeat: Infinity, ease: "easeInOut" }}
                  className={`w-[124px] p-4 rounded-[8px] border shadow-[var(--shadow-lg)] flex flex-col items-center gap-2 transition-colors ${
                    phoneVerified
                      ? "bg-[#0d7a3e] border-[#0d7a3e] text-white"
                      : "bg-white dark:bg-[#1a1f32] border-[var(--border-subtle)] text-[var(--text-primary)]"
                  }`}
                >
                  <svg width="24" height="32" viewBox="0 0 24 32" fill="none" aria-hidden="true">
                    <rect x="2" y="1.5" width="20" height="29" rx="4" stroke="currentColor" strokeWidth="2" />
                    <rect x="9.5" y="24.5" width="5" height="2.5" rx="1" fill={phoneVerified ? "#ffffff" : "#c81e32"} />
                    <line x1="8.5" y1="5.5" x2="15.5" y2="5.5" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                  <span className="text-[11.5px] font-bold">
                    {phoneVerified ? "Phone Verified" : "Phone OTP"}
                  </span>
                </m.div>
              </m.div>
            </m.div>
          )}

          {activeKey === "done" && (
            <m.div
              key="step-done-art"
              drag
              dragConstraints={stageRef}
              dragElastic={0.08}
              dragMomentum={false}
              whileDrag={reduceMotion ? undefined : { scale: 1.06 }}
              initial={reduceMotion ? false : { scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={RV_SPRING_SOFT}
              className="relative z-[1] flex items-center justify-center cursor-grab active:cursor-grabbing touch-none"
            >
              <div className="p-3 rounded-[8px] bg-[#0d7a3e]/12 border border-[#0d7a3e]/20">
                <div
                  className={`rounded-[8px] bg-gradient-to-br from-[#10b981] to-[#0d7a3e] text-white grid place-items-center shadow-[var(--shadow-lg)] ${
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
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: RV_EASE }}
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
