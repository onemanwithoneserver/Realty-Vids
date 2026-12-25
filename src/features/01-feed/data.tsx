import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AVATARS, IMAGES, VIDEOS } from "../../lib/assets";
import { buildVerticalPool } from "../../lib/feed-utils";
import type { PublishedUserFilm } from "../../lib/upload-store";
import { discoverVideoRails } from "../02-across-the-india/data";
import type { SelectedVideo, VideoFormat, VideoKind } from "../../lib/types";

export const page = { path: "/feed", label: "My Feed" } as const;

export const DEFAULT_FEED_TABS = ["All", "Education", "My Home", "Investment"] as const;
export const FEED_TABS = DEFAULT_FEED_TABS;

const CUSTOM_FEED_TABS_KEY = "rv_custom_feed_tabs";
const FEED_TABS_STORAGE_KEY = "rv_feed_tabs_list";

export function loadFeedTabs(): string[] {
  if (typeof window === "undefined") return [...DEFAULT_FEED_TABS];
  try {
    const stored = localStorage.getItem(FEED_TABS_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const withoutAll = parsed.filter(
          (t) => t !== "All" && typeof t === "string" && t.trim().length > 0,
        );
        return ["All", ...withoutAll];
      }
    }
    const raw = localStorage.getItem(CUSTOM_FEED_TABS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return [...new Set([...DEFAULT_FEED_TABS, ...parsed])];
      }
    }
  } catch {}
  return [...DEFAULT_FEED_TABS];
}

export function saveCustomFeedTab(tabName: string): string[] {
  const trimmed = tabName.trim();
  if (!trimmed) return loadFeedTabs();
  const current = loadFeedTabs();
  const next = [...new Set([...current, trimmed])];
  try {
    localStorage.setItem(FEED_TABS_STORAGE_KEY, JSON.stringify(next));
    const customOnly = next.filter((t) => !DEFAULT_FEED_TABS.includes(t as any));
    localStorage.setItem(CUSTOM_FEED_TABS_KEY, JSON.stringify(customOnly));
  } catch {}
  window.dispatchEvent(new CustomEvent("rv:feed-tab-created", { detail: trimmed }));
  return next;
}

export function deleteFeedTab(tabName: string): string[] {
  if (tabName === "All") return loadFeedTabs();
  const current = loadFeedTabs();
  const next = current.filter((t) => t !== tabName);
  try {
    localStorage.setItem(FEED_TABS_STORAGE_KEY, JSON.stringify(next));
    const customOnly = next.filter((t) => !DEFAULT_FEED_TABS.includes(t as any));
    localStorage.setItem(CUSTOM_FEED_TABS_KEY, JSON.stringify(customOnly));
  } catch {}
  window.dispatchEvent(new CustomEvent("rv:feed-tab-deleted", { detail: tabName }));
  return next;
}

export type CreatorLogoKind =
  | "prime"
  | "verification"
  | "ardete"
  | "coastal"
  | "atlas"
  | "realtyvids";

export interface LinkedInVideoPost {
  id: string;
  creator: string;
  creatorInitials: string;
  avatarTone: string;
  avatarImage?: string;
  avatarLogo?: CreatorLogoKind;
  actionLabel: string;
  postedAgo: string;
  verified: boolean;
  topic: string;
  title: string;
  poster: string;
  videoSrc: string;
  duration: string;
  format: VideoFormat;
  kind: VideoKind;
  contextTitle: string;
  contextMeta: string;
  views: string;
  likesCount: string;
  isUserUpload?: boolean;
}

export function mapPublishedFilmsToFeedPosts(
  films: readonly PublishedUserFilm[],
): LinkedInVideoPost[] {
  return films.map((film) => ({
    id: film.id,
    creator: "Arjun Kapoor",
    creatorInitials: "AK",
    avatarTone: "#c81e32",
    avatarImage: AVATARS.arjunKapoor,
    actionLabel: "published a property film",
    postedAgo: film.createdAt,
    verified: true,
    topic: film.topic,
    title: film.title,
    poster: film.poster,
    videoSrc: film.videoSrc,
    duration: film.duration,
    format: film.format,
    kind: "property",
    contextTitle: film.building,
    contextMeta: film.completeAddress,
    views: film.hideCounts ? "Private" : "Just Live",
    likesCount: "1",
    isUserUpload: true,
  }));
}

export const LINKEDIN_VIDEO_POSTS: readonly LinkedInVideoPost[] = [
  {
    id: "feed-post-01",
    creator: "Prime Infra",
    creatorInitials: "P",
    avatarTone: "#1e3a8a",
    avatarLogo: "prime",
    actionLabel: "posted a video",
    postedAgo: "5h ago",
    verified: true,
    topic: "My Home",
    title: "Interior Proportions You'll Love at Aurelia",
    poster: IMAGES.interior,
    videoSrc: VIDEOS.feedBanner,
    duration: "0:48",
    format: "portrait",
    kind: "project",
    contextTitle: "Aurelia Residences · Worli",
    contextMeta: "From ₹6.8 Cr · 3 & 4 BHK",
    views: "9.8K",
    likesCount: "1.4K",
  },
  {
    id: "feed-post-02",
    creator: "Rhea Mehta",
    creatorInitials: "R",
    avatarTone: "#0f766e",
    avatarImage: AVATARS.rheaMehta,
    actionLabel: "shared a podcast",
    postedAgo: "3 days ago",
    verified: true,
    topic: "Education",
    title: "The Future of Urban Real Estate: What to Expect in 2027",
    poster: IMAGES.discover02,
    videoSrc: VIDEOS.insightsBanner,
    duration: "28:10",
    format: "landscape",
    kind: "education",
    contextTitle: "Rhea Mehta · Chief Economist",
    contextMeta: "Macro Outlook & Rates Briefing",
    views: "24.1K",
    likesCount: "3.1K",
  },
  {
    id: "feed-post-03",
    creator: "Mira Shah",
    creatorInitials: "M",
    avatarTone: "#be123c",
    avatarImage: AVATARS.miraShah,
    actionLabel: "posted a video",
    postedAgo: "8h ago",
    verified: true,
    topic: "My Home",
    title: "60 Seconds Inside The Reserve Coastal Courtyard",
    poster: IMAGES.pool,
    videoSrc: VIDEOS.discoverPrimary,
    duration: "0:54",
    format: "portrait",
    kind: "project",
    contextTitle: "The Reserve · Alibaug",
    contextMeta: "From ₹4.25 Cr · Coastal Villas",
    views: "14.2K",
    likesCount: "1.9K",
  },
  {
    id: "feed-post-04",
    creator: "Verification Desk",
    creatorInitials: "V",
    avatarTone: "#047857",
    avatarLogo: "verification",
    actionLabel: "shared a walkthrough",
    postedAgo: "1 day ago",
    verified: true,
    topic: "Investment",
    title: "Lower Parel Registered Comps Breakdown: ₹80L Advantage",
    poster: IMAGES.tower,
    videoSrc: VIDEOS.opportunitiesBanner,
    duration: "14:22",
    format: "landscape",
    kind: "opportunity",
    contextTitle: "Parkside Residences · Lower Parel",
    contextMeta: "₹5.95 Cr · 12% Below Area Benchmark",
    views: "19.7K",
    likesCount: "1.6K",
  },
  {
    id: "feed-post-05",
    creator: "Studio Ardete",
    creatorInitials: "S",
    avatarTone: "#2563eb",
    avatarLogo: "ardete",
    actionLabel: "posted a video",
    postedAgo: "2 days ago",
    verified: true,
    topic: "Education",
    title: "Why Recessed Ceiling Lighting Doubles Perceived Depth",
    poster: IMAGES.lounge,
    videoSrc: VIDEOS.discoverSecondary,
    duration: "0:42",
    format: "portrait",
    kind: "education",
    contextTitle: "Sample Flat Design Checklist",
    contextMeta: "Architecture & Natural Light Notes",
    views: "11.5K",
    likesCount: "1.1K",
  },
  {
    id: "feed-post-06",
    creator: "Vikram Sethi",
    creatorInitials: "V",
    avatarTone: "#b45309",
    avatarImage: AVATARS.vikramSethi,
    actionLabel: "shared a briefing",
    postedAgo: "4 days ago",
    verified: true,
    topic: "Investment",
    title: "Deconstructing 5.8% Net Rental Yields in BKC Commercial",
    poster: IMAGES.skyline,
    videoSrc: VIDEOS.preview,
    duration: "18:45",
    format: "landscape",
    kind: "education",
    contextTitle: "BKC Grade-A Lease Review",
    contextMeta: "5-Year Lock-In · Tenant Covenant",
    views: "16.8K",
    likesCount: "980",
  },
  {
    id: "feed-post-07",
    creator: "Coastal Estates",
    creatorInitials: "C",
    avatarTone: "#0284c7",
    avatarLogo: "coastal",
    actionLabel: "posted a tour",
    postedAgo: "5 days ago",
    verified: true,
    topic: "My Home",
    title: "Inside a 4,200 Sq Ft Assagao Laterite Villa With Private Pool",
    poster: IMAGES.discover05,
    videoSrc: VIDEOS.discoverPrimary,
    duration: "0:56",
    format: "portrait",
    kind: "property",
    contextTitle: "Assagao Sanctuary · North Goa",
    contextMeta: "₹8.9 Cr · Ready to Move · Private Courtyard",
    views: "22.4K",
    likesCount: "2.7K",
  },
  {
    id: "feed-post-08",
    creator: "Corridor Atlas",
    creatorInitials: "A",
    avatarTone: "#4338ca",
    avatarLogo: "atlas",
    actionLabel: "shared an analysis",
    postedAgo: "6 days ago",
    verified: true,
    topic: "Investment",
    title: "Why Kokapet & Neopolis Are Leading Hyderabad Luxury Appreciation",
    poster: IMAGES.discover07,
    videoSrc: VIDEOS.opportunitiesBanner,
    duration: "11:18",
    format: "landscape",
    kind: "project",
    contextTitle: "Neopolis Skyline · Hyderabad",
    contextMeta: "+16.4% YoY · ORR Connectivity",
    views: "18.9K",
    likesCount: "1.5K",
  },
  {
    id: "feed-post-09",
    creator: "Design Desk",
    creatorInitials: "D",
    avatarTone: "#9333ea",
    avatarImage: IMAGES.lounge,
    actionLabel: "posted a reel",
    postedAgo: "1 week ago",
    verified: true,
    topic: "Education",
    title: "3 Floor-Plan Red Flags to Spot in Under 60 Seconds",
    poster: IMAGES.discover09,
    videoSrc: VIDEOS.feedBanner,
    duration: "0:49",
    format: "portrait",
    kind: "education",
    contextTitle: "Buyer Floor-Plan Audit",
    contextMeta: "Cross-Ventilation · Carpet Efficiency",
    views: "31.2K",
    likesCount: "4.2K",
  },
  {
    id: "feed-post-10",
    creator: "Bengaluru Desk",
    creatorInitials: "B",
    avatarTone: "#334155",
    avatarLogo: "realtyvids",
    actionLabel: "posted a walkthrough",
    postedAgo: "1 week ago",
    verified: true,
    topic: "My Home",
    title: "Canopy Living in Indiranagar: Terraced Sky Villas Tour",
    poster: IMAGES.discover11,
    videoSrc: VIDEOS.discoverSecondary,
    duration: "0:52",
    format: "portrait",
    kind: "project",
    contextTitle: "Canopy Estates · Bengaluru",
    contextMeta: "From ₹5.4 Cr · 4 BHK Sky Villas",
    views: "15.6K",
    likesCount: "1.8K",
  },
] as const;

export function useInfiniteFeedPosts(
  posts: readonly LinkedInVideoPost[],
  resetKey: string,
  batchSize = 6,
) {
  const [visibleCount, setVisibleCount] = useState(batchSize);
  const [loading, setLoading] = useState(false);
  const [sentinelNode, setSentinelNode] = useState<HTMLDivElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const loadingRef = useRef(false);

  const sentinelRef = useCallback((node: HTMLDivElement | null) => {
    setSentinelNode(node);
  }, []);

  const clearPendingTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    loadingRef.current = false;
  }, []);

  useEffect(() => {
    clearPendingTimer();
    setVisibleCount(batchSize);
    setLoading(false);
  }, [batchSize, clearPendingTimer, resetKey]);

  useEffect(() => clearPendingTimer, [clearPendingTimer]);

  useEffect(() => {
    if (posts.length === 0 || !sentinelNode) return;
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || loadingRef.current) return;
        observer.disconnect();
        loadingRef.current = true;
        setLoading(true);
        timerRef.current = window.setTimeout(() => {
          setVisibleCount((current) => current + batchSize);
          setLoading(false);
          loadingRef.current = false;
          timerRef.current = null;
        }, 260);
      },
      { rootMargin: "280px 0px" },
    );
    observer.observe(sentinelNode);
    return () => observer.disconnect();
  }, [batchSize, posts.length, resetKey, sentinelNode, visibleCount]);

  const feedEntries = useMemo(() => {
    if (posts.length === 0) return [];
    return Array.from({ length: visibleCount }, (_, idx) => {
      const sourceIndex = idx % posts.length;
      const post = posts[sourceIndex];
      return {
        post,
        sourceIndex,
        renderKey: `${post.id}-stream-${idx}`,
      };
    });
  }, [posts, visibleCount]);

  return { feedEntries, loading, sentinelRef };
}

export function formatVideoClock(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

export function useLikedPosts() {
  const [likedIds, setLikedIds] = useState<Set<string>>(() => new Set());

  const toggleLike = useCallback((id: string) => {
    setLikedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  return { likedIds, toggleLike };
}

export function useInlinePostPlayer(isActive: boolean, activeKey?: string) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const ensurePlayback = useCallback(() => {
    const vid = videoRef.current;
    if (!vid || paused) return;
    vid.play().catch(() => {
      vid.muted = true;
      setMuted(true);
      vid.play().catch(() => {});
    });
  }, [paused]);

  useEffect(() => {
    setPaused(false);
    setProgress(0);
    setCurrentTime(0);
    setDuration(0);
    const vid = videoRef.current;
    if (vid) {
      vid.muted = muted;
      vid.play().catch(() => {
        vid.muted = true;
        setMuted(true);
        vid.play().catch(() => {});
      });
    }
  }, [activeKey]);

  const togglePlayPause = useCallback(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setPaused(false);
    } else {
      vid.pause();
      setPaused(true);
    }
  }, []);

  const toggleMute = useCallback(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setMuted(vid.muted);
  }, []);

  const seekTo = useCallback((pct: number) => {
    const vid = videoRef.current;
    if (!vid || !vid.duration) return;
    const nextTime = (pct / 100) * vid.duration;
    vid.currentTime = nextTime;
    setProgress(pct);
    setCurrentTime(nextTime);
  }, []);

  const onTimeUpdate = useCallback(() => {
    const vid = videoRef.current;
    if (!vid || !vid.duration) return;
    setCurrentTime(vid.currentTime);
    setDuration(vid.duration);
    setProgress((vid.currentTime / vid.duration) * 100);
  }, []);

  return {
    videoRef,
    paused: isActive ? paused : false,
    muted,
    progress,
    currentTime,
    duration,
    ensurePlayback,
    togglePlayPause,
    toggleMute,
    seekTo,
    onTimeUpdate,
    onPlayStateChange: (isPaused: boolean) => setPaused(isPaused),
  };
}

export interface ShortFormVideo {
  id: string;
  title: string;
  creator: string;
  creatorInitials: string;
  topic: "Education" | "My Home" | "Investment";
  duration: string;
  views: string;
  poster: string;
  videoSrc: string;
  kind: VideoKind;
}

export const SHORT_FORM_VIDEOS: readonly ShortFormVideo[] = [
  {
    id: "short-reel-01",
    title: "Why this room feels 30% larger",
    creator: "Studio Ardete",
    creatorInitials: "SA",
    topic: "My Home",
    duration: "0:48",
    views: "18.4K",
    poster: IMAGES.interior,
    videoSrc: VIDEOS.feedBanner,
    kind: "project",
  },
  {
    id: "short-reel-02",
    title: "Worli Seafront in 60 seconds",
    creator: "Rhea Mehta",
    creatorInitials: "RM",
    topic: "Education",
    duration: "0:57",
    views: "24.1K",
    poster: IMAGES.city,
    videoSrc: VIDEOS.insightsBanner,
    kind: "education",
  },
  {
    id: "short-reel-03",
    title: "The quiet luxury material check",
    creator: "Mira Shah",
    creatorInitials: "MS",
    topic: "My Home",
    duration: "0:42",
    views: "14.9K",
    poster: IMAGES.pool,
    videoSrc: VIDEOS.discoverPrimary,
    kind: "project",
  },
  {
    id: "short-reel-04",
    title: "1 rental yield trap to avoid",
    creator: "Vikram Sethi",
    creatorInitials: "VS",
    topic: "Investment",
    duration: "0:51",
    views: "21.3K",
    poster: IMAGES.lounge,
    videoSrc: VIDEOS.opportunitiesBanner,
    kind: "opportunity",
  },
] as const;

export const FEED_HERO = {
  image: IMAGES.tower,
  videoSrc: VIDEOS.feedBanner,
  eyebrow: "FEATURED FOR YOU",
  title: "Aurelia: Above the expected",
  creator: "Realty Vids Studios",
  category: "Personalised project film · Worli",
  duration: "06:24",
  summary:
    "A quiet cinematic journey through a new Worli address, curated around your recent South Mumbai shortlists.",
  badge: "REALTY VIDS ORIGINAL",
} as const;

export const QUICK_SHORTS = [
  {
    image: IMAGES.interior,
    title: "Why this room feels larger",
    creator: "Studio Ardete",
    duration: "0:48",
    kind: "project" as VideoKind,
  },
  {
    image: IMAGES.city,
    title: "Worli in 60 seconds",
    creator: "Realty Vids",
    duration: "0:57",
    kind: "education" as VideoKind,
  },
  {
    image: IMAGES.pool,
    title: "The quiet luxury test",
    creator: "Mira Shah",
    duration: "0:42",
    kind: "project" as VideoKind,
  },
  {
    image: IMAGES.lounge,
    title: "One detail to notice",
    creator: "Design Desk",
    duration: "0:51",
    kind: "project" as VideoKind,
  },
] as const;

export const feedVerticalPool = buildVerticalPool(
  "feed",
  [
    "A calm first look at Mumbai’s next waterfront address",
    "Three details worth noticing before a site visit",
    "Why this floor plan works harder than it looks",
    "The neighbourhood walk buyers usually miss",
    "Inside a home shaped around natural light",
    "What ₹6 crore buys across three Mumbai micro-markets",
    "A creator’s guide to reading the sample apartment",
    "The design move that makes this villa feel private",
    "Construction progress, explained without the jargon",
    "A saved topic returns with a clearer market update",
  ],
  "project",
  ["For You", "Design", "Neighbourhood", "Market"],
  ["Worli", "Bandra West", "Alibaug", "Powai", "Lower Parel"],
  ["Realty Vids Studios", "Mira Shah", "Aarav Mehta", "Studio Ardete"],
  0,
);

export { discoverVideoRails };

export interface FeedProps {
  saved: Set<string>;
  toggle: (id: string) => void;
  onVideo: (kind: VideoKind, format?: VideoFormat, selected?: SelectedVideo) => void;
  onProject: () => void;
  onCreateFeed: () => void;
  onLocation?: () => void;
  onOpenThirdParty?: () => void;
  onOpenOwnProfile?: () => void;
  previewPaused: boolean;
}
