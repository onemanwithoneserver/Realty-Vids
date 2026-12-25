import { useMemo, useRef, useState, type MouseEvent } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import MyLocationRoundedIcon from "@mui/icons-material/MyLocationRounded";
import PlaceRoundedIcon from "@mui/icons-material/PlaceRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import { Icon, RV_EASE, formatRadiusKm } from "../common";
import {
  CURRENT_LOCATION_DEFAULT,
  LOCATION_SUGGESTIONS,
  type LocationSuggestion,
} from "./data";

interface LocationPickerProps {
  locationQuery: string;
  setLocationQuery: (value: string) => void;
  radius: number;
  setRadius: (value: number) => void;
  close: () => void;
  submit: () => void;
}

function findNearestSuggestion(xPct: number, yPct: number): LocationSuggestion {
  let best = LOCATION_SUGGESTIONS[0];
  let bestDist = Infinity;
  for (const item of LOCATION_SUGGESTIONS) {
    const dx = item.x - xPct;
    const dy = item.y - yPct;
    const d = dx * dx + dy * dy;
    if (d < bestDist) {
      bestDist = d;
      best = item;
    }
  }
  return best;
}

function RadiusSliderControl({
  radius,
  setRadius,
}: {
  radius: number;
  setRadius: (value: number) => void;
}) {
  const clamped = Math.max(2, Math.min(100, Math.round(radius)));
  const pct = ((clamped - 2) / (100 - 2)) * 100;
  const label = formatRadiusKm(clamped);

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
          Search Radius
        </span>
        <span className="text-[10.5px] font-medium text-[var(--text-tertiary)] tabular">
          2 km – 100+ km
        </span>
      </div>

      <div className="pb-10 pt-0.5 select-none">
        <div className="relative flex items-center h-5">
          <div className="w-full h-1.5 rounded-full bg-[#e2e8f0] dark:bg-white/[0.1] overflow-hidden">
            <div
              style={{ width: `${pct}%` }}
              className="h-full rounded-full bg-[#c81e32] transition-[width] duration-75"
            />
          </div>

          <div
            style={{
              left: `calc(10px + (100% - 20px) * ${pct / 100})`,
            }}
            className="pointer-events-none absolute top-0 flex flex-col items-center -translate-x-1/2 transition-[left] duration-75"
          >
            <span className="w-5 h-5 rounded-full bg-white border-[2.5px] border-[#c81e32] shadow-[0_2px_8px_rgba(200,30,50,0.38)] block" />

            <div className="relative mt-0.5 w-[56px] h-[34px] flex items-center justify-center drop-shadow-[0_4px_10px_rgba(200,30,50,0.28)]">
              <svg
                viewBox="0 0 56 34"
                className="absolute inset-0 w-full h-full"
                aria-hidden="true"
              >
                <path
                  d="M28 1 C31 6.5 53 12 53 21.5 C53 28.5 44.5 33 28 33 C11.5 33 3 28.5 3 21.5 C3 12 25 6.5 28 1 Z"
                  fill="#c81e32"
                />
              </svg>
              <span className="relative z-10 mt-2 text-[10px] font-bold text-white tabular leading-none whitespace-nowrap">
                {label}
              </span>
            </div>
          </div>

          <input
            type="range"
            min={2}
            max={100}
            step={1}
            value={clamped}
            onChange={(e) => setRadius(Number(e.target.value))}
            aria-label="Search Radius"
            aria-valuetext={label}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer touch-none"
          />
        </div>
      </div>
    </div>
  );
}

function InteractiveHyderabadMap({
  initialQuery,
  radius,
  onConfirm,
  onBack,
}: {
  initialQuery: string;
  radius: number;
  onConfirm: (address: string) => void;
  onBack: () => void;
}) {
  const reduceMotion = Boolean(useReducedMotion());
  const initialMatch =
    LOCATION_SUGGESTIONS.find((s) =>
      initialQuery.toLowerCase().includes(s.shortName.toLowerCase()),
    ) ?? LOCATION_SUGGESTIONS[0];

  const [pinPos, setPinPos] = useState({ x: initialMatch.x, y: initialMatch.y });
  const [selectedLoc, setSelectedLoc] = useState<LocationSuggestion>(initialMatch);
  const [zoom, setZoom] = useState(1);

  const ringPx = Math.round(48 + ((Math.max(2, Math.min(100, radius)) - 2) / 98) * 180);

  const handleMapClick = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = Math.max(8, Math.min(92, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(10, Math.min(88, ((e.clientY - rect.top) / rect.height) * 100));
    setPinPos({ x: xPct, y: yPct });
    setSelectedLoc(findNearestSuggestion(xPct, yPct));
  };

  const handleSelectHotspot = (e: MouseEvent<HTMLButtonElement>, loc: LocationSuggestion) => {
    e.stopPropagation();
    setPinPos({ x: loc.x, y: loc.y });
    setSelectedLoc(loc);
  };

  const handleUseCurrentGps = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setPinPos({ x: CURRENT_LOCATION_DEFAULT.x, y: CURRENT_LOCATION_DEFAULT.y });
    setSelectedLoc(CURRENT_LOCATION_DEFAULT);
  };

  return (
    <m.div
      key="hyderabad-map-view"
      initial={reduceMotion ? false : { opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
      transition={{ duration: reduceMotion ? 0 : 0.18, ease: RV_EASE }}
      className="relative h-[320px] sm:h-[350px] rounded-[4px] overflow-hidden border border-[var(--border-subtle)] bg-[#0f172a] shadow-[var(--shadow-md)] select-none"
    >
      <div
        onClick={handleMapClick}
        role="application"
        aria-label="Interactive Hyderabad map. Click anywhere to drop location pin."
        className="absolute inset-0 cursor-crosshair overflow-hidden"
      >
        <m.div
          animate={{ scale: zoom }}
          transition={{ type: "spring", stiffness: 260, damping: 26 }}
          className="absolute inset-0 origin-center"
        >
          <svg
            viewBox="0 0 500 360"
            preserveAspectRatio="xMidYMid slice"
            className="w-full h-full"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="hyd-bg" cx="50%" cy="46%" r="65%">
                <stop offset="0%" stopColor="#1b263b" />
                <stop offset="100%" stopColor="#0d1321" />
              </radialGradient>
              <linearGradient id="hyd-lake" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.42" />
                <stop offset="100%" stopColor="#0369a1" stopOpacity="0.32" />
              </linearGradient>
            </defs>

            <rect width="500" height="360" fill="url(#hyd-bg)" />

            <g stroke="rgba(148,163,184,0.06)" strokeWidth="1">
              {[50, 100, 150, 200, 250, 300, 350, 400, 450].map((x) => (
                <line key={`vx-${x}`} x1={x} y1="0" x2={x} y2="360" />
              ))}
              {[45, 90, 135, 180, 225, 270, 315].map((y) => (
                <line key={`vy-${y}`} x1="0" y1={y} x2="500" y2={y} />
              ))}
            </g>

            <ellipse
              cx="256"
              cy="176"
              rx="184"
              ry="136"
              fill="none"
              stroke="rgba(244,63,94,0.48)"
              strokeWidth="2.4"
              strokeDasharray="6 4"
            />
            <ellipse
              cx="256"
              cy="176"
              rx="184"
              ry="136"
              fill="none"
              stroke="rgba(244,63,94,0.12)"
              strokeWidth="9"
            />

            <path
              d="M352 128 C362 118 378 124 378 139 C378 152 365 162 355 156 C346 151 344 136 352 128 Z"
              fill="url(#hyd-lake)"
              stroke="rgba(56,189,248,0.45)"
              strokeWidth="1.2"
            />
            <ellipse
              cx="148"
              cy="228"
              rx="28"
              ry="13"
              fill="url(#hyd-lake)"
              stroke="rgba(56,189,248,0.35)"
              strokeWidth="1"
            />
            <ellipse
              cx="204"
              cy="260"
              rx="22"
              ry="10"
              fill="url(#hyd-lake)"
              stroke="rgba(56,189,248,0.32)"
              strokeWidth="1"
            />

            <path
              d="M62 214 C145 210 228 214 318 206 C388 200 442 208 492 222"
              fill="none"
              stroke="rgba(56,189,248,0.22)"
              strokeWidth="3"
              strokeLinecap="round"
            />

            <path
              d="M84 156 L172 174 L212 146 L278 158 L352 162 L446 144"
              fill="none"
              stroke="rgba(226,232,240,0.22)"
              strokeWidth="1.8"
            />
            <path
              d="M210 72 L212 146 L186 206 L288 294"
              fill="none"
              stroke="rgba(226,232,240,0.2)"
              strokeWidth="1.8"
            />
            <path
              d="M140 104 L244 132 L322 174 L390 250"
              fill="none"
              stroke="rgba(251,113,133,0.3)"
              strokeWidth="1.6"
            />

            <text
              x="256"
              y="33"
              textAnchor="middle"
              fill="rgba(248,250,252,0.38)"
              fontSize="8.5"
              fontWeight="700"
              letterSpacing="1.6"
            >
              OUTER RING ROAD · HYDERABAD
            </text>
          </svg>

          <m.div
            animate={{
              left: `${pinPos.x}%`,
              top: `${pinPos.y}%`,
              width: ringPx,
              height: ringPx,
            }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c81e32]/16 border border-[#fb7185]/60"
          />

          {LOCATION_SUGGESTIONS.map((loc) => {
            const active = selectedLoc.id === loc.id;
            return (
              <button
                key={loc.id}
                type="button"
                onClick={(e) => handleSelectHotspot(e, loc)}
                style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 px-2 py-0.5 rounded-full text-[9.5px] font-bold whitespace-nowrap border transition cursor-pointer ${
                  active
                    ? "bg-[#c81e32] border-white/70 text-white shadow-[0_4px_14px_rgba(200,30,50,0.55)] z-10"
                    : "bg-[#0f172a]/82 backdrop-blur-md border-white/20 text-white/85 hover:text-white hover:border-white/50"
                }`}
              >
                {loc.shortName}
              </button>
            );
          })}

          <m.div
            animate={{ left: `${pinPos.x}%`, top: `${pinPos.y}%` }}
            transition={{ type: "spring", stiffness: 360, damping: 24 }}
            className="absolute -translate-x-1/2 -translate-y-full z-20 pointer-events-none flex flex-col items-center"
          >
            <span className="w-8 h-8 rounded-full bg-[#c81e32] border-2 border-white text-white grid place-items-center shadow-[0_8px_20px_rgba(200,30,50,0.6)]">
              <PlaceRoundedIcon sx={{ fontSize: 17 }} />
            </span>
            <span className="w-2.5 h-1 rounded-full bg-black/55 blur-[1px] mt-0.5" />
          </m.div>
        </m.div>
      </div>

      <div className="absolute top-3 inset-x-3 z-30 flex items-center justify-between gap-2 pointer-events-none">
        <button
          type="button"
          onClick={onBack}
          className="pointer-events-auto h-8 px-3 rounded-full bg-[#0f172a]/85 backdrop-blur-xl border border-white/20 text-white text-[11.5px] font-bold inline-flex items-center gap-1.5 hover:border-[#c81e32] transition cursor-pointer rv-pressable"
        >
          <Icon name="back" size={12} />
          <span>Back</span>
        </button>

        <div className="pointer-events-auto flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleUseCurrentGps}
            aria-label="Center on current location"
            className="h-8 px-2.5 rounded-full bg-[#0f172a]/85 backdrop-blur-xl border border-white/20 text-white text-[11px] font-medium inline-flex items-center gap-1 hover:border-[#c81e32] transition cursor-pointer"
          >
            <MyLocationRoundedIcon sx={{ fontSize: 14 }} className="text-[#fb7185]" />
            <span className="hidden sm:inline">Locate</span>
          </button>

          <div className="flex items-center rounded-full bg-[#0f172a]/85 backdrop-blur-xl border border-white/20 overflow-hidden">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.9, Number((z - 0.15).toFixed(2))))}
              aria-label="Zoom out"
              className="w-7.5 h-8 text-white font-bold text-[14px] hover:bg-white/10 transition cursor-pointer"
            >
              −
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.55, Number((z + 0.15).toFixed(2))))}
              aria-label="Zoom in"
              className="w-7.5 h-8 text-white font-bold text-[14px] hover:bg-white/10 transition border-l border-white/15 cursor-pointer"
            >
              +
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-3 inset-x-3 z-30">
        <div className="p-2.5 pl-3 rounded-[4px] bg-[#0f172a]/88 backdrop-blur-2xl border border-white/20 shadow-[0_14px_34px_rgba(0,0,0,0.45)] flex items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#fda4af] truncate">
              {selectedLoc.coords} · {formatRadiusKm(radius)}
            </div>
            <div className="text-[13px] font-bold text-white truncate">
              {selectedLoc.name}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onConfirm(selectedLoc.name)}
            className="h-8.5 px-4 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white text-[12px] font-bold shrink-0 cursor-pointer transition rv-pressable border-0"
          >
            Use Pin
          </button>
        </div>
      </div>
    </m.div>
  );
}

export function LocationPicker({
  locationQuery,
  setLocationQuery,
  radius,
  setRadius,
  close,
  submit,
}: LocationPickerProps) {
  const reduceMotion = Boolean(useReducedMotion());
  const inputRef = useRef<HTMLInputElement>(null);
  const [mapOpen, setMapOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [detectingGps, setDetectingGps] = useState(false);
  const [currentLocLabel, setCurrentLocLabel] = useState(CURRENT_LOCATION_DEFAULT.name);

  const matchingSuggestions = useMemo(() => {
    const q = locationQuery.trim().toLowerCase();
    if (!q || q === "hyderabad, telangana" || q === "hyderabad") {
      return LOCATION_SUGGESTIONS;
    }
    const filtered = LOCATION_SUGGESTIONS.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.shortName.toLowerCase().includes(q),
    );
    return filtered.length > 0 ? filtered : LOCATION_SUGGESTIONS.slice(0, 5);
  }, [locationQuery]);

  const handleOpenGpsMap = () => {
    setIsSearchFocused(false);
    inputRef.current?.blur();
    setDetectingGps(true);
    setMapOpen(true);
    if (typeof navigator !== "undefined" && "geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const lat = pos.coords.latitude.toFixed(3);
          const lng = pos.coords.longitude.toFixed(3);
          setCurrentLocLabel(`Current GPS (${lat}° N, ${lng}° E)`);
          setDetectingGps(false);
        },
        () => {
          setCurrentLocLabel(CURRENT_LOCATION_DEFAULT.name);
          setDetectingGps(false);
        },
        { timeout: 2500 },
      );
      return;
    }
    setCurrentLocLabel(CURRENT_LOCATION_DEFAULT.name);
    setDetectingGps(false);
  };

  const displaySelection = locationQuery.split(",")[0]?.trim() || "Hyderabad";

  return (
    <div className="space-y-3">
      <AnimatePresence mode="wait">
        {mapOpen ? (
          <InteractiveHyderabadMap
            initialQuery={locationQuery}
            radius={radius}
            onBack={() => setMapOpen(false)}
            onConfirm={(address) => {
              setLocationQuery(address);
              setMapOpen(false);
            }}
          />
        ) : (
          <m.div
            key="location-search-pane"
            initial={reduceMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: reduceMotion ? 0 : 0.16, ease: RV_EASE }}
            className="space-y-3"
          >
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <div className="flex-1 min-w-0 h-10 pl-3.5 pr-2 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] border border-[var(--border-subtle)] focus-within:bg-white dark:focus-within:bg-[#141724] focus-within:border-[#c81e32] focus-within:ring-2 focus-within:ring-[#c81e32]/15 flex items-center gap-2 transition">
                  <SearchRoundedIcon
                    sx={{ fontSize: 17 }}
                    className="text-[#c81e32] shrink-0"
                  />
                  <input
                    ref={inputRef}
                    value={locationQuery}
                    onFocus={() => setIsSearchFocused(true)}
                    onBlur={() => setIsSearchFocused(false)}
                    onChange={(e) => {
                      setLocationQuery(e.target.value);
                      setIsSearchFocused(true);
                    }}
                    placeholder="Search Hyderabad, Kokapet, Jubilee Hills..."
                    aria-label="Search city, locality or landmark"
                    className="flex-1 min-w-0 bg-transparent border-0 focus:outline-none text-[13px] font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]"
                  />
                  {locationQuery && (
                    <button
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => {
                        setLocationQuery("");
                        inputRef.current?.focus();
                      }}
                      aria-label="Clear location"
                      className="w-6.5 h-6.5 rounded-full hover:bg-[#e2e8f0] dark:hover:bg-white/[0.1] grid place-items-center border-0 text-[var(--text-secondary)] transition cursor-pointer shrink-0"
                    >
                      <Icon name="close" size={12} />
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleOpenGpsMap}
                  aria-label="Open map to select location via GPS"
                  className="h-10 px-3.5 rounded-full bg-[#c81e32]/[0.08] hover:bg-[#c81e32]/[0.15] text-[#c81e32] text-[12px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition border border-[#c81e32]/25 rv-pressable shrink-0"
                >
                  <MyLocationRoundedIcon sx={{ fontSize: 15 }} />
                  <span>{detectingGps ? "Locating…" : "GPS"}</span>
                </button>
              </div>

              <AnimatePresence>
                {isSearchFocused && (
                  <m.div
                    initial={reduceMotion ? false : { opacity: 0, y: -4, scale: 0.99 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -4, scale: 0.99 }}
                    transition={{ duration: reduceMotion ? 0 : 0.15, ease: RV_EASE }}
                    onMouseDown={(e) => e.preventDefault()}
                    className="rounded-[4px] bg-white dark:bg-[#141724] border border-[var(--border-subtle)] overflow-hidden divide-y divide-[var(--border-subtle)] max-h-[200px] overflow-y-auto no-scrollbar shadow-[0_12px_30px_rgba(15,23,42,0.12)]"
                  >
                    <button
                      type="button"
                      onClick={handleOpenGpsMap}
                      className="w-full px-3 py-2.5 flex items-center gap-2.5 text-left hover:bg-[#f8fafc] dark:hover:bg-white/[0.04] transition cursor-pointer"
                    >
                      <span className="w-8 h-8 rounded-full bg-[#c81e32]/10 text-[#c81e32] grid place-items-center shrink-0">
                        <MyLocationRoundedIcon sx={{ fontSize: 16 }} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="text-[12.5px] font-bold text-[#c81e32]">
                          Choose via GPS Map
                        </div>
                        <p className="text-[11px] text-[var(--text-secondary)] truncate">
                          {currentLocLabel}
                        </p>
                      </div>
                    </button>

                    {matchingSuggestions.map((item) => {
                      const selected =
                        locationQuery.trim().toLowerCase() === item.name.toLowerCase();
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setLocationQuery(item.name);
                            setIsSearchFocused(false);
                            inputRef.current?.blur();
                          }}
                          className="w-full px-3 py-2.5 flex items-center gap-2.5 text-left hover:bg-[#f8fafc] dark:hover:bg-white/[0.04] transition cursor-pointer"
                        >
                          <span className="w-8 h-8 rounded-full bg-[#f1f5f9] dark:bg-white/[0.06] text-[var(--text-secondary)] grid place-items-center shrink-0">
                            <PlaceRoundedIcon sx={{ fontSize: 16 }} />
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="text-[12.5px] font-bold text-[var(--text-primary)] truncate">
                              {item.name}
                            </div>
                            <p className="text-[11px] text-[var(--text-secondary)] truncate">
                              {item.subtitle}
                            </p>
                          </div>
                          <span className="text-[10.5px] font-bold text-[var(--text-tertiary)] shrink-0 tabular">
                            {selected ? (
                              <Icon name="checkCircle" size={16} className="text-[#c81e32]" />
                            ) : (
                              item.projects
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </m.div>
                )}
              </AnimatePresence>
            </div>
          </m.div>
        )}
      </AnimatePresence>

      <RadiusSliderControl radius={radius} setRadius={setRadius} />

      <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2.5 border-t border-[var(--border-subtle)]">
        <div className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--text-secondary)] min-w-0">
          <PlaceRoundedIcon sx={{ fontSize: 16 }} className="text-[#c81e32] shrink-0" />
          <span className="truncate font-bold text-[var(--text-primary)]">
            {displaySelection}
          </span>
          <span className="text-[var(--text-tertiary)]">·</span>
          <span className="tabular shrink-0">{formatRadiusKm(radius)}</span>
        </div>

        <div className="flex items-center gap-2 ml-auto">
          <button
            type="button"
            onClick={close}
            className="h-9 px-4 rounded-full bg-[#f1f5f9] dark:bg-white/[0.07] hover:bg-[#e2e8f0] dark:hover:bg-white/[0.12] text-[var(--text-primary)] text-[12.5px] font-medium cursor-pointer transition border-0"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={submit}
            className="h-9 px-5 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white text-[12.5px] font-bold cursor-pointer transition rv-pressable border-0 shadow-[0_6px_16px_rgba(200,30,50,0.24)]"
          >
            Apply Location
          </button>
        </div>
      </div>
    </div>
  );
}
