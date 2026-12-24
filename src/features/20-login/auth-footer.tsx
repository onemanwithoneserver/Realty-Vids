import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import GavelRoundedIcon from "@mui/icons-material/GavelRounded";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import { Icon, RV_EASE, RV_SPRING } from "../../components/common";
import { getClickBlastOrigin, useViewport } from "../../lib/viewport";

export function AuthPageBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <svg
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        className="w-full h-full text-[var(--text-primary)] opacity-[0.045] dark:opacity-[0.06]"
      >
        <line x1="0" y1="160" x2="1200" y2="160" stroke="currentColor" strokeWidth="1" />
        <line x1="0" y1="320" x2="1200" y2="320" stroke="currentColor" strokeWidth="1" />
        <line x1="0" y1="480" x2="1200" y2="480" stroke="currentColor" strokeWidth="1" />
        <line x1="0" y1="640" x2="1200" y2="640" stroke="currentColor" strokeWidth="1" />
        <line x1="200" y1="0" x2="200" y2="800" stroke="currentColor" strokeWidth="1" />
        <line x1="400" y1="0" x2="400" y2="800" stroke="currentColor" strokeWidth="1" />
        <line x1="600" y1="0" x2="600" y2="800" stroke="currentColor" strokeWidth="1" />
        <line x1="800" y1="0" x2="800" y2="800" stroke="currentColor" strokeWidth="1" />
        <line x1="1000" y1="0" x2="1000" y2="800" stroke="currentColor" strokeWidth="1" />
        <path
          d="M80 640V420L150 380L220 420V640M980 640V360L1060 310L1140 360V640"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function AuthThemeToggle() {
  const { theme, onChangeTheme } = useViewport();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
      onClick={(e) => onChangeTheme?.(isDark ? "light" : "dark", getClickBlastOrigin(e))}
      className="h-9 pl-1.5 pr-3 rounded-full bg-white dark:bg-[#161a29] border border-[var(--border-subtle)] hover:border-[#c81e32]/55 shadow-[0_2px_10px_rgba(15,23,42,0.06)] dark:shadow-[0_4px_14px_rgba(0,0,0,0.3)] inline-flex items-center gap-2 text-[12px] font-bold text-[var(--text-primary)] cursor-pointer transition rv-pressable"
    >
      <span
        className={`w-6 h-6 rounded-full grid place-items-center transition-colors ${
          isDark
            ? "bg-[#c81e32] text-white"
            : "bg-[#f59e0b]/15 text-[#d97706]"
        }`}
      >
        <Icon name={isDark ? "dark" : "light"} size={14} />
      </span>
      <span>{isDark ? "Dark" : "Light"}</span>
    </button>
  );
}

export type AuthFooterTopicId = "about" | "privacy" | "terms";

interface AuthFooterTopic {
  id: AuthFooterTopicId;
  label: string;
  heading: string;
  summary: string;
  points: readonly string[];
  routePath?: string;
  routeLabel?: string;
}

const FOOTER_TOPICS: readonly AuthFooterTopic[] = [
  {
    id: "about",
    label: "About",
    heading: "About Realty Vids",
    summary:
      "Realty Vids connects buyers, investors, channel partners, developers, and architects through short reels, full-length property walkthroughs, and policy explainers.",
    points: [
      "Curated 9:16 vertical reels alongside full 16:9 project tours across 12+ corridors.",
      "Editorial market insights, interactive polls, and construction updates in one place.",
      "Direct developer and verified advisor enquiries with zero lead spam.",
    ],
    routePath: "/feed",
    routeLabel: "Explore Feed",
  },
  {
    id: "privacy",
    label: "Privacy",
    heading: "Privacy & Data Controls",
    summary:
      "Your saved tours, watch history, comments, and verification details remain private under your account settings and are never sold to third-party brokers.",
    points: [
      "Two-channel OTP verification protects sign-ups and contact recovery.",
      "Manage visibility, shortlists, and blocked contacts anytime from Privacy settings.",
      "Pause or clear watch history and activity records in a single tap.",
    ],
    routePath: "/settings",
    routeLabel: "Open Settings",
  },
  {
    id: "terms",
    label: "Terms",
    heading: "Platform Terms & Guidelines",
    summary:
      "Content published on Realty Vids must accurately represent property dimensions, pricing benchmarks, approvals, and project timelines.",
    points: [
      "Creators and developers must only upload authorized project footage and disclosures.",
      "Community polls, voice notes, and comments follow respectful real-estate discourse rules.",
      "Financial metrics and yield estimates are informational and not investment advice.",
    ],
    routePath: "/discover",
    routeLabel: "Browse Discover",
  },
] as const;

function TopicIcon({ id }: { id: AuthFooterTopicId }) {
  if (id === "about") return <InfoOutlinedIcon sx={{ fontSize: 16 }} />;
  if (id === "privacy") return <LockOutlinedIcon sx={{ fontSize: 16 }} />;
  return <GavelRoundedIcon sx={{ fontSize: 16 }} />;
}

const SKYLINE_WINDOWS = [
  { x: 56, y: 17, w: 3.5, h: 3.5, color: "#c81e32", delay: 0 },
  { x: 112, y: 13, w: 4, h: 4, color: "#0d7a3e", delay: 0.45 },
  { x: 120, y: 13, w: 4, h: 4, color: "#f59e0b", delay: 1.1 },
  { x: 116, y: 21, w: 4, h: 4, color: "#c81e32", delay: 0.7 },
  { x: 184, y: 21, w: 3.5, h: 3.5, color: "#1d4ed8", delay: 0.3 },
  { x: 234, y: 18, w: 3.5, h: 3.5, color: "#0d7a3e", delay: 0.9 },
  { x: 280, y: 13, w: 4, h: 4, color: "#c81e32", delay: 0.2 },
  { x: 288, y: 13, w: 4, h: 4, color: "#0d7a3e", delay: 1.3 },
  { x: 284, y: 21, w: 4, h: 4, color: "#f59e0b", delay: 0.6 },
  { x: 332, y: 23, w: 3.5, h: 3.5, color: "#c81e32", delay: 0.85 },
] as const;

function SkylineTile({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <svg
      viewBox="0 0 360 34"
      fill="none"
      preserveAspectRatio="none"
      className="w-1/2 h-full shrink-0 text-[var(--text-tertiary)]"
      aria-hidden="true"
    >
      <path
        d="M0 32H24V22H40V32H50V14H68V32H84V19H100V32H106V9H116V3H126V9H134V32H152V20H168V32H176V15H198V32H214V23H226V13H248V32H264V18H274V7H298V32H316V20H342V32H360"
        stroke="currentColor"
        strokeOpacity="0.48"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {SKYLINE_WINDOWS.map((win, idx) => (
        <m.rect
          key={idx}
          x={win.x}
          y={win.y}
          width={win.w}
          height={win.h}
          rx="1"
          fill={win.color}
          initial={{ opacity: 0.3 }}
          animate={reduceMotion ? { opacity: 0.65 } : { opacity: [0.22, 0.95, 0.28] }}
          transition={{
            duration: 2.4,
            delay: win.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </svg>
  );
}

function FooterSkylineLine() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="relative w-full h-9 overflow-hidden">
      <m.div
        animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
        className="flex w-[200%] h-full"
      >
        <SkylineTile reduceMotion={Boolean(reduceMotion)} />
        <SkylineTile reduceMotion={Boolean(reduceMotion)} />
      </m.div>
    </div>
  );
}

export function AuthFooter({ align = "center" }: { align?: "center" | "responsive" }) {
  const [activeTopic, setActiveTopic] = useState<AuthFooterTopicId | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const reduceMotion = useReducedMotion();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const [, theme = "light", viewMode = "desktop"] = pathname.split("/");
  const basePrefix = `/${theme === "dark" ? "dark" : "light"}/${
    viewMode === "mobile" ? "mobile" : "desktop"
  }`;

  useEffect(() => {
    if (!activeTopic) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveTopic(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [activeTopic]);

  const currentTopic =
    FOOTER_TOPICS.find((item) => item.id === activeTopic) ?? FOOTER_TOPICS[0];

  const portalTarget =
    typeof document !== "undefined"
      ? (rootRef.current?.closest(".rv-shell") as HTMLElement | null) ?? document.body
      : null;

  const isResponsive = align === "responsive";

  return (
    <footer
      ref={rootRef}
      className={`w-full pt-2 flex flex-col gap-2.5 ${
        isResponsive ? "items-center lg:items-start" : "items-center"
      }`}
    >
      <FooterSkylineLine />

      <nav
        aria-label="Legal and platform links"
        className="w-full flex items-center justify-between gap-4"
      >
        {FOOTER_TOPICS.map((topic, index) => (
          <a
            key={topic.id}
            href={`#${topic.id}`}
            onClick={(e) => {
              e.preventDefault();
              setActiveTopic(topic.id);
            }}
            className="group relative inline-flex flex-col pb-1 text-[12px] font-medium text-[var(--text-secondary)] hover:text-[#c81e32] transition-colors no-underline cursor-pointer"
          >
            <span>{topic.label}</span>
            <m.span
              initial={reduceMotion ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.55, delay: 0.08 + index * 0.1, ease: RV_EASE }}
              style={{ originX: 0 }}
              className="mt-0.5 block h-[1.5px] w-full rounded-[1px] bg-[var(--text-tertiary)]/55"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 right-0 bottom-1 h-[1.5px] rounded-[1px] bg-[#c81e32] origin-left scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100 transition-transform duration-300 ease-out"
            />
          </a>
        ))}
      </nav>

      <div className="w-full pt-2 border-t border-[var(--border-subtle)]/70 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--text-tertiary)]">
        <span className="font-bold text-[var(--text-secondary)]">
          © 2026 Realty Vids
        </span>
        <span className="inline-flex items-center gap-1.5 font-medium text-[var(--text-secondary)]">
          <VerifiedRoundedIcon sx={{ fontSize: 13, color: "#0d7a3e" }} />
          <span>Verified Property Media</span>
        </span>
      </div>

      {portalTarget &&
        createPortal(
          <AnimatePresence>
            {activeTopic && (
              <m.div
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.18, ease: RV_EASE }}
                onClick={() => setActiveTopic(null)}
                className="fixed inset-0 z-[220] bg-black/48 backdrop-blur-sm flex items-center justify-center p-4"
              >
                <m.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="auth-footer-dialog-title"
                  initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: 8, scale: 0.97 }}
                  transition={{ duration: 0.22, ease: RV_EASE }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-[460px] rounded-[8px] bg-white dark:bg-[#141724] border border-[var(--border-subtle)] shadow-[0_28px_64px_rgba(15,23,42,0.24)] dark:shadow-[0_28px_64px_rgba(0,0,0,0.58)] overflow-hidden"
                >
                  <div className="px-5 pt-4 pb-3 border-b border-[var(--border-subtle)] flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-7 h-7 rounded-[4px] bg-[#c81e32]/10 text-[#c81e32] grid place-items-center shrink-0">
                        <TopicIcon id={currentTopic.id} />
                      </span>
                      <h2
                        id="auth-footer-dialog-title"
                        className="text-[15px] font-bold text-[var(--text-primary)] truncate"
                      >
                        {currentTopic.heading}
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveTopic(null)}
                      aria-label="Close dialog"
                      className="w-7.5 h-7.5 rounded-[4px] bg-transparent hover:bg-black/[0.05] dark:hover:bg-white/[0.08] text-[var(--text-secondary)] grid place-items-center border-0 cursor-pointer transition shrink-0"
                    >
                      <CloseRoundedIcon sx={{ fontSize: 18 }} />
                    </button>
                  </div>

                  <div className="px-5 pt-3 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                    {FOOTER_TOPICS.map((tab) => {
                      const selected = tab.id === currentTopic.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setActiveTopic(tab.id)}
                          className={`relative h-7.5 px-3 rounded-[4px] text-[11.5px] font-bold border-0 cursor-pointer whitespace-nowrap transition-colors ${
                            selected
                              ? "text-white"
                              : "bg-black/[0.04] dark:bg-white/[0.05] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                          }`}
                        >
                          {selected && (
                            <m.span
                              layoutId="auth-footer-topic-pill"
                              transition={RV_SPRING}
                              className="absolute inset-0 rounded-[4px] bg-[#c81e32]"
                            />
                          )}
                          <span className="relative z-[1]">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="p-5 space-y-4">
                    <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed">
                      {currentTopic.summary}
                    </p>

                    <ul className="space-y-2">
                      {currentTopic.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-[12.5px] text-[var(--text-primary)] leading-snug"
                        >
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-[1px] bg-[#0d7a3e] shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-2 flex items-center justify-between gap-3 border-t border-[var(--border-subtle)]">
                      <button
                        type="button"
                        onClick={() => setActiveTopic(null)}
                        className="h-9 px-3.5 rounded-[4px] bg-transparent hover:bg-black/[0.05] dark:hover:bg-white/[0.08] text-[12.5px] font-bold text-[var(--text-secondary)] border-0 cursor-pointer transition"
                      >
                        Close
                      </button>

                      {currentTopic.routePath && currentTopic.routeLabel && (
                        <button
                          type="button"
                          onClick={() => {
                            const target = `${basePrefix}${currentTopic.routePath}`;
                            setActiveTopic(null);
                            navigate(target);
                          }}
                          className="h-9 px-4 rounded-[4px] bg-[#c81e32] hover:bg-[#ad1729] text-white text-[12.5px] font-bold inline-flex items-center gap-1.5 border-0 cursor-pointer transition"
                        >
                          <span>{currentTopic.routeLabel}</span>
                          <ArrowForwardRoundedIcon sx={{ fontSize: 15 }} />
                        </button>
                      )}
                    </div>
                  </div>
                </m.div>
              </m.div>
            )}
          </AnimatePresence>,
          portalTarget,
        )}
    </footer>
  );
}
