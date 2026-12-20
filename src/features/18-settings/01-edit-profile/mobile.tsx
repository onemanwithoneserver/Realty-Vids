import { useRef } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Icon, RV_EASE, RV_SPRING } from "../../../components/common";
import { ImageCropModal } from "../../09-profile/04-image-crop";
import { PhotoSourceModal } from "../../09-profile/05-photo-source";
import { useSettingsEditProfileState, type SettingsEditProfileProps } from "./data";

function MobileCameraSvg({ size = 13 }: { size?: number }) {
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

export function MobileSettingsEditProfile({ onFeedback }: SettingsEditProfileProps) {
  const state = useSettingsEditProfileState(onFeedback);
  const avatarInputRef = useRef<HTMLInputElement | null>(null);

  return (
    <div className="space-y-4">
      <input
        ref={avatarInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        className="hidden"
        onChange={(e) => {
          state.handleImageUpload(e.target.files?.[0], "avatar");
          e.target.value = "";
        }}
      />

      <div
        role="tablist"
        aria-label="Edit profile mode"
        className="grid grid-cols-2 p-1 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] border border-[var(--border-subtle)] gap-1"
      >
        {(
          [
            { id: "write", label: "Write" },
            { id: "preview", label: "Preview" },
          ] as const
        ).map((tab) => {
          const active = state.editorTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => state.setEditorTab(tab.id)}
              className={`relative isolate h-8 rounded-full text-[12px] font-medium border-0 transition ${
                active ? "text-white" : "text-[var(--text-secondary)]"
              }`}
            >
              {active && (
                <m.span
                  layoutId="mobile-edit-profile-tab"
                  transition={RV_SPRING}
                  className="absolute inset-0 z-0 rounded-full bg-[#c81e32]"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {state.editorTab === "write" ? (
          <m.div
            key="mobile-edit-profile-write"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: RV_EASE }}
            className="space-y-3.5"
          >
            <div className="grid grid-cols-1 gap-2.5">
              <button
                type="button"
                onClick={() => state.setPhotoSourceOpen(true)}
                className="p-3 rounded-[12px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] flex items-center gap-3 text-left"
              >
                <span className="w-10 h-10 rounded-full bg-[#c81e32] text-white font-bold text-[13px] grid place-items-center overflow-hidden shrink-0">
                  {state.avatarImage ? (
                    <img
                      src={state.avatarImage}
                      alt={state.name || "Avatar"}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span>{state.previewInitials}</span>
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <strong className="block text-[12.5px] font-bold text-[var(--text-primary)]">
                    {state.avatarImage ? "Change Photo" : "Upload Photo"}
                  </strong>
                  <span className="block text-[10.5px] text-[var(--text-tertiary)] truncate">
                    Profile photo
                  </span>
                </div>
                <MobileCameraSvg size={14} />
              </button>

              <button
                type="button"
                onClick={() => state.openCropperWithSrc("cover", state.coverImage)}
                className="p-3 rounded-[12px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] flex items-center gap-3 text-left"
              >
                <span className="w-12 h-9 rounded-[8px] bg-[#141926] overflow-hidden shrink-0 border border-[var(--border-subtle)]">
                  {state.coverImage && (
                    <img
                      src={state.coverImage}
                      alt="Cover"
                      className="w-full h-full object-cover"
                    />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <strong className="block text-[12.5px] font-bold text-[var(--text-primary)]">
                    Background Cover
                  </strong>
                  <span className="block text-[10.5px] text-[var(--text-tertiary)] truncate">
                    4:1 banner backdrop
                  </span>
                </div>
                <MobileCameraSvg size={14} />
              </button>
            </div>

            <label className="block space-y-1">
              <span className="block text-[10px] font-medium uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
                Display Name
              </span>
              <input
                value={state.name}
                onChange={(e) => state.setName(e.target.value)}
                placeholder="Full name"
                className="w-full h-10 px-3 rounded-[10px] bg-[#f4f6f9] dark:bg-white/[0.06] border border-transparent focus:bg-white dark:focus:bg-[#141724] focus:border-[#c81e32] text-[13px] font-medium text-[var(--text-primary)] focus:outline-none transition"
              />
            </label>

            <label className="block space-y-1">
              <span className="block text-[10px] font-medium uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
                Handle
              </span>
              <input
                value={state.handle}
                onChange={(e) => state.setHandle(e.target.value)}
                placeholder="@username"
                className="w-full h-10 px-3 rounded-[10px] bg-[#f4f6f9] dark:bg-white/[0.06] border border-transparent focus:bg-white dark:focus:bg-[#141724] focus:border-[#c81e32] text-[13px] font-medium text-[var(--text-primary)] focus:outline-none transition"
              />
            </label>

            <label className="block space-y-1">
              <span className="block text-[10px] font-medium uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
                Location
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
                  placeholder="e.g. Worli, Mumbai · India"
                  className="w-full h-10 pl-8 pr-8 rounded-[10px] bg-[#f4f6f9] dark:bg-white/[0.06] border border-transparent focus:bg-white dark:focus:bg-[#141724] focus:border-[#c81e32] text-[13px] font-medium text-[var(--text-primary)] focus:outline-none transition"
                />
                {state.location.trim().length > 0 && (
                  <button
                    type="button"
                    onClick={() => state.setLocation("")}
                    aria-label="Clear location"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full text-[var(--text-tertiary)] grid place-items-center"
                  >
                    <Icon name="close" size={10} />
                  </button>
                )}
              </div>
            </label>

            <label className="block space-y-1">
              <div className="flex items-center justify-between">
                <span className="block text-[10px] font-medium uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
                  Headline &amp; Focus
                </span>
                <span className="text-[10.5px] text-[var(--text-tertiary)] tabular-nums">
                  {state.bio.length}/200
                </span>
              </div>
              <textarea
                rows={4}
                maxLength={200}
                value={state.bio}
                onChange={(e) => state.setBio(e.target.value)}
                placeholder="Describe the markets, property types, or architectural focus you follow."
                className="w-full min-h-[100px] p-3 rounded-[10px] bg-[#f4f6f9] dark:bg-white/[0.06] border border-transparent focus:bg-white dark:focus:bg-[#141724] focus:border-[#c81e32] text-[12.5px] font-medium text-[var(--text-primary)] leading-relaxed focus:outline-none resize-none transition"
              />
            </label>

            <button
              type="button"
              disabled={!state.name.trim()}
              onClick={state.save}
              className="w-full h-10 rounded-full bg-[#c81e32] disabled:opacity-50 text-white text-[13px] font-bold shadow-[0_4px_12px_rgba(200,30,50,0.2)] rv-pressable"
            >
              Save Changes
            </button>
          </m.div>
        ) : (
          <m.div
            key="mobile-edit-profile-preview"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: RV_EASE }}
            className="space-y-4"
          >
            <div className="rounded-[14px] border border-[var(--border-subtle)] bg-white dark:bg-[#141724] overflow-hidden shadow-[0_4px_18px_rgba(15,23,42,0.06)]">
              <div className="relative aspect-[4/1] w-full bg-[#141926] overflow-hidden">
                {state.coverImage && (
                  <img
                    src={state.coverImage}
                    alt="Cover preview"
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              <div className="px-4 pb-4">
                <div className="flex items-end justify-between gap-2 -mt-7 relative z-10">
                  <div className="relative shrink-0">
                    <div className="w-14 h-14 rounded-full border-2 border-white dark:border-[#141724] bg-[#c81e32] text-white font-bold text-[16px] grid place-items-center overflow-hidden shadow-sm">
                      {state.avatarImage ? (
                        <img
                          src={state.avatarImage}
                          alt={state.name || "Avatar preview"}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span>{state.previewInitials}</span>
                      )}
                    </div>
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-white dark:bg-[#141724] border border-[var(--border-subtle)] text-[#0d7a3e] dark:text-[#34d399] grid place-items-center shadow-xs"
                    >
                      <Icon name="verified" size={11} />
                    </span>
                  </div>

                  <span className="h-7 px-2.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[10.5px] font-medium text-[var(--text-secondary)] inline-flex items-center gap-1 max-w-[180px] truncate">
                    <Icon name="pin" size={10} className="text-[var(--accent)] shrink-0" />
                    <span className="truncate">{state.previewLocation}</span>
                  </span>
                </div>

                <div className="mt-3 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <strong className="text-[15px] font-bold text-[var(--text-primary)]">
                      {state.name.trim() || "Display Name"}
                    </strong>
                    <span className="px-2 py-0.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[10.5px] font-medium text-[var(--text-secondary)]">
                      {state.previewHandle}
                    </span>
                  </div>
                  {state.bio.trim() && (
                    <p className="text-[12px] text-[var(--text-secondary)] leading-relaxed border-l-2 border-[#c81e32] pl-2.5">
                      {state.bio}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => state.setEditorTab("write")}
                className="flex-1 h-9.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[12px] font-bold text-[var(--text-primary)]"
              >
                Back to Write
              </button>
              <button
                type="button"
                disabled={!state.name.trim()}
                onClick={state.save}
                className="flex-1 h-9.5 rounded-full bg-[#c81e32] disabled:opacity-50 text-white text-[12px] font-bold shadow-[0_4px_12px_rgba(200,30,50,0.2)] rv-pressable"
              >
                Save Changes
              </button>
            </div>
          </m.div>
        )}
      </AnimatePresence>

      <PhotoSourceModal
        isOpen={state.photoSourceOpen}
        avatarImage={state.avatarImage}
        initials={state.previewInitials}
        onPickFile={() => avatarInputRef.current?.click()}
        onCaptureDataUrl={(dataUrl) => state.openCropperWithSrc("avatar", dataUrl)}
        onRemovePhoto={state.removeAvatarImage}
        onClose={() => state.setPhotoSourceOpen(false)}
      />

      <ImageCropModal
        isOpen={Boolean(state.cropDraft)}
        mode={state.cropDraft?.mode ?? "cover"}
        src={state.cropDraft?.src ?? ""}
        onApply={state.applyCroppedImage}
        onClose={state.closeCropper}
      />
    </div>
  );
}
