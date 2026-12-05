import { useEffect, useId, useMemo, useRef, useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import {
  FEATURED_SEARCH_RESULTS,
  POPULAR_LOCATIONS,
  RECENT_SEARCHES,
  SEARCH_CATEGORIES,
} from "../../features/search/data";
import { Icon, RV_EASE, RV_SPRING } from "../common";
import { LocationPicker } from "./LocationPicker";
import {
  FILTER_GROUPS,
  RADIUS_MILESTONES,
  SHEET_TITLES,
  useActionSheetForm,
  VIDEO_FORMAT_CARDS,
  type ActionSheetProps,
} from "./data";

function ThreeDCarIcon({
  isDriving,
  direction,
  wheelAngle,
  reducedMotion,
}: {
  isDriving: boolean;
  direction: 1 | -1;
  wheelAngle: number;
  reducedMotion: boolean;
}) {
  const uid = useId().replace(/:/g, "");

  return (
    <m.div
      animate={reducedMotion ? undefined : { scaleX: direction }}
      transition={{ duration: 0.22, ease: RV_EASE }}
      className="origin-center"
    >
      <svg
        width="82"
        height="44"
        viewBox="0 0 82 44"
        fill="none"
        className="overflow-visible drop-shadow-[0_6px_12px_rgba(0,0,0,0.55)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id={`${uid}-body`}
            x1="14"
            y1="8"
            x2="66"
            y2="32"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#ff8da1" />
            <stop offset="28%" stopColor="#f43f5e" />
            <stop offset="68%" stopColor="#be123c" />
            <stop offset="100%" stopColor="#7f0d24" />
          </linearGradient>
          <linearGradient
            id={`${uid}-side`}
            x1="14"
            y1="22"
            x2="66"
            y2="31"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#9f1239" />
            <stop offset="55%" stopColor="#be123c" />
            <stop offset="100%" stopColor="#65091d" />
          </linearGradient>
          <linearGradient
            id={`${uid}-roof`}
            x1="20"
            y1="6"
            x2="50"
            y2="17"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#ffd6de" />
            <stop offset="45%" stopColor="#fb7185" />
            <stop offset="100%" stopColor="#be123c" />
          </linearGradient>
          <linearGradient
            id={`${uid}-glass`}
            x1="22"
            y1="9"
            x2="54"
            y2="19"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#64748b" />
            <stop offset="45%" stopColor="#1e293b" />
            <stop offset="100%" stopColor="#090d16" />
          </linearGradient>
          <linearGradient
            id={`${uid}-beam`}
            x1="68"
            y1="25"
            x2="96"
            y2="25"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#fef9c3" stopOpacity="0.92" />
            <stop offset="45%" stopColor="#fde047" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${uid}-rim`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="50%" stopColor="#cbd5e1" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
          <linearGradient id={`${uid}-streak`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="100%" stopColor="#fda4af" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        {/* Ground contact shadow */}
        <m.ellipse
          cx="40"
          cy="37.5"
          rx="27"
          ry="3.2"
          fill="rgba(0,0,0,0.62)"
          animate={
            reducedMotion
              ? undefined
              : {
                  rx: isDriving ? [27, 25, 27] : 27,
                  opacity: isDriving ? [0.65, 0.48, 0.65] : 0.6,
                }
          }
          transition={{ duration: 0.3, repeat: isDriving ? Infinity : 0, ease: "easeInOut" }}
        />

        {/* Speed wind streaks & exhaust sparks while driving */}
        {!reducedMotion && isDriving && (
          <m.g
            initial={{ opacity: 0, x: 4 }}
            animate={{ opacity: [0.25, 0.95, 0], x: [-2, -14] }}
            transition={{ duration: 0.34, repeat: Infinity, ease: "easeOut" }}
          >
            <rect x="0" y="16" width="11" height="1.6" rx="0.8" fill={`url(#${uid}-streak)`} />
            <rect x="2" y="21.5" width="9" height="1.4" rx="0.7" fill={`url(#${uid}-streak)`} />
            <rect x="1" y="27" width="10" height="1.3" rx="0.65" fill={`url(#${uid}-streak)`} />
          </m.g>
        )}

        <m.g
          style={{ transformOrigin: "41px 30px", transformBox: "view-box" }}
          animate={
            reducedMotion
              ? undefined
              : {
                  y: isDriving ? [0, -1.7, -0.3, -1.4, 0] : [0, -0.45, 0],
                  rotate: isDriving ? -2.2 : 0,
                }
          }
          transition={
            isDriving
              ? { duration: 0.34, ease: RV_EASE }
              : { duration: 2.6, repeat: Infinity, ease: "easeInOut" }
          }
        >
          {/* Volumetric headlight cone */}
          <m.path
            d="M68.5 22.5L96 17.5V34.5L68.5 28.2Z"
            fill={`url(#${uid}-beam)`}
            animate={{ opacity: isDriving ? 0.96 : 0.52 }}
            transition={{ duration: 0.25 }}
          />

          {/* 3D rear spoiler lip */}
          <path d="M12.5 19.2L15.2 17.6H19.4L17.4 20.4H12.5Z" fill="#9f1239" />

          {/* Main sculpted 3D chassis */}
          <path
            d="M13 26.8C13 24 14 20.6 16.8 18.4L22.8 11.2C24.8 8.8 27.6 7.6 30.9 7.6H44.4C47.8 7.6 51.1 9.1 53.5 11.7L59 17.6L67.4 19.3C70.3 19.9 72.2 22.4 72.2 25.3V28.5C72.2 30.1 70.9 31.3 69.3 31.3H15.4C14.1 31.3 13 30.2 13 28.9V26.8Z"
            fill={`url(#${uid}-body)`}
          />

          {/* Lower 3D side skirt shading */}
          <path
            d="M14.5 25.5H71.2V28.6C71.2 29.8 70.2 30.8 69 30.8H16C15.1 30.8 14.5 30.1 14.5 29.2V25.5Z"
            fill={`url(#${uid}-side)`}
            opacity="0.72"
          />

          {/* 3D roof crown */}
          <path
            d="M21.8 11.6C24 8.9 27.3 7.5 30.9 7.5H44.4C47.8 7.5 51.1 8.9 53.5 11.6L55.5 13.8H19.9L21.8 11.6Z"
            fill={`url(#${uid}-roof)`}
          />

          {/* Panoramic tinted cabin glass */}
          <path
            d="M23.2 17.1L26.6 11.5C27.5 10.2 29.1 9.5 30.8 9.5H43.6C45.6 9.5 47.4 10.4 48.7 11.9L53.4 17.1H23.2Z"
            fill={`url(#${uid}-glass)`}
          />

          {/* B-pillar & window glare */}
          <rect x="37.2" y="9.5" width="2.3" height="7.6" fill="#881337" />
          <path
            d="M26.8 11.7L29.9 10.3H34.2L29.8 16.6H24.9L26.8 11.7Z"
            fill="#ffffff"
            opacity="0.24"
          />
          <path d="M42.2 10.3H45.4L50 16.6H44.7L42.2 10.3Z" fill="#ffffff" opacity="0.16" />

          {/* 3D side wing mirror */}
          <path
            d="M49.5 16.5C49.5 15.6 50.3 15 51.2 15H53.5C54 15 54.4 15.4 54.4 15.9V17.1H49.5V16.5Z"
            fill="#fb7185"
          />

          {/* Specular chrome/paint edge highlights */}
          <path
            d="M24.8 9.1C27.8 8.1 31.2 8 45 8.2"
            stroke="#ffffff"
            strokeWidth="1.05"
            strokeLinecap="round"
            opacity="0.78"
          />
          <path
            d="M58.8 18.4L67.6 20.2"
            stroke="#ffe4e6"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.78"
          />
          <path d="M18 22.8H64" stroke="#ffe4e6" strokeWidth="0.75" opacity="0.35" />

          {/* Flush door handle */}
          <rect x="32.4" y="19.3" width="4.6" height="1.3" rx="0.65" fill="#fecdd3" opacity="0.9" />

          {/* LED tail light + brake glow */}
          <path d="M13.2 22.7C13.2 21.9 13.9 21.3 14.7 21.3H16.2V24.9H13.2V22.7Z" fill="#fb7185" />
          <rect
            x="13.4"
            y="21.9"
            width="2.2"
            height="2.2"
            rx="0.6"
            fill={isDriving ? "#fff1f2" : "#fda4af"}
            opacity={isDriving ? 0.95 : 0.7}
          />

          {/* LED DRL headlight */}
          <path
            d="M67.4 22H70.7C71.5 22 72.1 22.7 72.1 23.5V25.5H68.2C67.7 25.5 67.4 25 67.4 24.4V22Z"
            fill="#fef08a"
          />
          <circle cx="70" cy="23.7" r="1.35" fill="#ffffff" />

          {/* Dual exhaust tip */}
          <rect x="11.6" y="29" width="2.8" height="1.6" rx="0.7" fill="#cbd5e1" />

          {/* Wheel arches */}
          <path d="M17.5 31.3C17.5 27 21 23.5 25.3 23.5C29.6 23.5 33.1 27 33.1 31.3H17.5Z" fill="#090d16" />
          <path d="M49 31.3C49 27 52.5 23.5 56.8 23.5C61.1 23.5 64.6 27 64.6 31.3H49Z" fill="#090d16" />
        </m.g>

        {/* Spinning 3D alloy wheels */}
        {[25.3, 56.8].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="31" r="6.2" fill="#090d16" />
            <circle cx={cx} cy="31" r="5.3" fill="#1e293b" />
            <circle cx={cx} cy="31" r="3.9" fill={`url(#${uid}-rim)`} />
            <m.g
              style={{ transformOrigin: `${cx}px 31px`, transformBox: "view-box" }}
              animate={{ rotate: wheelAngle }}
              transition={{ type: "spring", stiffness: 250, damping: 24, mass: 0.72 }}
            >
              <path
                d={`M${cx} 27.3V34.7M${cx - 3.7} 31H${cx + 3.7}M${cx - 2.6} 28.4L${cx + 2.6} 33.6M${cx - 2.6} 33.6L${cx + 2.6} 28.4`}
                stroke="#334155"
                strokeWidth="1.05"
                strokeLinecap="round"
              />
            </m.g>
            <circle cx={cx} cy="31" r="1.4" fill="#e11d48" />
            <circle cx={cx - 0.4} cy="30.6" r="0.5" fill="#ffffff" opacity="0.88" />
          </g>
        ))}
      </svg>
    </m.div>
  );
}

function RoadRadiusSlider({
  radius,
  setRadius,
}: {
  radius: number;
  setRadius: (value: number) => void;
}) {
  const reduceMotion = Boolean(useReducedMotion());
  const prevRadiusRef = useRef(radius);
  const [isDriving, setIsDriving] = useState(false);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [driveDuration, setDriveDuration] = useState(0.55);

  useEffect(() => {
    const prev = prevRadiusRef.current;
    if (prev === radius) return;
    const delta = Math.abs(radius - prev);
    const nextDuration = delta <= 3 ? 0.22 : Math.min(1.45, Math.max(0.55, delta * 0.013));
    setDirection(radius >= prev ? 1 : -1);
    setDriveDuration(nextDuration);
    prevRadiusRef.current = radius;
    setIsDriving(true);
    const timer = window.setTimeout(() => setIsDriving(false), Math.round(nextDuration * 1000));
    return () => window.clearTimeout(timer);
  }, [radius]);

  const pct = Math.max(0, Math.min(100, ((radius - 1) / (105 - 1)) * 100));
  const wheelAngle = (radius - 1) * 28;
  const facing: 1 | -1 = radius <= 1 && !isDriving ? 1 : direction;
  const trackTransition = reduceMotion
    ? { duration: 0 }
    : { duration: driveDuration, ease: RV_EASE };

  return (
    <div className="space-y-3 rounded-[12px] p-3.5 bg-[var(--bg-subtle)] border border-[var(--border-subtle)] shadow-[inset_0_1px_0_var(--glass-edge-soft)]">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
          Search Radius
        </span>
        <m.span
          key={radius >= 100 ? "100+" : radius}
          initial={reduceMotion ? false : { scale: 0.92 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.16, ease: RV_EASE }}
          className="px-2.5 py-1 rounded-full text-[12px] font-bold tabular rv-accent-fill text-white shadow-[var(--accent-glow)]"
        >
          {radius >= 100 ? "100+ km" : `${radius} km`}
        </m.span>
      </div>

      {/* 3D Perspective Highway Stage */}
      <div className="relative h-[112px] rounded-[12px] overflow-hidden border border-[var(--border-strong)] bg-gradient-to-b from-[#11172a] via-[#1c233a] to-[#0f1320] shadow-[inset_0_4px_16px_rgba(0,0,0,0.55),0_8px_24px_rgba(15,20,36,0.16)] select-none">
        {/* Ambient expanding horizon glow */}
        <m.div
          className="absolute -top-6 left-0 w-44 h-28 rounded-full pointer-events-none blur-2xl"
          animate={{
            opacity: 0.25 + (pct / 100) * 0.4,
            scale: 0.8 + (pct / 100) * 0.8,
          }}
          transition={trackTransition}
          style={{
            background:
              "radial-gradient(circle, rgba(244,63,94,0.55), rgba(147,51,234,0.15) 60%, transparent)",
          }}
        />

        {/* Parallax City Skyline Silhouette */}
        <m.div
          className="absolute inset-x-[-24px] top-[16px] h-[34px] pointer-events-none flex items-end gap-1.5 opacity-45"
          animate={{ x: -(pct * 0.22) }}
          transition={trackTransition}
        >
          {[14, 24, 18, 30, 16, 26, 20, 32, 18, 22, 28, 15, 25, 19, 29, 17, 23, 27, 16].map(
            (h, i) => (
              <span
                key={i}
                className="flex-1 rounded-t-[2px] bg-gradient-to-b from-[#33415e] to-[#1a2236] border-t border-white/10"
                style={{ height: `${h}px` }}
              />
            ),
          )}
        </m.div>

        {/* 3D Perspective Asphalt Deck */}
        <div
          className="absolute inset-x-0 top-[48px] bottom-0 bg-gradient-to-b from-[#232a3d] via-[#171c2b] to-[#0d1019] border-t border-white/15"
          style={{
            boxShadow: "inset 0 6px 14px rgba(0,0,0,0.45)",
          }}
        >
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-white/12 pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-2 bg-gradient-to-t from-black/55 to-transparent border-t border-white/10 pointer-events-none" />
        </div>

        {/* Active Track Area */}
        <div className="absolute inset-y-0 left-[40px] right-[40px] pointer-events-none">
          {/* Glowing swept coverage area on asphalt */}
          <m.div
            className="absolute top-[49px] bottom-0 left-0"
            animate={{ width: `${pct}%` }}
            transition={trackTransition}
            style={{
              background:
                "linear-gradient(90deg, rgba(190,18,60,0.12) 0%, rgba(225,29,72,0.28) 72%, rgba(251,113,133,0.42) 100%)",
            }}
          />

          {/* Glowing 3D route ribbon */}
          <m.div
            className="absolute left-0 top-[79px] -translate-y-1/2 h-[3.5px] rounded-r-full shadow-[0_0_14px_rgba(244,63,94,0.85)]"
            animate={{ width: `${pct}%` }}
            transition={trackTransition}
            style={{
              background: "linear-gradient(90deg, #be123c 0%, #f43f5e 60%, #fda4af 100%)",
            }}
          />

          {/* 3D Animated Car */}
          <m.div
            className="absolute top-[42px] -translate-x-1/2 z-10"
            animate={{ left: `${pct}%` }}
            transition={trackTransition}
          >
            <ThreeDCarIcon
              isDriving={isDriving}
              direction={facing}
              wheelAngle={wheelAngle}
              reducedMotion={reduceMotion}
            />
          </m.div>
        </div>

        <input
          type="range"
          min="1"
          max="105"
          step="1"
          value={radius}
          onChange={(e) => setRadius(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-grab active:cursor-grabbing z-20 touch-none"
          aria-label="Search Radius"
        />
      </div>

      {/* Precision Distance Ruler Scale (replaces tab buttons) */}
      <div className="pt-1 pb-0.5 px-2 select-none">
        <div className="relative h-2.5 flex items-end justify-between">
          <div className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[var(--border-subtle)] rounded-full overflow-hidden">
            <m.div
              className="h-full rounded-full"
              animate={{ width: `${pct}%` }}
              transition={trackTransition}
              style={{
                background: "linear-gradient(90deg, #be123c 0%, #fb7185 100%)",
              }}
            />
          </div>

          {Array.from({ length: 21 }, (_, idx) => {
            const isMajor = idx % 5 === 0;
            const tickPct = (idx / 20) * 100;
            const passed = pct >= tickPct - 0.5;
            return (
              <span
                key={idx}
                className={`w-[1.5px] rounded-full transition-colors duration-200 ${
                  isMajor ? "h-2.5" : "h-1.5"
                } ${passed ? "bg-[var(--accent)]" : "bg-[var(--border-strong)]"}`}
              />
            );
          })}
        </div>

        <div className="mt-1.5 flex items-center justify-between gap-1">
          {RADIUS_MILESTONES.map((step) => {
            const isCurrent =
              step.value === 105
                ? radius >= 100
                : Math.abs(radius - step.value) <= (step.value === 1 ? 8 : 11) &&
                  !(radius >= 100 && step.value === 75);
            return (
              <button
                key={step.value}
                type="button"
                onClick={() => setRadius(step.value)}
                className={`relative px-1.5 py-0.5 text-[11px] tabular transition cursor-pointer ${
                  isCurrent
                    ? "font-bold text-[var(--accent)]"
                    : "font-medium text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                }`}
              >
                <span>{step.label}</span>
                {isCurrent && (
                  <m.span
                    layoutId="radius-scale-underline"
                    transition={RV_SPRING}
                    className="absolute inset-x-1.5 -bottom-0.5 h-[2px] rounded-full bg-[var(--accent)]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function SearchDialogContent({
  onSelect,
}: {
  onSelect?: (target: "project" | "property" | "location") => void;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");

  const filtered = useMemo(() => {
    return FEATURED_SEARCH_RESULTS.filter((item) => {
      const catMatch = category === "All" || item.category === category;
      const q = query.trim().toLowerCase();
      const qMatch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [category, query]);

  const handleSelect = (target: "project" | "property" | "location") => {
    onSelect?.(target);
  };

  return (
    <div className="space-y-4">
      <div className="h-11 px-3.5 rounded-[4px] bg-[var(--bg-subtle)] border border-[var(--border-strong)] focus-within:border-[var(--accent)] flex items-center gap-2.5 transition">
        <Icon name="search" size={19} className="text-[var(--accent)] shrink-0" />
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Projects, builders, homes, localities…"
          className="flex-1 bg-transparent border-0 focus:outline-none text-[14px] font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear query"
            className="w-6 h-6 rounded-[4px] bg-[var(--bg-chip)] grid place-items-center border-0 text-[var(--text-secondary)]"
          >
            <Icon name="close" size={14} />
          </button>
        )}
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
        {SEARCH_CATEGORIES.map((item) => {
          const active = category === item;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`h-8 px-3 rounded-[4px] text-[12px] font-semibold border transition shrink-0 ${
                active
                  ? "rv-accent-fill border-transparent text-white font-bold shadow-[var(--accent-glow)]"
                  : "bg-[var(--bg-subtle)] border-[var(--border-strong)] text-[var(--text-secondary)] hover:bg-[var(--bg-chip)] hover:text-[var(--text-primary)]"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      {query || category !== "All" ? (
        <div className="space-y-2 max-h-[320px] overflow-y-auto pr-1">
          <div className="flex items-center justify-between">
            <span className="ios-eyebrow">Matches</span>
            <span className="ios-caption tabular">
              {filtered.length} result{filtered.length === 1 ? "" : "s"}
            </span>
          </div>
          {(filtered.length ? filtered : FEATURED_SEARCH_RESULTS).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.target)}
              className="w-full p-2.5 rounded-[4px] bg-[var(--bg-subtle)] hover:bg-[var(--bg-chip-hover)] flex items-center gap-3 text-left border border-[var(--border-subtle)] transition rv-pressable"
            >
              {"image" in item ? (
                <img
                  src={item.image}
                  alt=""
                  className="w-12 h-12 rounded-[4px] object-cover shrink-0"
                />
              ) : "monogram" in item ? (
                <div className="w-12 h-12 rounded-[4px] bg-[var(--accent-soft)] text-[var(--accent)] font-extrabold text-[15px] grid place-items-center shrink-0">
                  {item.monogram}
                </div>
              ) : (
                <div className="w-12 h-12 rounded-[4px] bg-[var(--bg-elevated)] text-[var(--accent)] grid place-items-center shrink-0">
                  <Icon name="pin" size={20} />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <span className="ios-eyebrow">{item.type}</span>
                <strong className="block text-[14px] font-bold text-[var(--text-primary)] truncate">
                  {item.title}
                </strong>
                <small className="block ios-caption truncate">{item.meta}</small>
              </div>
              <Icon name="chevron" size={18} className="text-[var(--text-tertiary)] shrink-0" />
            </button>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <span className="ios-eyebrow block mb-1">Recent Searches</span>
            {RECENT_SEARCHES.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setQuery(item)}
                className="w-full h-10 px-3 rounded-[4px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] flex items-center gap-2.5 text-left transition rv-pressable"
              >
                <Icon name="clock" size={16} className="text-[var(--text-tertiary)] shrink-0" />
                <span className="flex-1 text-[13px] font-medium text-[var(--text-primary)] truncate">
                  {item}
                </span>
                <Icon name="arrow" size={15} className="text-[var(--text-tertiary)] shrink-0" />
              </button>
            ))}
          </div>

          <div className="space-y-1.5">
            <span className="ios-eyebrow block mb-1">Popular Locations</span>
            {POPULAR_LOCATIONS.slice(0, 3).map(({ rank, place, count }) => (
              <button
                key={place}
                type="button"
                onClick={() => handleSelect("location")}
                className="w-full h-10 px-3 rounded-[4px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] flex items-center gap-2.5 text-left transition rv-pressable"
              >
                <span className="w-6 h-6 rounded-[4px] bg-[var(--accent-soft)] text-[var(--accent)] font-bold text-[11px] grid place-items-center tabular shrink-0">
                  {rank}
                </span>
                <strong className="flex-1 text-[13px] font-bold text-[var(--text-primary)] truncate">
                  {place}
                </strong>
                <small className="ios-caption tabular shrink-0">{count}</small>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function SheetBodyContent({
  type,
  form,
  close,
  onSearchNavigate,
}: {
  type: ActionSheetProps["type"];
  form: ReturnType<typeof useActionSheetForm>;
  close: () => void;
  onSearchNavigate?: ActionSheetProps["onSearchNavigate"];
}) {
  const {
    step,
    radius,
    setRadius,
    name,
    setName,
    error,
    locationQuery,
    setLocationQuery,
    choices,
    toggleChoice,
    selectChoices,
    clearChoices,
    submit,
  } = form;
  const [formatSearch, setFormatSearch] = useState("");

  if (step === "success") {
    return (
      <div className="py-12 px-6 text-center">
        <div className="w-16 h-16 mx-auto rounded-full bg-[var(--emerald-soft)] text-[var(--emerald)] grid place-items-center mb-4">
          <Icon name="checkCircle" size={36} />
        </div>
        <h3 className="ios-section-title text-[22px]">All set</h3>
        <p className="mt-1.5 text-[14px] text-[var(--text-secondary)]">
          Your preferences have been saved to your workspace.
        </p>
      </div>
    );
  }

  if (step === "loading") {
    return (
      <div className="py-14 px-6 text-center space-y-3">
        <div className="inline-flex gap-2">
          <span className="w-3 h-3 rounded-full bg-[var(--accent)] animate-bounce" />
          <span className="w-3 h-3 rounded-full bg-[var(--accent)] animate-bounce [animation-delay:120ms]" />
          <span className="w-3 h-3 rounded-full bg-[var(--accent)] animate-bounce [animation-delay:240ms]" />
        </div>
        <p className="text-[14px] font-medium text-[var(--text-secondary)]">
          Updating your experience…
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {type === "search" && <SearchDialogContent onSelect={onSearchNavigate} />}

      {type === "location" && (
        <LocationPicker
          locationQuery={locationQuery}
          setLocationQuery={setLocationQuery}
          radius={radius}
          close={close}
          submit={submit}
          radiusControl={<RoadRadiusSlider radius={radius} setRadius={setRadius} />}
        />
      )}

      {type === "filters" && (
        <div className="space-y-5">
          {[
            ["Property Type", FILTER_GROUPS.propertyType],
            ["Project Status", FILTER_GROUPS.projectStatus],
            ["Listed By", FILTER_GROUPS.listedBy],
          ].map(([legend, items]) => (
            <div key={String(legend)}>
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-2">
                {legend}
              </span>
              <div className="flex flex-wrap gap-2">
                {(items as readonly string[]).map((item) => {
                  const active = choices.has(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => toggleChoice(item)}
                      className={`h-9 px-3.5 rounded-[4px] text-[13px] font-medium border transition ${
                        active
                          ? "rv-accent-fill border-transparent text-white font-bold shadow-[var(--accent-glow)]"
                          : "bg-[var(--bg-subtle)] border-[var(--border-strong)] text-[var(--text-secondary)] hover:bg-[var(--bg-chip)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-1.5">
                Minimum Budget
              </span>
              <input
                defaultValue="₹3 Cr"
                className="w-full h-11 px-3.5 rounded-[4px] bg-[var(--bg-subtle)] border border-[var(--border-strong)] text-[14px] font-semibold"
              />
            </label>
            <label className="block">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-1.5">
                Maximum Budget
              </span>
              <input
                defaultValue="₹9 Cr"
                className="w-full h-11 px-3.5 rounded-[4px] bg-[var(--bg-subtle)] border border-[var(--border-strong)] text-[14px] font-semibold"
              />
            </label>
          </div>

          <div>
            <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-2">
              Bedrooms
            </span>
            <div className="grid grid-cols-4 gap-2">
              {FILTER_GROUPS.bedrooms.map((b) => {
                const active = choices.has(b);
                return (
                  <button
                    key={b}
                    type="button"
                    onClick={() => toggleChoice(b)}
                    className={`h-9 rounded-[4px] text-[13px] font-medium border transition ${
                      active
                        ? "rv-accent-fill border-transparent text-white font-bold shadow-[var(--accent-glow)]"
                        : "bg-[var(--bg-subtle)] border-[var(--border-strong)] text-[var(--text-secondary)] hover:bg-[var(--bg-chip)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {b} BHK
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {type === "feed" &&
        (() => {
          const formatQuery = formatSearch.trim().toLowerCase();
          const allFeedFormatIds = [
            ...VIDEO_FORMAT_CARDS.map((card) => card.id),
            ...FILTER_GROUPS.feedTopics,
          ];
          const selectedFeedCount = allFeedFormatIds.filter((id) => choices.has(id)).length;
          const matchingTopics = FILTER_GROUPS.feedTopics.filter((topic) =>
            topic.toLowerCase().includes(formatQuery),
          );

          return (
            <div className="space-y-3.5">
              <label className="block">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-1">
                  Custom Feed Name
                </span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. South Mumbai Sea-Facing Watch"
                  className="w-full h-10 px-3.5 rounded-[8px] rv-glass-tile border-[var(--border-strong)] focus:outline-none focus:border-[var(--accent)] focus:shadow-[0_0_0_3px_var(--accent-soft)] text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] transition"
                />
              </label>

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <span className="text-[12px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                      Include Video Formats
                    </span>
                    <span className="px-2 py-0.5 rounded-full rv-glass-pill text-[11px] font-bold text-[var(--accent)] tabular">
                      {selectedFeedCount} active
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => selectChoices(allFeedFormatIds)}
                      className="h-7 px-2.5 rounded-full rv-glass-tile text-[11px] font-bold text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] transition rv-pressable cursor-pointer"
                    >
                      Select All
                    </button>
                    {selectedFeedCount > 0 && (
                      <button
                        type="button"
                        onClick={() => clearChoices(allFeedFormatIds)}
                        className="h-7 px-2.5 rounded-full rv-glass-tile text-[11px] font-bold text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition rv-pressable cursor-pointer"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {VIDEO_FORMAT_CARDS.map((card) => {
                    const active = choices.has(card.id);
                    return (
                      <button
                        key={card.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleChoice(card.id)}
                        className={`p-2.5 sm:p-3 rounded-[8px] border flex items-center gap-2 text-left transition rv-pressable cursor-pointer ${
                          active
                            ? "rv-accent-fill border-transparent text-white shadow-[var(--accent-glow)]"
                            : "rv-glass-tile text-[var(--text-primary)] hover:border-[var(--accent-border)]"
                        }`}
                      >
                        <span
                          className={`w-7 h-7 sm:w-8 sm:h-8 rounded-[8px] grid place-items-center shrink-0 ${
                            active
                              ? "bg-white/20 text-white"
                              : "bg-[var(--accent-soft)] text-[var(--accent)]"
                          }`}
                        >
                          <Icon name={card.icon} size={15} />
                        </span>
                        <strong className="flex-1 min-w-0 text-[12px] font-bold truncate">
                          {card.label}
                        </strong>
                        <Icon
                          name={active ? "checkCircle" : "plus"}
                          size={15}
                          className={
                            active ? "text-white shrink-0" : "text-[var(--text-tertiary)] shrink-0"
                          }
                        />
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-2.5 pt-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                      Topics & Content Focus
                    </span>
                  </div>

                  <div className="h-9 px-3.5 rounded-full rv-glass-tile border-[var(--border-strong)] focus-within:border-[var(--accent)] flex items-center gap-2 transition">
                    <Icon name="search" size={16} className="text-[var(--accent)] shrink-0" />
                    <input
                      value={formatSearch}
                      onChange={(e) => setFormatSearch(e.target.value)}
                      placeholder="Filter topics…"
                      className="flex-1 bg-transparent border-0 focus:outline-none text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]"
                    />
                    {formatSearch && (
                      <button
                        type="button"
                        onClick={() => setFormatSearch("")}
                        aria-label="Clear topic filter"
                        className="w-5 h-5 rounded-full rv-glass-pill grid place-items-center text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      >
                        <Icon name="close" size={12} />
                      </button>
                    )}
                  </div>

                  {matchingTopics.length === 0 ? (
                    <div className="p-3.5 rounded-[8px] rv-glass-tile text-center space-y-2">
                      <p className="text-[12px] text-[var(--text-secondary)]">
                        No topics match “{formatSearch}”.
                      </p>
                      <button
                        type="button"
                        onClick={() => setFormatSearch("")}
                        className="h-7 px-3 rounded-full rv-glass-pill text-[11px] font-bold text-[var(--accent)]"
                      >
                        Show All Topics
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-1.5 max-h-40 overflow-y-auto pr-1">
                      {matchingTopics.map((topic) => {
                        const active = choices.has(topic);
                        return (
                          <button
                            key={topic}
                            type="button"
                            role="checkbox"
                            aria-checked={active}
                            onClick={() => toggleChoice(topic)}
                            className={`w-full h-9 px-3 rounded-[8px] border text-[12px] inline-flex items-center gap-2.5 text-left transition rv-pressable cursor-pointer shrink-0 ${
                              active
                                ? "bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--text-primary)] font-bold"
                                : "rv-glass-tile text-[var(--text-secondary)] font-medium hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className={`w-4 h-4 rounded-[4px] grid place-items-center shrink-0 transition ${
                                active
                                  ? "rv-accent-fill border border-transparent text-white shadow-xs"
                                  : "border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-transparent"
                              }`}
                            >
                              {active && <Icon name="check" size={12} />}
                            </span>
                            <span className="truncate">{topic}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })()}

      {type === "list" && (
        <div className="space-y-4">
          <label className="block">
            <span className="block text-[12px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-1.5">
              Collection Name
            </span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Homes to Tour This Month"
              className="w-full h-11 px-3.5 rounded-[4px] bg-[var(--bg-subtle)] border border-[var(--border-strong)] text-[14px]"
            />
          </label>
          <label className="block">
            <span className="block text-[12px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-1.5">
              Research Notes
            </span>
            <textarea
              rows={2}
              placeholder="What are you comparing across these homes?"
              className="w-full p-3 rounded-[4px] bg-[var(--bg-subtle)] border border-[var(--border-strong)] text-[14px]"
            />
          </label>
          <div className="space-y-2">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
              Add From Saved Items
            </span>
            {FILTER_GROUPS.savedItems.map((item) => {
              const active = choices.has(item);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleChoice(item)}
                  className={`w-full p-3 rounded-[4px] border flex items-center justify-between text-left text-[13px] font-medium transition ${
                    active
                      ? "rv-accent-fill border-transparent text-white font-bold shadow-[var(--accent-glow)]"
                      : "bg-[var(--bg-subtle)] border-[var(--border-strong)] text-[var(--text-secondary)] hover:bg-[var(--bg-chip)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span>{item}</span>
                  <Icon name={active ? "check" : "bookmark"} size={16} />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {type === "enquiry" && (
        <div className="space-y-4">
          <label className="block">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-1.5">
              Full Name
            </span>
            <input
              defaultValue="Arjun Kapoor"
              className="w-full h-11 px-3.5 rounded-[4px] bg-[var(--bg-subtle)] border border-[var(--border-strong)] text-[14px]"
            />
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="block">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-1.5">
                Mobile
              </span>
              <input
                defaultValue="+91 98765 43210"
                className="w-full h-11 px-3.5 rounded-[4px] bg-[var(--bg-subtle)] border border-[var(--border-strong)] text-[14px]"
              />
            </label>
            <label className="block">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-1.5">
                Email
              </span>
              <input
                defaultValue="arjun@example.com"
                className="w-full h-11 px-3.5 rounded-[4px] bg-[var(--bg-subtle)] border border-[var(--border-strong)] text-[14px]"
              />
            </label>
          </div>
          <label className="block">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-1.5">
              Message
            </span>
            <textarea
              rows={3}
              defaultValue="I’d like current availability, verified pricing and a private viewing slot."
              className="w-full p-3 rounded-[4px] bg-[var(--bg-subtle)] border border-[var(--border-strong)] text-[14px]"
            />
          </label>
          <label className="flex items-center gap-2.5 text-[12px] text-[var(--text-secondary)]">
            <input
              type="checkbox"
              defaultChecked
              className="accent-[var(--accent)] w-4 h-4 rounded-[2px]"
            />
            <span>
              I agree to be contacted by a verified Realty Vids advisor regarding this request.
            </span>
          </label>
        </div>
      )}

      {error && (
        <p className="text-[13px] font-semibold text-[var(--accent)] bg-[var(--accent-soft)] px-3.5 py-2 rounded-[4px]">
          {error}
        </p>
      )}

      {type !== "location" && type !== "search" && (
        <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[var(--border-subtle)] mt-5">
          <button
            type="button"
            onClick={close}
            className="btn-ios-secondary !w-auto !min-h-[38px] px-4 text-[13px] font-semibold rounded-[4px]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={submit}
            className="btn-ios-primary !w-auto !min-h-[38px] px-5 text-[13px] font-bold rounded-[4px]"
          >
            {type === "enquiry"
              ? "Submit Private Enquiry"
              : type === "filters"
                ? "Show 42 Verified Results"
                : "Save Feed"}
          </button>
        </div>
      )}
    </div>
  );
}

export function DesktopActionSheet(props: ActionSheetProps) {
  const { type, close, onSearchNavigate } = props;
  const form = useActionSheetForm(props);
  const meta = SHEET_TITLES[type];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  return (
    <div
      className="fixed inset-0 z-[130] grid place-items-center p-6"
      role="dialog"
      aria-modal="true"
      aria-label={meta.title}
    >
      <m.button
        type="button"
        aria-label="Close modal"
        onClick={close}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/45 backdrop-blur-md border-0"
      />
      <m.div
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 10 }}
        transition={{ type: "spring", stiffness: 420, damping: 34 }}
        className={`relative z-10 w-full ${
          type === "location" || type === "search" ? "max-w-xl" : "max-w-lg"
        } ${
          type === "feed" ? "overflow-hidden p-5" : "max-h-[88vh] overflow-y-auto no-scrollbar p-6"
        } rounded-[8px] ios-glass-heavy border border-[var(--border-strong)] shadow-[var(--shadow-lg),var(--glass-inner-glow)]`}
      >
        <header
          className={`flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] ${
            type === "feed" ? "pb-3 mb-3.5" : "pb-4 mb-4"
          }`}
        >
          <div>
            {meta.eyebrow ? <span className="ios-eyebrow">{meta.eyebrow}</span> : null}
            <h2 className="ios-section-title text-[22px] mt-1">{meta.title}</h2>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="w-8 h-8 rounded-full rv-glass-tile hover:bg-[var(--bg-chip-hover)] border border-[var(--border-subtle)] grid place-items-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition rv-pressable"
          >
            <Icon name="close" size={17} />
          </button>
        </header>

        <SheetBodyContent
          type={type}
          form={form}
          close={close}
          onSearchNavigate={onSearchNavigate}
        />
      </m.div>
    </div>
  );
}
