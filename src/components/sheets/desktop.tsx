import { useEffect, useId, useMemo, useRef, useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import {
  FEATURED_SEARCH_RESULTS,
  POPULAR_LOCATIONS,
  RECENT_SEARCHES,
  SEARCH_CATEGORIES,
} from "../../features/search/data";
import { Icon, RV_EASE } from "../common";
import {
  FILTER_GROUPS,
  QUICK_LOCATIONS,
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
    <svg
      width="68"
      height="36"
      viewBox="0 0 68 36"
      fill="none"
      className="overflow-visible drop-shadow-[0_4px_8px_rgba(0,0,0,0.45)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={`${uid}-body`}
          x1="12"
          y1="6"
          x2="54"
          y2="27"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#ff7a8f" />
          <stop offset="32%" stopColor="#e11d48" />
          <stop offset="72%" stopColor="#b91133" />
          <stop offset="100%" stopColor="#7f0d24" />
        </linearGradient>
        <linearGradient
          id={`${uid}-roof`}
          x1="16"
          y1="6"
          x2="42"
          y2="15"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#ffc2cc" />
          <stop offset="45%" stopColor="#fb4c6c" />
          <stop offset="100%" stopColor="#be123c" />
        </linearGradient>
        <linearGradient
          id={`${uid}-glass`}
          x1="20"
          y1="8"
          x2="46"
          y2="16"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#475569" />
          <stop offset="55%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <linearGradient
          id={`${uid}-beam`}
          x1="57"
          y1="21"
          x2="76"
          y2="21"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#fef9c3" stopOpacity="0.85" />
          <stop offset="45%" stopColor="#fde047" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-rim`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="55%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>
        <linearGradient id={`${uid}-streak`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="100%" stopColor="#fda4af" stopOpacity="0.85" />
        </linearGradient>
      </defs>

      <m.ellipse
        cx="33"
        cy="31.5"
        rx="23"
        ry="2.5"
        fill="rgba(0,0,0,0.52)"
        animate={
          reducedMotion
            ? undefined
            : {
                rx: isDriving ? [23, 21.5, 23] : 23,
                opacity: isDriving ? [0.55, 0.42, 0.55] : 0.52,
              }
        }
        transition={{ duration: 0.32, repeat: isDriving ? Infinity : 0, ease: "easeInOut" }}
      />

      {!reducedMotion && isDriving && (
        <m.g
          initial={{ opacity: 0, x: 4 }}
          animate={{ opacity: [0.2, 0.95, 0], x: [-2, -10] }}
          transition={{ duration: 0.36, repeat: Infinity, ease: "easeOut" }}
        >
          <rect x="0" y="15" width="9" height="1.5" rx="0.75" fill={`url(#${uid}-streak)`} />
          <rect x="2" y="20" width="7" height="1.3" rx="0.65" fill={`url(#${uid}-streak)`} />
          <rect x="1" y="24.5" width="8" height="1.2" rx="0.6" fill={`url(#${uid}-streak)`} />
        </m.g>
      )}

      <m.g
        style={{ transformOrigin: "34px 25px", transformBox: "view-box" }}
        animate={
          reducedMotion
            ? undefined
            : {
                y: isDriving ? [0, -1.4, -0.4, -1.2, 0] : [0, -0.45, 0],
                rotate: isDriving ? (direction > 0 ? -2.4 : 2.2) : 0,
              }
        }
        transition={
          isDriving
            ? { duration: 0.36, ease: RV_EASE }
            : { duration: 2.4, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <m.path
          d="M57.5 18.8L77 14.8V28.4L57.5 23.4Z"
          fill={`url(#${uid}-beam)`}
          animate={{ opacity: isDriving ? 0.95 : 0.48 }}
          transition={{ duration: 0.25 }}
        />

        <path
          d="M11.5 22.8C11.5 20.4 12.2 17.5 14.5 15.6L19.4 9.7C21 7.8 23.4 6.8 26.1 6.8H37.2C40.1 6.8 42.8 8 44.8 10.2L49.4 15.1L56.2 16.5C58.6 17 60.2 19.1 60.2 21.5V24.2C60.2 25.5 59.1 26.5 57.8 26.5H13.4C12.3 26.5 11.5 25.7 11.5 24.6V22.8Z"
          fill={`url(#${uid}-body)`}
        />

        <path
          d="M18.4 10.2C20.3 7.9 23.1 6.7 26.1 6.7H37.2C40.1 6.7 42.8 7.9 44.8 10.2L46.4 12H16.9L18.4 10.2Z"
          fill={`url(#${uid}-roof)`}
        />

        <path
          d="M19.8 14.6L22.5 10.1C23.3 9 24.6 8.4 26 8.4H36.6C38.2 8.4 39.7 9.1 40.8 10.4L44.6 14.6H19.8Z"
          fill={`url(#${uid}-glass)`}
        />

        <rect x="31.2" y="8.4" width="2" height="6.2" fill="#9f1239" />

        <path
          d="M22.8 10.2L25.4 9.1H28.8L25.3 14.2H21.2L22.8 10.2Z"
          fill="#ffffff"
          opacity="0.22"
        />
        <path d="M35.5 9.1H38L41.8 14.2H37.5L35.5 9.1Z" fill="#ffffff" opacity="0.14" />

        <path
          d="M21 8.1C23.5 7.2 26.2 7.1 37.8 7.3"
          stroke="#ffffff"
          strokeWidth="0.95"
          strokeLinecap="round"
          opacity="0.72"
        />
        <path
          d="M49.2 15.8L56.5 17.3"
          stroke="#ffe4e6"
          strokeWidth="0.9"
          strokeLinecap="round"
          opacity="0.7"
        />

        <rect x="27.2" y="16.4" width="3.8" height="1.2" rx="0.6" fill="#fecdd3" opacity="0.85" />
        <path d="M15.2 19.6H53.5" stroke="#881337" strokeWidth="0.75" opacity="0.45" />

        <path d="M11.7 19.3C11.7 18.6 12.3 18.1 13 18.1H14.1V21.1H11.7V19.3Z" fill="#fb7185" />
        <rect x="11.8" y="18.6" width="1.8" height="1.8" rx="0.5" fill="#fff1f2" opacity="0.8" />

        <path
          d="M56.2 18.7H58.9C59.6 18.7 60.1 19.3 60.1 20V21.7H56.9C56.4 21.7 56.2 21.3 56.2 20.8V18.7Z"
          fill="#fef08a"
        />
        <circle cx="58.4" cy="20.1" r="1.15" fill="#ffffff" />

        <rect x="10.4" y="24.5" width="2.2" height="1.4" rx="0.6" fill="#cbd5e1" />

        <path d="M15 26.5C15 22.9 17.9 20 21.5 20C25.1 20 28 22.9 28 26.5H15Z" fill="#0f172a" />
        <path d="M41 26.5C41 22.9 43.9 20 47.5 20C51.1 20 54 22.9 54 26.5H41Z" fill="#0f172a" />
      </m.g>

      {[21.5, 47.5].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="26.2" r="5.3" fill="#090d16" />
          <circle cx={cx} cy="26.2" r="4.6" fill="#1e293b" />
          <circle cx={cx} cy="26.2" r="3.4" fill={`url(#${uid}-rim)`} />
          <m.g
            style={{ transformOrigin: `${cx}px 26.2px`, transformBox: "view-box" }}
            animate={{ rotate: wheelAngle }}
            transition={{ type: "spring", stiffness: 240, damping: 24, mass: 0.75 }}
          >
            <path
              d={`M${cx} 23.1V29.3M${cx - 3.1} 26.2H${cx + 3.1}M${cx - 2.2} 24L${cx + 2.2} 28.4M${cx - 2.2} 28.4L${cx + 2.2} 24`}
              stroke="#334155"
              strokeWidth="0.95"
              strokeLinecap="round"
            />
          </m.g>
          <circle cx={cx} cy="26.2" r="1.25" fill="#e11d48" />
          <circle cx={cx - 0.35} cy="25.85" r="0.45" fill="#ffffff" opacity="0.85" />
        </g>
      ))}
    </svg>
  );
}

function getDriveSummary(radius: number): string {
  if (radius <= 5) return "Neighborhood · ~10 min";
  if (radius <= 25) return "Local commute · ~25 min";
  if (radius <= 50) return "City-wide · ~45 min";
  if (radius <= 75) return "Extended metro · ~70 min";
  return "Full MMR corridor";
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

  useEffect(() => {
    if (prevRadiusRef.current === radius) return;
    setDirection(radius >= prevRadiusRef.current ? 1 : -1);
    prevRadiusRef.current = radius;
    setIsDriving(true);
    const timer = window.setTimeout(() => setIsDriving(false), 380);
    return () => window.clearTimeout(timer);
  }, [radius]);

  const pct = Math.max(0, Math.min(100, ((radius - 1) / (105 - 1)) * 100));
  const wheelAngle = (radius - 1) * 24;
  const trackTransition = reduceMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 280, damping: 25, mass: 0.72 };

  return (
    <div className="space-y-3 rounded-[8px] p-3.5 bg-[var(--bg-subtle)] border border-[var(--border-subtle)] shadow-[inset_0_1px_0_var(--glass-edge-soft)]">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
            Search Radius
          </span>
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[var(--border-subtle)] truncate">
            <span
              className={`w-1.5 h-1.5 rounded-full bg-[var(--accent)] ${
                isDriving ? "animate-ping" : ""
              }`}
            />
            {getDriveSummary(radius)}
          </span>
        </div>
        <span className="px-2.5 py-1 rounded-[4px] text-[12px] font-bold tabular rv-accent-fill text-white shadow-[var(--accent-glow)]">
          {radius >= 100 ? "100+ km" : `${radius} km`}
        </span>
      </div>

      <div className="relative h-[74px] rounded-[8px] overflow-hidden border border-[var(--border-strong)] bg-gradient-to-b from-[#2b3246] via-[#1c2231] to-[#131722] shadow-[inset_0_3px_10px_rgba(0,0,0,0.48),0_4px_14px_rgba(15,20,36,0.1)] select-none">
        <div className="absolute inset-x-0 top-0 h-3 bg-gradient-to-b from-[#3b455e]/70 to-transparent border-b border-white/10" />
        <div className="absolute inset-x-0 bottom-0 h-2 bg-gradient-to-t from-black/45 to-transparent border-t border-white/10" />

        <div
          className="absolute inset-y-0 left-0 w-[34px] pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, rgba(200,30,50,0.06) 0%, rgba(200,30,50,0.14) 100%)",
          }}
        />
        <div
          className="absolute left-0 top-1/2 -translate-y-1/2 w-[34px] h-[3px] pointer-events-none"
          style={{ background: "linear-gradient(90deg, rgba(190,18,60,0.35) 0%, #be123c 100%)" }}
        />

        <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 h-[2px] border-t-2 border-dashed border-white/25 pointer-events-none" />

        <div className="absolute inset-y-0 left-[34px] right-[34px] pointer-events-none">
          <m.div
            className="absolute inset-y-0 left-0"
            animate={{ width: `${pct}%` }}
            transition={trackTransition}
            style={{
              background:
                "linear-gradient(90deg, rgba(200,30,50,0.14) 0%, rgba(225,29,72,0.32) 78%, rgba(251,113,133,0.45) 100%)",
            }}
          />

          <m.div
            className="absolute left-0 top-1/2 -translate-y-1/2 h-[3px] rounded-r-full shadow-[0_0_12px_rgba(244,63,94,0.8)]"
            animate={{ width: `${pct}%` }}
            transition={trackTransition}
            style={{
              background: "linear-gradient(90deg, #be123c 0%, #fb7185 100%)",
            }}
          />

          {RADIUS_MILESTONES.map((step) => {
            const stepPct = ((step.value - 1) / (105 - 1)) * 100;
            const reached = radius >= step.value;
            return (
              <span
                key={step.value}
                className="absolute bottom-1.5 -translate-x-1/2 flex flex-col items-center"
                style={{ left: `${stepPct}%` }}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full transition-colors duration-200 ${
                    reached ? "bg-[#fda4af] shadow-[0_0_6px_rgba(253,164,175,0.9)]" : "bg-white/25"
                  }`}
                />
              </span>
            );
          })}

          <m.div
            className="absolute top-[16px] -translate-x-1/2 z-10"
            animate={{ left: `${pct}%` }}
            transition={trackTransition}
          >
            <ThreeDCarIcon
              isDriving={isDriving}
              direction={direction}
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
          className="absolute inset-0 w-full h-full opacity-0 cursor-grab active:cursor-grabbing z-20"
          aria-label="Search Radius"
        />
      </div>

      <div className="flex items-center justify-between gap-1.5">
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
              className={`flex-1 h-7 px-1.5 rounded-[4px] text-[11px] font-semibold tabular border transition rv-pressable ${
                isCurrent
                  ? "bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)] font-bold"
                  : "bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-tertiary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]"
              }`}
            >
              {step.label}
            </button>
          );
        })}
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
        <div className="space-y-4">
          <label className="block">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-1.5">
              City, Locality or Landmark
            </span>
            <div className="h-11 px-3.5 rounded-[8px] bg-[var(--bg-subtle)] border border-[var(--border-strong)] focus-within:border-[var(--accent)] focus-within:ring-2 focus-within:ring-[var(--accent)]/15 flex items-center gap-2.5 transition shadow-[inset_0_1px_0_var(--glass-edge-soft)]">
              <Icon name="pin" size={18} className="text-[var(--accent)] shrink-0" />
              <input
                value={locationQuery}
                onChange={(e) => setLocationQuery(e.target.value)}
                placeholder="Search Mumbai, Worli, BKC or a landmark"
                className="flex-1 bg-transparent border-0 focus:outline-none text-[14px] font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]"
              />
              {locationQuery && (
                <button
                  type="button"
                  onClick={() => setLocationQuery("")}
                  aria-label="Clear location"
                  className="w-6 h-6 rounded-full bg-[var(--bg-chip)] hover:bg-[var(--bg-chip-hover)] grid place-items-center border-0 text-[var(--text-secondary)] transition"
                >
                  <Icon name="close" size={12} />
                </button>
              )}
            </div>
          </label>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                Popular Markets
              </span>
              <span className="text-[11px] font-medium text-[var(--text-tertiary)]">
                Tap to select centre
              </span>
            </div>
            <ul className="grid grid-cols-2 gap-2 list-none p-0 m-0">
              {QUICK_LOCATIONS.map(({ place, kind, projects }, index) => {
                const selected = locationQuery.toLowerCase().startsWith(place.toLowerCase());
                return (
                  <li key={place} className={index === 0 ? "col-span-2" : ""}>
                    <button
                      type="button"
                      onClick={() => setLocationQuery(`${place}, Maharashtra`)}
                      className={`w-full px-3 py-2.5 rounded-[8px] border flex items-center gap-2.5 text-left transition rv-pressable ${
                        selected
                          ? "rv-accent-fill border-transparent text-white shadow-[var(--accent-glow)]"
                          : "bg-[var(--bg-subtle)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-glass-heavy)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-[4px] grid place-items-center shrink-0 transition ${
                          selected
                            ? "bg-white/20 text-white"
                            : "bg-[var(--accent-soft)] text-[var(--accent)]"
                        }`}
                      >
                        <Icon name={selected ? "check" : "pin"} size={14} />
                      </span>
                      <div className="flex-1 min-w-0">
                        <strong
                          className={`block text-[13px] leading-tight truncate ${
                            selected
                              ? "font-bold text-white"
                              : "font-semibold text-[var(--text-primary)]"
                          }`}
                        >
                          {place}
                        </strong>
                        <small
                          className={`block text-[11px] leading-tight truncate mt-0.5 ${
                            selected ? "text-white/80" : "text-[var(--text-tertiary)]"
                          }`}
                        >
                          {kind}
                        </small>
                      </div>
                      <span
                        className={`text-[11px] px-2 py-0.5 rounded-[4px] font-semibold tabular shrink-0 ${
                          selected
                            ? "bg-white/20 text-white"
                            : "bg-[var(--bg-elevated)] text-[var(--text-tertiary)] border border-[var(--border-subtle)]"
                        }`}
                      >
                        {projects}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <RoadRadiusSlider radius={radius} setRadius={setRadius} />

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[var(--border-subtle)]">
            <div className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--text-secondary)] min-w-0">
              <Icon name="pin" size={14} className="text-[var(--accent)] shrink-0" />
              <span className="truncate font-semibold text-[var(--text-primary)]">
                {locationQuery.split(",")[0]?.trim() || "Mumbai"}
              </span>
              <span className="text-[var(--text-tertiary)]">·</span>
              <span className="tabular shrink-0">
                {radius >= 100 ? "100+ km" : `${radius} km`} radius
              </span>
            </div>
            <div className="flex items-center gap-2 ml-auto">
              <button
                type="button"
                onClick={close}
                className="btn-ios-secondary !w-auto !min-h-[38px] px-4 text-[13px] font-semibold rounded-[8px]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={submit}
                className="btn-ios-primary !w-auto !min-h-[38px] px-5 text-[13px] font-bold rounded-[8px]"
              >
                Apply Location
              </button>
            </div>
          </div>
        </div>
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
          type === "feed" ? "overflow-hidden p-5" : "max-h-[88vh] overflow-y-auto p-6"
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
