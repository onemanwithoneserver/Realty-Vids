import {
  NOTIFICATION_CONTROLS,
  useSettingsNotificationsState,
  type SettingsNotificationsProps,
} from "./data";

export function DesktopSettingsNotifications({ onFeedback }: SettingsNotificationsProps) {
  const { enabled, toggle } = useSettingsNotificationsState(onFeedback);

  return (
    <div className="max-w-[600px] space-y-6">
      <div>
        <h2 className="text-[20px] font-bold text-[var(--text-primary)]">Notifications</h2>
        <p className="text-[13px] text-[var(--text-secondary)] mt-1">
          Choose which Realty Vids property alerts, RERA updates, and advisor replies reach you.
        </p>
      </div>

      <div className="divide-y divide-[var(--border-subtle)] rounded-[4px] border border-[var(--border-subtle)] bg-white dark:bg-white/[0.02]">
        {NOTIFICATION_CONTROLS.map((item) => {
          const active = enabled.has(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggle(item.id, item.label)}
              className="w-full p-4 flex items-center justify-between gap-4 text-left hover:bg-[#f8fafc] dark:hover:bg-white/[0.03] cursor-pointer transition"
            >
              <div className="min-w-0">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                  {item.group}
                </span>
                <strong className="block text-[13.5px] font-bold text-[var(--text-primary)] mt-0.5">
                  {item.label}
                </strong>
                <span className="block text-[12px] text-[var(--text-secondary)] mt-0.5">
                  {item.detail}
                </span>
              </div>
              <span
                className={`w-11 h-6 rounded-full p-0.5 transition shrink-0 flex items-center ${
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
    </div>
  );
}
