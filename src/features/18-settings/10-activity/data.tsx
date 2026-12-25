import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m } from "framer-motion";
import BookmarkBorderRoundedIcon from "@mui/icons-material/BookmarkBorderRounded";
import BookmarkRoundedIcon from "@mui/icons-material/BookmarkRounded";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import MoreVertRoundedIcon from "@mui/icons-material/MoreVertRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import ShareRoundedIcon from "@mui/icons-material/ShareRounded";
import { RV_EASE } from "../../../components/common";
import {
  clearWatchHistory,
  deleteActivityComment,
  deleteActivityPoll,
  removeHistoryEntry,
  restoreWatchHistory,
  useActivityStore,
  voteActivityPoll,
  type ActivityHistoryItem,
  type ActivityMediaFormat,
  type ActivityMediaSource,
  type ActivityPollOption,
} from "../../../lib/activity-store";
import { IMAGES, VIDEOS } from "../../../lib/assets";
import {
  deleteInsightMessage,
  deleteInsightPoll,
  useInsightsEngagementStore,
  voteInsightPoll,
} from "../../../lib/insights-engagement-store";
import { useInsightsStore } from "../../../lib/insights-store";
import { useOpportunitiesStore } from "../../../lib/opportunities-store";
import type { SelectedVideo, VideoFormat, VideoKind } from "../../../lib/types";
import { useUploadStore } from "../../../lib/upload-store";
import {
  LINKEDIN_VIDEO_POSTS,
  SHORT_FORM_VIDEOS,
  type LinkedInVideoPost,
} from "../../01-feed/data";
import { DISCOVER_ITEMS } from "../../03-discover/data";
import { PROFILE_LONG_VIDEOS, PROFILE_REELS } from "../../09-profile/data";

export type ActivitySectionMode = "saved" | "history" | "comments" | "polls";
export type ActivitySourceTab = "all" | "Discover" | "Insights" | "Opportunities";

export interface SettingsActivityProps {
  sectionMode: ActivitySectionMode;
  saved?: Set<string>;
  onToggleSave?: (id: string) => void;
  onOpenVideo?: (kind: VideoKind, format: VideoFormat, selected?: SelectedVideo) => void;
  onOpenInsight?: (
    slug: string,
    options?: {
      initialTab?: "overview" | "takeaways" | "images" | "related-videos" | "engage";
      scrollToComments?: boolean;
    },
  ) => void;
  onOpenReelDeck?: (posts: readonly LinkedInVideoPost[], initialIndex: number) => void;
  onOpenCommentSection?: (target: { sourceSection: string; insightSlug?: string }) => void;
  onFeedback?: (msg: string) => void;
}

export interface ActivityVideoItem {
  id: string;
  title: string;
  creator: string;
  subtitle: string;
  description?: string;
  viewsCountLabel?: string;
  poster: string;
  videoSrc: string;
  duration: string;
  format: ActivityMediaFormat;
  kind: VideoKind;
  sourceSection: ActivityMediaSource;
  savedMonth: string;
  monthOrder: number;
  insightSlug?: string;
}

export interface SavedMonthGroup {
  month: string;
  order: number;
  items: ActivityVideoItem[];
}

export interface UnifiedActivityComment {
  id: string;
  origin: "activity" | "insights";
  targetId: string;
  targetTitle: string;
  targetCreator: string;
  targetPoster: string;
  targetDuration: string;
  targetFormat: ActivityMediaFormat;
  sourceSection: Exclude<ActivityMediaSource, "Profile">;
  text: string;
  audioUrl?: string;
  audioDurationSec?: number;
  transcript?: string;
  createdAt: string;
  insightSlug?: string;
}

export interface UnifiedActivityPoll {
  id: string;
  origin: "activity" | "insights";
  targetId: string;
  targetTitle: string;
  targetCreator: string;
  targetSubtitle: string;
  targetPoster: string;
  targetDuration: string;
  targetFormat: ActivityMediaFormat;
  sourceSection: Exclude<ActivityMediaSource, "Profile">;
  question: string;
  options: ActivityPollOption[];
  votedOptionId: string | null;
  totalVotes: number;
  leadingOptionId: string | null;
  createdAt: string;
  status: "Live" | "Closed";
  insightSlug?: string;
}

export interface ActivityVideoLaunchTarget {
  id: string;
  title: string;
  creator: string;
  subtitle: string;
  poster: string;
  videoSrc: string;
  duration: string;
  format: ActivityMediaFormat;
  kind: VideoKind;
  insightSlug?: string;
}

export const SOURCE_FILTER_TABS: readonly { id: ActivitySourceTab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "Discover", label: "Discover" },
  { id: "Insights", label: "Insights" },
  { id: "Opportunities", label: "Opportunities" },
] as const;

export const SECTION_TITLES: Record<ActivitySectionMode, string> = {
  saved: "Saved",
  history: "Watch History",
  comments: "Comments",
  polls: "Polls",
};

const SEEDED_SAVED_MONTHS: Record<string, { month: string; order: number }> = {
  "disc-p1": { month: "December 2026", order: 202612 },
  "ins-07": { month: "December 2026", order: 202612 },
  "deal-04": { month: "December 2026", order: 202612 },
  short02: { month: "November 2026", order: 202611 },
  "disc-p2": { month: "November 2026", order: 202611 },
  "ins-06": { month: "October 2026", order: 202610 },
  "deal-05": { month: "October 2026", order: 202610 },
};

function resolveMonthMeta(id: string, publishedAt?: string): { month: string; order: number } {
  const seeded = SEEDED_SAVED_MONTHS[id];
  if (seeded) return seeded;
  if (publishedAt) {
    const clean = publishedAt.trim();
    if (clean.startsWith("Nov")) return { month: "November 2026", order: 202611 };
    if (clean.startsWith("Oct")) return { month: "October 2026", order: 202610 };
  }
  return { month: "December 2026", order: 202612 };
}

export function HistoryMoreMenu({
  isSaved,
  onSave,
  onShare,
  onRemove,
  overlay = false,
  compact = false,
}: {
  isSaved: boolean;
  onSave: () => void;
  onShare: () => void;
  onRemove: () => void;
  overlay?: boolean;
  compact?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const updatePosition = () => {
      const btn = btnRef.current;
      if (!btn || typeof window === "undefined") return;
      const rect = btn.getBoundingClientRect();
      const menuW = 148;
      const menuH = 128;
      const left = Math.max(8, Math.min(window.innerWidth - menuW - 8, rect.right - menuW));
      const openBelow = rect.bottom + menuH + 10 < window.innerHeight;
      const top = openBelow ? rect.bottom + 6 : Math.max(8, rect.top - menuH - 6);
      setPos({ top, left });
    };

    updatePosition();

    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (!btnRef.current?.contains(target) && !menuRef.current?.contains(target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", updatePosition, true);
    window.addEventListener("resize", updatePosition);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", updatePosition, true);
      window.removeEventListener("resize", updatePosition);
    };
  }, [open]);

  const menuPortal =
    open &&
    pos &&
    typeof document !== "undefined" &&
    createPortal(
      <AnimatePresence>
        <m.div
          ref={menuRef}
          role="menu"
          initial={{ opacity: 0, scale: 0.94, y: -4 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: -4 }}
          transition={{ duration: 0.14, ease: RV_EASE }}
          style={{ position: "fixed", top: pos.top, left: pos.left, width: 148 }}
          onClick={(e) => e.stopPropagation()}
          className="z-[340] p-1.5 rounded-[8px] bg-white dark:bg-[#1a1f2e] border border-[var(--border-subtle)] shadow-[0_14px_34px_rgba(15,23,42,0.22)] dark:shadow-[0_14px_34px_rgba(0,0,0,0.55)]"
        >
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onSave();
            }}
            className="w-full px-2.5 py-2 rounded-[4px] flex items-center gap-2.5 text-[12px] font-bold text-[var(--text-primary)] hover:bg-[#f4f6f9] dark:hover:bg-white/[0.08] cursor-pointer transition"
          >
            {isSaved ? (
              <BookmarkRoundedIcon sx={{ fontSize: 16 }} className="text-[#c81e32]" />
            ) : (
              <BookmarkBorderRoundedIcon sx={{ fontSize: 16 }} />
            )}
            <span>{isSaved ? "Saved" : "Save"}</span>
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onShare();
            }}
            className="w-full px-2.5 py-2 rounded-[4px] flex items-center gap-2.5 text-[12px] font-bold text-[var(--text-primary)] hover:bg-[#f4f6f9] dark:hover:bg-white/[0.08] cursor-pointer transition"
          >
            <ShareRoundedIcon sx={{ fontSize: 15 }} />
            <span>Share</span>
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onRemove();
            }}
            className="w-full px-2.5 py-2 rounded-[4px] flex items-center gap-2.5 text-[12px] font-bold text-[#c81e32] hover:bg-[#fef2f2] dark:hover:bg-[#c81e32]/15 cursor-pointer transition"
          >
            <DeleteOutlineRoundedIcon sx={{ fontSize: 16 }} />
            <span>Remove</span>
          </button>
        </m.div>
      </AnimatePresence>,
      document.body,
    );

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        aria-label="More options"
        aria-expanded={open}
        aria-haspopup="menu"
        className={`${
          compact ? "w-6.5 h-6.5" : "w-7.5 h-7.5"
        } rounded-full grid place-items-center shrink-0 cursor-pointer transition ${
          overlay
            ? "bg-black/65 hover:bg-black/85 text-white"
            : open
              ? "bg-[#f1f5f9] dark:bg-white/[0.12] text-[var(--text-primary)]"
              : "hover:bg-[#f1f5f9] dark:hover:bg-white/[0.08] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        }`}
      >
        <MoreVertRoundedIcon sx={{ fontSize: compact ? 15 : 18 }} />
      </button>
      {menuPortal}
    </>
  );
}

export function ShortsShelfCarousel({
  itemsCount,
  compact = false,
  children,
}: {
  itemsCount: number;
  compact?: boolean;
  children: ReactNode;
}) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkOverflow = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    checkOverflow();
    const el = scrollerRef.current;
    const ro =
      el && typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => checkOverflow())
        : null;
    if (el && ro) ro.observe(el);
    window.addEventListener("resize", checkOverflow);
    const timer = window.setTimeout(checkOverflow, 180);
    return () => {
      window.removeEventListener("resize", checkOverflow);
      window.clearTimeout(timer);
      ro?.disconnect();
    };
  }, [checkOverflow, itemsCount]);

  const scrollRow = (dir: "left" | "right") => {
    const el = scrollerRef.current;
    if (!el) return;
    const step = compact ? 240 : 320;
    el.scrollBy({ left: dir === "right" ? step : -step, behavior: "smooth" });
  };

  return (
    <section className={compact ? "space-y-2" : "space-y-3"}>
      <div className="flex items-center gap-2">
        <span
          className={`${
            compact ? "w-4.5 h-4.5" : "w-5 h-5"
          } rounded-[4px] bg-[#c81e32] text-white grid place-items-center shrink-0`}
        >
          <PlayArrowRoundedIcon sx={{ fontSize: compact ? 12 : 14 }} />
        </span>
        <h3
          className={`${
            compact ? "text-[13.5px]" : "text-[15px]"
          } font-bold tracking-[-0.01em] text-[var(--text-primary)]`}
        >
          Shorts
        </h3>
      </div>

      <div className="relative">
        <AnimatePresence>
          {canScrollLeft && (
            <m.button
              key="shorts-arrow-left"
              type="button"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.15, ease: RV_EASE }}
              onClick={(e) => {
                e.stopPropagation();
                scrollRow("left");
              }}
              aria-label="Scroll Shorts left"
              className={`absolute left-2 ${
                compact ? "top-[94px] w-8 h-8" : "top-[122px] w-9 h-9"
              } -translate-y-1/2 z-20 rounded-full bg-white/95 dark:bg-[#141724]/95 backdrop-blur-md border border-[var(--border-subtle)] hover:bg-[#c81e32] hover:border-[#c81e32] text-[var(--text-primary)] hover:text-white shadow-[0_6px_18px_rgba(15,23,42,0.28)] grid place-items-center cursor-pointer transition`}
            >
              <ChevronLeftRoundedIcon sx={{ fontSize: compact ? 19 : 21 }} />
            </m.button>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {canScrollRight && (
            <m.button
              key="shorts-arrow-right"
              type="button"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.15, ease: RV_EASE }}
              onClick={(e) => {
                e.stopPropagation();
                scrollRow("right");
              }}
              aria-label="Scroll Shorts right"
              className={`absolute right-2 ${
                compact ? "top-[94px] w-8 h-8" : "top-[122px] w-9 h-9"
              } -translate-y-1/2 z-20 rounded-full bg-white/95 dark:bg-[#141724]/95 backdrop-blur-md border border-[var(--border-subtle)] hover:bg-[#c81e32] hover:border-[#c81e32] text-[var(--text-primary)] hover:text-white shadow-[0_6px_18px_rgba(15,23,42,0.28)] grid place-items-center cursor-pointer transition`}
            >
              <ChevronRightRoundedIcon sx={{ fontSize: compact ? 19 : 21 }} />
            </m.button>
          )}
        </AnimatePresence>

        <div
          ref={scrollerRef}
          onScroll={checkOverflow}
          className={`flex items-stretch ${
            compact ? "gap-2.5" : "gap-3"
          } overflow-x-auto no-scrollbar pb-1 scroll-smooth`}
        >
          {children}
        </div>
      </div>
    </section>
  );
}

export function ActivitySkeletonGrid({ variant }: { variant: ActivitySectionMode }) {
  if (variant === "saved") {
    return (
      <div className="space-y-4" role="status" aria-busy="true" aria-label="Loading saved activity">
        <div className="h-4 w-32 rounded-[4px] rv-skeleton" />
        <div className="flex flex-wrap gap-2">
          <div className="h-[132px] w-[234px] rounded-[4px] rv-skeleton" />
          <div className="h-[172px] w-[96px] rounded-[4px] rv-skeleton" />
          <div className="h-[132px] w-[234px] rounded-[4px] rv-skeleton" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3" role="status" aria-busy="true" aria-label="Loading activity">
      {[0, 1, 2].map((idx) => (
        <div
          key={idx}
          className="rounded-[4px] border border-[var(--border-subtle)] p-3.5 flex items-center gap-3"
        >
          <div className="w-16 h-12 rounded-[4px] rv-skeleton shrink-0" />
          <div className="flex-1 space-y-2 min-w-0">
            <div className="h-3.5 w-3/5 rv-skeleton" />
            <div className="h-3 w-4/5 rv-skeleton" />
          </div>
          <div className="h-7 w-16 rounded-full rv-skeleton shrink-0" />
        </div>
      ))}
    </div>
  );
}

function toReelPost(item: {
  id: string;
  title: string;
  creator: string;
  subtitle: string;
  description?: string;
  viewsCountLabel?: string;
  poster: string;
  videoSrc: string;
  duration: string;
  format: ActivityMediaFormat;
  kind: VideoKind;
  sourceSection: string;
}): LinkedInVideoPost {
  const words = item.creator.trim().split(/\s+/).filter(Boolean);
  const creatorInitials =
    words.length >= 2
      ? `${words[0][0]}${words[1][0]}`.toUpperCase()
      : item.creator.slice(0, 2).toUpperCase() || "RV";
  return {
    id: item.id,
    creator: item.creator,
    creatorInitials,
    avatarTone:
      item.sourceSection === "Opportunities"
        ? "#047857"
        : item.sourceSection === "Insights"
          ? "#1e3a8a"
          : "#c81e32",
    actionLabel: item.format === "portrait" ? "shared a short" : "shared a video",
    postedAgo: item.subtitle,
    verified: true,
    topic: item.sourceSection,
    title: item.title,
    poster: item.poster,
    videoSrc: item.videoSrc,
    duration: item.duration,
    format: item.format,
    kind: item.kind,
    contextTitle: item.subtitle,
    contextMeta: item.description || item.sourceSection,
    views: item.viewsCountLabel || "Watched",
    likesCount: "1.4K",
  };
}

export function useSettingsActivityController({
  sectionMode,
  saved,
  onToggleSave,
  onOpenVideo,
  onOpenInsight,
  onOpenReelDeck,
  onOpenCommentSection,
  onFeedback,
}: SettingsActivityProps) {
  const activityStore = useActivityStore();
  const engagementStore = useInsightsEngagementStore();
  const opportunities = useOpportunitiesStore();
  const insights = useInsightsStore();
  const { publishedFilms } = useUploadStore();

  const [sourceTab, setSourceTab] = useState<ActivitySourceTab>("all");
  const [tabLoading, setTabLoading] = useState(false);
  const [commentSearch, setCommentSearch] = useState("");
  const [pollSearch, setPollSearch] = useState("");
  const [lastClearedHistory, setLastClearedHistory] = useState<ActivityHistoryItem[] | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setSourceTab("all");
    setTabLoading(false);
  }, [sectionMode]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const selectSourceTab = (next: ActivitySourceTab) => {
    if (next === sourceTab) return;
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setSourceTab(next);
    setTabLoading(true);
    timerRef.current = window.setTimeout(() => {
      setTabLoading(false);
      timerRef.current = null;
    }, 140);
  };

  const catalogById = useMemo(() => {
    const map = new Map<string, ActivityVideoItem>();

    const mShort = resolveMonthMeta("short02");
    map.set("short02", {
      id: "short02",
      title: "The Reserve · Coastal Courtyard Short",
      creator: "Lodha Luxury",
      subtitle: "Alibaug · Mandwa",
      description: "60-second look inside private courtyard villas near Mandwa jetty.",
      viewsCountLabel: "14.2K views",
      poster: IMAGES.pool,
      videoSrc: VIDEOS.discoverPrimary,
      duration: "0:54",
      format: "portrait",
      kind: "project",
      sourceSection: "Discover",
      savedMonth: mShort.month,
      monthOrder: mShort.order,
    });

    for (const film of publishedFilms) {
      const m = resolveMonthMeta(film.id);
      map.set(film.id, {
        id: film.id,
        title: film.title,
        creator: "Arjun Kapoor",
        subtitle: `${film.building} · ${film.shortAddress}`,
        description: film.caption || `${film.building} · ${film.completeAddress}`,
        viewsCountLabel: "Uploaded",
        poster: film.poster,
        videoSrc: film.videoSrc,
        duration: film.duration,
        format: film.format,
        kind: "property",
        sourceSection: "Discover",
        savedMonth: m.month,
        monthOrder: m.order,
      });
    }

    for (const post of LINKEDIN_VIDEO_POSTS) {
      const m = resolveMonthMeta(post.id);
      map.set(post.id, {
        id: post.id,
        title: post.title,
        creator: post.creator,
        subtitle: post.contextTitle,
        description: `${post.contextTitle} · ${post.contextMeta}`,
        viewsCountLabel: `${post.views} views`,
        poster: post.poster,
        videoSrc: post.videoSrc,
        duration: post.duration,
        format: post.format,
        kind: post.kind,
        sourceSection:
          post.kind === "opportunity"
            ? "Opportunities"
            : post.kind === "education"
              ? "Insights"
              : "Discover",
        savedMonth: m.month,
        monthOrder: m.order,
      });
    }

    for (const shortItem of SHORT_FORM_VIDEOS) {
      const m = resolveMonthMeta(shortItem.id);
      map.set(shortItem.id, {
        id: shortItem.id,
        title: shortItem.title,
        creator: shortItem.creator,
        subtitle: shortItem.topic,
        description: `${shortItem.topic} walkthrough reel`,
        viewsCountLabel: `${shortItem.views} views`,
        poster: shortItem.poster,
        videoSrc: shortItem.videoSrc,
        duration: shortItem.duration,
        format: "portrait",
        kind: shortItem.kind,
        sourceSection:
          shortItem.kind === "opportunity"
            ? "Opportunities"
            : shortItem.kind === "education"
              ? "Insights"
              : "Discover",
        savedMonth: m.month,
        monthOrder: m.order,
      });
    }

    for (const disc of DISCOVER_ITEMS) {
      const m = resolveMonthMeta(disc.id);
      map.set(disc.id, {
        id: disc.id,
        title: disc.title,
        creator: disc.developerOrSource,
        subtitle: `${disc.location} · ${disc.price}`,
        description: `${disc.config} · ${disc.possessionOrAge} · ${disc.verifiedLabel} · ${disc.trendDelta}`,
        viewsCountLabel: disc.trendDelta,
        poster: disc.image,
        videoSrc: disc.videoSrc,
        duration: disc.duration,
        format: "landscape",
        kind: disc.market === "secondary" ? "property" : "project",
        sourceSection: "Discover",
        savedMonth: m.month,
        monthOrder: m.order,
      });
    }

    for (const deal of opportunities) {
      const m = resolveMonthMeta(deal.id);
      map.set(deal.id, {
        id: deal.id,
        title: deal.title,
        creator: deal.developerOrDesk,
        subtitle: `${deal.location} · ${deal.offerValue}`,
        description: deal.recommendationInsight || `${deal.location} · ${deal.savingsOrEdge}`,
        viewsCountLabel: deal.roiPotential,
        poster: deal.image,
        videoSrc: deal.videoSrc,
        duration: deal.duration,
        format: deal.videoFormat === "portrait" ? "portrait" : "landscape",
        kind: "opportunity",
        sourceSection: "Opportunities",
        savedMonth: m.month,
        monthOrder: m.order,
      });
    }

    for (const ins of insights) {
      const m = resolveMonthMeta(ins.id, ins.publishedAt);
      map.set(ins.id, {
        id: ins.id,
        title: ins.title,
        creator: ins.authorName,
        subtitle: ins.category,
        description: ins.summary,
        viewsCountLabel: `${Math.max(1, Math.round(ins.viewsCount / 100) / 10)}K views`,
        poster: ins.videoPoster || ins.coverImage,
        videoSrc: ins.videoSrc || VIDEOS.insightsBanner,
        duration: ins.videoDuration || ins.readTime,
        format: ins.videoFormat === "portrait" ? "portrait" : "landscape",
        kind: "education",
        sourceSection: "Insights",
        savedMonth: m.month,
        monthOrder: m.order,
        insightSlug: ins.slug,
      });
    }

    for (const reel of PROFILE_REELS) {
      const m = resolveMonthMeta(reel.id);
      map.set(reel.id, {
        id: reel.id,
        title: reel.title,
        creator: "Arjun Kapoor",
        subtitle: reel.location,
        poster: reel.image,
        videoSrc: VIDEOS.feedBanner,
        duration: reel.duration,
        format: "portrait",
        kind: "project",
        sourceSection: "Discover",
        savedMonth: m.month,
        monthOrder: m.order,
      });
    }

    for (const vid of PROFILE_LONG_VIDEOS) {
      const m = resolveMonthMeta(vid.id);
      map.set(vid.id, {
        id: vid.id,
        title: vid.title,
        creator: "Arjun Kapoor",
        subtitle: vid.location,
        poster: vid.image,
        videoSrc: VIDEOS.discoverPrimary,
        duration: vid.duration,
        format: "landscape",
        kind: "project",
        sourceSection: "Discover",
        savedMonth: m.month,
        monthOrder: m.order,
      });
    }

    return map;
  }, [insights, opportunities, publishedFilms]);

  const savedItems = useMemo(() => {
    if (!saved || saved.size === 0) return [];
    const list: ActivityVideoItem[] = [];
    for (const id of saved) {
      const matched = catalogById.get(id);
      if (matched) {
        list.push(matched);
      } else {
        const m = resolveMonthMeta(id);
        list.push({
          id,
          title: `Saved Walkthrough · ${id}`,
          creator: "Realty Vids",
          subtitle: "Saved Property Film",
          poster: IMAGES.tower,
          videoSrc: VIDEOS.feedBanner,
          duration: "04:15",
          format: id.includes("short") ? "portrait" : "landscape",
          kind: "project",
          sourceSection: "Discover",
          savedMonth: m.month,
          monthOrder: m.order,
        });
      }
    }
    return list;
  }, [catalogById, saved]);

  const sourceScopedSaved = useMemo(
    () =>
      sourceTab === "all"
        ? savedItems
        : savedItems.filter((item) => item.sourceSection === sourceTab),
    [savedItems, sourceTab],
  );

  const savedShorts = useMemo(
    () => sourceScopedSaved.filter((item) => item.format === "portrait"),
    [sourceScopedSaved],
  );

  const savedMonthGroups = useMemo<SavedMonthGroup[]>(() => {
    const grouped = new Map<string, SavedMonthGroup>();
    for (const item of sourceScopedSaved) {
      if (item.format === "portrait") continue;
      const existing = grouped.get(item.savedMonth);
      if (existing) {
        existing.items.push(item);
      } else {
        grouped.set(item.savedMonth, {
          month: item.savedMonth,
          order: item.monthOrder,
          items: [item],
        });
      }
    }
    return Array.from(grouped.values()).sort((a, b) => b.order - a.order);
  }, [sourceScopedSaved]);

  const sourceScopedHistory = useMemo(
    () =>
      sourceTab === "all"
        ? activityStore.history
        : activityStore.history.filter((item) => item.sourceSection === sourceTab),
    [activityStore.history, sourceTab],
  );

  const historyShorts = useMemo(
    () => sourceScopedHistory.filter((item) => item.format === "portrait"),
    [sourceScopedHistory],
  );

  const historyVideoGroups = useMemo(() => {
    const videosOnly = sourceScopedHistory.filter((item) => item.format !== "portrait");
    const today = videosOnly.filter((item) => item.bucket === "Today");
    const earlier = videosOnly.filter((item) => item.bucket !== "Today");
    return [
      { label: "Today", items: today },
      { label: "Earlier This Week", items: earlier },
    ].filter((group) => group.items.length > 0);
  }, [sourceScopedHistory]);

  const allComments = useMemo<UnifiedActivityComment[]>(() => {
    const insightComments: UnifiedActivityComment[] = engagementStore.messages
      .filter((msg) => msg.authorName === "You")
      .map((msg) => {
        const matchedInsight =
          insights.find((ins) => ins.id === msg.articleId) ?? insights[0];
        return {
          id: msg.id,
          origin: "insights",
          targetId: matchedInsight?.id ?? msg.articleId,
          targetTitle: matchedInsight?.title ?? "Insights Discussion",
          targetCreator: matchedInsight?.authorName ?? "Realty Vids Editorial",
          targetPoster: matchedInsight?.videoPoster || matchedInsight?.coverImage || IMAGES.lounge,
          targetDuration: matchedInsight?.videoDuration || matchedInsight?.readTime || "05:00",
          targetFormat: matchedInsight?.videoFormat === "portrait" ? "portrait" : "landscape",
          sourceSection: "Insights",
          text: msg.text,
          audioUrl: msg.audioUrl,
          audioDurationSec: msg.audioDurationSec,
          transcript: msg.transcript,
          createdAt: msg.createdAt,
          insightSlug: matchedInsight?.slug,
        };
      });

    const baseComments: UnifiedActivityComment[] = activityStore.comments.map((cmt) => ({
      id: cmt.id,
      origin: "activity",
      targetId: cmt.targetId,
      targetTitle: cmt.targetTitle,
      targetCreator: cmt.targetCreator,
      targetPoster: cmt.targetPoster,
      targetDuration: cmt.targetDuration,
      targetFormat: cmt.targetFormat,
      sourceSection: cmt.sourceSection,
      text: cmt.text,
      audioUrl: cmt.audioUrl,
      audioDurationSec: cmt.audioDurationSec,
      transcript: cmt.transcript,
      createdAt: cmt.createdAt,
      insightSlug: cmt.insightSlug,
    }));

    return [...insightComments, ...baseComments];
  }, [activityStore.comments, engagementStore.messages, insights]);

  const sourceScopedComments = useMemo(
    () =>
      sourceTab === "all"
        ? allComments
        : allComments.filter((cmt) => cmt.sourceSection === sourceTab),
    [allComments, sourceTab],
  );

  const filteredComments = useMemo(() => {
    const q = commentSearch.trim().toLowerCase();
    return sourceScopedComments.filter((cmt) => {
      if (
        q &&
        !`${cmt.text} ${cmt.transcript ?? ""} ${cmt.targetTitle} ${cmt.targetCreator}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [sourceScopedComments, commentSearch]);

  const allPolls = useMemo<UnifiedActivityPoll[]>(() => {
    const resolvePollMetrics = (options: readonly ActivityPollOption[]) => {
      const totalVotes = options.reduce((sum, opt) => sum + opt.votes, 0);
      let leading: ActivityPollOption | null = null;
      for (const opt of options) {
        if (!leading || opt.votes > leading.votes) leading = opt;
      }
      return {
        totalVotes,
        leadingOptionId: leading && leading.votes > 0 ? leading.id : null,
      };
    };

    return activityStore.polls
      .filter((poll) => poll.sourceSection === "Opportunities")
      .map((poll) => {
        const { totalVotes, leadingOptionId } = resolvePollMetrics(poll.options);
        return {
          id: poll.id,
          origin: "activity",
          targetId: poll.targetId,
          targetTitle: poll.targetTitle,
          targetCreator: poll.targetCreator,
          targetSubtitle: poll.targetSubtitle,
          targetPoster: poll.targetPoster,
          targetDuration: poll.targetDuration,
          targetFormat: poll.targetFormat,
          sourceSection: "Opportunities",
          question: poll.question,
          options: poll.options,
          votedOptionId: poll.votedOptionId,
          totalVotes,
          leadingOptionId,
          createdAt: poll.createdAt,
          status: poll.status,
          insightSlug: poll.insightSlug,
        };
      });
  }, [activityStore.polls]);

  const sourceScopedPolls = allPolls;

  const filteredPolls = useMemo(() => {
    const q = pollSearch.trim().toLowerCase();
    return sourceScopedPolls.filter((poll) => {
      if (!q) return true;
      const optionLabels = poll.options.map((opt) => opt.label).join(" ");
      return `${poll.question} ${optionLabels} ${poll.targetTitle} ${poll.targetCreator} ${poll.targetSubtitle}`
        .toLowerCase()
        .includes(q);
    });
  }, [pollSearch, sourceScopedPolls]);

  const pollsSummary = useMemo(() => {
    const totalPolls = sourceScopedPolls.length;
    const totalVotes = sourceScopedPolls.reduce((sum, p) => sum + p.totalVotes, 0);
    const livePolls = sourceScopedPolls.filter((p) => p.status === "Live").length;
    return { totalPolls, totalVotes, livePolls };
  }, [sourceScopedPolls]);

  const handleUnsave = (item: ActivityVideoItem) => {
    onToggleSave?.(item.id);
    onFeedback?.(`Removed "${item.title}" from Saved`);
  };

  const isTargetSaved = (targetId: string) => Boolean(saved && saved.has(targetId));

  const handleToggleHistorySave = (item: ActivityHistoryItem) => {
    onToggleSave?.(item.targetId);
    const alreadySaved = isTargetSaved(item.targetId);
    onFeedback?.(
      alreadySaved ? `Removed "${item.title}" from Saved` : `Saved "${item.title}"`,
    );
  };

  const handleShareHistoryItem = (item: ActivityHistoryItem) => {
    if (typeof window !== "undefined") {
      if (navigator.share) {
        void navigator
          .share({
            title: item.title,
            text: `${item.title} · ${item.creator}`,
            url: window.location.href,
          })
          .catch(() => {});
      } else if (navigator.clipboard) {
        void navigator.clipboard.writeText(window.location.href).catch(() => {});
      }
    }
    onFeedback?.(`Shared "${item.title}"`);
  };

  const navigateFullscreenVideo = (target: ActivityVideoLaunchTarget) => {
    const matched = catalogById.get(target.id);
    const resolvedPoster = target.poster || matched?.poster || IMAGES.tower;
    const resolvedVideoSrc =
      target.videoSrc ||
      matched?.videoSrc ||
      (target.format === "portrait" ? VIDEOS.feedBanner : VIDEOS.discoverPrimary);

    if (onOpenReelDeck) {
      let rawDeck: LinkedInVideoPost[] = [];
      if (sectionMode === "saved") {
        const orderedSaved = [
          ...savedShorts,
          ...savedMonthGroups.flatMap((group) => group.items),
        ];
        rawDeck = orderedSaved.map((item) => toReelPost(item));
      } else if (sectionMode === "history") {
        const orderedHistory = [
          ...historyShorts,
          ...historyVideoGroups.flatMap((group) => group.items),
        ];
        rawDeck = orderedHistory.map((item) =>
          toReelPost({
            id: item.targetId,
            title: item.title,
            creator: item.creator,
            subtitle: item.locationOrMeta,
            description: item.description,
            viewsCountLabel: item.viewsCountLabel,
            poster: item.poster,
            videoSrc: item.videoSrc,
            duration: item.duration,
            format: item.format,
            kind:
              item.sourceSection === "Opportunities"
                ? "opportunity"
                : item.sourceSection === "Insights"
                  ? "education"
                  : "project",
            sourceSection: item.sourceSection,
          }),
        );
      }

      if (rawDeck.length === 0) {
        rawDeck = [
          toReelPost({
            id: target.id,
            title: target.title,
            creator: target.creator,
            subtitle: target.subtitle,
            description: matched?.description,
            viewsCountLabel: matched?.viewsCountLabel,
            poster: resolvedPoster,
            videoSrc: resolvedVideoSrc,
            duration: target.duration,
            format: target.format,
            kind: target.kind,
            sourceSection: matched?.sourceSection || "Discover",
          }),
        ];
      }

      const foundIdx = rawDeck.findIndex(
        (post) => post.id === target.id || post.title === target.title,
      );
      onOpenReelDeck(rawDeck, foundIdx >= 0 ? foundIdx : 0);
      return;
    }

    const resolvedSlug = target.insightSlug || matched?.insightSlug;
    if (resolvedSlug && onOpenInsight) {
      onOpenInsight(resolvedSlug);
      return;
    }

    onOpenVideo?.(target.kind, target.format, {
      title: target.title,
      creator: target.creator,
      creatorMeta: target.subtitle,
      poster: resolvedPoster,
      eyebrow: `${target.format === "portrait" ? "SHORT" : "VIDEO"} · ${target.duration}`,
      videoSrc: resolvedVideoSrc,
    });
  };

  const navigateToCommentSection = (cmt: UnifiedActivityComment, isEdit = false) => {
    if (isEdit) {
      onFeedback?.(`Opening ${cmt.sourceSection} to edit comment`);
    }
    onOpenCommentSection?.({
      sourceSection: cmt.sourceSection,
      insightSlug: cmt.insightSlug,
    });
  };

  const handleRemoveHistoryItem = (id: string, title: string) => {
    removeHistoryEntry(id);
    onFeedback?.(`Removed "${title}" from Watch History`);
  };

  const handleClearAllHistory = () => {
    if (activityStore.history.length === 0) return;
    setLastClearedHistory(activityStore.history);
    clearWatchHistory();
    onFeedback?.("Watch history cleared");
  };

  const handleRestoreHistory = () => {
    if (!lastClearedHistory) return;
    restoreWatchHistory(lastClearedHistory);
    setLastClearedHistory(null);
    onFeedback?.("Watch history restored");
  };

  const handleDeleteComment = (cmt: UnifiedActivityComment) => {
    if (cmt.origin === "insights") {
      deleteInsightMessage(cmt.id);
    } else {
      deleteActivityComment(cmt.id);
    }
    onFeedback?.("Comment deleted");
  };

  const handleVotePoll = (poll: UnifiedActivityPoll, optionId: string) => {
    if (poll.status === "Closed") {
      onFeedback?.("This poll is closed");
      return;
    }
    if (poll.origin === "insights") {
      voteInsightPoll(poll.id, optionId);
    } else {
      voteActivityPoll(poll.id, optionId);
    }
    onFeedback?.("Vote recorded");
  };

  const handleDeletePoll = (poll: UnifiedActivityPoll) => {
    if (poll.origin === "insights") {
      deleteInsightPoll(poll.id);
    } else {
      deleteActivityPoll(poll.id);
    }
    onFeedback?.("Poll deleted");
  };

  const navigateToPollVideo = (poll: UnifiedActivityPoll) => {
    navigateFullscreenVideo({
      id: poll.targetId,
      title: poll.targetTitle,
      creator: poll.targetCreator,
      subtitle: poll.targetSubtitle || poll.sourceSection,
      poster: poll.targetPoster,
      videoSrc: "",
      duration: poll.targetDuration,
      format: poll.targetFormat,
      kind:
        poll.sourceSection === "Opportunities"
          ? "opportunity"
          : poll.sourceSection === "Insights"
            ? "education"
            : "project",
      insightSlug: poll.insightSlug,
    });
  };

  return {
    sectionMode,
    sourceTab,
    selectSourceTab,
    tabLoading,
    savedShorts,
    savedMonthGroups,
    sourceScopedHistory,
    historyShorts,
    historyVideoGroups,
    lastClearedHistory,
    handleClearAllHistory,
    handleRestoreHistory,
    handleRemoveHistoryItem,
    isTargetSaved,
    handleToggleHistorySave,
    handleShareHistoryItem,
    filteredComments,
    commentSearch,
    setCommentSearch,
    handleDeleteComment,
    filteredPolls,
    pollsSummary,
    pollSearch,
    setPollSearch,
    handleVotePoll,
    handleDeletePoll,
    navigateToPollVideo,
    handleUnsave,
    navigateFullscreenVideo,
    navigateToCommentSection,
  };
}
