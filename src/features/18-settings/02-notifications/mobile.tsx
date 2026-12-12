import {
  NOTIFICATION_CONTROLS,
  useSettingsNotificationsState,
  type SettingsNotificationsProps,
} from "./data";

export function MobileSettingsNotifications({ onFeedback }: SettingsNotificationsProps) {
  const { enabled, toggle } = useSettingsNotificationsState(onFeedback);

  return (
    <div className="divide-y divide-[var(--border-subtle)] rounded-[4px] border border-[var(--border-subtle)] bg-white dark:bg-white/[0.02]">
      {NOTIFICATION_CONTROLS.map((item) => {
        const active = enabled.has(item.id);
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => toggle(item.id, item.label)}
            className="w-full p-3.5 flex items-center justify-between gap-3 text-left"
          >
            <div className="min-w-0">
              <strong className="block text-[13px] font-bold text-[var(--text-primary)]">
                {item.label}
              </strong>
              <span className="block text-[11.5px] text-[var(--text-secondary)] mt-0.5 leading-snug">
                {item.detail}
              </span>
            </div>
            <span
              className={`w-10 h-6 rounded-full p-0.5 transition shrink-0 flex items-center ${
                active
                  ? "bg-[#c81e32] justify-end"
                  : "bg-[#cbd5e1] dark:bg-white/20 justify-start"
              }`}
            >
              <span className="w-5 h-5 rounded-full bg-white shadow-xs" />
            </span>
          </button>
        );
      })}
    </div>
  );
}
