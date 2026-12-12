import { Icon } from "../../../components/common";
import {
  ACCOUNT_ROLES,
  useSettingsReraVerificationState,
  type SettingsReraVerificationProps,
} from "./data";

export function MobileSettingsReraVerification({ onFeedback }: SettingsReraVerificationProps) {
  const state = useSettingsReraVerificationState(onFeedback);

  return (
    <div className="space-y-4">
      <div className="p-3.5 rounded-[4px] bg-[#ecfdf5] dark:bg-[#10b981]/10 border border-[#0d7a3e]/25 flex items-center gap-3">
        <span className="w-9 h-9 rounded-full bg-white dark:bg-[#141724] text-[#0d7a3e] dark:text-[#34d399] grid place-items-center shrink-0">
          <Icon name="verified" size={16} />
        </span>
        <div className="min-w-0">
          <strong className="block text-[13px] font-bold text-[#0d7a3e] dark:text-[#34d399]">
            Verified Status · Active
          </strong>
          <span className="block text-[11px] text-[var(--text-secondary)]">
            Verified badge active on your profile.
          </span>
        </div>
      </div>

      <div className="space-y-2">
        <span className="block text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
          Profile Type
        </span>
        {ACCOUNT_ROLES.map((item) => {
          const active = state.role === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => state.selectRole(item.id, item.label)}
              className={`w-full p-3 rounded-[4px] border flex items-center justify-between gap-2.5 text-left ${
                active
                  ? "bg-[#fff1f2] dark:bg-[var(--accent-soft)] border-[#c81e32]/35"
                  : "bg-white dark:bg-white/[0.02] border-[var(--border-subtle)]"
              }`}
            >
              <div className="min-w-0">
                <strong className="block text-[12.5px] font-bold text-[var(--text-primary)]">
                  {item.label}
                </strong>
                <span className="block text-[11px] text-[var(--text-secondary)] mt-0.5">
                  {item.detail}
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

      <div className="space-y-1.5">
        <span className="block text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
          RERA Credential ID
        </span>
        <div className="flex items-center gap-2">
          <input
            value={state.reraNumber}
            onChange={(e) => state.setReraNumber(e.target.value)}
            className="flex-1 h-10 px-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.05] border border-[var(--border-strong)] text-[13px] font-medium text-[var(--text-primary)] tabular focus:border-[var(--accent)] focus:outline-none"
          />
          <button
            type="button"
            onClick={state.saveRera}
            className="h-10 px-4 rounded-full bg-[#c81e32] text-white text-[12px] font-bold shrink-0"
          >
            Save
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          state.setLeadDesk((v) => {
            onFeedback(!v ? "Analytics enabled" : "Analytics paused");
            return !v;
          });
        }}
        className="w-full p-3.5 rounded-[4px] border border-[var(--border-subtle)] flex items-center justify-between gap-3 text-left"
      >
        <div className="min-w-0">
          <strong className="block text-[13px] font-bold text-[var(--text-primary)]">
            Walkthrough Insights
          </strong>
          <span className="block text-[11.5px] text-[var(--text-secondary)]">
            Track reel completion and locality demand.
          </span>
        </div>
        <span
          className={`w-10 h-6 rounded-full p-0.5 transition shrink-0 flex items-center ${
            state.leadDesk
              ? "bg-[#c81e32] justify-end"
              : "bg-[#cbd5e1] dark:bg-white/20 justify-start"
          }`}
        >
          <span className="w-5 h-5 rounded-full bg-white shadow-xs" />
        </span>
      </button>
    </div>
  );
}
