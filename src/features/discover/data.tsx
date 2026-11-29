import { GALLERY_POOL, IMAGES, VIDEOS } from "../../lib/assets";
import type {
  CuratedRow,
  SelectedVideo,
  VerticalVideoItem,
  VideoFormat,
  VideoKind,
} from "../../lib/types";
import type { IconName } from "../../components/common/data";

export const page = { path: "/discover", label: "Discover" } as const;

export const DISCOVER_MARKETS = [
  {
    id: "Primary Market",
    shortLabel: "Primary",
    detail: "New launches & verified builder projects",
    inventoryBadge: "42 Projects",
  },
  {
    id: "Secondary Market",
    shortLabel: "Secondary",
    detail: "Verified resale homes & owner inventory",
    inventoryBadge: "186 Properties",
  },
] as const;

export const DISCOVER_CATEGORIES: readonly { label: string; icon: IconName }[] = [
  { label: "All Properties", icon: "play" },
  { label: "Flats", icon: "apartment" },
  { label: "Villas", icon: "villa" },
  { label: "Open Plots", icon: "plot" },
  { label: "Commercial", icon: "commercial" },
] as const;

export const DISCOVER_HERO_OPTIONS: Record<
  string,
  Record<
    "primary" | "secondary",
    { image: string; title: string; description: string; location: string; facts: string }
  >
> = {
  "All Properties": {
    primary: {
      image: IMAGES.city,
      title: "Aurelia.\nSee life from here.",
      description:
        "A cinematic first look at a new Worli landmark shaped around sky decks and sea light.",
      location: "WORLI · FROM ₹6.8 CR",
      facts: "3 & 4 BHK · POSSESSION 2028",
    },
    secondary: {
      image: IMAGES.interior,
      title: "A home above the city.",
      description:
        "Walk inside an independently verified owner-listed residence on Altamount Road.",
      location: "ALTAMOUNT ROAD · ₹9.4 CR",
      facts: "3 BHK · 2,180 SQ FT",
    },
  },
  Flats: {
    primary: {
      image: IMAGES.lounge,
      title: "A new residential landmark takes shape.",
      description: "Tour a builder-led apartment tower before its public weekend release.",
      location: "WORLI · FROM ₹5.9 CR",
      facts: "2, 3 & 4 BHK · NEW LAUNCH",
    },
    secondary: {
      image: IMAGES.interior,
      title: "A resale apartment made for city life.",
      description:
        "Walk through a verified owner-listed home in Lower Parel with zero brokerage surprises.",
      location: "LOWER PAREL · ₹4.8 CR",
      facts: "3 BHK · OWNER LISTING",
    },
  },
  Villas: {
    primary: {
      image: IMAGES.pool,
      title: "More room, closer to the coast.",
      description: "A first look at a private gated collection of landscaped coastal villas.",
      location: "ALIBAUG · FROM ₹4.2 CR",
      facts: "3 & 4 BHK VILLAS · NEW PHASE",
    },
    secondary: {
      image: IMAGES.discover10,
      title: "A lived-in villa with a garden story.",
      description:
        "Tour a ready-to-occupy villa surrounded by mature trees and private courtyard decks.",
      location: "LONAVALA · ₹6.1 CR",
      facts: "4 BHK · VERIFIED RESALE",
    },
  },
  "Open Plots": {
    primary: {
      image: IMAGES.aerial,
      title: "A plotted development shaped by open space.",
      description: "See internal roads, underground utilities and the first phase from above.",
      location: "PANVEL · FROM ₹1.2 CR",
      facts: "2,000–4,000 SQ FT · NEW DEVELOPMENT",
    },
    secondary: {
      image: IMAGES.city,
      title: "A resale plot with the groundwork visible.",
      description: "Review boundary markers, road access and the surrounding neighbourhood growth.",
      location: "KARJAT · ₹86 L",
      facts: "2,400 SQ FT · OWNER LISTING",
    },
  },
  Commercial: {
    primary: {
      image: IMAGES.skyline,
      title: "A new workplace designed for what’s next.",
      description: "Explore a Grade-A builder commercial launch in Bandra Kurla Complex.",
      location: "BKC · FROM ₹7.5 CR",
      facts: "OFFICE SUITES · POSSESSION 2027",
    },
    secondary: {
      image: IMAGES.lounge,
      title: "A tenanted office with an income story.",
      description: "Understand the floor plate, active lease covenant and yield opportunity.",
      location: "ANDHERI EAST · ₹3.6 CR",
      facts: "1,180 SQ FT · TENANTED",
    },
  },
};

export const DISCOVER_VIDEO_VIDEOS = {
  primary: VIDEOS.discoverPrimary,
  secondary: VIDEOS.discoverSecondary,
} as const;

export const discoverVideoRails: readonly CuratedRow[] = [
  {
    eyebrow: "FEATURED PROJECT WALKTHROUGHS",
    title: "Watch before you shortlist",
    videos: [
      [
        IMAGES.discover01,
        "A courtyard-led residence in Juhu",
        "Realty Vids Studios",
        "Aranya House · Juhu",
        "07:12",
        "PROJECT FILM",
      ],
      [
        IMAGES.discover02,
        "Inside a contemporary Alibaug retreat",
        "Mira Shah",
        "Casa Maré · Alibaug",
        "05:08",
        "WALKTHROUGH",
      ],
      [
        IMAGES.discover03,
        "A family home built around the garden",
        "The Dimensions",
        "Verdant Villa · Pune",
        "04:36",
        "HOME TOUR",
      ],
      [
        IMAGES.discover04,
        "Where warm materials meet clean geometry",
        "Studio Habitat",
        "House 18 · Goa",
        "03:54",
        "DESIGN STORY",
      ],
    ],
  },
  {
    eyebrow: "TRENDING PROJECTS",
    title: "What Mumbai is watching",
    videos: [
      [
        IMAGES.discover05,
        "The low-rise community drawing new attention",
        "Nikhil Desai",
        "Palm County · Thane",
        "06:41",
        "TRENDING",
      ],
      [
        IMAGES.discover06,
        "Why buyers are looking beyond the sea link",
        "Aarav Mehta",
        "West Bay · Navi Mumbai",
        "09:02",
        "MARKET WATCH",
      ],
      [
        IMAGES.discover07,
        "Brick, shade and a quieter way to live",
        "Ananya Rao",
        "The Grove · Bengaluru",
        "04:18",
        "ARCHITECTURE",
      ],
      [
        IMAGES.discover08,
        "A new residential pocket takes shape",
        "Realty Vids Research",
        "North Gardens · Powai",
        "05:47",
        "NEIGHBOURHOOD",
      ],
    ],
  },
  {
    eyebrow: "EXPLORE VILLAS",
    title: "Room to live differently",
    videos: [
      [
        IMAGES.discover09,
        "A vertical villa with views in every direction",
        "Open House India",
        "Sky Villa · Worli",
        "06:03",
        "VILLA TOUR",
      ],
      [
        IMAGES.discover10,
        "Poolside living away from the city",
        "Kavya Menon",
        "The Palms · Karjat",
        "04:29",
        "WEEKEND HOME",
      ],
      [
        IMAGES.discover11,
        "A timber-lined home made for slow weekends",
        "Design Dispatch",
        "Forest House · Lonavala",
        "05:34",
        "DESIGN TOUR",
      ],
      [
        IMAGES.discover12,
        "Living among the trees without leaving Mumbai",
        "Rhea Mehta",
        "Canopy Villas · Aarey",
        "07:26",
        "VILLA STORY",
      ],
    ],
  },
  {
    eyebrow: "NEW LAUNCH VIDEOS",
    title: "First looks, before everyone else",
    videos: [
      [
        IMAGES.tower,
        "First look: Aurelia Residences",
        "Realty Vids Launch Desk",
        "Aurelia · Worli",
        "02:48",
        "NEW LAUNCH",
      ],
      [
        IMAGES.aerial,
        "A plotted development built around open space",
        "Launch Preview",
        "Earth & Sky · Panvel",
        "05:11",
        "PLOTTED LIVING",
      ],
      [
        IMAGES.pool,
        "The Reserve opens its first phase",
        "Mira Shah",
        "The Reserve · Alibaug",
        "03:37",
        "EARLY ACCESS",
      ],
      [
        IMAGES.skyline,
        "Three towers reshaping the eastern waterfront",
        "Realty Vids Research",
        "Harbour One · Sewri",
        "08:14",
        "LAUNCH BRIEF",
      ],
    ],
  },
] as const;

export function buildDiscoverVerticalPool(market: string, category: string): VerticalVideoItem[] {
  const locations = ["Worli", "Bandra West", "Powai", "Thane", "Navi Mumbai", "Panvel"];
  const noun =
    {
      "All Properties": "property",
      Flats: "apartment",
      Villas: "villa",
      "Open Plots": "plot",
      Commercial: "workspace",
    }[category] ?? "property";
  const inventory = market === "Secondary Market" ? "resale" : "new";
  const actions = [
    "First look",
    "Full walkthrough",
    "Location context",
    "Design review",
    "Price and configuration",
    "Construction update",
    "Buyer perspective",
    "Neighbourhood tour",
    "Shortlist review",
    "What to inspect in person",
  ];

  return actions.map((action, index) => {
    const location = locations[index % locations.length];
    const duration = `${3 + (index % 6)}:${String(14 + ((index * 11) % 43)).padStart(2, "0")}`;
    return {
      id: `discover-${market}-${category}-${index}`,
      title: `${action}: a ${inventory} ${noun} in ${location}`,
      creator: ["Realty Vids Studios", "Open House India", "Mira Shah", "Aarav Mehta"][index % 4],
      creatorMeta: `${market} · ${category}`,
      poster: GALLERY_POOL[(index + (market === "Secondary Market" ? 9 : 2)) % GALLERY_POOL.length],
      eyebrow: `${category.toUpperCase()} · ${duration}`,
      kind: market === "Secondary Market" ? "property" : "project",
      format: index % 4 === 1 ? "portrait" : "landscape",
      category: `${market} · ${category}`,
      location,
      contextTitle: `${inventory === "new" ? "Builder project" : "Resale inventory"} · ${location}`,
      contextMeta:
        market === "Secondary Market"
          ? `${["Owner", "Verified broker"][index % 2]} listing · Asking price reviewed`
          : `${["New launch", "Under construction", "Ready phase"][index % 3]} · Builder inventory`,
      engagement: `${(1.5 + index * 0.3).toFixed(1)}K`,
      verified: market === "Secondary Market",
    };
  });
}

export interface DiscoverCorridor {
  id: string;
  label: string;
  left: number;
  top: number;
  avgPrice: string;
  inventory: string;
  note: string;
}

export const DISCOVER_CORRIDORS: readonly DiscoverCorridor[] = [
  {
    id: "All",
    label: "All Mumbai",
    left: 50,
    top: 50,
    avgPrice: "₹64K / sq ft",
    inventory: "228 Active",
    note: "Full metropolitan radar across primary & resale stock",
  },
  {
    id: "Worli",
    label: "Worli Seafront",
    left: 28,
    top: 64,
    avgPrice: "₹92K / sq ft",
    inventory: "42 Active",
    note: "Coastal sky decks & ultra-low-density towers",
  },
  {
    id: "Bandra West",
    label: "Bandra West",
    left: 24,
    top: 34,
    avgPrice: "₹84K / sq ft",
    inventory: "31 Active",
    note: "Boutique walkable lanes & owner residences",
  },
  {
    id: "Powai",
    label: "Powai",
    left: 68,
    top: 28,
    avgPrice: "₹46K / sq ft",
    inventory: "28 Active",
    note: "Lakefront gated communities & open parks",
  },
  {
    id: "Alibaug",
    label: "Alibaug Coast",
    left: 42,
    top: 82,
    avgPrice: "₹28K / sq ft",
    inventory: "18 Active",
    note: "18-acre landscaped villas 20 min by jetty",
  },
  {
    id: "BKC",
    label: "BKC District",
    left: 76,
    top: 58,
    avgPrice: "₹74K / sq ft",
    inventory: "19 Active",
    note: "Grade-A commercial suites & executive homes",
  },
] as const;

export interface DiscoverListingItem {
  id: string;
  title: string;
  builderOrSource: string;
  market: "Primary Market" | "Secondary Market";
  category: "Flats" | "Villas" | "Open Plots" | "Commercial";
  corridor: string;
  price: string;
  config: string;
  statusTag: string;
  duration: string;
  image: string;
  videoSrc: string;
  verified?: boolean;
}

export const DISCOVER_CATALOGUE: readonly DiscoverListingItem[] = [
  {
    id: "disc-01",
    title: "Aurelia Residences",
    builderOrSource: "By K Raheja · Worli",
    market: "Primary Market",
    category: "Flats",
    corridor: "Worli",
    price: "₹6.8 Cr+",
    config: "3 & 4 BHK · Sea Facing",
    statusTag: "New Launch",
    duration: "06:24",
    image: IMAGES.tower,
    videoSrc: VIDEOS.discoverPrimary,
    verified: true,
  },
  {
    id: "disc-02",
    title: "The Reserve Coastal Villas",
    builderOrSource: "Private Enclave · Alibaug",
    market: "Primary Market",
    category: "Villas",
    corridor: "Alibaug",
    price: "₹4.25 Cr+",
    config: "3 & 4 BHK · 18 Acres",
    statusTag: "Early Phase",
    duration: "05:08",
    image: IMAGES.pool,
    videoSrc: VIDEOS.feedBanner,
    verified: true,
  },
  {
    id: "disc-03",
    title: "Sea-Facing Residence Altamount",
    builderOrSource: "Owner Verified · South Mumbai",
    market: "Secondary Market",
    category: "Flats",
    corridor: "Worli",
    price: "₹9.4 Cr",
    config: "3 BHK · 2,180 sq ft",
    statusTag: "Ready to Move",
    duration: "04:18",
    image: IMAGES.interior,
    videoSrc: VIDEOS.discoverSecondary,
    verified: true,
  },
  {
    id: "disc-04",
    title: "Maison 77 Boutique Wing",
    builderOrSource: "Pali Hill Desk · Bandra West",
    market: "Primary Market",
    category: "Flats",
    corridor: "Bandra West",
    price: "₹7.9 Cr+",
    config: "3 & 4 BHK Duplex",
    statusTag: "Under Construction",
    duration: "04:36",
    image: IMAGES.discover01,
    videoSrc: VIDEOS.preview,
  },
  {
    id: "disc-05",
    title: "BKC Grade-A Executive Suite",
    builderOrSource: "Commercial Desk · BKC",
    market: "Secondary Market",
    category: "Commercial",
    corridor: "BKC",
    price: "₹3.6 Cr",
    config: "1,180 sq ft · Tenanted",
    statusTag: "5.8% Yield",
    duration: "03:54",
    image: IMAGES.lounge,
    videoSrc: VIDEOS.discoverSecondary,
    verified: true,
  },
  {
    id: "disc-06",
    title: "Lakefront Courtyard Estate",
    builderOrSource: "Hiranandani Precinct · Powai",
    market: "Primary Market",
    category: "Villas",
    corridor: "Powai",
    price: "₹5.1 Cr+",
    config: "4 BHK · Private Lawn",
    statusTag: "Show Villa Ready",
    duration: "05:47",
    image: IMAGES.discover08,
    videoSrc: VIDEOS.discoverPrimary,
    verified: true,
  },
  {
    id: "disc-07",
    title: "Earth & Sky Land Parcels",
    builderOrSource: "Greenfield Masterplan · Alibaug",
    market: "Primary Market",
    category: "Open Plots",
    corridor: "Alibaug",
    price: "₹1.45 Cr+",
    config: "2,400–4,200 sq ft",
    statusTag: "Phase I Plots",
    duration: "05:11",
    image: IMAGES.aerial,
    videoSrc: VIDEOS.discoverPrimary,
  },
  {
    id: "disc-08",
    title: "Pali Hill Heritage Penthouse",
    builderOrSource: "Verified Owner · Bandra West",
    market: "Secondary Market",
    category: "Villas",
    corridor: "Bandra West",
    price: "₹11.2 Cr",
    config: "4 BHK + Terrace Deck",
    statusTag: "Owner Listed",
    duration: "06:03",
    image: IMAGES.discover09,
    videoSrc: VIDEOS.discoverSecondary,
    verified: true,
  },
  {
    id: "disc-09",
    title: "One BKC Corner Tower Floor",
    builderOrSource: "Institutional Desk · BKC",
    market: "Primary Market",
    category: "Commercial",
    corridor: "BKC",
    price: "₹7.5 Cr+",
    config: "2,600 sq ft · Bare Shell",
    statusTag: "Possession 2027",
    duration: "04:45",
    image: IMAGES.skyline,
    videoSrc: VIDEOS.discoverPrimary,
  },
] as const;

export interface DiscoverProps {
  saved: Set<string>;
  toggle: (id: string) => void;
  onVideo: (kind: VideoKind, format?: VideoFormat, selected?: SelectedVideo) => void;
  onProject: () => void;
  onProperty: () => void;
  onLocation: () => void;
  onPrimary: () => void;
  onSecondary: () => void;
  onEnquire: () => void;
  previewPaused: boolean;
}
