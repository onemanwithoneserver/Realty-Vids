import { useMemo, useRef } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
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
  AnimatedCounter,
  MagneticButton,
  ProfileMediaSkeleton,
  TiltCard,
} from "./10-motion-primitives";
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
  const reduceMotion = useReducedMotion();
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
            className="mx-4 mt-3 bg-white dark:bg-[#1a1f30] rounded-[8px] border border-[#0d7a3e]/30 dark:border-[#10b981]/35 p-3 flex items-center justify-between gap-2.5"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-8 h-8 rounded-full bg-white dark:bg-[#141724] border border-[#0d7a3e]/25 text-[#0d7a3e] dark:text-[#34d399] grid place-items-center shrink-0">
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
        <div
          aria-hidden="true"
          style={{
            background:
              "linear-gradient(90deg, #c81e32 0%, #e11d48 50%, rgba(200,30,50,0.2) 100%)",
          }}
          className="h-[2px] w-full"
        />

        <div className="relative h-28 w-full overflow-hidden bg-[#111522]">
          <img
            src={profile.coverImage}
            alt="Profile background cover"
            className="w-full h-full object-cover opacity-92"
          />
          <div
            aria-hidden="true"
            style={{
              background:
                "linear-gradient(180deg, rgba(11,15,25,0.08) 0%, rgba(11,15,25,0.52) 100%)",
            }}
            className="absolute inset-0"
          />
          <button
            type="button"
            onClick={() => coverInputRef.current?.click()}
            aria-label="Upload background cover"
            className="absolute top-2.5 right-2.5 h-7 px-2.5 rounded-full bg-white/90 dark:bg-[#141724]/85 backdrop-blur-md border border-white/60 dark:border-white/15 text-[#111116] dark:text-white inline-flex items-center gap-1 text-[10.5px] font-bold shadow-sm"
          >
            <MobileCameraSvg size={11} />
            <span>Cover</span>
          </button>
        </div>

        <div className="px-4 pb-4 space-y-3.5">
          <div className="flex items-end justify-between gap-2.5 -mt-10 relative z-10">
            <div className="relative shrink-0">
              <button
                type="button"
                onClick={() => profile.setPhotoSourceOpen(true)}
                aria-label="Open camera or upload profile photo"
                className="w-20 h-20 rounded-full border-[3px] border-white dark:border-[#141724] ring-1 ring-black/10 dark:ring-white/15 bg-[#c81e32] text-white font-bold text-[24px] grid place-items-center shadow-[0_10px_24px_-6px_rgba(15,23,42,0.3)] overflow-hidden"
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
                className="pointer-events-none absolute bottom-0 right-0 w-6 h-6 rounded-full bg-white dark:bg-[#1a1f30] border border-[var(--border-subtle)] text-[#0d7a3e] dark:text-[#34d399] grid place-items-center shadow-xs"
              >
                <Icon name="verified" size={14} />
              </span>
            </div>

            <div className="flex items-center gap-1.5 flex-wrap justify-end">
              {onOpenConnections && (
                <MagneticButton
                  onClick={onOpenConnections}
                  className="h-8 px-3 rounded-full bg-[#c81e32] text-white text-[11px] font-bold shadow-[0_6px_14px_-3px_rgba(200,30,50,0.36)] inline-flex items-center gap-1.5"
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
                </MagneticButton>
              )}

              <MagneticButton
                onClick={() => profile.setEditOpen(true)}
                className="h-8 px-3 rounded-full bg-white dark:bg-white/[0.08] border border-[var(--border-strong)] text-[11px] font-bold text-[var(--text-primary)] shadow-[0_1px_4px_rgba(15,23,42,0.06)] inline-flex items-center gap-1.5"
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
              </MagneticButton>

              <div className="relative group">
                <MagneticButton
                  onClick={() => {
                    if (onOpenSettings) {
                      onOpenSettings();
                    } else {
                      profile.setSettingsOpen(true);
                    }
                  }}
                  ariaLabel="Settings"
                  title="Settings"
                  className="w-8 h-8 rounded-full bg-white dark:bg-white/[0.08] border border-[var(--border-strong)] text-[var(--text-primary)] shadow-[0_1px_4px_rgba(15,23,42,0.06)] grid place-items-center"
                >
                  <Icon name="settings" size={14} />
                </MagneticButton>
                <span
                  role="tooltip"
                  className="pointer-events-none absolute top-full right-0 mt-1.5 px-2 py-0.5 rounded-[4px] bg-[#111116] dark:bg-white text-white dark:text-[#111116] text-[10px] font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition shadow-sm z-20"
                >
                  Settings
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="space-y-1">
              <span className="inline-block px-2 py-0.5 rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[10.5px] font-medium text-[var(--text-secondary)]">
                {profile.handle}
              </span>
              <h1 className="text-[20px] font-bold tracking-[-0.025em] text-[var(--text-primary)] leading-tight">
                {profile.displayName}
              </h1>
            </div>

            <p className="border-l-2 border-[#c81e32] dark:border-[var(--accent)] pl-3 text-[12.5px] font-medium text-[var(--text-secondary)] leading-relaxed">
              {profile.bio}
            </p>

            <div className="pt-2.5 border-t border-[var(--border-subtle)] space-y-2.5">
              <button
                type="button"
                onClick={onEditLocation}
                className="h-7 px-2.5 rounded-full bg-[#f8fafc] dark:bg-white/[0.05] border border-[var(--border-subtle)] text-[11px] font-medium text-[var(--text-primary)] inline-flex items-center gap-1"
              >
                <Icon name="pin" size={11} className="text-[var(--accent)]" />
                <span>{displayedLocation}</span>
              </button>

              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => profile.setActiveTab("reels")}
                  className="p-2 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] text-center"
                >
                  <AnimatedCounter
                    value={shortReels.length}
                    className="block text-[14px] font-bold text-[var(--text-primary)]"
                  />
                  <span className="block text-[10px] font-medium text-[var(--text-secondary)]">
                    Short Reels
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => profile.setActiveTab("long")}
                  className="p-2 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] text-center"
                >
                  <AnimatedCounter
                    value={longVideos.length}
                    className="block text-[14px] font-bold text-[var(--text-primary)]"
                  />
                  <span className="block text-[10px] font-medium text-[var(--text-secondary)]">
                    Video Tours
                  </span>
                </button>
                <button
                  type="button"
                  onClick={onOpenConnections}
                  className="p-2 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] text-center"
                >
                  <AnimatedCounter
                    value={profile.networkCount}
                    className="block text-[14px] font-bold text-[var(--accent)]"
                  />
                  <span className="block text-[10px] font-medium text-[var(--text-secondary)]">
                    Network
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </article>

      <div className="bg-white dark:bg-[var(--bg-elevated)] overflow-hidden">
        <div
          className="grid grid-cols-3 border-b border-[var(--border-subtle)] bg-[#f8fafc]/40 dark:bg-white/[0.02]"
          role="tablist"
        >
          {PROFILE_TABS.map((tab) => {
            const active = profile.activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => profile.setActiveTab(tab.id)}
                className={`relative py-3.5 flex items-center justify-center gap-1.5 text-[11.5px] font-bold transition ${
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

        <div className="p-3">
          <AnimatePresence mode="wait">
            {profile.tabLoading && (profile.activeTab === "reels" || profile.activeTab === "long") ? (
              <m.div
                key={`mobile-skeleton-${profile.activeTab}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.14 }}
              >
                <ProfileMediaSkeleton variant={profile.activeTab} />
              </m.div>
            ) : (
              <m.div
                key={`mobile-${profile.activeTab}`}
                initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: RV_EASE }}
              >
                {profile.activeTab === "reels" && (
                  <div className="grid grid-cols-3 gap-2">
                    {shortReels.map((reel) => (
                      <TiltCard
                        key={reel.id}
                        onClick={onPlayVideo}
                        className="relative aspect-[9/16] rounded-[8px] overflow-hidden bg-[#0e111a] border border-black/10 dark:border-white/10 cursor-pointer"
                      >
                        <img
                          src={reel.image}
                          alt={reel.title}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                        <div
                          aria-hidden="true"
                          style={{
                            background:
                              "linear-gradient(180deg, rgba(0,0,0,0.06) 0%, rgba(0,0,0,0.75) 100%)",
                          }}
                          className="absolute inset-0"
                        />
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
                        <div className="absolute inset-x-0 bottom-0 px-2 py-1.5 flex items-center justify-between gap-1">
                          <span className="text-[10px] font-bold text-white truncate">
                            {reel.title}
                          </span>
                        </div>
                      </TiltCard>
                    ))}
                  </div>
                )}

                {profile.activeTab === "long" && (
                  <div className="space-y-2.5">
                    {longVideos.map((vid) => (
                      <TiltCard
                        key={vid.id}
                        onClick={onPlayVideo}
                        className="relative aspect-video rounded-[8px] overflow-hidden bg-[#0e111a] border border-black/10 dark:border-white/10 cursor-pointer"
                      >
                        <img
                          src={vid.image}
                          alt={vid.title}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                        <div
                          aria-hidden="true"
                          style={{
                            background:
                              "linear-gradient(180deg, rgba(0,0,0,0.06) 0%, rgba(0,0,0,0.78) 100%)",
                          }}
                          className="absolute inset-0"
                        />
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
                        <div className="absolute inset-x-0 bottom-0 px-3 py-2 flex items-center justify-between gap-2">
                          <span className="text-[11.5px] font-bold text-white truncate">
                            {vid.title}
                          </span>
                          <span className="px-1.5 py-0.5 rounded-[4px] bg-black/50 text-[10px] font-bold text-white/90 tabular shrink-0">
                            {vid.duration}
                          </span>
                        </div>
                      </TiltCard>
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
                    onFeedback={onShareFeedback}
                  />
                )}
              </m.div>
            )}
          </AnimatePresence>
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
