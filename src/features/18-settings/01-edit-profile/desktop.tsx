import { Icon } from "../../../components/common";
import { useSettingsEditProfileState, type SettingsEditProfileProps } from "./data";

export function DesktopSettingsEditProfile({ onFeedback }: SettingsEditProfileProps) {
  const state = useSettingsEditProfileState(onFeedback);

  return (
    <div className="max-w-[600px] space-y-6">
      <div>
        <h2 className="text-[20px] font-bold text-[var(--text-primary)]">Edit Profile</h2>
        <p className="text-[13px] text-[var(--text-secondary)] mt-1">
          Manage how your Realty Vids identity appears to advisors and verified buyers.
        </p>
      </div>

      <div className="p-4 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-14 h-14 rounded-full bg-[#c81e32] text-white font-bold text-[18px] grid place-items-center shrink-0">
            AK
          </div>
          <div className="min-w-0">
            <strong className="block text-[14.5px] font-bold text-[var(--text-primary)] truncate">
              {state.name || "Display Name"}
            </strong>
            <span className="block text-[12px] text-[var(--text-secondary)] truncate">
              {state.handle}
            </span>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[11px] font-bold text-[#0d7a3e] dark:text-[#34d399] shrink-0">
          <Icon name="verified" size={13} />
          <span>Verified</span>
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block space-y-1.5">
          <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
            Display Name
          </span>
          <input
            value={state.name}
            onChange={(e) => state.setName(e.target.value)}
            className="w-full h-10 px-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.05] border border-[var(--border-strong)] text-[13.5px] font-medium text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
            Handle
          </span>
          <input
            value={state.handle}
            onChange={(e) => state.setHandle(e.target.value)}
            className="w-full h-10 px-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.05] border border-[var(--border-strong)] text-[13.5px] font-medium text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
          />
        </label>

        <label className="block space-y-1.5 sm:col-span-2">
          <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
            Primary Locality
          </span>
          <div className="relative">
            <Icon
              name="pin"
              size={13}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--accent)] pointer-events-none"
            />
            <input
              value={state.location}
              onChange={(e) => state.setLocation(e.target.value)}
              className="w-full h-10 pl-8 pr-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.05] border border-[var(--border-strong)] text-[13.5px] font-medium text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
        </label>
      </div>

      <label className="block space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
            Bio &amp; Property Focus
          </span>
          <span className="text-[11px] text-[var(--text-tertiary)] tabular-nums">
            {state.bio.length}/200
          </span>
        </div>
        <textarea
          rows={3}
          maxLength={200}
          value={state.bio}
          onChange={(e) => state.setBio(e.target.value)}
          className="w-full p-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.05] border border-[var(--border-strong)] text-[13px] font-medium text-[var(--text-primary)] leading-relaxed focus:border-[var(--accent)] focus:outline-none resize-none"
        />
      </label>

      <div className="pt-2 flex justify-end">
        <button
          type="button"
          onClick={state.save}
          className="h-10 px-6 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white text-[13px] font-bold cursor-pointer transition"
        >
          Submit Changes
        </button>
      </div>
    </div>
  );
}
