import { AnimatePresence, m } from "framer-motion";
import { RV_EASE, RV_SPRING } from "../../../components/common";
import {
  useSettingsPrivacyBlockedState,
  type SettingsPrivacyBlockedProps,
} from "./data";

export function MobileSettingsPrivacyBlocked({ onFeedback }: SettingsPrivacyBlockedProps) {
  const state = useSettingsPrivacyBlockedState(onFeedback);

  const toggles = [
    {
      label: "Private buyer profile",
      detail: "Only approved connections see your activity.",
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
      detail: "Show city & search radius on profile card.",
      value: state.showLocality,
      onToggle: () => {
        state.setShowLocality((v) => {
          onFeedback(!v ? "Search locality visible" : "Search locality hidden");
          return !v;
        });
      },
    },
    {
      label: "Share shortlists with connections",
      detail: "Let connected advisors tailor recommendations.",
      value: state.showSavedLists,
      onToggle: () => {
        state.setShowSavedLists((v) => {
          onFeedback(!v ? "Shortlists visible" : "Shortlists private");
          return !v;
        });
      },
    },
  ];

  return (
    <m.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: RV_EASE }}
      className="space-y-4"
    >
      <div className="divide-y divide-[var(--border-subtle)] rounded-[8px] border border-[var(--border-subtle)] bg-white/85 dark:bg-white/[0.03] backdrop-blur-md overflow-hidden">
        {toggles.map((item) => (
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
              <span className="block text-[11.5px] text-[var(--text-secondary)] mt-0.5">
                {item.detail}
              </span>
            </div>
            <span
              className={`w-10 h-6 rounded-full p-0.5 transition-colors duration-200 shrink-0 flex items-center ${
                item.value
                  ? "bg-[#c81e32] justify-end"
                  : "bg-[#cbd5e1] dark:bg-white/20 justify-start"
              }`}
            >
              <m.span layout transition={RV_SPRING} className="w-5 h-5 rounded-full bg-white shadow-xs" />
            </span>
          </button>
        ))}
      </div>

      <div className="space-y-2">
        <h3 className="text-[13px] font-bold text-[var(--text-primary)]">Blocked Accounts</h3>
        {state.blockedList.length === 0 ? (
          <div className="p-4 rounded-[8px] border border-[var(--border-subtle)] text-center text-[12px] text-[var(--text-secondary)]">
            No blocked accounts.
          </div>
        ) : (
          <div className="divide-y divide-[var(--border-subtle)] rounded-[8px] border border-[var(--border-subtle)] overflow-hidden">
            <AnimatePresence initial={false}>
              {state.blockedList.map((acc) => (
                <m.div
                  key={acc.id}
                  layout
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2, ease: RV_EASE }}
                  className="p-3 flex items-center justify-between gap-2.5 overflow-hidden"
                >
                  <div className="min-w-0">
                    <strong className="block text-[12.5px] font-bold text-[var(--text-primary)] truncate">
                      {acc.name}
                    </strong>
                    <span className="block text-[11px] text-[var(--text-secondary)] truncate">
                      {acc.handle}
                    </span>
                  </div>
                  <m.button
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    onClick={() => state.unblock(acc.id, acc.name)}
                    className="h-7 px-3 rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-strong)] text-[11px] font-bold text-[var(--text-primary)] shrink-0"
                  >
                    Unblock
                  </m.button>
                </m.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </m.div>
  );
}
