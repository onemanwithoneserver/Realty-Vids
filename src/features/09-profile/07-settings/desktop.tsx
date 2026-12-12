import { createPortal } from "react-dom";
import { AnimatePresence, m } from "framer-motion";
import { Icon, RV_EASE } from "../../../components/common";
import {
  PROFILE_SETTINGS_TOGGLES,
  useProfileSettingsState,
  type ProfileSettingsModalProps,
} from "./data";

export function DesktopProfileSettingsModal(props: ProfileSettingsModalProps) {
  const {
    isOpen,
    locationLabel,
    onEditProfile,
    onEditLocation,
    onChangePhoto,
    onChangeCover,
    onClose,
  } = props;
  const { enabled, toggleSetting } = useProfileSettingsState(props);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          onClick={onClose}
          className="fixed inset-0 z-[220] bg-black/55 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Profile settings"
        >
          <m.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 6 }}
            transition={{ duration: 0.16, ease: RV_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[460px] bg-white dark:bg-[#141724] rounded-[4px] border border-[var(--border-strong)] shadow-[var(--shadow-xl)] overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-[var(--border-subtle)] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[var(--text-primary)] grid place-items-center">
                  <Icon name="settings" size={15} />
                </span>
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
                    Account
                  </span>
                  <h2 className="font-bold text-[17px] text-[var(--text-primary)] leading-tight">
                    Profile Settings
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close settings"
                className="w-8 h-8 rounded-full bg-[#f8fafc] dark:bg-white/10 border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] grid place-items-center cursor-pointer transition"
              >
                <Icon name="close" size={15} />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div className="space-y-2">
                <span className="block text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                  Quick Actions
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onEditProfile();
                    }}
                    className="p-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] hover:border-[var(--accent-border)] text-left cursor-pointer transition"
                  >
                    <strong className="block text-[12.5px] font-bold text-[var(--text-primary)]">
                      Edit Bio &amp; Handle
                    </strong>
                    <span className="block text-[11px] text-[var(--text-secondary)]">
                      Update identity details
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onEditLocation();
                    }}
                    className="p-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] hover:border-[var(--accent-border)] text-left cursor-pointer transition"
                  >
                    <strong className="block text-[12.5px] font-bold text-[var(--text-primary)]">
                      Search Area
                    </strong>
                    <span className="block text-[11px] text-[var(--text-secondary)] truncate">
                      {locationLabel}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onChangePhoto();
                    }}
                    className="p-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] hover:border-[var(--accent-border)] text-left cursor-pointer transition"
                  >
                    <strong className="block text-[12.5px] font-bold text-[var(--text-primary)]">
                      Profile Photo
                    </strong>
                    <span className="block text-[11px] text-[var(--text-secondary)]">
                      Camera or file upload
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onChangeCover();
                    }}
                    className="p-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] hover:border-[var(--accent-border)] text-left cursor-pointer transition"
                  >
                    <strong className="block text-[12.5px] font-bold text-[var(--text-primary)]">
                      Cover Banner
                    </strong>
                    <span className="block text-[11px] text-[var(--text-secondary)]">
                      Upload &amp; crop frame
                    </span>
                  </button>
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)]">
                <span className="block text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                  Alerts &amp; Privacy
                </span>
                <div className="divide-y divide-[var(--border-subtle)] rounded-[4px] border border-[var(--border-subtle)]">
                  {PROFILE_SETTINGS_TOGGLES.map((item) => {
                    const active = enabled.has(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => toggleSetting(item.id, item.label)}
                        className="w-full p-3 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-[#f8fafc] dark:hover:bg-white/[0.03] transition"
                      >
                        <div className="min-w-0">
                          <strong className="block text-[12.5px] font-bold text-[var(--text-primary)]">
                            {item.label}
                          </strong>
                          <span className="block text-[11px] text-[var(--text-secondary)]">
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
              </div>
            </div>

            <div className="px-5 py-3.5 border-t border-[var(--border-subtle)] flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="h-9 px-5 rounded-full bg-[#111116] dark:bg-white text-white dark:text-[#111116] text-[12.5px] font-bold cursor-pointer"
              >
                Done
              </button>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
