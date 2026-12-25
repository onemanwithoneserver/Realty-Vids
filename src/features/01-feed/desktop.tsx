import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { useViewport } from "../../lib/viewport";
import { useUploadStore, type ActiveUploadJob } from "../../lib/upload-store";
import {
  Icon,
  PerimeterRedProgress,
  PlayButton,
  RV_EASE,
  RV_SPRING,
  useBriefSkeleton,
} from "../../components/common";
import {
  deleteFeedTab,
  formatVideoClock,
  LINKEDIN_VIDEO_POSTS,
  loadFeedTabs,
  mapPublishedFilmsToFeedPosts,
  useInfiniteFeedPosts,
  useInlinePostPlayer,
  useLikedPosts,
  type CreatorLogoKind,
  type FeedProps,
  type LinkedInVideoPost,
} from "./data";

function CompanyLogoMark({ logo, size }: { logo: CreatorLogoKind; size: number }) {
  switch (logo) {
    case "prime":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 20V8L10 5V20" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M13 20V4L20 7.5V20" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M2.5 20H21.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M7 10V11.5M7 14.5V16M16.5 9.5V11M16.5 14V15.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "verification":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3L19.5 6.2V11.6C19.5 16.4 16.3 20.1 12 21.5C7.7 20.1 4.5 16.4 4.5 11.6V6.2L12 3Z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M8.8 12.2L11 14.4L15.4 9.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "ardete":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 19.5V11.5C5 7.6 8.1 4.5 12 4.5C15.9 4.5 19 7.6 19 11.5V19.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M8.5 19.5V12C8.5 10.1 10.1 8.5 12 8.5C13.9 8.5 15.5 10.1 15.5 12V19.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M3.5 19.5H20.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
    case "coastal":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4.5 12.5L12 5.5L19.5 12.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M7.5 10.5V15.5H16.5V10.5" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M3.5 18.5C5.5 17.3 7.5 17.3 9.5 18.5C11.5 19.7 13.5 19.7 15.5 18.5C17.2 17.5 18.9 17.4 20.5 18.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "atlas":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" />
          <ellipse cx="12" cy="12" rx="3.8" ry="8" stroke="currentColor" strokeWidth="1.7" />
          <path d="M4.5 12H19.5" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
    case "realtyvids":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="4.5" width="16" height="15" rx="3.5" stroke="currentColor" strokeWidth="1.9" />
          <path d="M10 9.2L15.6 12L10 14.8V9.2Z" fill="currentColor" />
        </svg>
      );
  }
}

function CreatorAvatar({
  post,
  size = "md",
  onDark = false,
}: {
  post: LinkedInVideoPost;
  size?: "sm" | "md";
  onDark?: boolean;
}) {
  const dim = size === "sm" ? "w-8 h-8 text-[12px]" : "w-9 h-9 text-[13px]";
  const logoSize = size === "sm" ? 16 : 18;
  const ringClass = onDark ? "ring-1 ring-white/40" : "ring-1 ring-black/10 dark:ring-white/15";

  if (post.avatarImage) {
    return (
      <span
        style={{ backgroundColor: post.avatarTone }}
        className={`${dim} rounded-full overflow-hidden shrink-0 ${ringClass} shadow-xs`}
      >
        <img
          src={post.avatarImage}
          alt={post.creator}
          loading="lazy"
          className="w-full h-full object-cover object-top"
        />
      </span>
    );
  }

  if (post.avatarLogo) {
    return (
      <span
        style={{ backgroundColor: post.avatarTone }}
        className={`${dim} rounded-full text-white grid place-items-center shrink-0 ${ringClass} shadow-xs`}
      >
        <CompanyLogoMark logo={post.avatarLogo} size={logoSize} />
      </span>
    );
  }

  return (
    <span
      style={{ backgroundColor: post.avatarTone }}
      className={`${dim} rounded-full text-white font-bold grid place-items-center shrink-0 ${ringClass} shadow-xs`}
    >
      {post.creatorInitials}
    </span>
  );
}

export function FeedPostCard({
  post,
  isPlaying,
  onStartPlay,
  onStopPlay,
  liked: likedProp,
  onToggleLike,
  saved,
  toggle,
  onProject,
  onOpenProfile,
  compact = false,
}: {
  post: LinkedInVideoPost;
  isPlaying: boolean;
  onStartPlay: () => void;
  onStopPlay: () => void;
  liked?: boolean;
  onToggleLike?: () => void;
  saved: Set<string>;
  toggle: (id: string) => void;
  onVideo: FeedProps["onVideo"];
  onProject: () => void;
  onOpenProfile?: () => void;
  compact?: boolean;
}) {
  const { onShareFeedback } = useViewport();
  const [localLiked, setLocalLiked] = useState(false);
  const liked = likedProp ?? localLiked;
  const toggleLike = onToggleLike ?? (() => setLocalLiked((v) => !v));
  const [menuOpen, setMenuOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const isSaved = saved.has(post.id);
  const isShort = post.format === "portrait";
  const horizontalMobileOverlay = compact && !isShort;
  const player = useInlinePostPlayer(isPlaying, post.id);

  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const btnSize = compact ? "w-7 h-7" : "w-8 h-8";
  const iconSize = compact ? 13 : 15;
  const actionGlassClass =
    "bg-black/50 hover:bg-black/75 backdrop-blur-xl border border-white/25 text-white shadow-[0_6px_16px_rgba(0,0,0,0.38)]";
  const labelClass =
    "text-[9px] font-bold text-white/95 leading-none drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]";

  if (dismissed) {
    return (
      <div className="ios-card w-full p-4 rounded-[4px] border border-[var(--border-subtle)] flex items-center justify-between gap-3 text-[12px] text-[var(--text-secondary)] transition-all">
        <span>Post marked as not interested and hidden.</span>
        <button
          type="button"
          onClick={() => setDismissed(false)}
          className="text-[var(--accent)] font-bold hover:underline cursor-pointer"
        >
          Undo
        </button>
      </div>
    );
  }

  return (
    <article
      className={`group relative ios-card w-full transition-[box-shadow,border-color] duration-200 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-md),var(--glass-inner-glow)] ${
        menuOpen ? "z-30" : "z-[1]"
      }`}
    >
      <div
        className={`${
          compact ? "px-3 py-1.5" : "px-3.5 py-2"
        } flex items-center justify-between gap-2.5`}
      >
        <button
          type="button"
          onClick={onOpenProfile}
          className="group/creator flex items-center gap-2.5 min-w-0 text-left bg-transparent border-0 p-0 cursor-pointer"
        >
          <CreatorAvatar post={post} size={compact ? "sm" : "md"} />
          <div className="min-w-0 leading-tight">
            <div
              className={`flex items-center gap-1.5 flex-wrap ${
                compact ? "text-[12px]" : "text-[13px]"
              }`}
            >
              <strong className="font-bold text-[var(--text-primary)] group-hover/creator:text-[var(--accent)] truncate transition-colors">
                {post.creator}
              </strong>
              {post.verified && (
                <Icon
                  name="verified"
                  size={compact ? 12 : 13}
                  className="text-[#0d7a3e] dark:text-[#34d399] shrink-0"
                />
              )}
              <span className="text-[var(--text-tertiary)] font-normal">{post.actionLabel}</span>
            </div>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="text-[10px] text-[var(--text-tertiary)]">{post.postedAgo}</span>
              {post.isUserUpload && (
                <span className="px-1.5 py-0.5 rounded-full bg-[#c81e32]/12 border border-[#c81e32]/30 text-[#c81e32] dark:text-[#ff7a85] text-[9px] font-bold uppercase tracking-wider">
                  Your Film · {post.topic}
                </span>
              )}
            </div>
          </div>
        </button>

        <div className="relative shrink-0" ref={menuRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="More actions"
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            className={`w-7 h-7 rounded-full grid place-items-center border-0 transition rv-pressable cursor-pointer ${
              menuOpen
                ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                : "bg-transparent hover:bg-[var(--bg-chip)] text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
            }`}
          >
            <Icon name="moreVert" size={16} />
          </button>

          <AnimatePresence>
            {menuOpen && (
              <m.div
                ref={menuRef}
                role="menu"
                aria-label="Post actions"
                initial={{ opacity: 0, y: -6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.96 }}
                transition={{ duration: 0.16, ease: RV_EASE }}
                className="absolute right-0 top-[calc(100%+6px)] w-48 p-1.5 rounded-[4px] ios-glass-heavy border border-[var(--border-strong)] shadow-[var(--shadow-lg)] z-40 space-y-0.5"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    onStartPlay();
                  }}
                  className="w-full h-8 px-2.5 rounded-[4px] flex items-center gap-2 text-left text-[12px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-glass-tile)] border-0 transition cursor-pointer"
                >
                  <Icon
                    name="expandFull"
                    size={14}
                    className="text-[var(--text-secondary)] shrink-0"
                  />
                  <span>Open Full Player</span>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    setDismissed(true);
                    onShareFeedback("Marked as not interested");
                  }}
                  className="w-full h-8 px-2.5 rounded-[4px] flex items-center gap-2 text-left text-[12px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-glass-tile)] border-0 transition cursor-pointer"
                >
                  <Icon name="close" size={14} className="text-[var(--text-secondary)] shrink-0" />
                  <span>Not Interested</span>
                </button>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="w-full">
        <div
          className={`relative w-full bg-black overflow-hidden border-y border-[var(--border-subtle)] ${
            isShort
              ? compact
                ? "aspect-[4/4.5] max-h-[420px]"
                : "aspect-[4/4.5] max-h-[480px]"
              : "aspect-video"
          }`}
        >
          {isPlaying ? (
            <div className="relative w-full h-full">
              <video
                key={post.id}
                ref={player.videoRef}
                src={post.videoSrc}
                poster={post.poster}
                autoPlay
                playsInline
                onClick={player.togglePlayPause}
                onTimeUpdate={player.onTimeUpdate}
                onPause={() => player.onPlayStateChange(true)}
                onPlay={() => player.onPlayStateChange(false)}
                className="w-full h-full object-cover cursor-pointer"
              />

              <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 z-10">
                <button
                  type="button"
                  onClick={onStartPlay}
                  aria-label="Expand player"
                  title="Expand to slider"
                  className="w-8 h-8 rounded-[4px] bg-black/60 hover:bg-black/85 backdrop-blur-xl border border-white/25 text-white grid place-items-center cursor-pointer transition"
                >
                  <Icon name="expandFull" size={15} />
                </button>
                <button
                  type="button"
                  onClick={onStopPlay}
                  aria-label="Close video playback"
                  title="Stop video"
                  className="w-8 h-8 rounded-[4px] bg-black/60 hover:bg-black/85 backdrop-blur-xl border border-white/25 text-white grid place-items-center cursor-pointer transition"
                >
                  <Icon name="close" size={15} />
                </button>
              </div>

              {player.paused && (
                <button
                  type="button"
                  onClick={player.togglePlayPause}
                  aria-label="Resume playback"
                  className="absolute inset-0 m-auto w-13 h-13 rounded-full bg-black/55 backdrop-blur-xl border border-white/35 text-white grid place-items-center cursor-pointer"
                >
                  <Icon name="playTriangle" size={28} />
                </button>
              )}

              <div className="absolute inset-x-0 bottom-0 p-2.5 bg-black/45 flex items-center gap-2 z-10">
                <button
                  type="button"
                  onClick={player.togglePlayPause}
                  aria-label={player.paused ? "Play" : "Pause"}
                  className="w-7 h-7 rounded-[4px] bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/20 text-white grid place-items-center shrink-0 cursor-pointer"
                >
                  <Icon name={player.paused ? "playTriangle" : "pause"} size={16} />
                </button>

                <input
                  type="range"
                  min={0}
                  max={100}
                  step={0.5}
                  value={player.progress}
                  onChange={(e) => player.seekTo(Number(e.target.value))}
                  aria-label="Seek video timeline"
                  className="rv-liquid-range flex-1 cursor-pointer !h-1.5"
                />

                <span className="text-[10px] font-bold text-white/90 tabular shrink-0">
                  {formatVideoClock(player.currentTime)} /{" "}
                  {player.duration > 0 ? formatVideoClock(player.duration) : post.duration}
                </span>

                <button
                  type="button"
                  onClick={player.toggleMute}
                  aria-label={player.muted ? "Unmute" : "Mute"}
                  className="w-7 h-7 rounded-[4px] bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/20 text-white grid place-items-center shrink-0 cursor-pointer"
                >
                  <Icon name={player.muted ? "mute" : "volume"} size={15} />
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={onStartPlay}
              aria-label={`Play ${post.title}`}
              className="group relative w-full h-full block p-0 border-0 bg-black cursor-pointer text-left"
            >
              <img
                src={post.poster}
                alt={post.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-[1.02] transition duration-500"
              />
              <div className="absolute inset-0 bg-black/45 pointer-events-none" />

              <span className="absolute inset-0 grid place-items-center pointer-events-none">
                <PlayButton small={compact || isShort} />
              </span>

              {isShort ? (
                <span className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded-[4px] bg-black/72 backdrop-blur-md border border-white/15 text-white text-[10px] font-bold inline-flex items-center gap-1 tabular">
                  <Icon name="eye" size={12} />
                  <span>{post.views}</span>
                </span>
              ) : (
                <span className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded-[4px] bg-black/75 backdrop-blur-md border border-white/15 text-white text-[10px] font-bold tabular">
                  {post.duration}
                </span>
              )}
            </button>
          )}

          <aside
            aria-label="Video actions"
            onClick={(e) => e.stopPropagation()}
            className={`absolute z-20 flex transition-all duration-200 ${
              horizontalMobileOverlay
                ? isPlaying
                  ? "top-2.5 left-2.5 flex-row items-center gap-1"
                  : "bottom-2.5 right-2.5 flex-row items-center gap-1"
                : compact
                  ? isPlaying
                    ? "bottom-14 right-2 flex-col items-end gap-1"
                    : "bottom-2.5 right-2 flex-col items-end gap-1"
                  : isPlaying
                    ? "bottom-14 right-2.5 flex-col items-end gap-1.5"
                    : "bottom-2.5 right-2.5 flex-col items-end gap-1.5"
            }`}
          >
            <div className={`${compact ? "w-7" : "w-8"} flex flex-col items-center gap-0.5`}>
              <button
                type="button"
                onClick={toggleLike}
                aria-label={liked ? "Unlike" : "Like"}
                className={`${btnSize} rounded-full grid place-items-center transition rv-pressable cursor-pointer ${
                  liked
                    ? "rv-pink-fill border border-transparent text-white"
                    : `${actionGlassClass} hover:text-[#f472b6] hover:border-[#ec4899]/60`
                }`}
              >
                <Icon name={liked ? "heartFilled" : "heart"} size={iconSize} />
              </button>
              {!horizontalMobileOverlay && (
                <span className={`${labelClass} tabular`}>{liked ? "Liked" : post.likesCount}</span>
              )}
            </div>

            <div className={`${compact ? "w-7" : "w-8"} flex flex-col items-center gap-0.5`}>
              <button
                type="button"
                onClick={() => toggle(post.id)}
                aria-label={isSaved ? "Remove saved video" : "Save video"}
                className={`${btnSize} rounded-full grid place-items-center transition rv-pressable cursor-pointer ${
                  isSaved
                    ? "rv-save-fill border border-transparent text-white"
                    : `${actionGlassClass} hover:text-[#93c5fd] hover:border-[#3b82f6]/60`
                }`}
              >
                <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={iconSize} />
              </button>
              {!horizontalMobileOverlay && (
                <span className={labelClass}>{isSaved ? "Saved" : "Save"}</span>
              )}
            </div>

            <div className={`${compact ? "w-7" : "w-8"} flex flex-col items-center gap-0.5`}>
              <button
                type="button"
                onClick={() => onShareFeedback(`Shared "${post.title}"`)}
                aria-label="Share video"
                className={`${btnSize} rounded-full ${actionGlassClass} hover:border-white/50 grid place-items-center transition rv-pressable cursor-pointer`}
              >
                <Icon name="share" size={iconSize} />
              </button>
              {!horizontalMobileOverlay && <span className={labelClass}>Share</span>}
            </div>

            <button
              type="button"
              onClick={onProject}
              aria-label="View Details"
              className={`group/details ${
                compact ? "h-7 px-[6.5px] hover:px-2.5" : "h-8 px-[7.5px] hover:px-3"
              } rounded-full ${actionGlassClass} group-hover:bg-[var(--accent)] group-hover:border-transparent group-hover:shadow-[var(--accent-glow)] hover:bg-[var(--accent)] hover:border-transparent hover:shadow-[var(--accent-glow)] inline-flex items-center justify-end transition-all duration-200 rv-pressable cursor-pointer`}
            >
              <span className="max-w-0 overflow-hidden opacity-0 group-hover/details:max-w-[84px] group-hover/details:opacity-100 group-hover/details:mr-1.5 group-focus-visible/details:max-w-[84px] group-focus-visible/details:opacity-100 group-focus-visible/details:mr-1.5 text-[11px] font-bold whitespace-nowrap transition-all duration-200">
                View Details
              </span>
              <Icon name="arrow" size={iconSize} className="shrink-0" />
            </button>
          </aside>
        </div>
      </div>

      <div
        className={`${compact ? "px-3 py-2" : "px-3.5 py-2.5"} flex items-center justify-between gap-3`}
      >
        <div className="min-w-0 flex-1">
          <button
            type="button"
            onClick={onProject}
            className={`text-left bg-transparent border-0 p-0 ${
              compact ? "text-[13px]" : "text-[14.5px]"
            } font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors leading-snug cursor-pointer line-clamp-2`}
          >
            {post.title}
          </button>
          <span className="block mt-0.5 text-[11px] font-medium text-[var(--text-tertiary)] truncate">
            {post.contextTitle} · {post.contextMeta}
          </span>
        </div>
        <span className="px-2 py-0.5 rounded-[4px] rv-glass-tile text-[10px] font-bold uppercase tracking-wider text-[var(--accent)] shrink-0">
          {post.topic}
        </span>
      </div>
    </article>
  );
}

export function ManageFeedTabsDialog({
  isOpen,
  tabs,
  activeFeed,
  onSelectFeed,
  onDeleteTab,
  onCreateNew,
  onClose,
}: {
  isOpen: boolean;
  tabs: string[];
  activeFeed: string;
  onSelectFeed: (tab: string) => void;
  onDeleteTab: (tab: string) => void;
  onCreateNew: () => void;
  onClose: () => void;
}) {
  const { isMobile, isPreviewFrame } = useViewport();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === "undefined") return null;

  const portalTarget = document.querySelector(".rv-shell") ?? document.body;

  const feedRows = (
    <div className="space-y-1.5 max-h-[46vh] overflow-y-auto no-scrollbar">
      {tabs.map((tab) => {
        const isSelected = activeFeed === tab;
        const isDefault = tab === "All";

        return (
          <div
            key={tab}
            className={`flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-[4px] border transition ${
              isSelected
                ? "bg-[#c81e32]/[0.06] border-[#c81e32]/45"
                : "bg-[var(--bg-glass-tile)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
            }`}
          >
            <button
              type="button"
              onClick={() => {
                onSelectFeed(tab);
                onClose();
              }}
              className="flex items-center gap-2.5 min-w-0 flex-1 text-left cursor-pointer"
            >
              <span
                className={`w-7 h-7 rounded-[4px] grid place-items-center shrink-0 border transition ${
                  isSelected
                    ? "bg-[#c81e32]/[0.14] text-[#c81e32] border-[#c81e32]/25"
                    : "bg-[var(--bg-surface)] text-[var(--text-tertiary)] border-[var(--border-subtle)]"
                }`}
              >
                <Icon name="list" size={14} />
              </span>
              <span
                className={`text-[13px] truncate ${
                  isSelected
                    ? "font-bold text-[#c81e32]"
                    : "font-medium text-[var(--text-secondary)]"
                }`}
              >
                {tab}
              </span>
              {isSelected && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#c81e32]/12 text-[#c81e32] ml-auto">
                  Active
                </span>
              )}
            </button>

            {!isDefault && (
              <button
                type="button"
                onClick={() => onDeleteTab(tab)}
                aria-label={`Delete ${tab} feed`}
                title={`Delete ${tab}`}
                className="w-7 h-7 rounded-full hover:bg-[#c81e32]/12 hover:text-[#c81e32] text-[var(--text-tertiary)] grid place-items-center transition shrink-0 cursor-pointer"
              >
                <Icon name="close" size={14} />
              </button>
            )}
          </div>
        );
      })}
    </div>
  );

  const footerActions = (
    <div className="pt-2.5 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)]">
      <button
        type="button"
        onClick={() => {
          onClose();
          onCreateNew();
        }}
        className="h-9 px-3.5 rounded-full rv-glass-pill hover:border-[#c81e32]/40 text-[var(--text-primary)] hover:text-[#c81e32] inline-flex items-center gap-1.5 text-[12px] font-bold transition rv-pressable cursor-pointer"
      >
        <Icon name="plus" size={14} className="text-[#c81e32]" />
        <span>New Custom Feed</span>
      </button>

      <button
        type="button"
        onClick={onClose}
        className="h-9 px-5 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white text-[12.5px] font-bold cursor-pointer transition rv-pressable border-0 shadow-[0_6px_16px_rgba(200,30,50,0.24)]"
      >
        Done
      </button>
    </div>
  );

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="manage-feeds-title"
      className={`fixed inset-0 z-[130] flex ${
        isMobile ? "items-end justify-center" : "items-center justify-center p-4"
      }`}
    >
      <button
        type="button"
        aria-label="Close feed lists"
        onClick={onClose}
        className="fixed inset-0 bg-black/52 backdrop-blur-md border-0 cursor-default"
      />
      <div
        className={`relative z-10 w-full ios-glass-heavy shadow-[var(--shadow-lg),var(--glass-inner-glow)] space-y-3 ${
          isMobile
            ? `${isPreviewFrame ? "max-w-[430px]" : ""} rounded-t-[4px] border-t border-[var(--border-strong)] px-5 pt-3 pb-5`
            : "max-w-[440px] rounded-[4px] border border-[var(--border-strong)] p-5"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {isMobile && (
          <div className="w-10 h-1.5 rounded-full bg-[var(--border-strong)] mx-auto" />
        )}
        <div className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-3">
          <h2
            id="manage-feeds-title"
            className={`${
              isMobile ? "text-[18px]" : "text-[19px]"
            } leading-snug font-bold text-[var(--text-primary)] tracking-[-0.015em]`}
          >
            All Feed Lists
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="w-8 h-8 rounded-full rv-glass-tile grid place-items-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition rv-pressable shrink-0 cursor-pointer"
          >
            <Icon name="close" size={16} />
          </button>
        </div>

        {feedRows}
        {footerActions}
      </div>
    </div>,
    portalTarget,
  );
}

export function FeedReelsSlider({
  posts,
  initialIndex,
  likedIds,
  onToggleLike,
  saved,
  toggle,
  onProject,
  onOpenThirdParty,
  onOpenOwnProfile,
  onClose,
  ctaLabel = "View Project",
}: {
  posts: readonly LinkedInVideoPost[];
  initialIndex: number;
  likedIds: Set<string>;
  onToggleLike: (id: string) => void;
  saved: Set<string>;
  toggle: (id: string) => void;
  onProject?: () => void;
  onOpenThirdParty?: () => void;
  onOpenOwnProfile?: () => void;
  onClose: () => void;
  ctaLabel?: string;
}) {
  const { isMobile, isPreviewFrame, onShareFeedback } = useViewport();
  const reduceMotion = Boolean(useReducedMotion());
  const [index, setIndex] = useState(() =>
    Math.max(0, Math.min(initialIndex, Math.max(0, posts.length - 1))),
  );
  const [direction, setDirection] = useState<1 | -1>(1);
  const [menuOpen, setMenuOpen] = useState(false);
  const [clearView, setClearView] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [autoScroll, setAutoScroll] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const playerFrameRef = useRef<HTMLDivElement>(null);
  const wheelLockRef = useRef(0);
  const touchStartYRef = useRef<number | null>(null);

  const post = posts[index] ?? posts[0];
  const player = useInlinePostPlayer(Boolean(post), post?.id);

  useEffect(() => {
    const vid = player.videoRef.current;
    if (vid) vid.playbackRate = playbackRate;
  }, [playbackRate, post?.id, player.videoRef]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [menuOpen]);

  const toggleFullscreen = useCallback(() => {
    const target = playerFrameRef.current ?? player.videoRef.current;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
      return;
    }
    if (target?.requestFullscreen) {
      target.requestFullscreen().catch(() => {
        setClearView((v) => !v);
      });
      return;
    }
    setClearView((v) => !v);
  }, [player.videoRef]);

  const stepSlide = useCallback(
    (delta: -1 | 1) => {
      if (posts.length <= 1) return;
      setDirection(delta);
      setMenuOpen(false);
      setIndex((curr) => (curr + delta + posts.length) % posts.length);
    },
    [posts.length],
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        stepSlide(1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        stepSlide(-1);
      } else if (e.key === " ") {
        e.preventDefault();
        player.togglePlayPause();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose, player, stepSlide]);

  const handleWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaY) < 28) return;
    const now = Date.now();
    if (now - wheelLockRef.current < 380) return;
    wheelLockRef.current = now;
    if (e.deltaY > 0) stepSlide(1);
    else stepSlide(-1);
  };

  if (!post) return null;

  const isLiked = likedIds.has(post.id);
  const isSaved = saved.has(post.id);
  const isShort = post.format === "portrait";
  const onOpenCreator = post.isUserUpload
    ? (onOpenOwnProfile ?? onProject)
    : (onOpenThirdParty ?? onProject);
  const CreatorTag = onOpenCreator ? "button" : "div";
  const creatorAction = onOpenCreator
    ? {
        type: "button" as const,
        onClick: () => {
          onClose();
          onOpenCreator();
        },
      }
    : {};

  const btnSizeCls = isMobile ? "w-8.5 h-8.5" : "w-10 h-10";
  const iconSz = isMobile ? 19 : 19;
  const labelCls = isMobile
    ? "text-[10px] font-bold text-white/95 drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)] tabular"
    : "text-[11px] font-bold text-white/90 tabular";

  const actionItems = (
    <>
      <div className="flex flex-col items-center gap-1">
        <button
          type="button"
          onClick={() => onToggleLike(post.id)}
          aria-label={isLiked ? "Unlike" : "Like"}
          className={`${btnSizeCls} rounded-full grid place-items-center transition rv-pressable cursor-pointer ${
            isLiked
              ? "rv-pink-fill text-white border border-transparent"
              : "bg-black/35 hover:bg-black/55 text-white border border-white/20 backdrop-blur-md"
          }`}
        >
          <Icon name={isLiked ? "heartFilled" : "heart"} size={iconSz} />
        </button>
        <span className={labelCls}>
          {isLiked ? "Liked" : post.likesCount || "Like"}
        </span>
      </div>

      <div className="flex flex-col items-center gap-1">
        <button
          type="button"
          onClick={() => toggle(post.id)}
          aria-label={isSaved ? "Remove saved video" : "Save video"}
          className={`${btnSizeCls} rounded-full grid place-items-center transition rv-pressable cursor-pointer ${
            isSaved
              ? "rv-save-fill text-white border border-transparent"
              : "bg-black/35 hover:bg-black/55 text-white border border-white/20 backdrop-blur-md"
          }`}
        >
          <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={iconSz} />
        </button>
        {!isMobile && <span className={labelCls}>{isSaved ? "Saved" : "Save"}</span>}
      </div>

      <div className="flex flex-col items-center gap-1">
        <button
          type="button"
          onClick={() => onShareFeedback(`Shared "${post.title}"`)}
          aria-label="Share video"
          className={`${btnSizeCls} rounded-full bg-black/35 hover:bg-black/55 text-white border border-white/20 backdrop-blur-md grid place-items-center transition rv-pressable cursor-pointer`}
        >
          <Icon name="share" size={isMobile ? 18 : 19} />
        </button>
        {!isMobile && <span className={labelCls}>Share</span>}
      </div>

      {!isMobile && onProject && <div className="flex flex-col items-center gap-1">
        <button
          type="button"
          onClick={() => {
            onClose();
            onProject();
          }}
          aria-label="View Details"
          className="w-10 h-10 rounded-full bg-white/10 hover:bg-[var(--accent)] text-white border border-white/15 hover:border-transparent backdrop-blur-md grid place-items-center transition rv-pressable cursor-pointer"
        >
          <Icon name="arrow" size={19} />
        </button>
        <span className="text-[11px] font-bold text-white/90">Details</span>
      </div>}

      <div ref={menuRef} className="relative flex flex-col items-center gap-1">
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="More options"
          aria-expanded={menuOpen}
          className={`${btnSizeCls} rounded-full grid place-items-center transition rv-pressable cursor-pointer border backdrop-blur-md ${
            menuOpen
              ? "bg-white/25 text-white border-white/40"
              : "bg-black/35 hover:bg-black/55 text-white border-white/20"
          }`}
        >
          <Icon name="moreVert" size={isMobile ? 18 : 19} />
        </button>
        <AnimatePresence>
          {menuOpen && (
            <m.div
              initial={{ opacity: 0, scale: 0.95, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 6 }}
              transition={{ duration: 0.15, ease: RV_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 bottom-12 w-56 p-2 rounded-[4px] bg-[#161822]/95 backdrop-blur-xl border border-white/15 shadow-2xl z-40 space-y-1"
            >
              <div className="px-2.5 py-1.5 rounded-[4px] bg-white/5 space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-medium text-white/90">
                  <span>Playback Speed</span>
                  <span className="tabular font-bold text-[#ffa3aa]">{playbackRate}x</span>
                </div>
                <input
                  type="range"
                  min={0.5}
                  max={2}
                  step={0.25}
                  value={playbackRate}
                  onChange={(e) => setPlaybackRate(Number(e.target.value))}
                  aria-label="Playback speed"
                  className="w-full h-1.5 accent-[var(--accent)] cursor-pointer"
                />
              </div>

              {isShort && (
                <button
                  type="button"
                  role="switch"
                  aria-checked={autoScroll}
                  onClick={() => setAutoScroll((v) => !v)}
                  className="w-full h-8 px-2.5 rounded-[4px] flex items-center justify-between gap-2 text-left text-[12px] font-medium text-white hover:bg-white/10 border-0 cursor-pointer"
                >
                  <span>Auto Scroll</span>
                  <span
                    className={`w-8 h-4.5 rounded-full p-0.5 transition-colors flex items-center ${
                      autoScroll ? "bg-[var(--accent)] justify-end" : "bg-white/20 justify-start"
                    }`}
                  >
                    <span className="w-3.5 h-3.5 rounded-full bg-white shadow-xs" />
                  </span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  toggleFullscreen();
                }}
                className="w-full h-8 px-2.5 rounded-[4px] flex items-center gap-2 text-left text-[12px] font-medium text-white hover:bg-white/10 border-0 cursor-pointer"
              >
                <Icon name="expandFull" size={14} className="text-white/80 shrink-0" />
                <span>{isFullscreen ? "Exit Full Screen" : "View Full Screen"}</span>
              </button>

              {isMobile && (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    setClearView((v) => !v);
                  }}
                  className="w-full h-8 px-2.5 rounded-[4px] flex items-center gap-2 text-left text-[12px] font-medium text-white hover:bg-white/10 border-0 cursor-pointer"
                >
                  <Icon name="eye" size={14} className="text-white/80 shrink-0" />
                  <span>{clearView ? "Exit Clear View" : "Clear View"}</span>
                </button>
              )}

              {!isMobile && (
                <>
                  <div className="my-1 border-t border-white/10" />

                  {onProject && <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onClose();
                      onProject();
                    }}
                    className="w-full h-8 px-2.5 rounded-[4px] flex items-center gap-2 text-left text-[12px] font-medium text-white hover:bg-white/10 border-0 cursor-pointer"
                  >
                    <Icon name="arrow" size={14} className="text-white/80 shrink-0" />
                    <span>{ctaLabel}</span>
                  </button>}
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onShareFeedback(`Shared "${post.title}"`);
                    }}
                    className="w-full h-8 px-2.5 rounded-[4px] flex items-center gap-2 text-left text-[12px] font-medium text-white hover:bg-white/10 border-0 cursor-pointer"
                  >
                    <Icon name="share" size={14} className="text-white/80 shrink-0" />
                    <span>Copy Share Link</span>
                  </button>
                </>
              )}
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );

  if (isMobile) {
    return createPortal(
      <div
        role="dialog"
        aria-modal="true"
        aria-label={post.title}
        onWheel={handleWheel}
        className={`fixed inset-0 z-[140] flex items-center justify-center ${
          isPreviewFrame ? "bg-black/85 backdrop-blur-xl p-2" : "bg-black"
        }`}
      >
        <div
          ref={playerFrameRef}
          className={`relative w-full overflow-hidden bg-black ${
            isPreviewFrame
              ? "max-w-[430px] h-[min(92dvh,860px)] rounded-[4px] border border-white/20 shadow-2xl"
              : "h-full"
          }`}
          onTouchStart={(e) => {
            touchStartYRef.current = e.touches[0]?.clientY ?? null;
          }}
          onTouchEnd={(e) => {
            const startY = touchStartYRef.current;
            const endY = e.changedTouches[0]?.clientY;
            touchStartYRef.current = null;
            if (startY == null || endY == null) return;
            const delta = startY - endY;
            if (delta > 42) stepSlide(1);
            else if (delta < -42) stepSlide(-1);
          }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={post.id}
              initial={reduceMotion ? false : { opacity: 0.4, y: direction > 0 ? 50 : -50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0.2, y: direction > 0 ? -40 : 40 }}
              transition={{ duration: 0.24, ease: RV_EASE }}
              className="relative w-full h-full flex items-center justify-center bg-black"
            >
              {!isShort && (
                <img
                  src={post.poster}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-45 scale-110 pointer-events-none"
                />
              )}

              <video
                key={post.id}
                ref={player.videoRef}
                src={post.videoSrc}
                poster={post.poster}
                autoPlay
                loop={!(isShort && autoScroll)}
                muted={player.muted}
                preload="auto"
                playsInline
                onCanPlay={() => {
                  if (player.videoRef.current) player.videoRef.current.playbackRate = playbackRate;
                  player.ensurePlayback();
                }}
                onEnded={() => {
                  if (isShort && autoScroll) stepSlide(1);
                }}
                onClick={player.togglePlayPause}
                onTimeUpdate={player.onTimeUpdate}
                onPause={() => player.onPlayStateChange(true)}
                onPlay={() => player.onPlayStateChange(false)}
                className={
                  isShort
                    ? "relative z-10 w-full h-full object-cover cursor-pointer"
                    : "relative z-10 w-full aspect-video object-cover cursor-pointer shadow-2xl"
                }
              />

              {player.paused && (
                <button
                  type="button"
                  onClick={player.togglePlayPause}
                  aria-label="Resume playback"
                  className="absolute inset-0 m-auto z-20 w-14 h-14 rounded-full bg-black/55 backdrop-blur-xl border border-white/30 text-white grid place-items-center cursor-pointer"
                >
                  <Icon name="playTriangle" size={30} />
                </button>
              )}
            </m.div>
          </AnimatePresence>

          <header
            className={`absolute top-0 inset-x-0 z-20 px-3.5 pt-[max(12px,env(safe-area-inset-top))] pb-2 flex items-center justify-between gap-2 transition-opacity duration-200 ${
              clearView ? "opacity-0 pointer-events-none" : "opacity-100"
            }`}
          >
            <span className="text-[14px] font-bold text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)] tracking-tight truncate">
              {post.topic}
            </span>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={player.toggleMute}
                aria-label={player.muted ? "Unmute" : "Mute"}
                className="w-7.5 h-7.5 rounded-full bg-black/40 hover:bg-black/65 backdrop-blur-md border border-white/20 text-white grid place-items-center cursor-pointer"
              >
                <Icon name={player.muted ? "mute" : "volume"} size={14} />
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close slider"
                className="w-7.5 h-7.5 rounded-full bg-black/40 hover:bg-black/65 backdrop-blur-md border border-white/20 text-white grid place-items-center cursor-pointer"
              >
                <Icon name="close" size={14} />
              </button>
            </div>
          </header>

          <div
            className={`absolute inset-x-0 bottom-0 z-20 px-3.5 pb-[max(16px,env(safe-area-inset-bottom))] flex items-end justify-between gap-3 transition-opacity duration-200 pointer-events-none ${
              clearView ? "opacity-0" : "opacity-100"
            }`}
          >
            <div
              className={`flex-1 min-w-0 text-left space-y-1.5 ${
                clearView ? "pointer-events-none" : "pointer-events-auto"
              }`}
            >
              <CreatorTag
                {...creatorAction}
                className={`inline-flex items-center gap-2 bg-transparent border-0 p-0 text-left max-w-full ${onOpenCreator ? "cursor-pointer" : "cursor-default"}`}
              >
                <CreatorAvatar post={post} size="sm" onDark />
                <span className="flex items-center gap-1 min-w-0 drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
                  <strong className="text-[12.5px] font-bold text-white truncate">
                    {post.creator}
                  </strong>
                  {post.verified && (
                    <Icon name="verified" size={12} className="text-[#34d399] shrink-0" />
                  )}
                </span>
              </CreatorTag>

              <p className="text-[13px] font-bold text-white leading-snug line-clamp-2 drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
                {post.title}
              </p>

              {onProject ? (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onProject();
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] bg-black/40 hover:bg-black/60 backdrop-blur-md border border-white/20 text-[10.5px] font-medium text-white cursor-pointer max-w-full"
                >
                  <span className="truncate">{post.contextTitle}</span>
                  <Icon name="arrow" size={11} className="shrink-0" />
                </button>
              ) : (
                <span className="block text-[10.5px] font-medium text-white/95 drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)] truncate">
                  {post.contextTitle} · {post.contextMeta}
                </span>
              )}
            </div>

            <aside
              aria-label="Video actions"
              className={`flex flex-col items-center gap-4 shrink-0 ${
                clearView ? "pointer-events-none" : "pointer-events-auto"
              }`}
            >
              {actionItems}
            </aside>
          </div>

          {clearView && (
            <button
              type="button"
              onClick={() => setClearView(false)}
              aria-label="Exit clear view"
              className="absolute right-4 bottom-[max(22px,env(safe-area-inset-bottom))] z-30 w-10 h-10 rounded-full bg-black/45 hover:bg-black/70 backdrop-blur-md border border-white/25 text-white grid place-items-center transition rv-pressable cursor-pointer"
            >
              <Icon name="eye" size={19} />
            </button>
          )}

          <div
            className={`absolute inset-x-0 bottom-0 z-30 h-4 flex items-end group/mseek transition-opacity duration-200 ${
              clearView ? "opacity-0 pointer-events-none" : "opacity-100"
            }`}
          >
            <div className="w-full h-[3px] group-hover/mseek:h-[5px] bg-white/25 transition-all">
              <div
                className="h-full bg-[var(--accent)] transition-[width] duration-100"
                style={{ width: `${player.progress}%` }}
              />
            </div>
            <input
              type="range"
              min={0}
              max={100}
              step={0.2}
              value={player.progress}
              onChange={(e) => player.seekTo(Number(e.target.value))}
              aria-label="Seek video timeline"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </div>
        </div>
      </div>,
      document.body,
    );
  }

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={post.title}
      onClick={onClose}
      onWheel={handleWheel}
      className="fixed inset-0 z-[140] bg-[#0a0b10]/94 backdrop-blur-md flex items-center justify-center px-6"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close video slider"
        className="fixed top-5 right-5 z-30 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white grid place-items-center transition rv-pressable cursor-pointer"
      >
        <Icon name="close" size={20} />
      </button>

      <div
        onClick={(e) => e.stopPropagation()}
        className="fixed right-5 top-1/2 -translate-y-1/2 z-30 flex flex-col items-center gap-3"
      >
        <button
          type="button"
          onClick={() => stepSlide(-1)}
          aria-label="Previous video"
          className="w-11 h-11 rounded-full bg-white/12 hover:bg-white/22 border border-white/15 text-white grid place-items-center transition rv-pressable cursor-pointer"
        >
          <Icon name="chevron" size={22} className="-rotate-90" />
        </button>
        <button
          type="button"
          onClick={() => stepSlide(1)}
          aria-label="Next video"
          className="w-11 h-11 rounded-full bg-white/12 hover:bg-white/22 border border-white/15 text-white grid place-items-center transition rv-pressable cursor-pointer"
        >
          <Icon name="chevron" size={22} className="rotate-90" />
        </button>
      </div>

      <div
        onClick={(e) => e.stopPropagation()}
        className="relative grid grid-cols-[auto_auto] md:grid-cols-[1fr_auto_1fr] items-end justify-center gap-4 lg:gap-5 max-w-[1380px] w-full"
      >
        <div className="hidden md:flex justify-end pb-3 min-w-0">
          <div className="w-[230px] lg:w-[270px] flex flex-col text-left gap-2.5">
            <CreatorTag
              {...creatorAction}
              className={`inline-flex items-center gap-2.5 bg-transparent border-0 p-0 text-left group/creator ${onOpenCreator ? "cursor-pointer" : "cursor-default"}`}
            >
              <CreatorAvatar post={post} size="md" onDark />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <strong className="text-[14px] font-bold text-white group-hover/creator:text-[#fda4af] transition-colors truncate">
                    {post.creator}
                  </strong>
                  {post.verified && (
                    <Icon name="verified" size={14} className="text-[#34d399] shrink-0" />
                  )}
                </div>
                <span className="block text-[11px] text-white/60">
                  {post.topic}{post.postedAgo && ` · ${post.postedAgo}`}
                </span>
              </div>
            </CreatorTag>

            <p className="text-[14px] font-medium text-white/95 leading-snug">{post.title}</p>

            <p className="text-[12px] text-white/65 leading-relaxed">
              {post.contextTitle} · {post.contextMeta}
            </p>

            {onProject && <button
              type="button"
              onClick={() => {
                onClose();
                onProject();
              }}
              className="self-start inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] bg-white/10 hover:bg-[var(--accent)] border border-white/15 hover:border-transparent text-[12px] font-bold text-white transition cursor-pointer rv-pressable"
            >
              <span>{ctaLabel}</span>
              <Icon name="arrow" size={14} />
            </button>}
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <m.div
            ref={playerFrameRef}
            key={post.id}
            initial={reduceMotion ? false : { opacity: 0.4, y: direction > 0 ? 48 : -48 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0.25, y: direction > 0 ? -36 : 36 }}
            transition={{ duration: 0.24, ease: RV_EASE }}
            className={`group/player relative mx-auto shrink-0 overflow-hidden rounded-[4px] bg-black border border-white/15 shadow-[var(--shadow-xl)] ${
              isShort
                ? "h-[min(86vh,760px)] aspect-[9/16] max-w-[430px]"
                : "w-[min(54vw,760px)] aspect-video my-auto"
            }`}
          >
            <video
              key={post.id}
              ref={player.videoRef}
              src={post.videoSrc}
              poster={post.poster}
              autoPlay
              loop={!(isShort && autoScroll)}
              muted={player.muted}
              preload="auto"
              playsInline
              onCanPlay={() => {
                if (player.videoRef.current) player.videoRef.current.playbackRate = playbackRate;
                player.ensurePlayback();
              }}
              onEnded={() => {
                if (isShort && autoScroll) stepSlide(1);
              }}
              onClick={player.togglePlayPause}
              onTimeUpdate={player.onTimeUpdate}
              onPause={() => player.onPlayStateChange(true)}
              onPlay={() => player.onPlayStateChange(false)}
              className="w-full h-full object-cover cursor-pointer"
            />

            {player.paused && (
              <button
                type="button"
                onClick={player.togglePlayPause}
                aria-label="Resume playback"
                className="absolute inset-0 m-auto z-20 w-14 h-14 rounded-full bg-black/55 backdrop-blur-xl border border-white/35 text-white grid place-items-center cursor-pointer"
              >
                <Icon name="playTriangle" size={30} />
              </button>
            )}

            <div className="absolute inset-x-0 bottom-0 z-20 px-3 pb-2.5 pt-8 bg-black/45 flex items-center gap-2.5 opacity-0 group-hover/player:opacity-100 group-focus-within/player:opacity-100 transition-opacity duration-200">
              <button
                type="button"
                onClick={player.togglePlayPause}
                aria-label={player.paused ? "Play" : "Pause"}
                className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md text-white grid place-items-center shrink-0 cursor-pointer border-0 transition"
              >
                <Icon name={player.paused ? "playTriangle" : "pause"} size={14} />
              </button>

              <div className="relative flex-1 h-5 flex items-center cursor-pointer group/seek">
                <div className="w-full h-[3px] group-hover/seek:h-[5px] rounded-full bg-white/25 overflow-hidden transition-all">
                  <div
                    className="h-full bg-[var(--accent)] rounded-full"
                    style={{ width: `${player.progress}%` }}
                  />
                </div>
                <span
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-white shadow-md scale-0 group-hover/seek:scale-100 transition-transform pointer-events-none"
                  style={{ left: `${player.progress}%` }}
                />
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={0.2}
                  value={player.progress}
                  onChange={(e) => player.seekTo(Number(e.target.value))}
                  aria-label="Seek video timeline"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
              </div>

              <span className="text-[11px] font-medium text-white/90 tabular shrink-0">
                {formatVideoClock(player.currentTime)} /{" "}
                {player.duration > 0 ? formatVideoClock(player.duration) : post.duration}
              </span>

              <button
                type="button"
                onClick={player.toggleMute}
                aria-label={player.muted ? "Unmute" : "Mute"}
                className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md text-white grid place-items-center shrink-0 cursor-pointer border-0 transition"
              >
                <Icon name={player.muted ? "mute" : "volume"} size={14} />
              </button>
            </div>
          </m.div>
        </AnimatePresence>

        <div className="flex justify-start pb-2">
          <aside aria-label="Video actions" className="flex flex-col items-center gap-4 shrink-0">
            {actionItems}
          </aside>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export function LiveHomeUploadCard({
  job,
  compact = false,
}: {
  job: ActiveUploadJob;
  compact?: boolean;
}) {
  const isBlast = job.phase === "blast";
  return (
    <m.article
      initial={{ opacity: 0, y: -10, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.25, ease: RV_EASE }}
      className={`relative overflow-hidden ios-card rounded-[4px] ${
        compact ? "p-3" : "p-4"
      }`}
    >
      <PerimeterRedProgress
        progress={isBlast ? 100 : job.progress}
        active
        rounded="4px"
        strokeWidth={2.5}
      />

      <div className="relative z-10 flex items-center gap-3.5">
        <div className="relative w-14 h-16 rounded-[4px] overflow-hidden bg-black shrink-0 border border-white/15">
          <img src={job.poster} alt={job.title} className="w-full h-full object-cover opacity-85" />
          <div className="absolute inset-0 bg-black/30 grid place-items-center">
            {isBlast ? (
              <span className="w-6 h-6 rounded-full bg-[#10b981] text-white grid place-items-center">
                <Icon name="check" size={14} />
              </span>
            ) : (
              <span className="rv-spinner !w-4 !h-4 !border-2" aria-hidden="true" />
            )}
          </div>
        </div>

        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span
              className={`text-[10px] font-bold uppercase tracking-[0.16em] ${
                isBlast ? "text-[#10b981]" : "text-[#c81e32] dark:text-[#ff7a85]"
              }`}
            >
              {isBlast
                ? "Upload Complete · Going Live"
                : `Uploading to ${job.topic}`}
            </span>
            <span className="text-[12px] font-bold text-[var(--text-primary)] tabular shrink-0">
              {job.progress}%
            </span>
          </div>

          <strong className="block text-[13.5px] font-bold text-[var(--text-primary)] truncate">
            {job.title}
          </strong>

          <p className="text-[11.5px] text-[var(--text-secondary)] truncate">
            {job.completeAddress}
          </p>
        </div>
      </div>
    </m.article>
  );
}

export function FeedPostSkeleton({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`ios-card ${compact ? "p-3 space-y-2.5" : "p-4 space-y-3"}`}
      aria-label="Loading video post"
      aria-busy="true"
      role="status"
    >
      <div className={`flex items-center ${compact ? "gap-2" : "gap-2.5"}`}>
        <div
          className={`${compact ? "w-8 h-8" : "w-9 h-9"} rounded-full rv-skeleton shrink-0`}
        />
        <div className="flex-1 space-y-1.5 min-w-0">
          <div className={`h-3 ${compact ? "w-32" : "w-40"} rounded-[4px] rv-skeleton`} />
          <div className={`h-2.5 ${compact ? "w-18" : "w-24"} rounded-[4px] rv-skeleton`} />
        </div>
        <div className="h-6 w-14 rounded-full rv-skeleton shrink-0" />
      </div>
      <div className="space-y-1.5">
        <div className="h-3.5 w-4/5 rounded-[4px] rv-skeleton" />
        <div className="h-3 w-3/5 rounded-[4px] rv-skeleton" />
      </div>
      <div className="aspect-video w-full rounded-[4px] rv-skeleton" />
      <div className="flex items-center justify-between pt-1">
        <div className="flex items-center gap-2">
          <div className="h-7 w-14 rounded-full rv-skeleton" />
          <div className="h-7 w-14 rounded-full rv-skeleton" />
          <div className="h-7 w-14 rounded-full rv-skeleton" />
        </div>
        <div className="h-7 w-20 rounded-full rv-skeleton" />
      </div>
    </div>
  );
}

export function DesktopFeed({
  saved,
  toggle,
  onVideo,
  onProject,
  onCreateFeed,
  onLocation,
  onOpenThirdParty,
  onOpenOwnProfile,
}: FeedProps) {
  const { locationLabel, headerVisible } = useViewport();
  const { activeJob, publishedFilms } = useUploadStore();
  const [tabs, setTabs] = useState<string[]>(() => loadFeedTabs());
  const [feed, setFeed] = useState<string>("All");
  const isSwitchingFeed = useBriefSkeleton(feed, 140);
  const [sliderIndex, setSliderIndex] = useState<number | null>(null);
  const [manageOpen, setManageOpen] = useState(false);
  const { likedIds, toggleLike } = useLikedPosts();

  useEffect(() => {
    const onCreated = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      const newTab = customEvent.detail;
      setTabs(loadFeedTabs());
      if (newTab) setFeed(newTab);
    };
    const onDeleted = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      const deletedTab = customEvent.detail;
      setTabs(loadFeedTabs());
      setFeed((curr) => (curr === deletedTab ? "All" : curr));
    };
    window.addEventListener("rv:feed-tab-created", onCreated);
    window.addEventListener("rv:feed-tab-deleted", onDeleted);
    return () => {
      window.removeEventListener("rv:feed-tab-created", onCreated);
      window.removeEventListener("rv:feed-tab-deleted", onDeleted);
    };
  }, []);

  const handleDeleteTab = (tabToDelete: string) => {
    deleteFeedTab(tabToDelete);
    setTabs((prev) => prev.filter((t) => t !== tabToDelete));
    if (feed === tabToDelete) {
      setFeed("All");
      setSliderIndex(null);
    }
  };

  const allPosts = useMemo(() => {
    const userPosts = mapPublishedFilmsToFeedPosts(publishedFilms);
    return [...userPosts, ...LINKEDIN_VIDEO_POSTS];
  }, [publishedFilms]);

  const posts = useMemo(() => {
    if (feed === "All") return allPosts;
    const exact = allPosts.filter((p) => p.topic === feed);
    return exact.length > 0 ? exact : allPosts;
  }, [allPosts, feed]);

  const { feedEntries, loading, sentinelRef } = useInfiniteFeedPosts(posts, feed, 6);

  return (
    <section className="w-full pb-16">
      <header
        className={`sticky z-30 h-16 px-6 lg:px-8 bg-[var(--bg-page)]/92 dark:bg-[#0b0e18]/92 backdrop-blur-md border-b border-[var(--border-subtle)] flex items-center justify-between gap-4 transition-[top] duration-200 ${
          headerVisible ? "top-[var(--preview-bar-h)]" : "top-0"
        }`}
      >
        {onLocation && (
          <button
            type="button"
            onClick={onLocation}
            className="inline-flex items-center gap-2 h-9 px-3.5 rounded-full rv-glass-pill hover:border-[var(--accent-border)] shrink-0 rv-pressable group cursor-pointer"
            aria-label={`Current location: ${locationLabel}. Click to change location.`}
          >
            <Icon
              name="pin"
              size={18}
              className="text-[var(--accent)] shrink-0 group-hover:scale-110 transition-transform"
            />
            <span className="text-[14px] font-bold text-[var(--text-primary)] tracking-tight whitespace-nowrap">
              {locationLabel}
            </span>
            <Icon
              name="expand"
              size={15}
              className="text-[var(--accent)] shrink-0 group-hover:translate-y-0.5 transition-transform"
            />
          </button>
        )}

        <div
          className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 min-w-0 flex-1 justify-center max-w-[620px]"
          role="tablist"
          aria-label="Feed topics"
        >
          {tabs.map((item) => {
            const active = feed === item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setFeed(item);
                  setSliderIndex(null);
                }}
                className={`relative isolate h-9 px-4 rounded-full text-[13px] font-medium inline-flex items-center gap-1.5 transition shrink-0 rv-pressable cursor-pointer ${
                  active
                    ? "text-white font-bold border-0"
                    : "rv-glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {active && (
                  <m.span
                    layoutId="feed-desktop-tab"
                    transition={RV_SPRING}
                    className="absolute inset-0 z-0 pointer-events-none rounded-full rv-accent-fill"
                  />
                )}
                <span className="relative z-10">{item}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onCreateFeed}
            aria-label="Create custom feed"
            title="Create custom feed"
            className="w-9 h-9 rounded-full rv-glass-pill text-[var(--accent)] hover:border-[var(--accent-border)] grid place-items-center transition shrink-0 rv-pressable cursor-pointer"
          >
            <Icon name="plus" size={18} />
          </button>

          <button
            type="button"
            onClick={() => setManageOpen(true)}
            aria-label="All feed lists and manage"
            title="All feed lists"
            className="w-9 h-9 rounded-full rv-glass-pill text-[var(--text-primary)] hover:border-[var(--accent-border)] hover:text-[var(--accent)] grid place-items-center transition shrink-0 rv-pressable cursor-pointer"
          >
            <Icon name="list" size={18} />
          </button>
        </div>
      </header>

      <div className="max-w-[580px] mx-auto pt-1.5 px-2 space-y-2">
        {isSwitchingFeed ? (
          <div className="space-y-3">
            <FeedPostSkeleton />
            <FeedPostSkeleton />
          </div>
        ) : (
          <>
            <AnimatePresence>
              {activeJob && <LiveHomeUploadCard key={activeJob.id} job={activeJob} />}
            </AnimatePresence>

            {feedEntries.map(({ post, sourceIndex, renderKey }) => (
              <FeedPostCard
                key={renderKey}
                post={post}
                isPlaying={false}
                onStartPlay={() => setSliderIndex(sourceIndex)}
                onStopPlay={() => setSliderIndex(null)}
                liked={likedIds.has(post.id)}
                onToggleLike={() => toggleLike(post.id)}
                saved={saved}
                toggle={toggle}
                onVideo={onVideo}
                onProject={onProject}
                onOpenProfile={post.isUserUpload ? onOpenOwnProfile : onOpenThirdParty}
              />
            ))}

            {loading && <FeedPostSkeleton />}

            <div ref={sentinelRef} className="h-8" aria-hidden="true" />
          </>
        )}
      </div>

      {sliderIndex !== null && (
        <FeedReelsSlider
          posts={posts}
          initialIndex={sliderIndex}
          likedIds={likedIds}
          onToggleLike={toggleLike}
          saved={saved}
          toggle={toggle}
          onProject={onProject}
          onOpenThirdParty={onOpenThirdParty}
          onOpenOwnProfile={onOpenOwnProfile}
          onClose={() => setSliderIndex(null)}
        />
      )}

      <ManageFeedTabsDialog
        isOpen={manageOpen}
        tabs={tabs}
        activeFeed={feed}
        onSelectFeed={(selected) => {
          setFeed(selected);
          setSliderIndex(null);
        }}
        onDeleteTab={handleDeleteTab}
        onCreateNew={onCreateFeed}
        onClose={() => setManageOpen(false)}
      />
    </section>
  );
}
