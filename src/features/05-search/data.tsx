import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { IMAGES, VIDEOS } from "../../lib/assets";
import type { PublishedUserFilm } from "../../lib/upload-store";
import type { SelectedVideo, VideoFormat, VideoKind } from "../../lib/types";
import { mapPublishedFilmsToFeedPosts, type LinkedInVideoPost } from "../01-feed/data";

export const page = { path: "/search", label: "Search" } as const;

export const SEARCH_CATEGORIES = [
  "All",
  "Reels",
  "Projects",
  "Properties",
  "Builders",
  "Cities & localities",
] as const;

export const RECENT_SEARCHES = [
  "3 BHK in Worli",
  "New launches in Bandra",
  "Villas near Mandwa Jetty",
  "Reels",
] as const;

export const POPULAR_LOCATIONS = [
  { rank: "01", place: "Worli", count: "42 projects" },
  { rank: "02", place: "Bandra West", count: "31 projects" },
  { rank: "03", place: "Alibaug", count: "18 projects" },
  { rank: "04", place: "Lower Parel", count: "26 projects" },
] as const;

export interface SearchExploreItem {
  id: string;
  image: string;
  type: string;
  category: string;
  title: string;
  meta: string;
  metric: string;
  creator: string;
  target: "project" | "property" | "location" | "video";
  isReel?: boolean;
  duration?: string;
  videoKind?: VideoKind;
  videoFormat?: VideoFormat;
  videoSrc?: string;
}

export const SEARCH_EXPLORE_GRID: readonly SearchExploreItem[] = [
  {
    id: "exp-aurelia",
    image: IMAGES.tower,
    type: "LONG",
    category: "Long Videos",
    title: "Aurelia Seafront Sky-Deck Full Walkthrough",
    meta: "Worli · K Raheja · 3 & 4 BHK",
    metric: "18.4K views",
    creator: "K Raheja Corp",
    target: "video",
    isReel: false,
    duration: "08:42",
    videoKind: "property",
    videoFormat: "landscape",
    videoSrc: VIDEOS.feedBanner,
  },
  {
    id: "exp-altamount",
    image: IMAGES.interior,
    type: "LONG",
    category: "Long Videos",
    title: "Sea-Facing 3 BHK Suite Architectural Film",
    meta: "Altamount Rd · 2,480 sq ft",
    metric: "12.9K views",
    creator: "South Mumbai Desk",
    target: "video",
    isReel: false,
    duration: "11:15",
    videoKind: "property",
    videoFormat: "landscape",
    videoSrc: VIDEOS.insightsBanner,
  },
  {
    id: "exp-reel-skylobby",
    image: IMAGES.discover01,
    type: "SHORT",
    category: "Short Videos",
    title: "Sky-Deck Sunset Walkthrough",
    meta: "Worli Sea Face · Quick Reel",
    metric: "14.2K views",
    creator: "Realty Vids Studios",
    target: "video",
    isReel: true,
    duration: "0:42",
    videoKind: "property",
    videoFormat: "portrait",
    videoSrc: VIDEOS.feedBanner,
  },
  {
    id: "exp-reserve",
    image: IMAGES.pool,
    type: "LONG",
    category: "Long Videos",
    title: "The Reserve Coastal Villas Guided Tour",
    meta: "Alibaug · Lodha · Private Pool",
    metric: "21.6K views",
    creator: "Lodha Luxury",
    target: "video",
    isReel: false,
    duration: "09:34",
    videoKind: "property",
    videoFormat: "landscape",
    videoSrc: VIDEOS.discoverPrimary,
  },
  {
    id: "exp-maison77",
    image: IMAGES.lounge,
    type: "SHORT",
    category: "Short Videos",
    title: "Maison 77 Terrace Duplex in 45s",
    meta: "Bandra West · 4 BHK Penthouse",
    metric: "16.1K views",
    creator: "Bandra Advisory",
    target: "video",
    isReel: true,
    duration: "0:45",
    videoKind: "property",
    videoFormat: "portrait",
    videoSrc: VIDEOS.discoverSecondary,
  },
  {
    id: "exp-reel-bandra",
    image: IMAGES.discover05,
    type: "SHORT",
    category: "Short Videos",
    title: "Courtyard & Private Pool Tour",
    meta: "Mandwa Coastal Belt · Vertical Tour",
    metric: "9.8K views",
    creator: "Prime Infra",
    target: "video",
    isReel: true,
    duration: "0:54",
    videoKind: "property",
    videoFormat: "portrait",
    videoSrc: VIDEOS.discoverPrimary,
  },
  {
    id: "exp-lodha",
    image: IMAGES.discover07,
    type: "LONG",
    category: "Long Videos",
    title: "Inside South Mumbai Signature Residences",
    meta: "Worli · Registered Comps & Interiors",
    metric: "24.3K views",
    creator: "Lodha Group",
    target: "video",
    isReel: false,
    duration: "14:22",
    videoKind: "property",
    videoFormat: "landscape",
    videoSrc: VIDEOS.opportunitiesBanner,
  },
  {
    id: "exp-worli-corridor",
    image: IMAGES.aerial,
    type: "LONG",
    category: "Long Videos",
    title: "Worli Seafront Drone & Daylight Study",
    meta: "42 projects · Full corridor tour",
    metric: "17.5K views",
    creator: "Corridor Atlas",
    target: "video",
    isReel: false,
    duration: "07:50",
    videoKind: "property",
    videoFormat: "landscape",
    videoSrc: VIDEOS.preview,
  },
  {
    id: "exp-bkc-suites",
    image: IMAGES.skyline,
    type: "LONG",
    category: "Long Videos",
    title: "One BKC Corner Residences Briefing",
    meta: "BKC · Grade-A Mixed Use",
    metric: "15.8K views",
    creator: "Institutional Desk",
    target: "video",
    isReel: false,
    duration: "18:45",
    videoKind: "education",
    videoFormat: "landscape",
    videoSrc: VIDEOS.preview,
  },
  {
    id: "exp-pali-hill",
    image: IMAGES.discover09,
    type: "SHORT",
    category: "Short Videos",
    title: "Pali Hill Canopy Residence Peek",
    meta: "Bandra West · Ready to move",
    metric: "10.4K views",
    creator: "Heritage Resale",
    target: "video",
    isReel: true,
    duration: "0:49",
    videoKind: "property",
    videoFormat: "portrait",
    videoSrc: VIDEOS.discoverSecondary,
  },
  {
    id: "exp-skyline-south",
    image: IMAGES.city,
    type: "LONG",
    category: "Long Videos",
    title: "South Mumbai Harbourfront Skyline Tour",
    meta: "Cuffe Parade · Full Aerial Walkthrough",
    metric: "19.1K views",
    creator: "Corridor Atlas",
    target: "video",
    isReel: false,
    duration: "10:08",
    videoKind: "property",
    videoFormat: "landscape",
    videoSrc: VIDEOS.insightsBanner,
  },
  {
    id: "exp-marina-terrace",
    image: IMAGES.discover02,
    type: "LONG",
    category: "Long Videos",
    title: "Marina Crest Sky Suites Inside Tour",
    meta: "Marine Drive · Oberoi Realty",
    metric: "22.7K views",
    creator: "Oberoi Advisory",
    target: "video",
    isReel: false,
    duration: "12:30",
    videoKind: "property",
    videoFormat: "landscape",
    videoSrc: VIDEOS.feedBanner,
  },
  {
    id: "exp-reel-oberoi",
    image: IMAGES.discover04,
    type: "SHORT",
    category: "Short Videos",
    title: "360° Seafront Penthouse Reel",
    meta: "Worli Point · 5,200 sq ft Duplex",
    metric: "19.4K views",
    creator: "Realty Vids Studios",
    target: "video",
    isReel: true,
    duration: "0:38",
    videoKind: "property",
    videoFormat: "portrait",
    videoSrc: VIDEOS.preview,
  },
  {
    id: "exp-malabar-resale",
    image: IMAGES.discover06,
    type: "LONG",
    category: "Long Videos",
    title: "Malabar Hill Private Garden Estate Film",
    meta: "Walkeshwar · 4 BHK Heritage",
    metric: "13.2K views",
    creator: "Private Mandate",
    target: "video",
    isReel: false,
    duration: "09:12",
    videoKind: "property",
    videoFormat: "landscape",
    videoSrc: VIDEOS.opportunitiesBanner,
  },
  {
    id: "exp-juhu-bungalow",
    image: IMAGES.discover08,
    type: "LONG",
    category: "Long Videos",
    title: "Juhu Tara Beachfront Villa Deep Dive",
    meta: "Juhu · Private Plunge Pool",
    metric: "20.5K views",
    creator: "Coastal Estates",
    target: "video",
    isReel: false,
    duration: "15:04",
    videoKind: "property",
    videoFormat: "landscape",
    videoSrc: VIDEOS.discoverPrimary,
  },
  {
    id: "exp-reel-alibaug",
    image: IMAGES.discover10,
    type: "SHORT",
    category: "Short Videos",
    title: "Mandwa Jetty Aerial Flyover",
    meta: "Alibaug · 18 mins from SoBo",
    metric: "11.6K views",
    creator: "Prime Infra",
    target: "video",
    isReel: true,
    duration: "0:51",
    videoKind: "property",
    videoFormat: "portrait",
    videoSrc: VIDEOS.insightsBanner,
  },
  {
    id: "exp-lower-parel",
    image: IMAGES.discover11,
    type: "SHORT",
    category: "Short Videos",
    title: "Parkside Atelier Living Room Check",
    meta: "Lower Parel · Possession 2027",
    metric: "8.9K views",
    creator: "Atelier Living",
    target: "video",
    isReel: true,
    duration: "0:44",
    videoKind: "property",
    videoFormat: "portrait",
    videoSrc: VIDEOS.feedBanner,
  },
  {
    id: "exp-prabhadevi",
    image: IMAGES.discover12,
    type: "LONG",
    category: "Long Videos",
    title: "Bayview Sovereign Corner Suite Tour",
    meta: "Prabhadevi · Sea-Facing Layout",
    metric: "16.3K views",
    creator: "Sovereign Dev",
    target: "video",
    isReel: false,
    duration: "06:55",
    videoKind: "property",
    videoFormat: "landscape",
    videoSrc: VIDEOS.discoverSecondary,
  },
  {
    id: "exp-sewri-corridor",
    image: IMAGES.discover13,
    type: "SHORT",
    category: "Short Videos",
    title: "MTHL Eastern Waterfront Sunset Cut",
    meta: "Sewri–Wadala Growth Node",
    metric: "13.7K views",
    creator: "Corridor Atlas",
    target: "video",
    isReel: true,
    duration: "0:57",
    videoKind: "property",
    videoFormat: "portrait",
    videoSrc: VIDEOS.opportunitiesBanner,
  },
  {
    id: "exp-bandra-club",
    image: IMAGES.discover03,
    type: "LONG",
    category: "Long Videos",
    title: "Carter Road Sunset Duplex Full Film",
    meta: "Bandra West · Unobstructed Sea",
    metric: "25.1K views",
    creator: "Bandra Advisory",
    target: "video",
    isReel: false,
    duration: "13:18",
    videoKind: "property",
    videoFormat: "landscape",
    videoSrc: VIDEOS.preview,
  },
] as const;

export function useInfiniteExploreFeed(
  items: readonly SearchExploreItem[],
  query: string,
  batchSize: number,
) {
  const isFiltering = query.trim().length > 0;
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
  }, [batchSize, clearPendingTimer, query]);

  useEffect(() => clearPendingTimer, [clearPendingTimer]);

  useEffect(() => {
    if (isFiltering || items.length === 0 || !sentinelNode) return;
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
      { rootMargin: "260px 0px" },
    );
    observer.observe(sentinelNode);
    return () => observer.disconnect();
  }, [batchSize, isFiltering, items.length, sentinelNode, visibleCount]);

  const feedItems = useMemo(() => {
    if (isFiltering) {
      return items.map((item, idx) => ({ item, renderKey: `${item.id}-q-${idx}` }));
    }
    if (items.length === 0) return [];
    return Array.from({ length: visibleCount }, (_, idx) => {
      const item = items[idx % items.length];
      return { item, renderKey: `${item.id}-${idx}` };
    });
  }, [isFiltering, items, visibleCount]);

  return {
    feedItems,
    loading,
    sentinelRef,
    isInfinite: !isFiltering && items.length > 0,
  };
}

export const FEATURED_SEARCH_RESULTS = [
  {
    id: "aurelia",
    image: IMAGES.tower,
    type: "PROJECT",
    category: "Projects",
    title: "Aurelia Residences",
    meta: "Worli · K Raheja · From ₹6.8 Cr",
    target: "project" as const,
  },
  {
    id: "altamount",
    image: IMAGES.interior,
    type: "PROPERTY",
    category: "Properties",
    title: "Sea-facing residence",
    meta: "Altamount Rd · 3 BHK · ₹9.4 Cr",
    target: "property" as const,
  },
  {
    id: "reserve",
    image: IMAGES.pool,
    type: "PROJECT",
    category: "Projects",
    title: "The Reserve",
    meta: "Alibaug · Lodha · From ₹4.25 Cr",
    target: "project" as const,
  },
  {
    id: "lodha",
    monogram: "LO",
    type: "BUILDER",
    category: "Builders",
    title: "Lodha",
    meta: "18 verified projects across Mumbai",
    target: "project" as const,
  },
  {
    id: "worli",
    pin: true,
    type: "LOCALITY",
    category: "Cities & localities",
    title: "Worli, Mumbai",
    meta: "42 projects · 186 video tours",
    target: "location" as const,
  },
  {
    id: "bkc",
    pin: true,
    type: "LANDMARK",
    category: "Cities & localities",
    title: "Bandra Kurla Complex",
    meta: "19 projects within 5 km",
    target: "location" as const,
  },
] as const;

export interface SearchProfileItem {
  id: string;
  handle: string;
  name: string;
  subtitle: string;
  avatar: string;
  verified?: boolean;
  keywords: string;
  target: "expert" | "project";
}

export interface SearchPlaceItem {
  id: string;
  name: string;
  subtitle: string;
  metric: string;
  keywords: string;
}

export const SEARCH_PROFILES: readonly SearchProfileItem[] = [
  {
    id: "prof-kraheja",
    handle: "krahejacorp",
    name: "K Raheja Corp",
    subtitle: "Builder · Aurelia Residences, Worli · 142K followers",
    avatar: IMAGES.tower,
    verified: true,
    keywords: "worli aurelia residences builder developer luxury 3 bhk seafront",
    target: "project",
  },
  {
    id: "prof-lodha",
    handle: "lodhaluxury",
    name: "Lodha Luxury",
    subtitle: "Builder · 18 verified RERA towers · Mumbai & Alibaug",
    avatar: IMAGES.discover07,
    verified: true,
    keywords: "lodha reserve coastal villas alibaug worli lower parel builder",
    target: "project",
  },
  {
    id: "prof-realtyvids",
    handle: "realtyvids.studios",
    name: "Realty Vids Studios",
    subtitle: "Architectural Films · 186 video tours · 28K followers",
    avatar: IMAGES.discover01,
    verified: true,
    keywords: "reel video tour sky-deck penthouse worli architectural film",
    target: "expert",
  },
  {
    id: "prof-bandra",
    handle: "bandraadvisory",
    name: "Bandra Advisory",
    subtitle: "Property Desk · Bandra West, Pali Hill & Carter Rd",
    avatar: IMAGES.lounge,
    verified: true,
    keywords: "bandra west pali hill carter road maison 77 duplex 4 bhk",
    target: "expert",
  },
  {
    id: "prof-oberoi",
    handle: "oberoirealty",
    name: "Oberoi Advisory",
    subtitle: "Builder · Marina Crest Sky Suites · Marine Drive",
    avatar: IMAGES.discover02,
    verified: true,
    keywords: "oberoi marine drive marina crest sky suites south mumbai",
    target: "project",
  },
  {
    id: "prof-southmumbai",
    handle: "southmumbaidesk",
    name: "South Mumbai Desk",
    subtitle: "Luxury Resale · Altamount Rd & Malabar Hill",
    avatar: IMAGES.interior,
    verified: false,
    keywords: "altamount road malabar hill walkeshwar 3 bhk 4 bhk sea-facing",
    target: "expert",
  },
  {
    id: "prof-primeinfra",
    handle: "primeinfra",
    name: "Prime Infra",
    subtitle: "Coastal & Villa Tours · Mandwa Jetty & Alibaug",
    avatar: IMAGES.discover05,
    verified: true,
    keywords: "mandwa jetty alibaug coastal villa pool tour reel",
    target: "expert",
  },
  {
    id: "prof-coastal",
    handle: "coastalestates",
    name: "Coastal Estates",
    subtitle: "Bungalows & Villas · Juhu Tara & Alibaug",
    avatar: IMAGES.discover08,
    verified: false,
    keywords: "juhu tara beachfront villa bungalow pool",
    target: "expert",
  },
] as const;

export const SEARCH_PLACES: readonly SearchPlaceItem[] = [
  {
    id: "place-worli",
    name: "Worli, Mumbai",
    subtitle: "42 projects · 186 video tours",
    metric: "₹82K / sq ft",
    keywords: "worli seafront sea face sky-deck aurelia penthouse 3 bhk",
  },
  {
    id: "place-bandra",
    name: "Bandra West, Mumbai",
    subtitle: "31 projects · Pali Hill & Carter Road",
    metric: "₹94K / sq ft",
    keywords: "bandra west pali hill carter road maison 77 duplex",
  },
  {
    id: "place-alibaug",
    name: "Alibaug & Mandwa Jetty",
    subtitle: "18 coastal villa projects · 18 mins from SoBo",
    metric: "From ₹4.25 Cr",
    keywords: "alibaug mandwa jetty coastal villas reserve pool",
  },
  {
    id: "place-altamount",
    name: "Altamount Road, South Mumbai",
    subtitle: "14 heritage & sea-facing residences",
    metric: "₹1.15L / sq ft",
    keywords: "altamount road south mumbai malabar hill walkeshwar cuffe parade",
  },
  {
    id: "place-bkc",
    name: "Bandra Kurla Complex (BKC)",
    subtitle: "19 Grade-A mixed-use & corner residences",
    metric: "From ₹7.5 Cr",
    keywords: "bkc bandra kurla complex corner residences",
  },
  {
    id: "place-lower-parel",
    name: "Lower Parel & Prabhadevi",
    subtitle: "26 towers · Parkside & Bayview corridors",
    metric: "From ₹5.4 Cr",
    keywords: "lower parel prabhadevi parkside bayview sovereign",
  },
  {
    id: "place-juhu",
    name: "Juhu Tara Road, Mumbai",
    subtitle: "11 beachfront villas & low-rise estates",
    metric: "₹24.0 Cr avg",
    keywords: "juhu tara beachfront villa bungalow",
  },
  {
    id: "place-sewri",
    name: "Sewri–Wadala (MTHL Corridor)",
    subtitle: "Eastern waterfront growth node",
    metric: "+18% YoY",
    keywords: "sewri wadala mthl eastern waterfront growth",
  },
] as const;

export function getInstagramSearchResults(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) {
    return {
      profiles: [] as SearchProfileItem[],
      places: [] as SearchPlaceItem[],
      posts: SEARCH_EXPLORE_GRID as readonly SearchExploreItem[],
    };
  }

  const profiles = SEARCH_PROFILES.filter(
    (p) =>
      p.handle.toLowerCase().includes(q) ||
      p.name.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q) ||
      p.keywords.toLowerCase().includes(q),
  );

  const places = SEARCH_PLACES.filter(
    (pl) =>
      pl.name.toLowerCase().includes(q) ||
      pl.subtitle.toLowerCase().includes(q) ||
      pl.metric.toLowerCase().includes(q) ||
      pl.keywords.toLowerCase().includes(q),
  );

  const posts = SEARCH_EXPLORE_GRID.filter(
    (item) =>
      item.title.toLowerCase().includes(q) ||
      item.meta.toLowerCase().includes(q) ||
      item.type.toLowerCase().includes(q) ||
      item.metric.toLowerCase().includes(q) ||
      item.creator.toLowerCase().includes(q),
  );

  return { profiles, places, posts };
}

export interface SearchPageProps {
  saved?: Set<string>;
  toggle?: (id: string) => void;
  onBack?: () => void;
  onVideo?: (kind: VideoKind, format?: VideoFormat, selected?: SelectedVideo) => void;
  onProject: () => void;
  onProperty: () => void;
  onLocation: () => void;
  onExpert?: () => void;
}

const SEARCH_AVATAR_TONES = [
  "#7c3aed",
  "#e11d48",
  "#0284c7",
  "#059669",
] as const;

const SEARCH_LIKE_COUNTS = ["1.4K", "1.1K", "2.3K", "1.6K"] as const;

export const SEARCH_VIDEO_POSTS: readonly LinkedInVideoPost[] = SEARCH_EXPLORE_GRID.map(
  (item, idx) => ({
    id: item.id,
    creator: item.creator,
    creatorInitials: item.creator.trim().charAt(0).toUpperCase() || "R",
    avatarTone: SEARCH_AVATAR_TONES[idx % SEARCH_AVATAR_TONES.length],
    actionLabel: item.isReel ? "posted a short" : "posted a full tour",
    postedAgo: `${(idx % 6) + 2}h ago`,
    verified: true,
    topic:
      item.videoKind === "property"
        ? "My Home"
        : item.videoKind === "education"
          ? "Education"
          : "Investment",
    title: item.title,
    poster: item.image,
    videoSrc: item.videoSrc ?? VIDEOS.feedBanner,
    duration: item.duration ?? (item.isReel ? "0:45" : "08:15"),
    format: item.videoFormat ?? (item.isReel ? "portrait" : "landscape"),
    kind: item.videoKind ?? "property",
    contextTitle: item.meta,
    contextMeta: `${item.metric} · ${item.duration ?? (item.isReel ? "0:45" : "08:15")}`,
    views: item.metric,
    likesCount: SEARCH_LIKE_COUNTS[idx % SEARCH_LIKE_COUNTS.length],
  }),
);

export function buildSearchExploreWithUploads(
  films: readonly PublishedUserFilm[],
): {
  gridItems: readonly SearchExploreItem[];
  videoPosts: readonly LinkedInVideoPost[];
} {
  if (films.length === 0) {
    return {
      gridItems: SEARCH_EXPLORE_GRID,
      videoPosts: SEARCH_VIDEO_POSTS,
    };
  }
  const uploadedGrid: SearchExploreItem[] = films.map((film) => ({
    id: film.id,
    image: film.poster,
    type: film.format === "portrait" ? "SHORT" : "LONG",
    category: film.format === "portrait" ? "Short Videos" : "Long Videos",
    title: film.title,
    meta: film.shortAddress,
    metric: film.hideCounts ? "Your Film" : "Just Live",
    creator: "Arjun Kapoor",
    target: "video",
    isReel: film.format === "portrait",
    duration: film.duration,
    videoKind: "property",
    videoFormat: film.format,
    videoSrc: film.videoSrc,
  }));
  return {
    gridItems: [...uploadedGrid, ...SEARCH_EXPLORE_GRID],
    videoPosts: [...mapPublishedFilmsToFeedPosts(films), ...SEARCH_VIDEO_POSTS],
  };
}
