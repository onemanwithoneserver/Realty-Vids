import { Icon } from "../../../components/common";
import { useSettingsEditProfileState, type SettingsEditProfileProps } from "./data";

export function MobileSettingsEditProfile({ onFeedback }: SettingsEditProfileProps) {
  const state = useSettingsEditProfileState(onFeedback);

  return (
    <div className="space-y-4">
      <div className="p-3.5 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-[#c81e32] text-white font-bold text-[16px] grid place-items-center shrink-0">
          AK
        </div>
        <div className="min-w-0">
          <strong className="block text-[14px] font-bold text-[var(--text-primary)] truncate">
            {state.name || "Display Name"}
          </strong>
          <span className="block text-[11.5px] text-[var(--text-secondary)] truncate">
            {state.handle}
          </span>
        </div>
      </div>

      <div className="space-y-3.5">
        <label className="block space-y-1">
          <span className="block text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
            Display Name
          </span>
          <input
            value={state.name}
            onChange={(e) => state.setName(e.target.value)}
            className="w-full h-10 px-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.05] border border-[var(--border-strong)] text-[13px] font-medium text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
          />
        </label>

        <label className="block space-y-1">
          <span className="block text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
            Handle
          </span>
          <input
            value={state.handle}
            onChange={(e) => state.setHandle(e.target.value)}
            className="w-full h-10 px-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.05] border border-[var(--border-strong)] text-[13px] font-medium text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
          />
        </label>

        <label className="block space-y-1">
          <span className="block text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
            Primary Locality
          </span>
          <div className="relative">
            <Icon
              name="pin"
              size={12}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--accent)] pointer-events-none"
            />
            <input
              value={state.location}
              onChange={(e) => state.setLocation(e.target.value)}
              className="w-full h-10 pl-8 pr-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.05] border border-[var(--border-strong)] text-[13px] font-medium text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
        </label>

        <label className="block space-y-1">
          <div className="flex items-center justify-between">
            <span className="block text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
              Bio &amp; Property Focus
            </span>
            <span className="text-[10.5px] text-[var(--text-tertiary)] tabular-nums">
              {state.bio.length}/200
            </span>
          </div>
          <textarea
            rows={3}
            maxLength={200}
            value={state.bio}
            onChange={(e) => state.setBio(e.target.value)}
            className="w-full p-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.05] border border-[var(--border-strong)] text-[12.5px] font-medium text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none resize-none"
          />
        </label>
      </div>

      <button
        type="button"
        onClick={state.save}
        className="w-full h-10 rounded-full bg-[#c81e32] text-white text-[13px] font-bold"
      >
        Submit Changes
      </button>
    </div>
  );
}
