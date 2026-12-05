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
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setVisibleCount(batchSize);
  }, [batchSize, query]);

  useEffect(() => {
    if (isFiltering || items.length === 0) return;
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setVisibleCount((current) => current + batchSize);
      },
      { rootMargin: "900px 0px" },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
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
    loading: false,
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
