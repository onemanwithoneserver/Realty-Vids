import { m } from "framer-motion";
import { GlassReveal, Icon, RV_SPRING } from "../../../components/common";
import {
  ALERT_SETTINGS,
  BUDGET_OPTIONS,
  PREFERRED_AREAS,
  useProfilePreferencesState,
} from "./data";

export function DesktopProfilePreferences() {
  const { budget, setBudget, areas, toggleArea, alerts, toggleAlert } =
    useProfilePreferencesState();

  return (
    <GlassReveal className="ios-card p-6 space-y-6">
      <div>
        <span className="ios-eyebrow">Discovery & Alerts</span>
        <h2 className="ios-section-title text-[22px] mt-1">Buying Preferences</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <span className="block ios-label mb-2">Target Budget Range</span>
          <div className="flex flex-wrap gap-2">
            {BUDGET_OPTIONS.map((item) => {
              const active = budget === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setBudget(item)}
                  className={`relative isolate h-9 px-3.5 rounded-full text-[13px] font-semibold transition tabular rv-pressable ${
                    active
                      ? "text-white font-bold border-0"
                      : "rv-glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {active && (
                    <m.span
                      layoutId="profile-pref-budget-desktop"
                      transition={RV_SPRING}
                      className="absolute inset-0 z-0 pointer-events-none rounded-full rv-accent-fill"
                    />
                  )}
                  <span className="relative z-10">{item}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <span className="block ios-label mb-2">Priority Localities</span>
          <div className="flex flex-wrap gap-2">
            {PREFERRED_AREAS.map((area) => {
              const active = areas.has(area);
              return (
                <button
                  key={area}
                  type="button"
                  onClick={() => toggleArea(area)}
                  className={`h-9 px-3.5 rounded-full text-[13px] font-semibold border transition rv-pressable ${
                    active
                      ? "rv-save-fill border-transparent text-white"
                      : "rv-glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {area}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="space-y-2.5 pt-2 border-t border-[var(--border-subtle)]">
        <span className="block ios-label mb-2">Notifications</span>
        {ALERT_SETTINGS.map((item) => {
          const enabled = alerts.has(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleAlert(item.id, item.label)}
              aria-pressed={enabled}
              className="w-full p-3.5 rounded-[8px] rv-glass-tile hover:border-[var(--border-strong)] flex items-center justify-between gap-4 text-left transition rv-pressable"
            >
              <div>
                <strong className="block text-[14px] font-bold text-[var(--text-primary)]">
                  {item.label}
                </strong>
                <small className="ios-meta">{item.detail}</small>
              </div>
              <span
                className={`w-12 h-7 p-1 rounded-full transition-colors flex items-center shrink-0 ${
                  enabled
                    ? "bg-[var(--emerald)] justify-end"
                    : "bg-[var(--border-strong)] justify-start"
                }`}
              >
                <span className="w-5 h-5 rounded-full bg-white shadow-xs" />
              </span>
            </button>
          );
        })}
      </div>

      <div className="p-3.5 rounded-[8px] bg-[var(--accent-soft)] backdrop-blur-md border border-[var(--accent-border)] flex items-center gap-2.5 text-[13px] font-semibold text-[var(--accent)]">
        <Icon name="spark" size={18} />
        <span>My Feed automatically prioritizes films matching your active preferences.</span>
      </div>
    </GlassReveal>
  );
}
