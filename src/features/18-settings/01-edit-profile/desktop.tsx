import { useRef } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Icon, RV_EASE, RV_SPRING } from "../../../components/common";
import { ImageCropModal } from "../../09-profile/04-image-crop";
import { PhotoSourceModal } from "../../09-profile/05-photo-source";
import { useSettingsEditProfileState, type SettingsEditProfileProps } from "./data";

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

export function DesktopSettingsEditProfile({ onFeedback }: SettingsEditProfileProps) {
  const state = useSettingsEditProfileState(onFeedback);
  const avatarInputRef = useRef<HTMLInputElement | null>(null);

  return (
    <div className="max-w-[660px] space-y-6">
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

      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-[20px] font-bold text-[var(--text-primary)]">Edit Profile Card</h2>

        <div
          role="tablist"
          aria-label="Edit profile mode"
          className="inline-flex items-center p-1 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] border border-[var(--border-subtle)]"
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
                className={`relative isolate h-8 px-4 rounded-full text-[12px] font-medium border-0 transition cursor-pointer ${
                  active
                    ? "text-white"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {active && (
                  <m.span
                    layoutId="desktop-edit-profile-tab"
                    transition={RV_SPRING}
                    className="absolute inset-0 z-0 rounded-full bg-[#c81e32]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {state.editorTab === "write" ? (
          <m.div
            key="edit-profile-write"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: RV_EASE }}
            className="space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <button
                type="button"
                onClick={() => state.setPhotoSourceOpen(true)}
                className="p-3.5 rounded-[12px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] hover:border-[#c81e32]/40 flex items-center gap-3 text-left cursor-pointer transition"
              >
                <span className="w-11 h-11 rounded-full bg-[#c81e32] text-white font-bold text-[14px] grid place-items-center overflow-hidden shrink-0">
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
                  <strong className="block text-[13px] font-bold text-[var(--text-primary)]">
                    {state.avatarImage ? "Change Photo" : "Upload Photo"}
                  </strong>
                  <span className="block text-[11px] text-[var(--text-tertiary)] truncate">
                    Circular profile image
                  </span>
                </div>
                <CameraSvg size={15} />
              </button>

              <button
                type="button"
                onClick={() => state.openCropperWithSrc("cover", state.coverImage)}
                className="p-3.5 rounded-[12px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] hover:border-[#c81e32]/40 flex items-center gap-3 text-left cursor-pointer transition"
              >
                <span className="w-14 h-11 rounded-[8px] bg-[#141926] overflow-hidden shrink-0 border border-[var(--border-subtle)]">
                  {state.coverImage && (
                    <img
                      src={state.coverImage}
                      alt="Cover"
                      className="w-full h-full object-cover"
                    />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <strong className="block text-[13px] font-bold text-[var(--text-primary)]">
                    Background Cover
                  </strong>
                  <span className="block text-[11px] text-[var(--text-tertiary)] truncate">
                    4:1 banner backdrop
                  </span>
                </div>
                <CameraSvg size={15} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1.5">
                <span className="block text-[10.5px] font-medium uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
                  Display Name
                </span>
                <input
                  value={state.name}
                  onChange={(e) => state.setName(e.target.value)}
                  placeholder="Full name"
                  className="w-full h-10 px-3.5 rounded-[10px] bg-[#f4f6f9] dark:bg-white/[0.06] border border-transparent focus:bg-white dark:focus:bg-[#141724] focus:border-[#c81e32] text-[13.5px] font-medium text-[var(--text-primary)] focus:outline-none transition"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="block text-[10.5px] font-medium uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
                  Handle
                </span>
                <input
                  value={state.handle}
                  onChange={(e) => state.setHandle(e.target.value)}
                  placeholder="@username"
                  className="w-full h-10 px-3.5 rounded-[10px] bg-[#f4f6f9] dark:bg-white/[0.06] border border-transparent focus:bg-white dark:focus:bg-[#141724] focus:border-[#c81e32] text-[13.5px] font-medium text-[var(--text-primary)] focus:outline-none transition"
                />
              </label>

              <label className="block space-y-1.5 sm:col-span-2">
                <span className="block text-[10.5px] font-medium uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
                  Location
                </span>
                <div className="relative">
                  <Icon
                    name="pin"
                    size={13}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--accent)] pointer-events-none"
                  />
                  <input
                    value={state.location}
                    onChange={(e) => state.setLocation(e.target.value)}
                    placeholder="e.g. Worli, Mumbai · India"
                    className="w-full h-10 pl-9 pr-8 rounded-[10px] bg-[#f4f6f9] dark:bg-white/[0.06] border border-transparent focus:bg-white dark:focus:bg-[#141724] focus:border-[#c81e32] text-[13.5px] font-medium text-[var(--text-primary)] focus:outline-none transition"
                  />
                  {state.location.trim().length > 0 && (
                    <button
                      type="button"
                      onClick={() => state.setLocation("")}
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
              <div className="flex items-center justify-between">
                <span className="block text-[10.5px] font-medium uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
                  Headline &amp; Focus
                </span>
                <span className="text-[11px] text-[var(--text-tertiary)] tabular-nums">
                  {state.bio.length}/200
                </span>
              </div>
              <textarea
                rows={4}
                maxLength={200}
                value={state.bio}
                onChange={(e) => state.setBio(e.target.value)}
                placeholder="Describe the markets, property types, or architectural focus you follow."
                className="w-full min-h-[104px] p-3.5 rounded-[10px] bg-[#f4f6f9] dark:bg-white/[0.06] border border-transparent focus:bg-white dark:focus:bg-[#141724] focus:border-[#c81e32] text-[13px] font-medium text-[var(--text-primary)] leading-relaxed focus:outline-none resize-none transition"
              />
            </label>

            <div className="pt-1 flex justify-end">
              <button
                type="button"
                disabled={!state.name.trim()}
                onClick={state.save}
                className="h-10 px-6 rounded-full bg-[#c81e32] hover:bg-[#ad1729] disabled:opacity-50 disabled:cursor-not-allowed text-white text-[13px] font-bold cursor-pointer transition shadow-[0_6px_16px_rgba(200,30,50,0.2)] rv-pressable"
              >
                Save Changes
              </button>
            </div>
          </m.div>
        ) : (
          <m.div
            key="edit-profile-preview"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: RV_EASE }}
            className="space-y-5"
          >
            <div className="rounded-[14px] border border-[var(--border-subtle)] bg-white dark:bg-[#141724] overflow-hidden shadow-[0_6px_24px_rgba(15,23,42,0.06)]">
              <div className="relative aspect-[4/1] w-full bg-[#141926] overflow-hidden">
                {state.coverImage && (
                  <img
                    src={state.coverImage}
                    alt="Cover preview"
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              <div className="px-5 pb-5">
                <div className="flex items-end justify-between gap-3 -mt-9 relative z-10">
                  <div className="relative shrink-0">
                    <div className="w-18 h-18 rounded-full border-3 border-white dark:border-[#141724] bg-[#c81e32] text-white font-bold text-[20px] grid place-items-center shadow-sm overflow-hidden">
                      {state.avatarImage ? (
                        <img
                          src={state.avatarImage}
                          alt={state.name || "Uploaded profile image"}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span>{state.previewInitials}</span>
                      )}
                    </div>
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-0.5 -right-0.5 w-6 h-6 rounded-full bg-white dark:bg-[#141724] border border-[var(--border-subtle)] text-[#0d7a3e] dark:text-[#34d399] grid place-items-center shadow-xs"
                    >
                      <Icon name="verified" size={13} />
                    </span>
                  </div>

                  <span className="h-7.5 px-3 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[11px] font-medium text-[var(--text-secondary)] inline-flex items-center gap-1 max-w-[230px] truncate">
                    <Icon name="pin" size={11} className="text-[var(--accent)] shrink-0" />
                    <span className="truncate">{state.previewLocation}</span>
                  </span>
                </div>

                <div className="mt-3.5 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <strong className="text-[18px] font-bold text-[var(--text-primary)] tracking-[-0.015em]">
                      {state.name.trim() || "Display Name"}
                    </strong>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[11px] font-medium text-[var(--text-secondary)]">
                      {state.previewHandle}
                    </span>
                  </div>
                  {state.bio.trim() && (
                    <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed border-l-2 border-[#c81e32] pl-3">
                      {state.bio}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => state.setEditorTab("write")}
                className="h-9.5 px-4 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[12.5px] font-bold text-[var(--text-primary)] cursor-pointer transition"
              >
                Back to Write
              </button>
              <button
                type="button"
                disabled={!state.name.trim()}
                onClick={state.save}
                className="h-9.5 px-5 rounded-full bg-[#c81e32] hover:bg-[#ad1729] disabled:opacity-50 text-white text-[12.5px] font-bold cursor-pointer transition shadow-[0_6px_16px_rgba(200,30,50,0.2)] rv-pressable"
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
