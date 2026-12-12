import { createPortal } from "react-dom";
import { AnimatePresence, m } from "framer-motion";
import { Icon, RV_EASE } from "../../../components/common";
import { useEditProfileState, type EditProfileModalProps } from "./data";

function CameraSvg({ size = 13 }: { size?: number }) {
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

export function DesktopEditProfileModal(props: EditProfileModalProps) {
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
          className="fixed inset-0 z-[220] bg-black/55 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Edit profile"
        >
          <m.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 6 }}
            transition={{ duration: 0.16, ease: RV_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[540px] max-h-[92vh] flex flex-col bg-white dark:bg-[#141724] rounded-[4px] border border-[var(--border-strong)] shadow-[var(--shadow-xl)] overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-[var(--border-subtle)] flex items-center justify-between gap-3 shrink-0">
              <div className="min-w-0">
                <h2 className="font-bold text-[17px] text-[var(--text-primary)] leading-tight">
                  Edit Profile Card
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="w-8 h-8 rounded-full bg-[#f8fafc] dark:bg-white/10 border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] grid place-items-center cursor-pointer shrink-0 transition"
              >
                <Icon name="close" size={15} />
              </button>
            </div>

            <div className="p-5 space-y-4 overflow-y-auto">
              <div className="rounded-[4px] border border-[var(--border-subtle)] bg-[#f8fafc] dark:bg-white/[0.03] overflow-hidden">
                <div className="relative h-16 bg-[#141926] overflow-hidden">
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
                      className="absolute top-2 right-2.5 h-6 px-2.5 rounded-full bg-white text-[#111116] hover:text-[#c81e32] text-[10.5px] font-bold inline-flex items-center gap-1 shadow-xs cursor-pointer transition"
                    >
                      <CameraSvg size={11} />
                      <span>Cover</span>
                    </button>
                  )}
                </div>

                <div className="px-3.5 pb-3.5">
                  <div className="flex items-end justify-between gap-3 -mt-7 relative z-10">
                    <div className="relative shrink-0">
                      <button
                        type="button"
                        onClick={onChangeAvatar}
                        disabled={!onChangeAvatar}
                        aria-label="Upload or change profile photo"
                        className={`group relative w-14 h-14 rounded-full border-2 border-white dark:border-[#141724] bg-[#c81e32] text-white font-bold text-[16px] grid place-items-center shadow-sm overflow-hidden ${
                          onChangeAvatar ? "cursor-pointer" : "cursor-default"
                        }`}
                      >
                        {avatarImage ? (
                          <img
                            src={avatarImage}
                            alt={state.draftName || "Uploaded profile image"}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span>{state.previewInitials}</span>
                        )}
                        {onChangeAvatar && (
                          <span className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition grid place-items-center text-white">
                            <CameraSvg size={14} />
                          </span>
                        )}
                      </button>
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-white dark:bg-[#141724] border border-[var(--border-subtle)] text-[#0d7a3e] dark:text-[#34d399] grid place-items-center shadow-xs"
                      >
                        <Icon name="verified" size={12} />
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 flex-wrap justify-end pt-1">
                      {onChangeAvatar && (
                        <button
                          type="button"
                          onClick={onChangeAvatar}
                          className="h-7 px-2.5 rounded-full bg-white dark:bg-[#1d2133] border border-[var(--border-strong)] hover:border-[var(--accent-border)] text-[11px] font-bold text-[var(--text-primary)] hover:text-[var(--accent)] inline-flex items-center gap-1.5 cursor-pointer transition shadow-2xs"
                        >
                          <CameraSvg size={11} />
                          <span>{avatarImage ? "Change Photo" : "Upload Photo"}</span>
                        </button>
                      )}
                      <span className="h-7 px-2.5 rounded-full bg-white dark:bg-[#1d2133] border border-[var(--border-subtle)] text-[10.5px] font-medium text-[var(--text-secondary)] inline-flex items-center gap-1 max-w-[200px] truncate">
                        <Icon name="pin" size={10} className="text-[var(--accent)] shrink-0" />
                        <span className="truncate">{state.previewLocation}</span>
                      </span>
                    </div>
                  </div>

                  <div className="mt-2.5 space-y-1">
                    <span className="inline-block px-2 py-0.5 rounded-full bg-white dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[10.5px] font-medium text-[var(--text-secondary)]">
                      {state.previewHandle}
                    </span>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <strong className="text-[14.5px] font-bold text-[var(--text-primary)] truncate">
                        {state.draftName.trim() || "Display Name"}
                      </strong>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <label className="block space-y-1.5">
                  <span className="block text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                    Display Name
                  </span>
                  <input
                    value={state.draftName}
                    onChange={(e) => state.setDraftName(e.target.value)}
                    placeholder="Full name"
                    className="w-full h-10 px-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-strong)] text-[13.5px] font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:border-[var(--accent)] focus:bg-white dark:focus:bg-[#191d2e] focus:outline-none transition"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="block text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                    Handle
                  </span>
                  <input
                    value={state.draftHandle}
                    onChange={(e) => state.setDraftHandle(e.target.value)}
                    placeholder="@username"
                    className="w-full h-10 px-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-strong)] text-[13.5px] font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:border-[var(--accent)] focus:bg-white dark:focus:bg-[#191d2e] focus:outline-none transition"
                  />
                </label>

                <label className="block space-y-1.5 sm:col-span-2">
                  <span className="block text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                    Location
                  </span>
                  <div className="relative">
                    <Icon
                      name="pin"
                      size={13}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--accent)] pointer-events-none"
                    />
                    <input
                      value={state.draftLocation}
                      onChange={(e) => state.setDraftLocation(e.target.value)}
                      placeholder="e.g. Worli, Mumbai · India"
                      className="w-full h-10 pl-8 pr-8 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-strong)] text-[13.5px] font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:border-[var(--accent)] focus:bg-white dark:focus:bg-[#191d2e] focus:outline-none transition"
                    />
                    {state.draftLocation.trim().length > 0 && (
                      <button
                        type="button"
                        onClick={() => state.setDraftLocation("")}
                        aria-label="Clear location"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full text-[var(--text-tertiary)] hover:text-[var(--text-primary)] grid place-items-center cursor-pointer"
                      >
                        <Icon name="close" size={11} />
                      </button>
                    )}
                  </div>
                </label>
              </div>

              <label className="block space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="block text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                    Headline &amp; Focus
                  </span>
                  <span className="text-[10.5px] font-medium text-[var(--text-tertiary)] tabular-nums">
                    {state.draftBio.length}/200
                  </span>
                </div>
                <textarea
                  rows={3}
                  maxLength={200}
                  value={state.draftBio}
                  onChange={(e) => state.setDraftBio(e.target.value)}
                  placeholder="Describe the markets, property types, or architectural focus you follow."
                  className="w-full p-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-strong)] text-[13px] font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] leading-relaxed focus:border-[var(--accent)] focus:bg-white dark:focus:bg-[#191d2e] focus:outline-none resize-none transition"
                />
              </label>
            </div>

            <div className="px-5 py-3.5 border-t border-[var(--border-subtle)] bg-[#f8fafc]/80 dark:bg-white/[0.02] flex items-center justify-between gap-3 shrink-0">
              <span className="hidden sm:inline text-[11px] font-medium text-[var(--text-tertiary)]">
                Updates your public profile card
              </span>
              <div className="flex items-center justify-end gap-2 ml-auto">
                <button
                  type="button"
                  onClick={onClose}
                  className="h-9 px-4 rounded-full bg-white dark:bg-white/[0.06] border border-[var(--border-strong)] text-[var(--text-primary)] text-[12.5px] font-bold cursor-pointer transition hover:border-[var(--text-tertiary)]"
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
                  className="h-9 px-5 rounded-full bg-[#c81e32] hover:bg-[#ad1729] disabled:opacity-50 disabled:cursor-not-allowed text-white text-[12.5px] font-bold cursor-pointer transition shadow-[0_6px_16px_rgba(200,30,50,0.2)]"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
