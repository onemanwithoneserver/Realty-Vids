import {
  useSettingsPrivacyBlockedState,
  type SettingsPrivacyBlockedProps,
} from "./data";

export function DesktopSettingsPrivacyBlocked({ onFeedback }: SettingsPrivacyBlockedProps) {
  const state = useSettingsPrivacyBlockedState(onFeedback);

  const toggles = [
    {
      label: "Private buyer profile",
      detail: "Only approved connections can view your uploaded reels and activity.",
      value: state.privateProfile,
      onToggle: () => {
        state.setPrivateProfile((v) => {
          onFeedback(!v ? "Profile set to private" : "Profile set to public");
          return !v;
        });
      },
    },
    {
      label: "Show active search locality",
      detail: "Display your city and search radius pill on your profile card.",
      value: state.showLocality,
      onToggle: () => {
        state.setShowLocality((v) => {
          onFeedback(!v ? "Search locality visible" : "Search locality hidden");
          return !v;
        });
      },
    },
    {
      label: "Share shortlisted walkthroughs with connections",
      detail: "Allow connected advisors to view your saved properties for recommendations.",
      value: state.showSavedLists,
      onToggle: () => {
        state.setShowSavedLists((v) => {
          onFeedback(!v ? "Shortlists visible to connections" : "Shortlists kept private");
          return !v;
        });
      },
    },
  ];

  return (
    <div className="max-w-[600px] space-y-6">
      <div>
        <h2 className="text-[20px] font-bold text-[var(--text-primary)]">
          Profile Privacy &amp; Blocked
        </h2>
        <p className="text-[13px] text-[var(--text-secondary)] mt-1">
          Control who can inspect your real estate profile, locality focus, and blocked brokers.
        </p>
      </div>

      <div className="divide-y divide-[var(--border-subtle)] rounded-[4px] border border-[var(--border-subtle)] bg-white dark:bg-white/[0.02]">
        {toggles.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={item.onToggle}
            className="w-full p-4 flex items-center justify-between gap-4 text-left hover:bg-[#f8fafc] dark:hover:bg-white/[0.03] cursor-pointer transition"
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
              className={`w-11 h-6 rounded-full p-0.5 transition shrink-0 flex items-center ${
                item.value
                  ? "bg-[#c81e32] justify-end"
                  : "bg-[#cbd5e1] dark:bg-white/20 justify-start"
              }`}
            >
              <span className="w-5 h-5 rounded-full bg-white shadow-xs" />
            </span>
          </button>
        ))}
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-[14px] font-bold text-[var(--text-primary)]">Blocked Accounts</h3>
          <span className="text-[11.5px] font-medium text-[var(--text-tertiary)]">
            {state.blockedList.length} blocked
          </span>
        </div>
        {state.blockedList.length === 0 ? (
          <div className="p-5 rounded-[4px] border border-[var(--border-subtle)] bg-[#f8fafc] dark:bg-white/[0.03] text-center text-[12.5px] text-[var(--text-secondary)]">
            No blocked accounts.
          </div>
        ) : (
          <div className="divide-y divide-[var(--border-subtle)] rounded-[4px] border border-[var(--border-subtle)]">
            {state.blockedList.map((acc) => (
              <div key={acc.id} className="p-3.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <strong className="block text-[13px] font-bold text-[var(--text-primary)] truncate">
                    {acc.name}
                  </strong>
                  <span className="block text-[11.5px] text-[var(--text-secondary)] truncate">
                    {acc.handle} · {acc.reason}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => state.unblock(acc.id, acc.name)}
                  className="h-8 px-3.5 rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-strong)] hover:border-[var(--accent-border)] text-[11.5px] font-bold text-[var(--text-primary)] hover:text-[var(--accent)] cursor-pointer transition shrink-0"
                >
                  Unblock
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
