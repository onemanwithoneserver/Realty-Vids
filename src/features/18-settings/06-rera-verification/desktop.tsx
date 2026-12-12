import { Icon } from "../../../components/common";
import {
  ACCOUNT_ROLES,
  useSettingsReraVerificationState,
  type SettingsReraVerificationProps,
} from "./data";

export function DesktopSettingsReraVerification({ onFeedback }: SettingsReraVerificationProps) {
  const state = useSettingsReraVerificationState(onFeedback);

  return (
    <div className="max-w-[600px] space-y-6">
      <div>
        <h2 className="text-[20px] font-bold text-[var(--text-primary)]">
          RERA &amp; Verification Tools
        </h2>
        <p className="text-[13px] text-[var(--text-secondary)] mt-1">
          Manage your real estate account type, verified badge credentials, and walkthrough tools.
        </p>
      </div>

      <div className="p-4 rounded-[4px] bg-[#ecfdf5] dark:bg-[#10b981]/10 border border-[#0d7a3e]/25 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <span className="w-10 h-10 rounded-full bg-white dark:bg-[#141724] text-[#0d7a3e] dark:text-[#34d399] grid place-items-center shrink-0">
            <Icon name="verified" size={18} />
          </span>
          <div className="min-w-0">
            <strong className="block text-[13.5px] font-bold text-[#0d7a3e] dark:text-[#34d399]">
              Realty Vids Verified Status · Active
            </strong>
            <span className="block text-[12px] text-[var(--text-secondary)]">
              Your profile displays the verified tick across walkthroughs and enquiries.
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-2.5">
        <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
          Profile Type
        </span>
        <div className="space-y-2">
          {ACCOUNT_ROLES.map((item) => {
            const active = state.role === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => state.selectRole(item.id, item.label)}
                className={`w-full p-3.5 rounded-[4px] border flex items-center justify-between gap-3 text-left cursor-pointer transition ${
                  active
                    ? "bg-[#fff1f2] dark:bg-[var(--accent-soft)] border-[#c81e32]/35 dark:border-[var(--accent-border)]"
                    : "bg-white dark:bg-white/[0.02] border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                }`}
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
                  className={`w-5 h-5 rounded-full border-2 grid place-items-center shrink-0 ${
                    active ? "border-[#c81e32]" : "border-[var(--border-strong)]"
                  }`}
                >
                  {active && <span className="w-2.5 h-2.5 rounded-full bg-[#c81e32]" />}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2">
        <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
          RERA / Verification Credential ID
        </span>
        <div className="flex items-center gap-2">
          <input
            value={state.reraNumber}
            onChange={(e) => state.setReraNumber(e.target.value)}
            placeholder="e.g. A51900012345"
            className="flex-1 h-10 px-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.05] border border-[var(--border-strong)] text-[13.5px] font-medium text-[var(--text-primary)] tabular focus:border-[var(--accent)] focus:outline-none"
          />
          <button
            type="button"
            onClick={state.saveRera}
            className="h-10 px-4 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white text-[12.5px] font-bold cursor-pointer transition shrink-0"
          >
            Update ID
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          state.setLeadDesk((v) => {
            onFeedback(!v ? "Walkthrough analytics enabled" : "Walkthrough analytics paused");
            return !v;
          });
        }}
        className="w-full p-4 rounded-[4px] border border-[var(--border-subtle)] bg-white dark:bg-white/[0.02] flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#f8fafc] dark:hover:bg-white/[0.03] transition"
      >
        <div className="min-w-0">
          <strong className="block text-[13.5px] font-bold text-[var(--text-primary)]">
            Walkthrough Insights &amp; Lead Desk
          </strong>
          <span className="block text-[12px] text-[var(--text-secondary)] mt-0.5">
            Track watch completion, shortlist saves, and locality interest on uploaded films.
          </span>
        </div>
        <span
          className={`w-11 h-6 rounded-full p-0.5 transition shrink-0 flex items-center ${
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
