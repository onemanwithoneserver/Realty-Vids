import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import {
  formatRadiusKm,
  Icon,
  RV_EASE,
  RV_SPRING,
} from "../../../components/common";
import type { AppTheme } from "../../../lib/types";
import { useViewport } from "../../../lib/viewport";

export interface ShortSelectOption {
  id: string;
  short: string;
  label: string;
}

export const PROPERTY_SEGMENTS: readonly ShortSelectOption[] = [
  { id: "Primary Market", short: "Primary", label: "Primary Market" },
  { id: "Resale Homes", short: "Resale", label: "Resale Homes" },
  { id: "Coastal Villas", short: "Villas", label: "Coastal Villas" },
  { id: "Luxury Flats", short: "Flats", label: "Luxury Flats" },
  { id: "Open Plots", short: "Plots", label: "Open Plots" },
  { id: "Commercial Yield", short: "Commercial", label: "Commercial Yield" },
] as const;

export const AREA_UNITS: readonly ShortSelectOption[] = [
  { id: "sqft", short: "sq ft", label: "Square Feet (sq ft)" },
  { id: "sqyd", short: "sq yd", label: "Square Yards (sq yd)" },
  { id: "sqm", short: "sq m", label: "Square Meters (sq m)" },
  { id: "acres", short: "acres", label: "Acres (ac)" },
] as const;

export const PRICE_FORMATS: readonly ShortSelectOption[] = [
  { id: "inr-cr", short: "₹ Cr / L", label: "INR Crores & Lakhs (₹ Cr / L)" },
  { id: "inr-full", short: "₹ Full", label: "INR Full Value (₹)" },
  { id: "usd", short: "$ USD", label: "US Dollars ($ USD)" },
] as const;

export const APP_LANGUAGES: readonly ShortSelectOption[] = [
  { id: "English (India)", short: "English (IN)", label: "English (India)" },
  { id: "हिन्दी (Hindi)", short: "हिन्दी", label: "हिन्दी (Hindi)" },
  { id: "मराठी (Marathi)", short: "मराठी", label: "मराठी (Marathi)" },
] as const;

export const QUICK_LOCATIONS = [
  "Mumbai",
  "Delhi NCR",
  "Bengaluru",
  "Hyderabad",
  "Pune",
  "Goa",
] as const;

export const RADIUS_PRESETS = [5, 10, 25, 50, 100] as const;

export interface SettingsPropertyPreferencesProps {
  locationLabel: string;
  radiusKm: number;
  onEditLocation: () => void;
  onFeedback: (msg: string) => void;
}

const PREFS_STORAGE_KEY = "rv-property-preferences-v1";

interface StoredPropertyPrefs {
  segments: string[];
  areaUnit: string;
  priceFormat: string;
  language: string;
  hdPlayback: boolean;
  autoplayWifi: boolean;
  muteByDefault: boolean;
  captions: boolean;
  reraVerifiedFirst: boolean;
}

const DEFAULT_PREFS: StoredPropertyPrefs = {
  segments: ["Primary Market", "Coastal Villas", "Luxury Flats"],
  areaUnit: "sqft",
  priceFormat: "inr-cr",
  language: APP_LANGUAGES[0].id,
  hdPlayback: true,
  autoplayWifi: true,
  muteByDefault: true,
  captions: true,
  reraVerifiedFirst: true,
};

function loadStoredPrefs(): StoredPropertyPrefs {
  if (typeof window === "undefined") return DEFAULT_PREFS;
  try {
    const raw = window.localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw) as Partial<StoredPropertyPrefs>;
    return {
      segments: Array.isArray(parsed.segments) ? parsed.segments : DEFAULT_PREFS.segments,
      areaUnit: typeof parsed.areaUnit === "string" ? parsed.areaUnit : DEFAULT_PREFS.areaUnit,
      priceFormat:
        typeof parsed.priceFormat === "string" ? parsed.priceFormat : DEFAULT_PREFS.priceFormat,
      language: typeof parsed.language === "string" ? parsed.language : DEFAULT_PREFS.language,
      hdPlayback:
        typeof parsed.hdPlayback === "boolean" ? parsed.hdPlayback : DEFAULT_PREFS.hdPlayback,
      autoplayWifi:
        typeof parsed.autoplayWifi === "boolean" ? parsed.autoplayWifi : DEFAULT_PREFS.autoplayWifi,
      muteByDefault:
        typeof parsed.muteByDefault === "boolean"
          ? parsed.muteByDefault
          : DEFAULT_PREFS.muteByDefault,
      captions: typeof parsed.captions === "boolean" ? parsed.captions : DEFAULT_PREFS.captions,
      reraVerifiedFirst:
        typeof parsed.reraVerifiedFirst === "boolean"
          ? parsed.reraVerifiedFirst
          : DEFAULT_PREFS.reraVerifiedFirst,
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

export function useSettingsPropertyPreferencesState(onFeedback: (msg: string) => void) {
  const { theme, onChangeTheme, locationLabel, radiusKm, onChangeLocation } = useViewport();
  const [initialPrefs] = useState<StoredPropertyPrefs>(() => loadStoredPrefs());
  const [segments, setSegments] = useState<Set<string>>(() => new Set(initialPrefs.segments));
  const [areaUnit, setAreaUnit] = useState<string>(initialPrefs.areaUnit);
  const [priceFormat, setPriceFormat] = useState<string>(initialPrefs.priceFormat);
  const [language, setLanguage] = useState<string>(initialPrefs.language);
  const [hdPlayback, setHdPlayback] = useState(initialPrefs.hdPlayback);
  const [autoplayWifi, setAutoplayWifi] = useState(initialPrefs.autoplayWifi);
  const [muteByDefault, setMuteByDefault] = useState(initialPrefs.muteByDefault);
  const [captions, setCaptions] = useState(initialPrefs.captions);
  const [reraVerifiedFirst, setReraVerifiedFirst] = useState(initialPrefs.reraVerifiedFirst);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const payload: StoredPropertyPrefs = {
        segments: [...segments],
        areaUnit,
        priceFormat,
        language,
        hdPlayback,
        autoplayWifi,
        muteByDefault,
        captions,
        reraVerifiedFirst,
      };
      window.localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(payload));
    } catch {}
  }, [
    segments,
    areaUnit,
    priceFormat,
    language,
    hdPlayback,
    autoplayWifi,
    muteByDefault,
    captions,
    reraVerifiedFirst,
  ]);

  const toggleSegment = (segId: string) => {
    setSegments((prev) => {
      const next = new Set(prev);
      const item = PROPERTY_SEGMENTS.find((s) => s.id === segId);
      const name = item?.short ?? segId;
      if (next.has(segId)) {
        next.delete(segId);
        onFeedback(`Removed ${name}`);
      } else {
        next.add(segId);
        onFeedback(`Added ${name}`);
      }
      return next;
    });
  };

  const clearSegments = () => {
    setSegments(new Set());
    onFeedback("Showing all property segments");
  };

  const selectAllSegments = () => {
    setSegments(new Set(PROPERTY_SEGMENTS.map((s) => s.id)));
    onFeedback("Selected all property segments");
  };

  const selectedSegmentShorts = useMemo(() => {
    return PROPERTY_SEGMENTS.filter((s) => segments.has(s.id)).map((s) => s.short);
  }, [segments]);

  const segmentsTriggerText = useMemo(() => {
    if (selectedSegmentShorts.length === 0) return "All segments";
    if (selectedSegmentShorts.length === PROPERTY_SEGMENTS.length) {
      return `All (${PROPERTY_SEGMENTS.length})`;
    }
    if (selectedSegmentShorts.length <= 2) {
      return selectedSegmentShorts.join(" · ");
    }
    return `${selectedSegmentShorts.slice(0, 2).join(" · ")} +${selectedSegmentShorts.length - 2}`;
  }, [selectedSegmentShorts]);

  const selectTheme = (next: AppTheme) => {
    if (next === theme) return;
    onChangeTheme?.(next);
    onFeedback(`Switched to ${next === "dark" ? "Dark" : "Light"} theme`);
  };

  const selectCity = (city: string) => {
    if (city === locationLabel) return;
    onChangeLocation?.(city, radiusKm);
    onFeedback(`Location updated to ${city}`);
  };

  const selectRadius = (radius: number) => {
    if (radius === radiusKm) return;
    onChangeLocation?.(locationLabel, radius);
    onFeedback(`Search radius set to ${formatRadiusKm(radius)}`);
  };

  return {
    theme,
    selectTheme,
    locationLabel,
    radiusKm,
    selectCity,
    selectRadius,
    segments,
    selectedSegmentShorts,
    segmentsTriggerText,
    toggleSegment,
    clearSegments,
    selectAllSegments,
    areaUnit,
    setAreaUnit,
    priceFormat,
    setPriceFormat,
    language,
    setLanguage,
    hdPlayback,
    setHdPlayback,
    autoplayWifi,
    setAutoplayWifi,
    muteByDefault,
    setMuteByDefault,
    captions,
    setCaptions,
    reraVerifiedFirst,
    setReraVerifiedFirst,
  };
}

function SegmentsMultiDropdown({
  segments,
  triggerText,
  onToggle,
  onSelectAll,
  onClear,
}: {
  segments: Set<string>;
  triggerText: string;
  onToggle: (id: string) => void;
  onSelectAll: () => void;
  onClear: () => void;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="w-full h-10 px-3.5 rounded-[10px] bg-[#f4f6f9] dark:bg-white/[0.06] border border-transparent hover:border-[var(--border-strong)] flex items-center justify-between gap-2 text-[13px] font-medium text-[var(--text-primary)] cursor-pointer transition"
      >
        <span className="truncate">{triggerText}</span>
        <Icon
          name="expand"
          size={15}
          className={`text-[var(--text-tertiary)] shrink-0 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <m.div
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.15, ease: RV_EASE }}
            className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 rounded-[12px] bg-white dark:bg-[#141724] border border-[var(--border-strong)] shadow-[var(--shadow-lg)] p-1.5 space-y-1"
          >
            <div className="px-2.5 py-1.5 flex items-center justify-between gap-2 border-b border-[var(--border-subtle)]">
              <span className="text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                {segments.size} Selected
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onSelectAll}
                  className="text-[11px] font-bold text-[#c81e32] hover:underline bg-transparent border-0 p-0 cursor-pointer"
                >
                  All
                </button>
                <button
                  type="button"
                  onClick={onClear}
                  className="text-[11px] font-medium text-[var(--text-tertiary)] hover:text-[var(--text-primary)] bg-transparent border-0 p-0 cursor-pointer"
                >
                  Clear
                </button>
              </div>
            </div>

            {PROPERTY_SEGMENTS.map((seg) => {
              const active = segments.has(seg.id);
              return (
                <button
                  key={seg.id}
                  type="button"
                  onClick={() => onToggle(seg.id)}
                  className={`w-full px-3 py-2 rounded-[8px] flex items-center justify-between gap-2 text-[12.5px] cursor-pointer transition ${
                    active
                      ? "bg-[#c81e32]/[0.08] text-[#c81e32] font-bold"
                      : "text-[var(--text-primary)] hover:bg-[#f4f6f9] dark:hover:bg-white/[0.06] font-medium"
                  }`}
                >
                  <span className="truncate">{seg.label}</span>
                  <span className="inline-flex items-center gap-2 shrink-0">
                    <span className="text-[10.5px] font-bold text-[var(--text-tertiary)]">
                      {seg.short}
                    </span>
                    <span
                      className={`w-4 h-4 rounded-[4px] grid place-items-center ${
                        active
                          ? "bg-[#c81e32] text-white"
                          : "border border-[var(--border-strong)] bg-white dark:bg-transparent"
                      }`}
                    >
                      {active && <Icon name="check" size={10} />}
                    </span>
                  </span>
                </button>
              );
            })}
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ShortOptionDropdown({
  value,
  options,
  onChange,
}: {
  value: string;
  options: readonly ShortSelectOption[];
  onChange: (opt: ShortSelectOption) => void;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  const selected = options.find((o) => o.id === value) ?? options[0];

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="w-full h-10 px-3.5 rounded-[10px] bg-[#f4f6f9] dark:bg-white/[0.06] border border-transparent hover:border-[var(--border-strong)] flex items-center justify-between gap-2 text-[13px] font-medium text-[var(--text-primary)] cursor-pointer transition"
      >
        <span className="truncate font-bold">{selected.short}</span>
        <Icon
          name="expand"
          size={15}
          className={`text-[var(--text-tertiary)] shrink-0 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <m.div
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.15, ease: RV_EASE }}
            className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 rounded-[12px] bg-white dark:bg-[#141724] border border-[var(--border-strong)] shadow-[var(--shadow-lg)] p-1.5 space-y-0.5"
          >
            {options.map((opt) => {
              const active = opt.id === value;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    onChange(opt);
                    setOpen(false);
                  }}
                  className={`w-full px-3 py-2 rounded-[8px] flex items-center justify-between gap-2 text-[12.5px] cursor-pointer transition ${
                    active
                      ? "bg-[#c81e32]/[0.08] text-[#c81e32] font-bold"
                      : "text-[var(--text-primary)] hover:bg-[#f4f6f9] dark:hover:bg-white/[0.06] font-medium"
                  }`}
                >
                  <span className="truncate">{opt.label}</span>
                  {active && <Icon name="check" size={13} className="shrink-0" />}
                </button>
              );
            })}
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function PropertyPreferencesView({
  onEditLocation,
  onFeedback,
  compact = false,
}: SettingsPropertyPreferencesProps & { compact?: boolean }) {
  const s = useSettingsPropertyPreferencesState(onFeedback);

  const mediaToggles = [
    {
      label: "High-bitrate 4K walkthrough playback",
      detail: "Stream architectural reels and floorplan tours at maximum clarity.",
      value: s.hdPlayback,
      onToggle: () => {
        s.setHdPlayback((v) => {
          onFeedback(!v ? "4K playback enabled" : "Data-saver playback enabled");
          return !v;
        });
      },
    },
    {
      label: "Autoplay reels on Wi-Fi",
      detail: "Automatically start video tours when scrolling your feed.",
      value: s.autoplayWifi,
      onToggle: () => {
        s.setAutoplayWifi((v) => {
          onFeedback(!v ? "Autoplay on Wi-Fi enabled" : "Autoplay disabled");
          return !v;
        });
      },
    },
    {
      label: "Start walkthrough videos muted",
      detail: "Play reels silently until unmuted manually.",
      value: s.muteByDefault,
      onToggle: () => {
        s.setMuteByDefault((v) => {
          onFeedback(!v ? "Videos will start muted" : "Sound enabled on play");
          return !v;
        });
      },
    },
    {
      label: "Show carpet area & RERA captions",
      detail: "Overlay concise subtitles and RERA IDs on video tours.",
      value: s.captions,
      onToggle: () => {
        s.setCaptions((v) => {
          onFeedback(!v ? "Captions enabled" : "Captions turned off");
          return !v;
        });
      },
    },
    {
      label: "Prioritize RERA-verified listings",
      detail: "Surface approved projects first in search and feeds.",
      value: s.reraVerifiedFirst,
      onToggle: () => {
        s.setReraVerifiedFirst((v) => {
          onFeedback(!v ? "RERA-verified priority enabled" : "Standard feed ranking restored");
          return !v;
        });
      },
    },
  ];

  const sectionLabelClass =
    "block text-[10.5px] font-bold uppercase tracking-[0.06em] text-[var(--text-tertiary)] mb-1.5";

  return (
    <m.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: RV_EASE }}
      className={`${compact ? "space-y-4" : "max-w-[660px] space-y-6"}`}
    >
      {!compact && (
        <h2 className="text-[20px] font-bold text-[var(--text-primary)]">
          Property &amp; Media Preferences
        </h2>
      )}

      <div className="rounded-[12px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <strong className="block text-[13.5px] font-bold text-[var(--text-primary)]">
            Appearance Theme
          </strong>
          <span className="block text-[11.5px] text-[var(--text-secondary)]">
            Choose light or dark interface across Realty Vids
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Theme appearance"
          className="inline-flex items-center p-1 rounded-full bg-white dark:bg-black/30 border border-[var(--border-subtle)]"
        >
          {(
            [
              { id: "light", label: "Light", icon: "light" },
              { id: "dark", label: "Dark", icon: "dark" },
            ] as const
          ).map((item) => {
            const active = s.theme === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => s.selectTheme(item.id)}
                className={`relative isolate h-8 px-3.5 rounded-full text-[12px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition ${
                  active
                    ? "text-white"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {active && (
                  <m.span
                    layoutId={compact ? "mobile-pref-theme-pill" : "desktop-pref-theme-pill"}
                    transition={RV_SPRING}
                    className="absolute inset-0 z-0 rounded-full bg-[#c81e32]"
                  />
                )}
                <Icon name={item.icon} size={14} className="relative z-10" />
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-[12px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] p-4 space-y-3.5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-full bg-[#c81e32]/10 text-[#c81e32] dark:text-[#ff7a85] grid place-items-center shrink-0">
              <Icon name="pin" size={16} />
            </span>
            <div className="min-w-0">
              <span className="block text-[10px] font-bold uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
                Location Preference
              </span>
              <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                <strong className="text-[14px] font-bold text-[var(--text-primary)] truncate">
                  {s.locationLabel}, India
                </strong>
                <span className="px-2 py-0.5 rounded-full bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] text-[10.5px] font-bold text-[#c81e32] tabular">
                  {formatRadiusKm(s.radiusKm)}
                </span>
              </div>
            </div>
          </div>

          <m.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={onEditLocation}
            className="h-8 px-3.5 rounded-full bg-white dark:bg-white/[0.08] border border-[var(--border-strong)] hover:border-[#c81e32] text-[12px] font-bold text-[var(--text-primary)] hover:text-[#c81e32] cursor-pointer transition shrink-0"
          >
            Open Map
          </m.button>
        </div>

        <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)]">
          <span className="block text-[10px] font-bold uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
            Preferred City
          </span>
          <div className="flex flex-wrap gap-1.5">
            {QUICK_LOCATIONS.map((city) => {
              const active = s.locationLabel.toLowerCase() === city.toLowerCase();
              return (
                <m.button
                  key={city}
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={() => s.selectCity(city)}
                  className={`h-7.5 px-3 rounded-full text-[11.5px] font-bold cursor-pointer transition ${
                    active
                      ? "bg-[#c81e32] text-white"
                      : "bg-white dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {city}
                </m.button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
              Search Radius
            </span>
            <span className="text-[11px] font-bold text-[#c81e32] tabular">
              {formatRadiusKm(s.radiusKm)}
            </span>
          </div>
          <div className="grid grid-cols-5 gap-1.5">
            {RADIUS_PRESETS.map((radius) => {
              const active = s.radiusKm === radius;
              return (
                <m.button
                  key={radius}
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={() => s.selectRadius(radius)}
                  className={`h-7.5 rounded-[8px] text-[11.5px] font-bold tabular cursor-pointer transition ${
                    active
                      ? "bg-[#111116] dark:bg-white text-white dark:text-[#111116]"
                      : "bg-white dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {radius === 100 ? "100+ km" : `${radius} km`}
                </m.button>
              );
            })}
          </div>
        </div>
      </div>

      <div className={`grid ${compact ? "grid-cols-1 gap-3" : "grid-cols-1 sm:grid-cols-2 gap-3.5"}`}>
        <div>
          <span className={sectionLabelClass}>Preferred Real Estate Segments</span>
          <SegmentsMultiDropdown
            segments={s.segments}
            triggerText={s.segmentsTriggerText}
            onToggle={s.toggleSegment}
            onSelectAll={s.selectAllSegments}
            onClear={s.clearSegments}
          />
        </div>

        <div>
          <span className={sectionLabelClass}>Area Measurement Unit</span>
          <ShortOptionDropdown
            value={s.areaUnit}
            options={AREA_UNITS}
            onChange={(opt) => {
              s.setAreaUnit(opt.id);
              onFeedback(`Area unit set to ${opt.short}`);
            }}
          />
        </div>

        <div>
          <span className={sectionLabelClass}>Price Format</span>
          <ShortOptionDropdown
            value={s.priceFormat}
            options={PRICE_FORMATS}
            onChange={(opt) => {
              s.setPriceFormat(opt.id);
              onFeedback(`Price format set to ${opt.short}`);
            }}
          />
        </div>

        <div>
          <span className={sectionLabelClass}>App Language</span>
          <ShortOptionDropdown
            value={s.language}
            options={APP_LANGUAGES}
            onChange={(opt) => {
              s.setLanguage(opt.id);
              onFeedback(`Language set to ${opt.short}`);
            }}
          />
        </div>
      </div>

      <div className="divide-y divide-[var(--border-subtle)] rounded-[12px] border border-[var(--border-subtle)] bg-white/85 dark:bg-white/[0.03] backdrop-blur-md overflow-hidden">
        {mediaToggles.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={item.onToggle}
            className="w-full p-3.5 sm:p-4 flex items-center justify-between gap-3 text-left hover:bg-[#f8fafc] dark:hover:bg-white/[0.04] cursor-pointer transition"
          >
            <div className="min-w-0">
              <strong className="block text-[13px] font-bold text-[var(--text-primary)]">
                {item.label}
              </strong>
              <span className="block text-[11.5px] text-[var(--text-secondary)] mt-0.5">
                {item.detail}
              </span>
            </div>
            <span
              className={`w-10 h-6 rounded-full p-0.5 transition-colors duration-200 shrink-0 flex items-center ${
                item.value
                  ? "bg-[#c81e32] justify-end"
                  : "bg-[#cbd5e1] dark:bg-white/20 justify-start"
              }`}
            >
              <m.span
                layout
                transition={RV_SPRING}
                className="w-5 h-5 rounded-full bg-white shadow-xs"
              />
            </span>
          </button>
        ))}
      </div>
    </m.div>
  );
}
