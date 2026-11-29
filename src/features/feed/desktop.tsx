import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { useViewport } from "../../lib/viewport";
import { Icon, PlayButton, RV_EASE, RV_SPRING } from "../../components/common";
import {
  deleteFeedTab,
  formatVideoClock,
  LINKEDIN_VIDEO_POSTS,
  loadFeedTabs,
  useInlinePostPlayer,
  type FeedProps,
  type LinkedInVideoPost,
} from "./data";

export function FeedPostCard({
  post,
  isPlaying,
  onStartPlay,
  onStopPlay,
  saved,
  toggle,
  onVideo,
  onProject,
  compact = false,
}: {
  post: LinkedInVideoPost;
  isPlaying: boolean;
  onStartPlay: () => void;
  onStopPlay: () => void;
  saved: Set<string>;
  toggle: (id: string) => void;
  onVideo: FeedProps["onVideo"];
  onProject: () => void;
  compact?: boolean;
}) {
  const { onShareFeedback } = useViewport();
  const [liked, setLiked] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const isSaved = saved.has(post.id);
  const isShort = post.format === "portrait";
  const horizontalMobileOverlay = compact && !isShort;
  const player = useInlinePostPlayer(isPlaying);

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
      <div className="ios-card w-full p-4 rounded-[8px] border border-[var(--border-subtle)] flex items-center justify-between gap-3 text-[12px] text-[var(--text-secondary)] transition-all">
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
    <m.article
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.34, ease: RV_EASE }}
      className={`relative ios-card w-full transition-[box-shadow,border-color] duration-200 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-md),var(--glass-inner-glow)] ${
        menuOpen ? "z-30" : "z-[1]"
      }`}
    >
      <div
        className={`${
          compact ? "px-3 py-2" : "px-3.5 py-2.5"
        } flex items-center justify-between gap-2.5`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <div
            style={{ backgroundImage: post.avatarTone }}
            className={`${
              compact ? "w-8 h-8 text-[12px]" : "w-9 h-9 text-[13px]"
            } rounded-full text-white font-extrabold grid place-items-center shrink-0 shadow-xs`}
          >
            {post.creatorInitials}
          </div>
          <div className="min-w-0 leading-tight">
            <div
              className={`flex items-center gap-1.5 flex-wrap ${
                compact ? "text-[12px]" : "text-[13px]"
              }`}
            >
              <strong className="font-bold text-[var(--text-primary)] truncate">
                {post.creator}
              </strong>
              <span className="text-[var(--text-tertiary)] font-normal">{post.actionLabel}</span>
            </div>
            <span className="block text-[10px] text-[var(--text-tertiary)] mt-0.5">
              {post.postedAgo}
            </span>
          </div>
        </div>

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
                className="absolute right-0 top-[calc(100%+6px)] w-48 p-1.5 rounded-[8px] ios-glass-heavy border border-[var(--border-strong)] shadow-[var(--shadow-lg)] z-40 space-y-0.5"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    onVideo(post.kind, post.format, {
                      title: post.title,
                      creator: post.creator,
                      creatorMeta: `${post.contextTitle} · ${post.duration}`,
                      poster: post.poster,
                      eyebrow: `${post.topic.toUpperCase()} · ${post.duration}`,
                      videoSrc: post.videoSrc,
                    });
                  }}
                  className="w-full h-8 px-2.5 rounded-[4px] flex items-center gap-2 text-left text-[12px] font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-glass-tile)] border-0 transition cursor-pointer"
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
                  className="w-full h-8 px-2.5 rounded-[4px] flex items-center gap-2 text-left text-[12px] font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-glass-tile)] border-0 transition cursor-pointer"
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
                  onClick={() =>
                    onVideo(post.kind, post.format, {
                      title: post.title,
                      creator: post.creator,
                      creatorMeta: `${post.contextTitle} · ${post.duration}`,
                      poster: post.poster,
                      eyebrow: `${post.topic.toUpperCase()} · ${post.duration}`,
                      videoSrc: post.videoSrc,
                    })
                  }
                  aria-label="Expand player"
                  title="Expand to full stage"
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

              <div className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-black/85 via-black/45 to-transparent flex items-center gap-2 z-10">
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
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/15 pointer-events-none" />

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
                onClick={() => setLiked((v) => !v)}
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
              } rounded-full ${actionGlassClass} hover:bg-[var(--accent)] hover:border-transparent hover:shadow-[var(--accent-glow)] inline-flex items-center justify-end transition-all duration-200 rv-pressable cursor-pointer`}
            >
              <span className="max-w-0 overflow-hidden opacity-0 group-hover/details:max-w-[84px] group-hover/details:opacity-100 group-hover/details:mr-1.5 group-focus-visible/details:max-w-[84px] group-focus-visible/details:opacity-100 group-focus-visible/details:mr-1.5 text-[11px] font-bold whitespace-nowrap transition-all duration-200">
                View Details
              </span>
              <Icon name="arrow" size={iconSize} className="shrink-0" />
            </button>
          </aside>
        </div>
      </div>

      <div className={`${compact ? "px-3 py-2.5" : "px-3.5 py-2.5"}`}>
        <button
          type="button"
          onClick={onProject}
          className={`text-left bg-transparent border-0 p-0 ${
            compact ? "text-[13px]" : "text-[14px]"
          } font-bold text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors leading-snug cursor-pointer`}
        >
          {post.title}
        </button>
      </div>
    </m.article>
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
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="manage-feeds-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[440px] rounded-[8px] ios-glass-heavy border border-[var(--border-strong)] p-5 lg:p-6 shadow-[var(--shadow-lg),var(--glass-inner-glow)] space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-3">
          <div>
            <h2
              id="manage-feeds-title"
              className="text-[17px] font-bold text-[var(--text-primary)]"
            >
              All Feed Lists
            </h2>
            <p className="text-[12px] text-[var(--text-tertiary)]">
              Select or remove tabs from your stream
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="w-8 h-8 rounded-full rv-glass-tile grid place-items-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition rv-pressable cursor-pointer"
          >
            <Icon name="close" size={16} />
          </button>
        </div>

        <div className="space-y-1.5 max-h-[320px] overflow-y-auto no-scrollbar py-1">
          {tabs.map((tab) => {
            const isSelected = activeFeed === tab;
            const isDefault = tab === "All";

            return (
              <div
                key={tab}
                className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-[8px] border transition ${
                  isSelected
                    ? "bg-[var(--accent-soft)] border-[var(--accent-border)]"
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
                  <Icon
                    name={isDefault ? "spark" : "list"}
                    size={16}
                    className={isSelected ? "text-[var(--accent)]" : "text-[var(--text-tertiary)]"}
                  />
                  <span
                    className={`text-[13px] truncate ${
                      isSelected
                        ? "font-bold text-[var(--text-primary)]"
                        : "font-semibold text-[var(--text-secondary)]"
                    }`}
                  >
                    {tab}
                  </span>
                  {isSelected && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[var(--accent)] text-white ml-auto">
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
                    className="w-7 h-7 rounded-full hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] text-[var(--text-tertiary)] grid place-items-center transition shrink-0 cursor-pointer"
                  >
                    <Icon name="close" size={15} />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <div className="pt-2 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)]">
          <button
            type="button"
            onClick={() => {
              onClose();
              onCreateNew();
            }}
            className="h-9 px-3.5 rounded-full rv-glass-pill hover:border-[var(--accent-border)] text-[var(--text-primary)] hover:text-[var(--accent)] inline-flex items-center gap-1.5 text-[12px] font-bold transition rv-pressable cursor-pointer"
          >
            <Icon name="plus" size={15} className="text-[var(--accent)]" />
            <span>New Custom Feed</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="h-9 px-5 rounded-full btn-ios-primary text-[12px] font-bold cursor-pointer"
          >
            Done
          </button>
        </div>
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
}: FeedProps) {
  const { locationLabel } = useViewport();
  const [tabs, setTabs] = useState<string[]>(() => loadFeedTabs());
  const [feed, setFeed] = useState<string>("All");
  const [playingPostId, setPlayingPostId] = useState<string | null>(null);
  const [manageOpen, setManageOpen] = useState(false);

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
      setPlayingPostId(null);
    }
  };

  const posts = useMemo(() => {
    if (feed === "All") return LINKEDIN_VIDEO_POSTS;
    const exact = LINKEDIN_VIDEO_POSTS.filter((p) => p.topic === feed);
    return exact.length > 0 ? exact : LINKEDIN_VIDEO_POSTS;
  }, [feed]);

  return (
    <section className="w-full pb-16">
      <header className="sticky top-0 z-30 h-14 px-6 lg:px-8 bg-[var(--bg-app)]/85 backdrop-blur-xl border-b border-[var(--border-subtle)] flex items-center justify-between gap-4">
        {onLocation && (
          <button
            type="button"
            onClick={onLocation}
            className="inline-flex items-center gap-2 h-9 px-3.5 rounded-full rv-glass-pill hover:border-[var(--accent-border)] shrink-0 rv-pressable group"
            aria-label={`Current location: ${locationLabel}. Click to change location.`}
          >
            <Icon
              name="pin"
              size={18}
              className="text-[var(--accent)] shrink-0 group-hover:scale-110 transition-transform"
            />
            <span className="text-[14px] font-extrabold text-[var(--text-primary)] tracking-tight">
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
                  setPlayingPostId(null);
                }}
                className={`relative isolate h-9 px-4 rounded-full text-[13px] font-semibold inline-flex items-center gap-1.5 transition shrink-0 rv-pressable cursor-pointer ${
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
            className="h-9 px-3.5 rounded-full rv-glass-pill text-[var(--text-primary)] hover:border-[var(--accent-border)] hover:text-[var(--accent)] inline-flex items-center gap-1.5 text-[12px] font-bold transition rv-pressable shrink-0 cursor-pointer"
          >
            <Icon name="plus" size={15} className="text-[var(--accent)]" />
            <span>New Custom Feed</span>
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

      <div className="max-w-[580px] mx-auto pt-4 px-4 space-y-4">
        {posts.map((post) => (
          <FeedPostCard
            key={post.id}
            post={post}
            isPlaying={playingPostId === post.id}
            onStartPlay={() => setPlayingPostId(post.id)}
            onStopPlay={() => setPlayingPostId(null)}
            saved={saved}
            toggle={toggle}
            onVideo={onVideo}
            onProject={onProject}
          />
        ))}
      </div>

      <ManageFeedTabsDialog
        isOpen={manageOpen}
        tabs={tabs}
        activeFeed={feed}
        onSelectFeed={(selected) => {
          setFeed(selected);
          setPlayingPostId(null);
        }}
        onDeleteTab={handleDeleteTab}
        onCreateNew={onCreateFeed}
        onClose={() => setManageOpen(false)}
      />
    </section>
  );
}
