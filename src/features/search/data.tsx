import { useEffect, useMemo, useRef, useState } from "react";
import { IMAGES, VIDEOS } from "../../lib/assets";
import type { SelectedVideo, VideoFormat, VideoKind } from "../../lib/types";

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
    type: "PROJECT",
    category: "Projects",
    title: "Aurelia Residences",
    meta: "Worli · K Raheja",
    metric: "From ₹6.8 Cr",
    creator: "K Raheja Corp",
    target: "project",
  },
  {
    id: "exp-altamount",
    image: IMAGES.interior,
    type: "PROPERTY",
    category: "Properties",
    title: "Sea-Facing 3 BHK Suite",
    meta: "Altamount Rd · 2,480 sq ft",
    metric: "₹9.4 Cr",
    creator: "South Mumbai Desk",
    target: "property",
  },
  {
    id: "exp-reel-skylobby",
    image: IMAGES.discover01,
    type: "REEL",
    category: "Reels",
    title: "Sky-Deck Sunset Walkthrough",
    meta: "Worli Sea Face · Architectural Film",
    metric: "14.2K views",
    creator: "Realty Vids Studios",
    target: "video",
    isReel: true,
    duration: "0:42",
    videoKind: "project",
    videoFormat: "portrait",
    videoSrc: VIDEOS.feedBanner,
  },
  {
    id: "exp-reserve",
    image: IMAGES.pool,
    type: "PROJECT",
    category: "Projects",
    title: "The Reserve Coastal Villas",
    meta: "Alibaug · Lodha",
    metric: "From ₹4.25 Cr",
    creator: "Lodha Luxury",
    target: "project",
  },
  {
    id: "exp-maison77",
    image: IMAGES.lounge,
    type: "PROPERTY",
    category: "Properties",
    title: "Maison 77 Terrace Duplex",
    meta: "Bandra West · 4 BHK",
    metric: "₹11.2 Cr",
    creator: "Bandra Advisory",
    target: "property",
  },
  {
    id: "exp-reel-bandra",
    image: IMAGES.discover05,
    type: "REEL",
    category: "Reels",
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
    type: "BUILDER",
    category: "Builders",
    title: "Lodha Signature Portfolio",
    meta: "18 verified RERA towers",
    metric: "Mumbai · Pune",
    creator: "Lodha Group",
    target: "project",
  },
  {
    id: "exp-worli-corridor",
    image: IMAGES.aerial,
    type: "LOCALITY",
    category: "Cities & localities",
    title: "Worli Seafront Corridor",
    meta: "42 projects · 186 tours",
    metric: "₹82K / sq ft",
    creator: "Corridor Atlas",
    target: "location",
  },
  {
    id: "exp-bkc-suites",
    image: IMAGES.skyline,
    type: "PROJECT",
    category: "Projects",
    title: "One BKC Corner Residences",
    meta: "BKC · Grade-A Mixed Use",
    metric: "From ₹7.5 Cr",
    creator: "Institutional Desk",
    target: "project",
  },
  {
    id: "exp-pali-hill",
    image: IMAGES.discover09,
    type: "PROPERTY",
    category: "Properties",
    title: "Pali Hill Canopy Residence",
    meta: "Bandra West · Ready to move",
    metric: "₹8.6 Cr",
    creator: "Heritage Resale",
    target: "property",
  },
  {
    id: "exp-skyline-south",
    image: IMAGES.city,
    type: "LOCALITY",
    category: "Cities & localities",
    title: "South Mumbai Harbourfront",
    meta: "Cuffe Parade · Walkable promenade",
    metric: "34 Projects",
    creator: "Corridor Atlas",
    target: "location",
  },
  {
    id: "exp-marina-terrace",
    image: IMAGES.discover02,
    type: "PROJECT",
    category: "Projects",
    title: "Marina Crest Sky Suites",
    meta: "Marine Drive · Oberoi Realty",
    metric: "From ₹12.4 Cr",
    creator: "Oberoi Advisory",
    target: "project",
  },
  {
    id: "exp-reel-oberoi",
    image: IMAGES.discover04,
    type: "REEL",
    category: "Reels",
    title: "360° Seafront Penthouse Reel",
    meta: "Worli Point · 5,200 sq ft Duplex",
    metric: "19.4K views",
    creator: "Realty Vids Studios",
    target: "video",
    isReel: true,
    duration: "0:38",
    videoKind: "project",
    videoFormat: "portrait",
    videoSrc: VIDEOS.preview,
  },
  {
    id: "exp-malabar-resale",
    image: IMAGES.discover06,
    type: "PROPERTY",
    category: "Properties",
    title: "Malabar Hill Private Garden",
    meta: "Walkeshwar · 4 BHK Heritage",
    metric: "₹16.5 Cr",
    creator: "Private Mandate",
    target: "property",
  },
  {
    id: "exp-juhu-bungalow",
    image: IMAGES.discover08,
    type: "PROPERTY",
    category: "Properties",
    title: "Juhu Tara Beachfront Villa",
    meta: "Juhu · Private Plunge Pool",
    metric: "₹24.0 Cr",
    creator: "Coastal Estates",
    target: "property",
  },
  {
    id: "exp-reel-alibaug",
    image: IMAGES.discover10,
    type: "REEL",
    category: "Reels",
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
    type: "PROJECT",
    category: "Projects",
    title: "Parkside Atelier Residences",
    meta: "Lower Parel · Possession 2027",
    metric: "From ₹5.4 Cr",
    creator: "Atelier Living",
    target: "project",
  },
  {
    id: "exp-prabhadevi",
    image: IMAGES.discover12,
    type: "PROJECT",
    category: "Projects",
    title: "Bayview Sovereign Tower",
    meta: "Prabhadevi · Corner Residences",
    metric: "From ₹7.9 Cr",
    creator: "Sovereign Dev",
    target: "project",
  },
  {
    id: "exp-sewri-corridor",
    image: IMAGES.discover13,
    type: "LOCALITY",
    category: "Cities & localities",
    title: "MTHL Eastern Waterfront",
    meta: "Sewri–Wadala Growth Node",
    metric: "+18% YoY",
    creator: "Corridor Atlas",
    target: "location",
  },
  {
    id: "exp-bandra-club",
    image: IMAGES.discover03,
    type: "PROPERTY",
    category: "Properties",
    title: "Carter Road Sunset Duplex",
    meta: "Bandra West · Unobstructed Sea",
    metric: "₹13.8 Cr",
    creator: "Bandra Advisory",
    target: "property",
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
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setVisibleCount(batchSize);
    setLoading(false);
  }, [batchSize, query]);

  useEffect(() => {
    if (isFiltering || items.length === 0) return;
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    let timer: number | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setLoading(true);
        timer = window.setTimeout(() => {
          setVisibleCount((current) => current + batchSize);
          setLoading(false);
        }, 320);
      },
      { rootMargin: "420px 0px" },
    );
    observer.observe(sentinel);
    return () => {
      observer.disconnect();
      if (timer) window.clearTimeout(timer);
    };
  }, [batchSize, isFiltering, items.length, visibleCount]);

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
