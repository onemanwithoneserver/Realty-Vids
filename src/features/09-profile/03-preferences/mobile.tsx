import { GlassReveal } from "../../../components/common";
import {
  ALERT_SETTINGS,
  BUDGET_OPTIONS,
  PREFERRED_AREAS,
  useProfilePreferencesState,
} from "./data";

export function MobileProfilePreferences() {
  const { budget, setBudget, areas, toggleArea, alerts, toggleAlert } =
    useProfilePreferencesState();

  return (
    <GlassReveal className="ios-card p-4 space-y-4">
      <div>
        <span className="ios-eyebrow">Preferences</span>
        <h2 className="ios-section-title text-[18px] mt-0.5">Buying & Alerts</h2>
      </div>

      <div>
        <span className="block ios-label mb-2">Budget Range</span>
        <div className="flex flex-wrap gap-2">
          {BUDGET_OPTIONS.map((item) => {
            const active = budget === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setBudget(item)}
                className={`h-8 px-3 rounded-full text-[12px] font-semibold border transition tabular rv-pressable ${
                  active
                    ? "rv-accent-fill border-transparent text-white"
                    : "rv-glass-pill text-[var(--text-secondary)]"
                }`}
              >
                {item}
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
                className={`h-8 px-3 rounded-full text-[12px] font-semibold border transition rv-pressable ${
                  active
                    ? "rv-save-fill border-transparent text-white"
                    : "rv-glass-pill text-[var(--text-secondary)]"
                }`}
              >
                {area}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)]">
        <span className="block ios-label mb-1">Alerts</span>
        {ALERT_SETTINGS.map((item) => {
          const enabled = alerts.has(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleAlert(item.id, item.label)}
              aria-pressed={enabled}
              className="w-full p-3 rounded-[4px] rv-glass-tile flex items-center justify-between gap-3 text-left rv-pressable"
            >
              <div className="min-w-0">
                <strong className="block text-[13px] font-bold text-[var(--text-primary)] truncate">
                  {item.label}
                </strong>
                <small className="block ios-caption truncate">{item.detail}</small>
              </div>
              <span
                className={`w-11 h-6 p-0.5 rounded-full transition-colors flex items-center shrink-0 ${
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
    </GlassReveal>
  );
}
