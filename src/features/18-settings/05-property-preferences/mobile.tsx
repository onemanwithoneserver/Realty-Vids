import { m } from "framer-motion";
import { Icon, RV_EASE, RV_SPRING } from "../../../components/common";
import {
  APP_LANGUAGES,
  PROPERTY_SEGMENTS,
  useSettingsPropertyPreferencesState,
  type SettingsPropertyPreferencesProps,
} from "./data";

export function MobileSettingsPropertyPreferences({
  locationLabel,
  radiusKm,
  onEditLocation,
  onFeedback,
}: SettingsPropertyPreferencesProps) {
  const state = useSettingsPropertyPreferencesState(onFeedback);

  const mediaToggles = [
    {
      label: "4K walkthrough playback",
      detail: "Stream tours at maximum video clarity.",
      value: state.hdPlayback,
      onToggle: () => {
        state.setHdPlayback((v) => {
          onFeedback(!v ? "4K playback enabled" : "Data-saver enabled");
          return !v;
        });
      },
    },
    {
      label: "Autoplay reels on Wi-Fi",
      detail: "Start property tours while scrolling.",
      value: state.autoplayWifi,
      onToggle: () => {
        state.setAutoplayWifi((v) => {
          onFeedback(!v ? "Autoplay enabled" : "Autoplay disabled");
          return !v;
        });
      },
    },
    {
      label: "Carpet area & RERA captions",
      detail: "Show key unit metrics on muted reels.",
      value: state.captions,
      onToggle: () => {
        state.setCaptions((v) => {
          onFeedback(!v ? "Captions enabled" : "Captions off");
          return !v;
        });
      },
    },
  ];

  return (
    <m.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: RV_EASE }}
      className="space-y-4"
    >
      <div className="p-3.5 rounded-[10px] bg-[#f8fafc]/85 dark:bg-white/[0.04] backdrop-blur-md border border-[var(--border-subtle)] flex items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <Icon name="pin" size={14} className="text-[var(--accent)] shrink-0" />
          <div className="min-w-0">
            <span className="block text-[9.5px] font-bold uppercase text-[var(--text-tertiary)]">
              Search Area
            </span>
            <strong className="block text-[12.5px] font-bold text-[var(--text-primary)] truncate">
              {locationLabel} · {radiusKm} km
            </strong>
          </div>
        </div>
        <m.button
          type="button"
          whileTap={{ scale: 0.94 }}
          onClick={onEditLocation}
          className="h-7 px-3 rounded-full bg-white dark:bg-white/[0.06] border border-[var(--border-strong)] text-[11px] font-bold text-[var(--accent)] shrink-0"
        >
          Change
        </m.button>
      </div>

      <div className="space-y-2">
        <span className="block text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
          Property Segments
        </span>
        <div className="flex flex-wrap gap-1.5">
          {PROPERTY_SEGMENTS.map((seg) => {
            const active = state.segments.has(seg);
            return (
              <m.button
                key={seg}
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => state.toggleSegment(seg)}
                className={`h-8 px-3 rounded-full text-[11.5px] font-bold border transition ${
                  active
                    ? "bg-[#c81e32] border-[#c81e32] text-white"
                    : "bg-[#f8fafc] dark:bg-white/[0.05] border-[var(--border-strong)] text-[var(--text-secondary)]"
                }`}
              >
                {seg}
              </m.button>
            );
          })}
        </div>
      </div>

      <div className="divide-y divide-[var(--border-subtle)] rounded-[10px] border border-[var(--border-subtle)] bg-white/85 dark:bg-white/[0.03] backdrop-blur-md overflow-hidden">
        {mediaToggles.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={item.onToggle}
            className="w-full p-3.5 flex items-center justify-between gap-3 text-left"
          >
            <div className="min-w-0">
              <strong className="block text-[13px] font-bold text-[var(--text-primary)]">
                {item.label}
              </strong>
              <span className="block text-[11.5px] text-[var(--text-secondary)]">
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
              <m.span layout transition={RV_SPRING} className="w-5 h-5 rounded-full bg-white shadow-xs" />
            </span>
          </button>
        ))}
      </div>

      <div className="space-y-2">
        <span className="block text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
          Language
        </span>
        <div className="flex flex-wrap gap-1.5">
          {APP_LANGUAGES.map((lang) => {
            const active = state.language === lang;
            return (
              <m.button
                key={lang}
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => {
                  state.setLanguage(lang);
                  onFeedback(`Language set to ${lang}`);
                }}
                className={`h-8 px-3 rounded-[8px] border text-[11.5px] font-bold transition ${
                  active
                    ? "bg-[#111116] dark:bg-white border-[#111116] dark:border-white text-white dark:text-[#111116]"
                    : "bg-[#f8fafc] dark:bg-white/[0.05] border-[var(--border-strong)] text-[var(--text-primary)]"
                }`}
              >
                {lang}
              </m.button>
            );
          })}
        </div>
      </div>
    </m.div>
  );
}
