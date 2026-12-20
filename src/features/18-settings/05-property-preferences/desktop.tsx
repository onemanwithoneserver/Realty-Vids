import { m } from "framer-motion";
import { Icon, RV_EASE, RV_SPRING } from "../../../components/common";
import {
  APP_LANGUAGES,
  PROPERTY_SEGMENTS,
  useSettingsPropertyPreferencesState,
  type SettingsPropertyPreferencesProps,
} from "./data";

export function DesktopSettingsPropertyPreferences({
  locationLabel,
  radiusKm,
  onEditLocation,
  onFeedback,
}: SettingsPropertyPreferencesProps) {
  const state = useSettingsPropertyPreferencesState(onFeedback);

  const mediaToggles = [
    {
      label: "High-bitrate 4K walkthrough playback",
      detail: "Stream architectural reels and floorplan tours at maximum clarity.",
      value: state.hdPlayback,
      onToggle: () => {
        state.setHdPlayback((v) => {
          onFeedback(!v ? "4K playback enabled" : "Data-saver playback enabled");
          return !v;
        });
      },
    },
    {
      label: "Autoplay reels on Wi-Fi",
      detail: "Automatically start video tours when scrolling your feed on Wi-Fi.",
      value: state.autoplayWifi,
      onToggle: () => {
        state.setAutoplayWifi((v) => {
          onFeedback(!v ? "Autoplay on Wi-Fi enabled" : "Autoplay disabled");
          return !v;
        });
      },
    },
    {
      label: "Always show carpet area & RERA captions",
      detail: "Overlay concise subtitles and RERA ID callouts on muted reels.",
      value: state.captions,
      onToggle: () => {
        state.setCaptions((v) => {
          onFeedback(!v ? "Captions enabled" : "Captions turned off");
          return !v;
        });
      },
    },
  ];

  return (
    <m.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: RV_EASE }}
      className="max-w-[600px] space-y-6"
    >
      <h2 className="text-[20px] font-bold text-[var(--text-primary)]">
        Property &amp; Media Preferences
      </h2>

      <div className="p-4 rounded-[10px] bg-[#f8fafc]/85 dark:bg-white/[0.04] backdrop-blur-md border border-[var(--border-subtle)] flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <span className="w-9 h-9 rounded-full bg-white dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[var(--accent)] grid place-items-center shrink-0">
            <Icon name="pin" size={15} />
          </span>
          <div className="min-w-0">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
              Active Locality &amp; Radius
            </span>
            <strong className="block text-[13.5px] font-bold text-[var(--text-primary)] truncate">
              {locationLabel}, India · {radiusKm} km radius
            </strong>
          </div>
        </div>
        <m.button
          type="button"
          whileTap={{ scale: 0.95 }}
          onClick={onEditLocation}
          className="h-8 px-3.5 rounded-full bg-white dark:bg-white/[0.06] border border-[var(--border-strong)] hover:border-[var(--accent-border)] text-[12px] font-bold text-[var(--text-primary)] hover:text-[var(--accent)] cursor-pointer transition shrink-0"
        >
          Change Area
        </m.button>
      </div>

      <div className="space-y-2.5">
        <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
          Preferred Real Estate Segments
        </span>
        <div className="flex flex-wrap gap-2">
          {PROPERTY_SEGMENTS.map((seg) => {
            const active = state.segments.has(seg);
            return (
              <m.button
                key={seg}
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => state.toggleSegment(seg)}
                className={`h-9 px-3.5 rounded-full text-[12.5px] font-bold border cursor-pointer transition ${
                  active
                    ? "bg-[#c81e32] border-[#c81e32] text-white shadow-[var(--accent-glow)]"
                    : "bg-[#f8fafc] dark:bg-white/[0.05] border-[var(--border-strong)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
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
            className="w-full p-4 flex items-center justify-between gap-4 text-left hover:bg-[#f8fafc] dark:hover:bg-white/[0.04] cursor-pointer transition"
          >
            <div className="min-w-0">
              <strong className="block text-[13.5px] font-bold text-[var(--text-primary)]">
                {item.label}
              </strong>
              <span className="block text-[12px] text-[var(--text-secondary)] mt-0.5">
                {item.detail}
              </span>
            </div>
            <span
              className={`w-11 h-6 rounded-full p-0.5 transition-colors duration-200 shrink-0 flex items-center ${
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
        <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
          App Language
        </span>
        <div className="flex flex-wrap gap-2">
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
                className={`h-9 px-3.5 rounded-[8px] border text-[12.5px] font-bold cursor-pointer transition ${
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
