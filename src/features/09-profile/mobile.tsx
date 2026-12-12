import { useMemo, useRef } from "react";
import { AnimatePresence, m } from "framer-motion";
import {
  dismissPublishStatus,
  undoPublishedFilm,
  useUploadStore,
} from "../../lib/upload-store";
import { useViewport } from "../../lib/viewport";
import { Icon, RV_EASE } from "../../components/common";
import { ImageCropModal } from "./04-image-crop";
import { PhotoSourceModal } from "./05-photo-source";
import { ProfileAboutSection } from "./06-about";
import { ProfileSettingsModal } from "./07-settings";
import { ProfileTabIcon } from "./08-tab-icon";
import { EditProfileModal } from "./09-edit-profile";
import {
  PROFILE_LONG_VIDEOS,
  PROFILE_REELS,
  PROFILE_TABS,
  useInstagramProfile,
  type ProfilePageProps,
} from "./data";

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

export function MobileProfile({
  onEditLocation,
  onOpenConnections,
  onOpenSettings,
  onPlayVideo,
}: ProfilePageProps) {
  const { locationLabel, radiusKm, onShareFeedback } = useViewport();
  const { publishedFilms, recentPublishedId } = useUploadStore();
  const profile = useInstagramProfile(onShareFeedback);
  const displayedLocation = profile.location || `${locationLabel} · ${radiusKm} km`;
  const coverInputRef = useRef<HTMLInputElement>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);

  const recentPublishedFilm = useMemo(
    () => publishedFilms.find((film) => film.id === recentPublishedId) ?? null,
    [publishedFilms, recentPublishedId],
  );

  const shortReels = useMemo(() => {
    const uploaded = publishedFilms
      .filter((film) => film.format === "portrait")
      .map((film) => ({
        id: film.id,
        title: film.title,
        image: film.poster,
        duration: film.duration,
        uploaded: true,
      }));
    return [...uploaded, ...PROFILE_REELS.map((r) => ({ ...r, uploaded: false }))];
  }, [publishedFilms]);

  const longVideos = useMemo(() => {
    const uploaded = publishedFilms
      .filter((film) => film.format === "landscape")
      .map((film) => ({
        id: film.id,
        title: film.title,
        image: film.poster,
        duration: film.duration,
        uploaded: true,
      }));
    return [...uploaded, ...PROFILE_LONG_VIDEOS.map((v) => ({ ...v, uploaded: false }))];
  }, [publishedFilms]);

  return (
    <section className="rv-page-mobile !pt-0 !px-0 min-h-full bg-white dark:bg-[var(--bg-elevated)]">
      <input
        ref={coverInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          profile.handleImageUpload(e.target.files?.[0], "cover");
          e.target.value = "";
        }}
      />
      <input
        ref={avatarInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          profile.handleImageUpload(e.target.files?.[0], "avatar");
          e.target.value = "";
        }}
      />

      <AnimatePresence>
        {recentPublishedFilm && (
          <m.div
            key={recentPublishedFilm.id}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: RV_EASE }}
            className="mx-4 mt-3 bg-white dark:bg-[var(--bg-elevated)] rounded-[4px] border border-[#0d7a3e]/30 dark:border-[#10b981]/35 p-3 flex items-center justify-between gap-2.5"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-8 h-8 rounded-full bg-white border border-[#0d7a3e]/25 text-[#0d7a3e] grid place-items-center shrink-0">
                <Icon name="check" size={14} />
              </span>
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1 text-[9.5px] font-bold uppercase tracking-wider text-[#0d7a3e] dark:text-[#34d399]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0d7a3e] dark:bg-[#34d399] animate-pulse" />
                  <span>Live · {recentPublishedFilm.releaseModeLabel}</span>
                </span>
                <p className="text-[12px] font-bold text-[var(--text-primary)] truncate">
                  {recentPublishedFilm.title}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  const removed = undoPublishedFilm(recentPublishedFilm.id);
                  if (removed) {
                    onShareFeedback(`Upload undone for "${removed.title}"`);
                  }
                }}
                className="h-7 px-2.5 rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-strong)] text-[11px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1"
              >
                Undo
              </button>
              <button
                type="button"
                onClick={dismissPublishStatus}
                aria-label="Dismiss status"
                className="w-7 h-7 rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[var(--text-tertiary)] grid place-items-center"
              >
                <Icon name="close" size={12} />
              </button>
            </div>
          </m.div>
        )}
      </AnimatePresence>

      <article className="bg-white dark:bg-[var(--bg-elevated)] border-b border-[var(--border-subtle)] overflow-hidden">
        <div className="relative h-24 w-full overflow-hidden bg-[#141926]">
          <img
            src={profile.coverImage}
            alt="Profile background cover"
            className="w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-[#0d1220]/25" />
          <button
            type="button"
            onClick={() => coverInputRef.current?.click()}
            aria-label="Upload background cover"
            className="absolute top-2.5 right-2.5 h-7 px-2.5 rounded-full bg-white text-[#111116] inline-flex items-center gap-1 text-[10.5px] font-bold shadow-sm"
          >
            <MobileCameraSvg size={11} />
            <span>Cover</span>
          </button>
        </div>

        <div className="px-4 pb-4 space-y-3">
          <div className="flex items-end justify-between gap-3 -mt-10 relative z-10">
            <div className="relative shrink-0">
              <button
                type="button"
                onClick={() => profile.setPhotoSourceOpen(true)}
                aria-label="Open camera or upload profile photo"
                className="w-20 h-20 rounded-full border-[3px] border-white dark:border-[#1a1d2c] bg-[#c81e32] text-white font-bold text-[24px] grid place-items-center shadow-md overflow-hidden"
              >
                {profile.avatarImage ? (
                  <img
                    src={profile.avatarImage}
                    alt={profile.displayName}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span>{profile.initials}</span>
                )}
              </button>
              <span
                aria-label="Verified profile"
                className="pointer-events-none absolute bottom-0 right-0 w-6 h-6 rounded-full bg-white dark:bg-[#1a1d2c] border border-[var(--border-subtle)] text-[#0d7a3e] dark:text-[#34d399] grid place-items-center shadow-xs"
              >
                <Icon name="verified" size={14} />
              </span>
            </div>

            <div className="flex items-center gap-1.5 flex-wrap justify-end">
              {onOpenConnections && (
                <button
                  type="button"
                  onClick={onOpenConnections}
                  className="h-8 px-3 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white text-[11px] font-bold shadow-[0_4px_12px_rgba(200,30,50,0.22)] inline-flex items-center gap-1.5 rv-pressable"
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                  <span>My Network</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => profile.setEditOpen(true)}
                className="h-8 px-3 rounded-full bg-white dark:bg-white/[0.08] border border-[var(--border-strong)] text-[11px] font-bold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(15,23,42,0.06)] inline-flex items-center gap-1.5 rv-pressable"
              >
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 20h9" />
                  <path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z" />
                </svg>
                <span>Edit Profile</span>
              </button>
              <div className="relative group">
                <button
                  type="button"
                  onClick={() => {
                    if (onOpenSettings) {
                      onOpenSettings();
                    } else {
                      profile.setSettingsOpen(true);
                    }
                  }}
                  aria-label="Settings"
                  title="Settings"
                  className="w-8 h-8 rounded-full bg-white dark:bg-white/[0.08] border border-[var(--border-strong)] text-[var(--text-primary)] shadow-[0_1px_2px_rgba(15,23,42,0.06)] grid place-items-center rv-pressable"
                >
                  <Icon name="settings" size={14} />
                </button>
                <span
                  role="tooltip"
                  className="pointer-events-none absolute top-full right-0 mt-1.5 px-2 py-0.5 rounded-[4px] bg-[#111116] dark:bg-white text-white dark:text-[#111116] text-[10px] font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition shadow-sm z-20"
                >
                  Settings
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="space-y-1">
              <span className="inline-block px-2 py-0.5 rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[10.5px] font-medium text-[var(--text-secondary)]">
                {profile.handle}
              </span>
              <div className="flex items-center gap-1.5 flex-wrap">
                <h1 className="text-[18px] font-bold text-[var(--text-primary)]">
                  {profile.displayName}
                </h1>
              </div>
            </div>
            <p className="border-l-2 border-[#c81e32] dark:border-[var(--accent)] pl-2.5 text-[12.5px] font-medium text-[var(--text-secondary)] leading-snug">
              {profile.bio}
            </p>
            <div className="pt-2.5 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-1.5">
              <span className="h-6 px-2.5 rounded-full bg-[#f8fafc] dark:bg-white/[0.05] border border-[var(--border-subtle)] text-[10.5px] font-medium text-[var(--text-primary)] inline-flex items-center gap-1">
                <Icon name="pin" size={10} className="text-[var(--accent)]" />
                <span>{displayedLocation}</span>
              </span>
            </div>
          </div>
        </div>
      </article>

      <div className="bg-white dark:bg-[var(--bg-elevated)] overflow-hidden">
        <div className="grid grid-cols-3 border-b border-[var(--border-subtle)]" role="tablist">
          {PROFILE_TABS.map((tab) => {
            const active = profile.activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => profile.setActiveTab(tab.id)}
                className={`relative py-3 flex items-center justify-center gap-1.5 text-[11.5px] font-bold transition ${
                  active ? "text-[var(--accent)]" : "text-[var(--text-secondary)]"
                }`}
              >
                <ProfileTabIcon
                  id={tab.id}
                  outlineIcon={tab.icon}
                  active={active}
                  size={15}
                />
                <span>{tab.label}</span>
                {active && (
                  <m.span
                    layoutId="profile-mobile-wall-tab"
                    transition={{ duration: 0.22, ease: RV_EASE }}
                    className="absolute inset-x-3 bottom-0 h-[2.5px] rounded-full bg-[#c81e32] dark:bg-[var(--accent)]"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="p-2.5">
          {profile.activeTab === "reels" && (
            <div className="grid grid-cols-3 gap-1.5">
              {shortReels.map((reel) => (
                <article
                  key={reel.id}
                  onClick={onPlayVideo}
                  className="relative aspect-[9/16] rounded-[4px] overflow-hidden bg-black cursor-pointer"
                >
                  <img src={reel.image} alt={reel.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/25" />
                  {reel.uploaded && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        const removed = undoPublishedFilm(reel.id);
                        if (removed) {
                          onShareFeedback(`Upload undone for "${removed.title}"`);
                        }
                      }}
                      className="absolute top-1.5 right-1.5 px-2 py-0.5 rounded-full bg-white text-[#c81e32] text-[9.5px] font-bold shadow-sm"
                    >
                      Undo
                    </button>
                  )}
                  <div className="absolute inset-x-0 bottom-0 px-2 py-1.5 bg-black/60 flex items-center justify-between gap-1">
                    <span className="text-[10px] font-bold text-white truncate">{reel.title}</span>
                  </div>
                </article>
              ))}
            </div>
          )}

          {profile.activeTab === "long" && (
            <div className="space-y-2">
              {longVideos.map((vid) => (
                <article
                  key={vid.id}
                  onClick={onPlayVideo}
                  className="relative aspect-video rounded-[4px] overflow-hidden bg-black cursor-pointer"
                >
                  <img src={vid.image} alt={vid.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/25" />
                  {vid.uploaded && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        const removed = undoPublishedFilm(vid.id);
                        if (removed) {
                          onShareFeedback(`Upload undone for "${removed.title}"`);
                        }
                      }}
                      className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-white text-[#c81e32] text-[9.5px] font-bold shadow-sm"
                    >
                      Undo
                    </button>
                  )}
                  <div className="absolute inset-x-0 bottom-0 px-2.5 py-1.5 bg-black/60 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-white truncate">{vid.title}</span>
                    <span className="text-[10px] font-bold text-white/85 tabular shrink-0">
                      {vid.duration}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}

          {profile.activeTab === "about" && (
            <ProfileAboutSection
              bio={profile.bio}
              displayedLocation={displayedLocation}
              onEditBio={() => profile.setEditOpen(true)}
              onEditLocation={onEditLocation}
              onPlayVideo={onPlayVideo}
            />
          )}
        </div>
      </div>

      <EditProfileModal
        isOpen={profile.editOpen}
        name={profile.displayName}
        handle={profile.handle}
        location={profile.location}
        fallbackLocation={`${locationLabel} · ${radiusKm} km`}
        bio={profile.bio}
        coverImage={profile.coverImage}
        avatarImage={profile.avatarImage}
        initials={profile.initials}
        onChangeCover={() => coverInputRef.current?.click()}
        onChangeAvatar={() => profile.setPhotoSourceOpen(true)}
        onSave={profile.saveProfileDetails}
        onClose={() => profile.setEditOpen(false)}
      />

      <PhotoSourceModal
        isOpen={profile.photoSourceOpen}
        avatarImage={profile.avatarImage}
        initials={profile.initials}
        onPickFile={() => avatarInputRef.current?.click()}
        onCaptureDataUrl={(dataUrl) => profile.openCropperWithSrc("avatar", dataUrl)}
        onRemovePhoto={profile.removeAvatarImage}
        onClose={() => profile.setPhotoSourceOpen(false)}
      />

      <ImageCropModal
        isOpen={Boolean(profile.cropDraft)}
        mode={profile.cropDraft?.mode ?? "cover"}
        src={profile.cropDraft?.src ?? ""}
        onApply={profile.applyCroppedImage}
        onClose={profile.closeCropper}
      />

      <ProfileSettingsModal
        isOpen={profile.settingsOpen}
        locationLabel={displayedLocation}
        onEditProfile={() => profile.setEditOpen(true)}
        onEditLocation={onEditLocation}
        onChangePhoto={() => profile.setPhotoSourceOpen(true)}
        onChangeCover={() => coverInputRef.current?.click()}
        onFeedback={onShareFeedback}
        onClose={() => profile.setSettingsOpen(false)}
      />
    </section>
  );
}
