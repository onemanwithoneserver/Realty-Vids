import { useMemo, useRef } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import {
  dismissPublishStatus,
  undoPublishedFilm,
  useUploadStore,
} from "../../lib/upload-store";
import { useViewport } from "../../lib/viewport";
import { DetailHeader, Icon, PlayButton, RV_EASE } from "../../components/common";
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

export function DesktopProfile({
  onBack,
  onEditLocation,
  onOpenConnections,
  onOpenSettings,
  onPlayVideo,
}: ProfilePageProps) {
  const reduceMotion = useReducedMotion();
  const { locationLabel, radiusKm, onShareFeedback } = useViewport();
  const { publishedFilms, recentPublishedId } = useUploadStore();
  const profile = useInstagramProfile(onShareFeedback);
  const displayedLocation = profile.location || `${locationLabel}, India · ${radiusKm} km`;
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
    <section className="rv-page">
      <m.div
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.34, ease: RV_EASE }}
        className="max-w-[960px] mx-auto space-y-6"
      >
        <DetailHeader label="PROFILE" onBack={onBack} />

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
              initial={{ opacity: 0, y: -10, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.99 }}
              transition={{ duration: 0.24, ease: RV_EASE }}
              className="bg-white/95 dark:bg-[#141724]/92 backdrop-blur-xl rounded-[8px] border border-[#0d7a3e]/30 dark:border-[#10b981]/35 shadow-[0_8px_24px_-12px_rgba(13,122,62,0.22)] px-4 py-3.5 flex flex-wrap items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-9 h-9 rounded-full bg-white dark:bg-[#1a1f30] border border-[#0d7a3e]/25 shadow-[0_2px_8px_rgba(13,122,62,0.12)] text-[#0d7a3e] dark:text-[#34d399] grid place-items-center shrink-0">
                  <Icon name="check" size={16} />
                </span>
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#0d7a3e] dark:text-[#34d399]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0d7a3e] dark:bg-[#34d399] animate-pulse" />
                    <span>Uploaded · {recentPublishedFilm.releaseModeLabel}</span>
                  </span>
                  <p className="text-[13px] font-bold text-[var(--text-primary)] truncate">
                    {recentPublishedFilm.title} is live on your profile
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    const removed = undoPublishedFilm(recentPublishedFilm.id);
                    if (removed) {
                      onShareFeedback(`Upload undone for "${removed.title}"`);
                    }
                  }}
                  className="h-8 px-3.5 rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-strong)] hover:border-[var(--accent-border)] text-[12px] font-bold text-[var(--text-primary)] hover:text-[var(--accent)] inline-flex items-center gap-1.5 cursor-pointer transition rv-pressable"
                >
                  <span>Undo Upload</span>
                </button>
                <button
                  type="button"
                  onClick={dismissPublishStatus}
                  aria-label="Dismiss upload status"
                  className="w-8 h-8 rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[var(--text-tertiary)] hover:text-[var(--text-primary)] grid place-items-center cursor-pointer transition"
                >
                  <Icon name="close" size={13} />
                </button>
              </div>
            </m.div>
          )}
        </AnimatePresence>

        <article className="relative bg-white/95 dark:bg-[#141724]/92 backdrop-blur-xl rounded-[8px] border border-[var(--border-subtle)] shadow-[0_1px_2px_rgba(15,23,42,0.04),0_20px_50px_-24px_rgba(15,23,42,0.18)] ring-1 ring-inset ring-white/70 dark:ring-white/[0.05] overflow-hidden">
          <div
            aria-hidden="true"
            style={{
              background:
                "linear-gradient(90deg, #c81e32 0%, #e11d48 45%, rgba(200,30,50,0.2) 100%)",
            }}
            className="h-[2px] w-full"
          />

          <div className="group/cover relative h-40 lg:h-48 w-full overflow-hidden bg-[#111522]">
            <img
              src={profile.coverImage}
              alt="Profile background cover"
              className="w-full h-full object-cover opacity-92 transition-transform duration-700 ease-out group-hover/cover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              style={{
                background:
                  "linear-gradient(180deg, rgba(11,15,25,0.08) 0%, rgba(11,15,25,0.28) 55%, rgba(11,15,25,0.62) 100%)",
              }}
              className="absolute inset-0"
            />
            <div className="absolute top-3.5 right-4 flex items-center gap-2">
              <MagneticButton
                onClick={() => coverInputRef.current?.click()}
                ariaLabel="Upload background cover"
                title="Upload background cover"
                strength={0.18}
                className="h-8 px-3.5 rounded-full bg-white/90 dark:bg-[#141724]/85 backdrop-blur-md border border-white/60 dark:border-white/15 text-[#111116] dark:text-white hover:text-[#c81e32] dark:hover:text-[#ff7a85] shadow-[0_6px_18px_rgba(15,23,42,0.18)] inline-flex items-center gap-1.5 text-[11.5px] font-bold cursor-pointer transition"
              >
                <CameraSvg size={13} />
                <span>Cover</span>
              </MagneticButton>
            </div>
          </div>

          <div className="px-6 lg:px-7 pb-6">
            <div className="flex flex-wrap items-end justify-between gap-4 -mt-14 lg:-mt-16 relative z-10">
              <div className="relative shrink-0">
                <m.button
                  type="button"
                  whileHover={reduceMotion ? undefined : { scale: 1.03 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                  transition={{ duration: 0.2, ease: RV_EASE }}
                  onClick={() => profile.setPhotoSourceOpen(true)}
                  aria-label="Open camera or upload profile photo"
                  title="Open camera or upload profile photo"
                  className="group relative w-28 h-28 lg:w-32 lg:h-32 rounded-full border-4 border-white dark:border-[#141724] ring-1 ring-black/10 dark:ring-white/15 bg-[#c81e32] text-white font-bold text-[34px] grid place-items-center shadow-[0_14px_34px_-8px_rgba(15,23,42,0.32)] overflow-hidden cursor-pointer select-none"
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
                  <span className="absolute inset-0 bg-black/45 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition duration-200 grid place-items-center text-white">
                    <CameraSvg size={20} />
                  </span>
                </m.button>
                <span
                  aria-label="Verified profile"
                  title="Verified profile"
                  className="pointer-events-none absolute bottom-1 right-1 w-8 h-8 rounded-full bg-white dark:bg-[#1a1f30] border border-[var(--border-subtle)] text-[#0d7a3e] dark:text-[#34d399] shadow-[0_4px_12px_rgba(13,122,62,0.22)] grid place-items-center"
                >
                  <Icon name="verified" size={18} />
                </span>
              </div>

              <div className="flex items-center gap-2 flex-wrap pt-2">
                {onOpenConnections && (
                  <MagneticButton
                    onClick={onOpenConnections}
                    className="h-9 px-4 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white text-[12.5px] font-bold shadow-[0_8px_22px_-4px_rgba(200,30,50,0.38)] inline-flex items-center gap-1.5 cursor-pointer transition"
                  >
                    <svg
                      width="14"
                      height="14"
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
                  className="h-9 px-4 rounded-full bg-white dark:bg-white/[0.08] border border-[var(--border-strong)] hover:border-[#c81e32]/45 dark:hover:border-[var(--accent-border)] text-[12.5px] font-bold text-[var(--text-primary)] hover:text-[var(--accent)] shadow-[0_2px_8px_rgba(15,23,42,0.06)] inline-flex items-center gap-1.5 cursor-pointer transition"
                >
                  <svg
                    width="14"
                    height="14"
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
                    strength={0.28}
                    className="w-9 h-9 rounded-full bg-white dark:bg-white/[0.08] border border-[var(--border-strong)] hover:border-[#c81e32]/45 dark:hover:border-[var(--accent-border)] text-[var(--text-primary)] hover:text-[var(--accent)] shadow-[0_2px_8px_rgba(15,23,42,0.06)] grid place-items-center cursor-pointer transition"
                  >
                    <Icon
                      name="settings"
                      size={16}
                      className="transition-transform duration-300 group-hover:rotate-45"
                    />
                  </MagneticButton>
                  <span
                    role="tooltip"
                    className="pointer-events-none absolute top-full left-1/2 -translate-x-1/2 mt-1.5 px-2.5 py-1 rounded-[4px] bg-[#111116] dark:bg-white text-white dark:text-[#111116] text-[11px] font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition shadow-sm z-20"
                  >
                    Settings
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              <div className="space-y-1.5">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[11.5px] font-medium text-[var(--text-secondary)]">
                  {profile.handle}
                </span>
                <h1 className="text-[26px] lg:text-[28px] font-bold tracking-[-0.03em] text-[var(--text-primary)] leading-tight">
                  {profile.displayName}
                </h1>
              </div>

              <p className="border-l-2 border-[#c81e32] dark:border-[var(--accent)] pl-4 py-0.5 text-[14px] font-medium text-[var(--text-secondary)] leading-relaxed">
                {profile.bio}
              </p>

              <div className="pt-4 mt-1 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={onEditLocation}
                  className="group h-8 px-3.5 rounded-full bg-[#f8fafc] dark:bg-white/[0.05] border border-[var(--border-subtle)] hover:border-[var(--accent-border)] text-[12px] font-medium text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer transition"
                >
                  <Icon name="pin" size={12} className="text-[var(--accent)] shrink-0" />
                  <span>{displayedLocation}</span>
                  <Icon
                    name="chevron"
                    size={12}
                    className="text-[var(--text-tertiary)] group-hover:text-[var(--accent)] transition-transform group-hover:translate-x-0.5"
                  />
                </button>

                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={() => profile.setActiveTab("reels")}
                    className="h-8 px-3 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] inline-flex items-center gap-1.5 text-[11.5px] cursor-pointer transition"
                  >
                    <AnimatedCounter
                      value={shortReels.length}
                      className="font-bold text-[var(--text-primary)]"
                    />
                    <span className="font-medium text-[var(--text-secondary)]">Short Reels</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => profile.setActiveTab("long")}
                    className="h-8 px-3 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] inline-flex items-center gap-1.5 text-[11.5px] cursor-pointer transition"
                  >
                    <AnimatedCounter
                      value={longVideos.length}
                      className="font-bold text-[var(--text-primary)]"
                    />
                    <span className="font-medium text-[var(--text-secondary)]">Video Tours</span>
                  </button>

                  {onOpenConnections && (
                    <button
                      type="button"
                      onClick={onOpenConnections}
                      className="h-8 px-3 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] hover:border-[var(--accent-border)] inline-flex items-center gap-1.5 text-[11.5px] cursor-pointer transition"
                    >
                      <AnimatedCounter
                        value={profile.networkCount}
                        className="font-bold text-[var(--accent)]"
                      />
                      <span className="font-medium text-[var(--text-secondary)]">Network</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </article>

        <div className="bg-white/95 dark:bg-[#141724]/92 backdrop-blur-xl rounded-[8px] border border-[var(--border-subtle)] shadow-[0_1px_2px_rgba(15,23,42,0.04),0_18px_44px_-24px_rgba(15,23,42,0.14)] ring-1 ring-inset ring-white/60 dark:ring-white/[0.05] overflow-hidden">
          <div
            className="px-6 border-b border-[var(--border-subtle)] bg-[#f8fafc]/60 dark:bg-white/[0.02] flex items-center justify-center gap-10 sm:gap-14 overflow-x-auto no-scrollbar"
            role="tablist"
            aria-label="Profile media and info"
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
                  className={`relative px-3.5 py-4 inline-flex items-center justify-center gap-2 text-[13px] font-bold transition shrink-0 cursor-pointer bg-transparent border-0 ${
                    active
                      ? "text-[var(--accent)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <ProfileTabIcon
                    id={tab.id}
                    outlineIcon={tab.icon}
                    active={active}
                    size={17}
                  />
                  <span>{tab.label}</span>
                  {active && (
                    <m.span
                      layoutId="profile-desktop-wall-tab"
                      transition={{ duration: 0.24, ease: RV_EASE }}
                      className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-[#c81e32] dark:bg-[var(--accent)] shadow-[0_0_10px_rgba(200,30,50,0.45)]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="p-5">
            <AnimatePresence mode="wait">
              {profile.tabLoading && (profile.activeTab === "reels" || profile.activeTab === "long") ? (
                <m.div
                  key={`skeleton-${profile.activeTab}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.14 }}
                >
                  <ProfileMediaSkeleton variant={profile.activeTab} />
                </m.div>
              ) : (
                <m.div
                  key={profile.activeTab}
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: RV_EASE }}
                >
                  {profile.activeTab === "reels" && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                      {shortReels.map((reel) => (
                        <TiltCard
                          key={reel.id}
                          onClick={onPlayVideo}
                          className="group relative aspect-[9/16] rounded-[8px] overflow-hidden bg-[#0e111a] border border-black/10 dark:border-white/10 shadow-[0_6px_20px_-10px_rgba(15,23,42,0.35)] hover:shadow-[0_18px_36px_-14px_rgba(15,23,42,0.48)] cursor-pointer transition-shadow duration-300"
                        >
                          <img
                            src={reel.image}
                            alt={reel.title}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                          />
                          <div
                            aria-hidden="true"
                            style={{
                              background:
                                "linear-gradient(180deg, rgba(0,0,0,0.06) 0%, rgba(0,0,0,0.18) 52%, rgba(0,0,0,0.78) 100%)",
                            }}
                            className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-95"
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
                              className="absolute top-2.5 right-2.5 z-20 px-2.5 py-0.5 rounded-full bg-white/95 backdrop-blur-md text-[#c81e32] text-[10px] font-bold shadow-sm cursor-pointer"
                            >
                              Undo
                            </button>
                          )}

                          <span className="absolute inset-0 grid place-items-center pointer-events-none opacity-80 group-hover:opacity-100 group-hover:scale-105 transition duration-200">
                            <PlayButton small />
                          </span>

                          <div className="absolute inset-x-0 bottom-0 px-3 py-2.5 flex items-center justify-between gap-2">
                            <strong className="text-[12px] font-bold text-white truncate">
                              {reel.title}
                            </strong>
                            <span className="px-1.5 py-0.5 rounded-[4px] bg-black/50 backdrop-blur-sm text-[10px] font-bold text-white/90 tabular shrink-0">
                              {reel.duration}
                            </span>
                          </div>
                        </TiltCard>
                      ))}
                    </div>
                  )}

                  {profile.activeTab === "long" && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
                      {longVideos.map((vid) => (
                        <TiltCard
                          key={vid.id}
                          onClick={onPlayVideo}
                          className="group relative aspect-video rounded-[8px] overflow-hidden bg-[#0e111a] border border-black/10 dark:border-white/10 shadow-[0_6px_20px_-10px_rgba(15,23,42,0.32)] hover:shadow-[0_18px_36px_-14px_rgba(15,23,42,0.45)] cursor-pointer transition-shadow duration-300"
                        >
                          <img
                            src={vid.image}
                            alt={vid.title}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                          />
                          <div
                            aria-hidden="true"
                            style={{
                              background:
                                "linear-gradient(180deg, rgba(0,0,0,0.06) 0%, rgba(0,0,0,0.2) 55%, rgba(0,0,0,0.8) 100%)",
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
                              className="absolute top-2.5 right-2.5 z-20 px-2.5 py-0.5 rounded-full bg-white/95 backdrop-blur-md text-[#c81e32] text-[10px] font-bold shadow-sm cursor-pointer"
                            >
                              Undo
                            </button>
                          )}

                          <span className="absolute inset-0 grid place-items-center pointer-events-none opacity-80 group-hover:opacity-100 group-hover:scale-105 transition duration-200">
                            <PlayButton small />
                          </span>

                          <div className="absolute inset-x-0 bottom-0 px-3 py-2.5 flex items-center justify-between gap-2">
                            <strong className="text-[12px] font-bold text-white truncate">
                              {vid.title}
                            </strong>
                            <span className="px-1.5 py-0.5 rounded-[4px] bg-black/50 backdrop-blur-sm text-[10px] font-bold text-white/90 tabular shrink-0">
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
      </m.div>

      <EditProfileModal
        isOpen={profile.editOpen}
        name={profile.displayName}
        handle={profile.handle}
        location={profile.location}
        fallbackLocation={`${locationLabel}, India · ${radiusKm} km`}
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
