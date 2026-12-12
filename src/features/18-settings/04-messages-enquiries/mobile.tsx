import {
  ENQUIRY_ACCESS_OPTIONS,
  useSettingsMessagesEnquiriesState,
  type SettingsMessagesEnquiriesProps,
} from "./data";

export function MobileSettingsMessagesEnquiries({ onFeedback }: SettingsMessagesEnquiriesProps) {
  const state = useSettingsMessagesEnquiriesState(onFeedback);

  const interactionToggles = [
    {
      label: "Comments on walkthroughs",
      detail: "Let buyers ask questions on your films.",
      value: state.allowComments,
      onToggle: () => {
        state.setAllowComments((v) => {
          onFeedback(!v ? "Comments enabled" : "Comments disabled");
          return !v;
        });
      },
    },
    {
      label: "Allow sharing films",
      detail: "Allow links and reposts by connections.",
      value: state.allowSharing,
      onToggle: () => {
        state.setAllowSharing((v) => {
          onFeedback(!v ? "Sharing enabled" : "Sharing disabled");
          return !v;
        });
      },
    },
    {
      label: "Direct site visit requests",
      detail: "Receive calendar slots for private tours.",
      value: state.siteVisitSlots,
      onToggle: () => {
        state.setSiteVisitSlots((v) => {
          onFeedback(!v ? "Site visits enabled" : "Site visits paused");
          return !v;
        });
      },
    },
  ];

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <span className="block text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
          Enquiry Access
        </span>
        {ENQUIRY_ACCESS_OPTIONS.map((opt) => {
          const active = state.enquiryAccess === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => state.selectAccess(opt.id, opt.label)}
              className={`w-full p-3 rounded-[4px] border flex items-center justify-between gap-2.5 text-left ${
                active
                  ? "bg-[#fff1f2] dark:bg-[var(--accent-soft)] border-[#c81e32]/35"
                  : "bg-white dark:bg-white/[0.02] border-[var(--border-subtle)]"
              }`}
            >
              <div className="min-w-0">
                <strong className="block text-[12.5px] font-bold text-[var(--text-primary)]">
                  {opt.label}
                </strong>
                <span className="block text-[11px] text-[var(--text-secondary)] mt-0.5">
                  {opt.detail}
                </span>
              </div>
              <span
                className={`w-4 h-4 rounded-full border-2 grid place-items-center shrink-0 ${
                  active ? "border-[#c81e32]" : "border-[var(--border-strong)]"
                }`}
              >
                {active && <span className="w-2 h-2 rounded-full bg-[#c81e32]" />}
              </span>
            </button>
          );
        })}
      </div>

      <div className="divide-y divide-[var(--border-subtle)] rounded-[4px] border border-[var(--border-subtle)]">
        {interactionToggles.map((item) => (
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
              className={`w-10 h-6 rounded-full p-0.5 transition shrink-0 flex items-center ${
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
    </div>
  );
}
