import { createPortal } from "react-dom";
import { AnimatePresence, m } from "framer-motion";
import { Icon, RV_EASE } from "../../../components/common";
import { useEditProfileState, type EditProfileModalProps } from "./data";

function MobileCameraSvg({ size = 12 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
      <circle cx="12" cy="13" r="3" />
    </svg>
  );
}

export function MobileEditProfileModal(props: EditProfileModalProps) {
  const { isOpen, coverImage, avatarImage, onChangeCover, onChangeAvatar, onSave, onClose } =
    props;
  const state = useEditProfileState(props);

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
          className="fixed inset-0 z-[220] bg-black/55 backdrop-blur-md flex items-end justify-center"
          role="dialog"
          aria-modal="true"
          aria-label="Edit profile"
        >
          <m.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.2, ease: RV_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-h-[92vh] flex flex-col bg-white dark:bg-[#141724] rounded-t-[4px] border-t border-[var(--border-strong)] shadow-[var(--shadow-xl)] overflow-hidden"
          >
            <div className="px-4 py-3.5 border-b border-[var(--border-subtle)] flex items-center justify-between gap-2 shrink-0">
              <h2 className="font-bold text-[16px] text-[var(--text-primary)]">
                Edit Profile Card
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="w-8 h-8 rounded-full bg-[#f8fafc] dark:bg-white/10 border border-[var(--border-subtle)] text-[var(--text-secondary)] grid place-items-center"
              >
                <Icon name="close" size={15} />
              </button>
            </div>

            <div className="p-4 space-y-3.5 overflow-y-auto">
              <div className="rounded-[4px] border border-[var(--border-subtle)] bg-[#f8fafc] dark:bg-white/[0.03] overflow-hidden">
                <div className="relative h-14 bg-[#141926] overflow-hidden">
                  {coverImage && (
                    <img
                      src={coverImage}
                      alt="Cover preview"
                      className="w-full h-full object-cover opacity-85"
                    />
                  )}
                  <div className="absolute inset-0 bg-[#0d1220]/30" />
                  {onChangeCover && (
                    <button
                      type="button"
                      onClick={onChangeCover}
                      className="absolute top-2 right-2 h-6 px-2.5 rounded-full bg-white text-[#111116] text-[10px] font-bold inline-flex items-center gap-1"
                    >
                      <MobileCameraSvg size={10} />
                      <span>Cover</span>
                    </button>
                  )}
                </div>

                <div className="px-3 pb-3">
                  <div className="flex items-end justify-between gap-2 -mt-6 relative z-10">
                    <button
                      type="button"
                      onClick={onChangeAvatar}
                      disabled={!onChangeAvatar}
                      className="w-12 h-12 rounded-full border-2 border-white dark:border-[#141724] bg-[#c81e32] text-white font-bold text-[14px] grid place-items-center overflow-hidden shrink-0"
                    >
                      {avatarImage ? (
                        <img
                          src={avatarImage}
                          alt={state.draftName || "Avatar preview"}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span>{state.previewInitials}</span>
                      )}
                    </button>
                    {onChangeAvatar && (
                      <button
                        type="button"
                        onClick={onChangeAvatar}
                        className="h-7 px-2.5 rounded-full bg-white dark:bg-[#1d2133] border border-[var(--border-strong)] text-[10.5px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1"
                      >
                        <MobileCameraSvg size={10} />
                        <span>{avatarImage ? "Change Photo" : "Upload Photo"}</span>
                      </button>
                    )}
                  </div>
                  <div className="mt-2 space-y-0.5">
                    <span className="inline-block text-[10px] font-medium text-[var(--text-secondary)]">
                      {state.previewHandle}
                    </span>
                    <strong className="block text-[13.5px] font-bold text-[var(--text-primary)] truncate">
                      {state.draftName.trim() || "Display Name"}
                    </strong>
                  </div>
                </div>
              </div>

              <label className="block space-y-1">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                  Display Name
                </span>
                <input
                  value={state.draftName}
                  onChange={(e) => state.setDraftName(e.target.value)}
                  className="w-full h-10 px-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-strong)] text-[13px] font-medium text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
                />
              </label>

              <label className="block space-y-1">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                  Handle
                </span>
                <input
                  value={state.draftHandle}
                  onChange={(e) => state.setDraftHandle(e.target.value)}
                  className="w-full h-10 px-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-strong)] text-[13px] font-medium text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
                />
              </label>

              <label className="block space-y-1">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                  Location
                </span>
                <div className="relative">
                  <Icon
                    name="pin"
                    size={12}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--accent)] pointer-events-none"
                  />
                  <input
                    value={state.draftLocation}
                    onChange={(e) => state.setDraftLocation(e.target.value)}
                    placeholder="e.g. Worli, Mumbai · India"
                    className="w-full h-10 pl-8 pr-8 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-strong)] text-[13px] font-medium text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
                  />
                  {state.draftLocation.trim().length > 0 && (
                    <button
                      type="button"
                      onClick={() => state.setDraftLocation("")}
                      aria-label="Clear location"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full text-[var(--text-tertiary)] grid place-items-center"
                    >
                      <Icon name="close" size={11} />
                    </button>
                  )}
                </div>
              </label>

              <label className="block space-y-1">
                <div className="flex items-center justify-between">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                    Headline &amp; Focus
                  </span>
                  <span className="text-[10px] text-[var(--text-tertiary)] tabular-nums">
                    {state.draftBio.length}/200
                  </span>
                </div>
                <textarea
                  rows={3}
                  maxLength={200}
                  value={state.draftBio}
                  onChange={(e) => state.setDraftBio(e.target.value)}
                  className="w-full p-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-strong)] text-[12.5px] font-medium text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none resize-none"
                />
              </label>
            </div>

            <div className="px-4 py-3 border-t border-[var(--border-subtle)] flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 h-10 rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-strong)] text-[var(--text-primary)] text-[12.5px] font-bold"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={!state.draftName.trim()}
                onClick={() =>
                  onSave({
                    name: state.draftName,
                    handle: state.draftHandle,
                    location: state.draftLocation,
                    bio: state.draftBio,
                  })
                }
                className="flex-1 h-10 rounded-full bg-[#c81e32] disabled:opacity-50 text-white text-[12.5px] font-bold"
              >
                Save Changes
              </button>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
