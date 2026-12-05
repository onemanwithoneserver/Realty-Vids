import { useMemo, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { Icon, RV_EASE } from "../common";
import {
  CURRENT_LOCATION_DEFAULT,
  LOCATION_SUGGESTIONS,
  loadSavedLocations,
  persistSavedLocations,
  type LocationSuggestion,
  type SavedLocationEntry,
} from "./data";

interface LocationPickerProps {
  locationQuery: string;
  setLocationQuery: (value: string) => void;
  radius: number;
  close: () => void;
  submit: () => void;
  radiusControl: ReactNode;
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

/** Map-only interactive pin-drop canvas for Mumbai & MMR. */
function InteractiveLocationMap({
  initialQuery,
  onConfirm,
  onBack,
}: {
  initialQuery: string;
  onConfirm: (address: string) => void;
  onBack: () => void;
}) {
  const reduceMotion = Boolean(useReducedMotion());
  const initialMatch =
    LOCATION_SUGGESTIONS.find((s) =>
      initialQuery.toLowerCase().includes(s.name.split(",")[0].toLowerCase()),
    ) ?? LOCATION_SUGGESTIONS[0];

  const [pinPos, setPinPos] = useState({ x: initialMatch.x, y: initialMatch.y });
  const [selectedLoc, setSelectedLoc] = useState<LocationSuggestion>(initialMatch);
  const [zoom, setZoom] = useState(1);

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
      key="map-only-view"
      initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={reduceMotion ? undefined : { opacity: 0, scale: 0.97 }}
      transition={{ duration: reduceMotion ? 0 : 0.2, ease: RV_EASE }}
      className="relative h-[380px] sm:h-[420px] rounded-[14px] overflow-hidden border border-[var(--border-strong)] bg-[#0f172a] shadow-[var(--shadow-lg)] select-none"
    >
      {/* Interactive Map Surface */}
      <div
        onClick={handleMapClick}
        role="application"
        aria-label="Interactive Mumbai map. Click anywhere to drop location pin."
        className="absolute inset-0 cursor-crosshair overflow-hidden"
      >
        <m.div
          animate={{ scale: zoom }}
          transition={{ type: "spring", stiffness: 260, damping: 26 }}
          className="absolute inset-0 origin-center"
        >
          {/* Stylized SVG Topographic Map of Mumbai & MMR */}
          <svg
            viewBox="0 0 500 400"
            preserveAspectRatio="xMidYMid slice"
            className="w-full h-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="rv-sea" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0b1528" />
                <stop offset="55%" stopColor="#10213d" />
                <stop offset="100%" stopColor="#091324" />
              </linearGradient>
              <linearGradient id="rv-land" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#151d2e" />
              </linearGradient>
            </defs>

            {/* Arabian Sea */}
            <rect width="500" height="400" fill="url(#rv-sea)" />

            {/* Subtle map grid */}
            <g stroke="rgba(148,163,184,0.07)" strokeWidth="1">
              {[60, 120, 180, 240, 300, 360, 420].map((x) => (
                <line key={`vx-${x}`} x1={x} y1="0" x2={x} y2="400" />
              ))}
              {[60, 120, 180, 240, 300, 360].map((y) => (
                <line key={`vy-${y}`} x1="0" y1={y} x2="500" y2={y} />
              ))}
            </g>

            {/* Mumbai Peninsula & Mainland Silhouette */}
            <path
              d="M150 0 L500 0 L500 400 L225 400 C215 360 220 330 245 315 C265 303 240 285 215 292 C195 298 180 335 162 346 C148 354 146 318 156 290 C166 262 178 240 175 214 C172 192 152 176 144 156 C135 132 132 95 124 62 C118 38 134 15 150 0 Z"
              fill="url(#rv-land)"
              stroke="rgba(148,163,184,0.22)"
              strokeWidth="1.5"
            />

            {/* Powai & Vihar Lakes */}
            <ellipse cx="322" cy="110" rx="22" ry="11" fill="#0f2342" stroke="rgba(56,189,248,0.25)" />
            <ellipse cx="312" cy="72" rx="16" ry="9" fill="#0f2342" stroke="rgba(56,189,248,0.2)" />

            {/* Green Reserves / Sanjay Gandhi & Aarey */}
            <path
              d="M235 45 C265 35 295 48 290 85 C285 112 248 118 232 92 Z"
              fill="rgba(16,185,129,0.12)"
              stroke="rgba(16,185,129,0.24)"
            />

            {/* Arterial Highways & Sea Link */}
            <path
              d="M148 158 C132 182 138 206 178 224"
              fill="none"
              stroke="rgba(251,113,133,0.65)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M168 334 L182 232 L210 170 L248 156 L390 78"
              fill="none"
              stroke="rgba(148,163,184,0.28)"
              strokeWidth="2"
            />
            <path
              d="M180 230 L246 168 L325 115 L395 72"
              fill="none"
              stroke="rgba(148,163,184,0.2)"
              strokeWidth="1.5"
            />
            <path
              d="M212 246 L275 268 L345 275"
              fill="none"
              stroke="rgba(251,113,133,0.35)"
              strokeWidth="1.75"
            />
          </svg>

          {/* Clickable Locality Hotspots */}
          {LOCATION_SUGGESTIONS.map((loc) => {
            const active = selectedLoc.id === loc.id;
            return (
              <button
                key={loc.id}
                type="button"
                onClick={(e) => handleSelectHotspot(e, loc)}
                style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 px-2 py-0.5 rounded-full text-[10px] font-bold whitespace-nowrap border transition cursor-pointer ${
                  active
                    ? "bg-[var(--accent)] border-white/60 text-white shadow-[0_4px_14px_rgba(225,29,72,0.55)] z-10"
                    : "bg-[#0f172a]/80 backdrop-blur-md border-white/20 text-white/80 hover:text-white hover:border-white/50"
                }`}
              >
                {loc.name.split(",")[0]}
              </button>
            );
          })}

          {/* Animated Dropped Pin */}
          <m.div
            animate={{ left: `${pinPos.x}%`, top: `${pinPos.y}%` }}
            transition={{ type: "spring", stiffness: 360, damping: 24 }}
            className="absolute -translate-x-1/2 -translate-y-full z-20 pointer-events-none flex flex-col items-center"
          >
            <m.div
              key={`${pinPos.x}-${pinPos.y}`}
              initial={reduceMotion ? false : { y: -14, scale: 1.15 }}
              animate={{ y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 420, damping: 18 }}
              className="w-9 h-9 rounded-full rv-accent-fill border-2 border-white text-white grid place-items-center shadow-[0_8px_22px_rgba(225,29,72,0.65)]"
            >
              <Icon name="pin" size={18} />
            </m.div>
            <span className="w-3 h-1 rounded-full bg-black/55 blur-[1px] mt-0.5" />
          </m.div>
        </m.div>
      </div>

      {/* Top Map-Only Controls */}
      <div className="absolute top-3 inset-x-3 z-30 flex items-center justify-between gap-2 pointer-events-none">
        <button
          type="button"
          onClick={onBack}
          className="pointer-events-auto h-9 px-3 rounded-full bg-[#0f172a]/85 backdrop-blur-xl border border-white/20 text-white text-[12px] font-bold inline-flex items-center gap-1.5 hover:bg-[#1e293b] transition cursor-pointer rv-pressable"
        >
          <Icon name="back" size={13} />
          <span>Back</span>
        </button>

        <div className="pointer-events-auto flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleUseCurrentGps}
            aria-label="Center on current location"
            className="h-9 px-3 rounded-full bg-[#0f172a]/85 backdrop-blur-xl border border-white/20 text-white text-[11.5px] font-semibold inline-flex items-center gap-1.5 hover:border-[#fb7185] transition cursor-pointer"
          >
            <Icon name="compass" size={14} className="text-[#fb7185]" />
            <span className="hidden sm:inline">My Location</span>
          </button>

          <div className="flex items-center rounded-full bg-[#0f172a]/85 backdrop-blur-xl border border-white/20 overflow-hidden">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.9, Number((z - 0.15).toFixed(2))))}
              aria-label="Zoom out"
              className="w-8 h-9 text-white font-bold text-[15px] hover:bg-white/10 transition cursor-pointer"
            >
              −
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.6, Number((z + 0.15).toFixed(2))))}
              aria-label="Zoom in"
              className="w-8 h-9 text-white font-bold text-[15px] hover:bg-white/10 transition border-l border-white/15 cursor-pointer"
            >
              +
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Floating Pin Confirmation Card */}
      <div className="absolute bottom-3 inset-x-3 z-30">
        <div className="p-3 rounded-[12px] bg-[#0f172a]/88 backdrop-blur-2xl border border-white/20 shadow-[0_14px_36px_rgba(0,0,0,0.45)] flex items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#fda4af]">
              Pinned Location · {selectedLoc.coords}
            </div>
            <div className="text-[13.5px] font-extrabold text-white truncate">
              {selectedLoc.name}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onConfirm(selectedLoc.name)}
            className="btn-ios-primary !w-auto !min-h-[36px] px-4 text-[12.5px] font-bold rounded-[8px] shrink-0"
          >
            Use This Pin
          </button>
        </div>
      </div>
    </m.div>
  );
}

/** Redesigned location picker with search results (Current Location first), saved names, and map-only mode. */
export function LocationPicker({
  locationQuery,
  setLocationQuery,
  radius,
  close,
  submit,
  radiusControl,
}: LocationPickerProps) {
  const reduceMotion = Boolean(useReducedMotion());
  const inputRef = useRef<HTMLInputElement>(null);
  const [mapMode, setMapMode] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [detectingGps, setDetectingGps] = useState(false);
  const [currentLocLabel, setCurrentLocLabel] = useState(CURRENT_LOCATION_DEFAULT.name);
  const [savedLocations, setSavedLocations] = useState<SavedLocationEntry[]>(() =>
    loadSavedLocations(),
  );
  const [isSavingName, setIsSavingName] = useState(false);
  const [customName, setCustomName] = useState("");
  const [saveFeedback, setSaveFeedback] = useState("");

  const matchingSuggestions = useMemo(() => {
    const q = locationQuery.trim().toLowerCase();
    if (!q || q === "mumbai, maharashtra") return LOCATION_SUGGESTIONS;
    const filtered = LOCATION_SUGGESTIONS.filter(
      (item) =>
        item.name.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q),
    );
    return filtered.length > 0 ? filtered : LOCATION_SUGGESTIONS.slice(0, 4);
  }, [locationQuery]);

  const handleUseCurrentLocation = () => {
    setDetectingGps(true);
    if (typeof navigator !== "undefined" && "geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const lat = pos.coords.latitude.toFixed(3);
          const lng = pos.coords.longitude.toFixed(3);
          const resolved = `Current Location (${lat}° N, ${lng}° E)`;
          setCurrentLocLabel(resolved);
          setLocationQuery(CURRENT_LOCATION_DEFAULT.name);
          setDetectingGps(false);
          setIsSearchFocused(false);
          inputRef.current?.blur();
        },
        () => {
          setCurrentLocLabel(CURRENT_LOCATION_DEFAULT.name);
          setLocationQuery(CURRENT_LOCATION_DEFAULT.name);
          setDetectingGps(false);
          setIsSearchFocused(false);
          inputRef.current?.blur();
        },
        { timeout: 2500 },
      );
      return;
    }
    setCurrentLocLabel(CURRENT_LOCATION_DEFAULT.name);
    setLocationQuery(CURRENT_LOCATION_DEFAULT.name);
    setDetectingGps(false);
    setIsSearchFocused(false);
    inputRef.current?.blur();
  };

  const handleSaveLocationName = () => {
    const label = customName.trim();
    const address = locationQuery.trim() || CURRENT_LOCATION_DEFAULT.name;
    if (!label) return;
    const next: SavedLocationEntry[] = [
      { id: `${Date.now()}`, label, address },
      ...savedLocations.filter((entry) => entry.label.toLowerCase() !== label.toLowerCase()),
    ].slice(0, 6);
    setSavedLocations(next);
    persistSavedLocations(next);
    setCustomName("");
    setIsSavingName(false);
    setSaveFeedback(`Saved as "${label}"`);
    window.setTimeout(() => setSaveFeedback(""), 2000);
  };

  const handleRemoveSaved = (id: string) => {
    const next = savedLocations.filter((entry) => entry.id !== id);
    setSavedLocations(next);
    persistSavedLocations(next);
  };

  return (
    <AnimatePresence mode="wait">
      {mapMode ? (
        <InteractiveLocationMap
          initialQuery={locationQuery}
          onBack={() => setMapMode(false)}
          onConfirm={(address) => {
            setLocationQuery(address);
            setMapMode(false);
          }}
        />
      ) : (
        <m.div
          key="location-search-view"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.16 }}
          className="space-y-4"
        >
          {/* Search Input + Choose on Map Trigger */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                City, Locality or Landmark
              </span>
              <button
                type="button"
                onClick={() => setMapMode(true)}
                className="inline-flex items-center gap-1.5 h-7 px-2.5 rounded-full bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent)] text-[11.5px] font-bold hover:brightness-105 transition cursor-pointer rv-pressable"
              >
                <Icon name="pin" size={13} />
                <span>Choose on map</span>
              </button>
            </div>

            <div className="h-11 px-3.5 rounded-[10px] bg-[var(--bg-subtle)] border border-[var(--border-strong)] focus-within:border-[var(--accent)] focus-within:ring-2 focus-within:ring-[var(--accent)]/15 flex items-center gap-2.5 transition shadow-[inset_0_1px_0_var(--glass-edge-soft)]">
              <Icon name="search" size={17} className="text-[var(--accent)] shrink-0" />
              <input
                ref={inputRef}
                value={locationQuery}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                onChange={(e) => {
                  setLocationQuery(e.target.value);
                  setIsSearchFocused(true);
                }}
                placeholder="Search Mumbai, Worli, BKC or a landmark"
                className="flex-1 bg-transparent border-0 focus:outline-none text-[13.5px] font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]"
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
                  className="w-6 h-6 rounded-full bg-[var(--bg-chip)] hover:bg-[var(--bg-chip-hover)] grid place-items-center border-0 text-[var(--text-secondary)] transition cursor-pointer"
                >
                  <Icon name="close" size={12} />
                </button>
              )}
            </div>

            {/* Search Results Dropdown (shown only when input is focused) */}
            <AnimatePresence>
              {isSearchFocused && (
                <m.div
                  initial={reduceMotion ? false : { opacity: 0, y: -4, scale: 0.99 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -4, scale: 0.99 }}
                  transition={{ duration: reduceMotion ? 0 : 0.16, ease: RV_EASE }}
                  onMouseDown={(e) => e.preventDefault()}
                  className="rounded-[12px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] overflow-hidden divide-y divide-[var(--border-subtle)] max-h-[208px] overflow-y-auto no-scrollbar shadow-[var(--shadow-sm)]"
                >
                  <button
                    type="button"
                    onClick={handleUseCurrentLocation}
                    className="w-full px-3 py-2.5 flex items-center gap-3 text-left hover:bg-[var(--bg-glass-subtle)] transition cursor-pointer"
                  >
                    <span className="w-9 h-9 rounded-full bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent)] grid place-items-center shrink-0">
                      <Icon name="compass" size={17} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-[13px] font-bold text-[var(--accent)] flex items-center gap-1.5">
                        <span>{detectingGps ? "Detecting Current Location…" : "Current Location"}</span>
                      </div>
                      <p className="text-[11.5px] text-[var(--text-secondary)] truncate">
                        {currentLocLabel}
                      </p>
                    </div>
                    <Icon name="chevron" size={16} className="text-[var(--text-tertiary)] shrink-0" />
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
                        className="w-full px-3 py-2.5 flex items-center gap-3 text-left hover:bg-[var(--bg-glass-subtle)] transition cursor-pointer"
                      >
                        <span className="w-9 h-9 rounded-full rv-glass-tile border border-[var(--border-subtle)] text-[var(--text-secondary)] grid place-items-center shrink-0">
                          <Icon name="pin" size={16} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="text-[13px] font-bold text-[var(--text-primary)] truncate">
                            {item.name}
                          </div>
                          <p className="text-[11.5px] text-[var(--text-secondary)] truncate">
                            {item.subtitle}
                          </p>
                        </div>
                        {selected ? (
                          <Icon name="checkCircle" size={17} className="text-[var(--accent)] shrink-0" />
                        ) : (
                          <Icon name="chevron" size={16} className="text-[var(--text-tertiary)] shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </m.div>
              )}
            </AnimatePresence>
          </div>

          {/* Save Location Name & Saved Chips */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                Saved Places
              </span>
              <div className="flex items-center gap-2">
                {saveFeedback && (
                  <span className="text-[11px] font-semibold text-[var(--emerald)]">
                    {saveFeedback}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setIsSavingName((prev) => !prev)}
                  className="inline-flex items-center gap-1 h-7 px-2.5 rounded-full rv-glass-pill text-[11.5px] font-semibold text-[var(--text-primary)] hover:border-[var(--accent-border)] transition cursor-pointer"
                >
                  <Icon name={isSavingName ? "close" : "bookmark"} size={13} className="text-[var(--accent)]" />
                  <span>{isSavingName ? "Cancel" : "Save location name"}</span>
                </button>
              </div>
            </div>

            {isSavingName && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSaveLocationName();
                }}
                className="flex items-center gap-2"
              >
                <input
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  placeholder="Name (e.g. Home, Office, Site Visit)…"
                  autoFocus
                  className="flex-1 h-9 px-3 rounded-[8px] bg-[var(--bg-subtle)] border border-[var(--border-strong)] focus:border-[var(--accent)] focus:outline-none text-[12.5px] font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]"
                />
                <button
                  type="submit"
                  disabled={!customName.trim()}
                  className="btn-ios-primary !w-auto !min-h-[36px] px-3.5 text-[12px] font-bold rounded-[8px] disabled:opacity-45"
                >
                  Save
                </button>
              </form>
            )}

            {savedLocations.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {savedLocations.map((entry) => {
                  const active =
                    locationQuery.trim().toLowerCase() === entry.address.toLowerCase();
                  return (
                    <div
                      key={entry.id}
                      className={`inline-flex items-center gap-1.5 h-7 pl-2.5 pr-1.5 rounded-full border text-[11.5px] transition ${
                        active
                          ? "bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)] font-bold"
                          : "rv-glass-pill text-[var(--text-secondary)]"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setLocationQuery(entry.address)}
                        className="inline-flex items-center gap-1 cursor-pointer truncate max-w-[180px]"
                      >
                        <Icon name="bookmarkFilled" size={11} className="text-[var(--accent)] shrink-0" />
                        <span className="truncate">{entry.label}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemoveSaved(entry.id)}
                        aria-label={`Remove ${entry.label}`}
                        className="w-4 h-4 rounded-full hover:bg-[var(--bg-chip-hover)] grid place-items-center text-[var(--text-tertiary)] hover:text-[var(--text-primary)] cursor-pointer"
                      >
                        <Icon name="close" size={10} />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {radiusControl}

          {/* Footer */}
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
        </m.div>
      )}
    </AnimatePresence>
  );
}
