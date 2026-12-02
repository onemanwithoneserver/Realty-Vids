import { GALLERY_POOL, IMAGES, VIDEOS } from "../../lib/assets";
import type {
  CuratedRow,
  SelectedVideo,
  VerticalVideoItem,
  VideoFormat,
  VideoKind,
} from "../../lib/types";
import type { IconName } from "../../components/common/data";

export const page = { path: "/discover", label: "Cities" } as const;

export const DISCOVER_MARKETS = [
  {
    id: "Primary Market",
    shortLabel: "Primary",
    detail: "New launches & verified builder projects",
    inventoryBadge: "420+ Launches",
  },
  {
    id: "Secondary Market",
    shortLabel: "Secondary",
    detail: "Verified resale homes & owner inventory",
    inventoryBadge: "310+ Homes",
  },
] as const;

export const DISCOVER_CATEGORIES: readonly { label: string; icon: IconName }[] = [
  { label: "All Properties", icon: "play" },
  { label: "Flats", icon: "apartment" },
  { label: "Villas", icon: "villa" },
  { label: "Open Plots", icon: "plot" },
  { label: "Commercial", icon: "commercial" },
] as const;

export interface DiscoverCity {
  id: string;
  label: string;
  tagline: string;
  microMarkets: readonly string[];
  avgPrice: string;
  yoyGrowth: string;
  inventory: string;
  note: string;
  image: string;
}

export const DISCOVER_CITIES: readonly DiscoverCity[] = [
  {
    id: "All",
    label: "All Cities",
    tagline: "6 Major Hubs",
    microMarkets: ["Mumbai", "Bengaluru", "Delhi NCR", "Hyderabad", "Pune", "Goa"],
    avgPrice: "₹32K / sq ft",
    yoyGrowth: "+13.5% YoY",
    inventory: "542 Verified",
    note: "Cross-city flagship launches, villa retreats & prime owner listings across India.",
    image: IMAGES.aerial,
  },
  {
    id: "Mumbai",
    label: "Mumbai",
    tagline: "Worli · Bandra · Alibaug",
    microMarkets: ["Worli", "Bandra West", "BKC", "Alibaug"],
    avgPrice: "₹72K / sq ft",
    yoyGrowth: "+11.4% YoY",
    inventory: "148 Active",
    note: "Coastal seafront sky decks, South Mumbai heritage residences & jetty-access villas.",
    image: IMAGES.city,
  },
  {
    id: "Bengaluru",
    label: "Bengaluru",
    tagline: "Indiranagar · Whitefield",
    microMarkets: ["Indiranagar", "Whitefield", "Hebbal", "Sadashivanagar"],
    avgPrice: "₹18K / sq ft",
    yoyGrowth: "+14.2% YoY",
    inventory: "112 Active",
    note: "Biophilic courtyard communities & tech-corridor residences built around green cover.",
    image: IMAGES.discover07,
  },
  {
    id: "Delhi NCR",
    label: "Delhi NCR",
    tagline: "Gurugram · Noida",
    microMarkets: ["Golf Course Rd", "DLF Phase V", "Sector 150", "Lutyens"],
    avgPrice: "₹44K / sq ft",
    yoyGrowth: "+12.8% YoY",
    inventory: "94 Active",
    note: "Golf-facing ultra-luxury penthouses, private estates & expressway land parcels.",
    image: IMAGES.skyline,
  },
  {
    id: "Hyderabad",
    label: "Hyderabad",
    tagline: "Jubilee Hills · Kokapet",
    microMarkets: ["Jubilee Hills", "Kokapet", "Financial Dist", "Madhapur"],
    avgPrice: "₹15K / sq ft",
    yoyGrowth: "+15.6% YoY",
    inventory: "76 Active",
    note: "Double-height sky villas & institutional-grade Grade-A commercial hubs.",
    image: IMAGES.tower,
  },
  {
    id: "Pune",
    label: "Pune",
    tagline: "Koregaon Park · Baner",
    microMarkets: ["Koregaon Park", "Baner", "Mulshi", "Kharadi"],
    avgPrice: "₹14K / sq ft",
    yoyGrowth: "+10.9% YoY",
    inventory: "68 Active",
    note: "Canopy-lined luxury apartments & hillside plotted retreats near the Sahyadris.",
    image: IMAGES.discover03,
  },
  {
    id: "Goa",
    label: "Goa",
    tagline: "Assagao · Siolim",
    microMarkets: ["Assagao", "Siolim", "Dona Paula", "Anjuna"],
    avgPrice: "₹26K / sq ft",
    yoyGrowth: "+16.4% YoY",
    inventory: "44 Active",
    note: "Portuguese-inspired coastal pool villas & high-yield orchard land estates.",
    image: IMAGES.pool,
  },
] as const;

export const DISCOVER_CITY_HERO: Record<
  string,
  Record<
    "primary" | "secondary",
    { image: string; title: string; description: string; location: string; facts: string }
  >
> = {
  All: {
    primary: {
      image: IMAGES.city,
      title: "Aurelia & Beyond.\nIndia’s Finest Addresses.",
      description:
        "Tour verified flagship launches across Mumbai, Bengaluru, Delhi NCR, Hyderabad, Pune & Goa.",
      location: "PAN-INDIA · 6 CITIES",
      facts: "NEW LAUNCHES · 542 LISTINGS",
    },
    secondary: {
      image: IMAGES.interior,
      title: "Curated Owner Homes\nAcross Top Cities.",
      description:
        "Step inside independently verified resale apartments, estates & commercial floors.",
      location: "VERIFIED RESALE · 6 CITIES",
      facts: "ZERO BROKERAGE SURPRISES",
    },
  },
  Mumbai: {
    primary: {
      image: IMAGES.tower,
      title: "Aurelia Worli.\nSeafront Living Elevated.",
      description:
        "A cinematic first look at a Worli landmark shaped around sky decks and sea light.",
      location: "MUMBAI · WORLI · FROM ₹6.8 CR",
      facts: "3 & 4 BHK · POSSESSION 2028",
    },
    secondary: {
      image: IMAGES.interior,
      title: "Altamount Road.\nAbove the Canopy.",
      description: "Walk inside an independently verified owner-listed residence in South Mumbai.",
      location: "MUMBAI · ALTAMOUNT · ₹9.4 CR",
      facts: "3 BHK · 2,180 SQ FT",
    },
  },
  Bengaluru: {
    primary: {
      image: IMAGES.discover07,
      title: "The Grove Indiranagar.\nBiophilic Courtyard Villas.",
      description: "Terracotta louvres, mature rain trees & shaded private decks in Central East.",
      location: "BENGALURU · INDIRANAGAR · ₹5.4 CR",
      facts: "4 BHK VILLAS · LOW DENSITY",
    },
    secondary: {
      image: IMAGES.discover09,
      title: "Sadashivanagar.\nQuiet Heritage Estate.",
      description: "A sunlit owner-listed independent home steps from Sankey Tank.",
      location: "BENGALURU · CENTRAL · ₹8.9 CR",
      facts: "4,100 SQ FT · READY TO MOVE",
    },
  },
  "Delhi NCR": {
    primary: {
      image: IMAGES.skyline,
      title: "Aravalli Ridge.\nPrivate Estates on Golf Course Rd.",
      description: "Panoramic Aravalli vistas paired with double-height living galleries.",
      location: "DELHI NCR · GURUGRAM · ₹11.2 CR",
      facts: "5 BHK ESTATES · NEW PHASE",
    },
    secondary: {
      image: IMAGES.lounge,
      title: "Camellias Crest.\nResale Penthouse Suite.",
      description: "Walk through a ready-to-occupy golf-facing residence with private lift lobby.",
      location: "DELHI NCR · DLF PHASE V · ₹14.5 CR",
      facts: "4 BHK · 5,600 SQ FT",
    },
  },
  Hyderabad: {
    primary: {
      image: IMAGES.discover05,
      title: "Jubilee Crest.\nSky Villas Over the Hills.",
      description: "Cantilevered plunge pools and dramatic sunset views in Jubilee Hills.",
      location: "HYDERABAD · JUBILEE HILLS · ₹6.2 CR",
      facts: "4 & 5 BHK SKY VILLAS",
    },
    secondary: {
      image: IMAGES.discover08,
      title: "Madhapur Executive Floor.\nTenanted Grade-A Yield.",
      description: "Review floor plate geometry, Fortune-500 lease terms & 6.9% net return.",
      location: "HYDERABAD · HITEC CITY · ₹4.8 CR",
      facts: "2,200 SQ FT · 6.9% NET YIELD",
    },
  },
  Pune: {
    primary: {
      image: IMAGES.discover03,
      title: "Verdant Lane.\nCanopy Homes in Koregaon Park.",
      description: "Crafted around 80-year-old banyan shade and private wraparound verandahs.",
      location: "PUNE · KOREGAON PARK · ₹3.4 CR",
      facts: "3 & 4 BHK · POSSESSION 2027",
    },
    secondary: {
      image: IMAGES.discover11,
      title: "Baner Boutique Duplex.\nTurnkey Garden Home.",
      description: "An architect-designed resale duplex ready for immediate family handover.",
      location: "PUNE · BANER · ₹2.75 CR",
      facts: "3 BHK DUPLEX · 2,420 SQ FT",
    },
  },
  Goa: {
    primary: {
      image: IMAGES.pool,
      title: "Casa Maré Assagao.\nSlow Coastal Living.",
      description:
        "Lime-plaster courtyards, laterite stone walls & private lap pools in North Goa.",
      location: "GOA · ASSAGAO · ₹5.8 CR",
      facts: "4 BHK VILLAS · 18-MONTH HANDOVER",
    },
    secondary: {
      image: IMAGES.discover10,
      title: "Siolim Riverfront.\nOrchard Land & Villa Plot.",
      description: "Titled coastal parcel lined with coconut palms near Chapora river.",
      location: "GOA · SIOLIM · ₹2.3 CR",
      facts: "3,600 SQ FT · CLEAR TITLE",
    },
  },
} as const;

export const DISCOVER_VIDEO_VIDEOS = {
  primary: VIDEOS.discoverPrimary,
  secondary: VIDEOS.discoverSecondary,
} as const;

export const discoverVideoRails: readonly CuratedRow[] = [
  {
    eyebrow: "ACROSS INDIA · FEATURED TOURS",
    title: "Watch before you shortlist",
    videos: [
      [
        IMAGES.discover01,
        "A courtyard-led residence in Juhu",
        "Realty Vids Studios",
        "Aranya House · Mumbai",
        "07:12",
        "PROJECT FILM",
      ],
      [
        IMAGES.discover02,
        "Inside a contemporary Assagao retreat",
        "Mira Shah",
        "Casa Maré · Goa",
        "05:08",
        "WALKTHROUGH",
      ],
      [
        IMAGES.discover03,
        "A family home built around banyan shade",
        "The Dimensions",
        "Verdant Villa · Pune",
        "04:36",
        "HOME TOUR",
      ],
      [
        IMAGES.discover07,
        "Brick, shade and a quieter way to live",
        "Ananya Rao",
        "The Grove · Bengaluru",
        "04:18",
        "ARCHITECTURE",
      ],
    ],
  },
  {
    eyebrow: "TRENDING ACROSS CITIES",
    title: "Most watched corridors",
    videos: [
      [
        IMAGES.skyline,
        "Aravalli views along Golf Course Road",
        "Nikhil Desai",
        "Aravalli Ridge · Delhi NCR",
        "06:41",
        "TRENDING",
      ],
      [
        IMAGES.tower,
        "Double-height sky villas in Jubilee Hills",
        "Aarav Mehta",
        "Jubilee Crest · Hyderabad",
        "09:02",
        "MARKET WATCH",
      ],
      [
        IMAGES.pool,
        "Coastal villas opening their first phase",
        "Mira Shah",
        "The Reserve · Alibaug",
        "03:37",
        "EARLY ACCESS",
      ],
      [
        IMAGES.discover08,
        "Inside Bengaluru’s Indiranagar green pocket",
        "Realty Vids Research",
        "The Grove · Bengaluru",
        "05:47",
        "NEIGHBOURHOOD",
      ],
    ],
  },
] as const;

export function buildDiscoverVerticalPool(market: string, category: string): VerticalVideoItem[] {
  const locations = [
    "Mumbai · Worli",
    "Bengaluru · Indiranagar",
    "Delhi NCR · Gurugram",
    "Hyderabad · Jubilee Hills",
    "Pune · Koregaon Park",
    "Goa · Assagao",
  ];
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
    "City benchmark",
    "Design review",
    "Price & configuration",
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

export interface DiscoverListingItem {
  id: string;
  title: string;
  builderOrSource: string;
  market: "Primary Market" | "Secondary Market";
  category: "Flats" | "Villas" | "Open Plots" | "Commercial";
  city: "Mumbai" | "Bengaluru" | "Delhi NCR" | "Hyderabad" | "Pune" | "Goa";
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
    city: "Mumbai",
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
    title: "The Grove Courtyard Homes",
    builderOrSource: "Design Studio · Indiranagar",
    market: "Primary Market",
    category: "Villas",
    city: "Bengaluru",
    corridor: "Indiranagar",
    price: "₹5.4 Cr+",
    config: "4 BHK · Biophilic Garden",
    statusTag: "Architect Pick",
    duration: "04:18",
    image: IMAGES.discover07,
    videoSrc: VIDEOS.discoverPrimary,
    verified: true,
  },
  {
    id: "disc-03",
    title: "Camellias Crest Residence",
    builderOrSource: "Owner Verified · DLF Phase V",
    market: "Secondary Market",
    category: "Flats",
    city: "Delhi NCR",
    corridor: "Golf Course Rd",
    price: "₹14.5 Cr",
    config: "4 BHK · 5,600 sq ft",
    statusTag: "Ready to Move",
    duration: "05:32",
    image: IMAGES.lounge,
    videoSrc: VIDEOS.discoverSecondary,
    verified: true,
  },
  {
    id: "disc-04",
    title: "Jubilee Crest Sky Villas",
    builderOrSource: "Prestige Enclave · Jubilee Hills",
    market: "Primary Market",
    category: "Villas",
    city: "Hyderabad",
    corridor: "Jubilee Hills",
    price: "₹6.2 Cr+",
    config: "4 & 5 BHK · Plunge Pool",
    statusTag: "Sky Villa",
    duration: "05:54",
    image: IMAGES.discover05,
    videoSrc: VIDEOS.feedBanner,
    verified: true,
  },
  {
    id: "disc-05",
    title: "Casa Maré Portuguese Villas",
    builderOrSource: "Boutique Estates · Assagao",
    market: "Primary Market",
    category: "Villas",
    city: "Goa",
    corridor: "Assagao",
    price: "₹5.8 Cr+",
    config: "4 BHK · Private Pool",
    statusTag: "Coastal Retreat",
    duration: "05:08",
    image: IMAGES.pool,
    videoSrc: VIDEOS.discoverPrimary,
    verified: true,
  },
  {
    id: "disc-06",
    title: "Verdant Lane Residences",
    builderOrSource: "Urban Canopy · Koregaon Park",
    market: "Primary Market",
    category: "Flats",
    city: "Pune",
    corridor: "Koregaon Park",
    price: "₹3.4 Cr+",
    config: "3 & 4 BHK · Verandah Deck",
    statusTag: "Possession 2027",
    duration: "04:36",
    image: IMAGES.discover03,
    videoSrc: VIDEOS.discoverPrimary,
    verified: true,
  },
  {
    id: "disc-07",
    title: "Sea-Facing Residence Altamount",
    builderOrSource: "Owner Verified · South Mumbai",
    market: "Secondary Market",
    category: "Flats",
    city: "Mumbai",
    corridor: "Altamount Road",
    price: "₹9.4 Cr",
    config: "3 BHK · 2,180 sq ft",
    statusTag: "Owner Listed",
    duration: "04:18",
    image: IMAGES.interior,
    videoSrc: VIDEOS.discoverSecondary,
    verified: true,
  },
  {
    id: "disc-08",
    title: "Aravalli Ridge Estates",
    builderOrSource: "DLF Private Desk · Gurugram",
    market: "Primary Market",
    category: "Villas",
    city: "Delhi NCR",
    corridor: "DLF Phase V",
    price: "₹11.2 Cr+",
    config: "5 BHK · Golf Panorama",
    statusTag: "Flagship Launch",
    duration: "06:41",
    image: IMAGES.skyline,
    videoSrc: VIDEOS.discoverPrimary,
    verified: true,
  },
  {
    id: "disc-09",
    title: "Whitefield Sovereign Sky",
    builderOrSource: "East Corridor · Whitefield",
    market: "Primary Market",
    category: "Flats",
    city: "Bengaluru",
    corridor: "Whitefield",
    price: "₹2.85 Cr+",
    config: "3 & 4 BHK · Metro Link",
    statusTag: "Phase II",
    duration: "04:45",
    image: IMAGES.discover08,
    videoSrc: VIDEOS.discoverPrimary,
  },
  {
    id: "disc-10",
    title: "HITEC City Leased Floor",
    builderOrSource: "Institutional Desk · Madhapur",
    market: "Secondary Market",
    category: "Commercial",
    city: "Hyderabad",
    corridor: "Madhapur",
    price: "₹4.8 Cr",
    config: "2,200 sq ft · Tenanted",
    statusTag: "6.9% Net Yield",
    duration: "03:54",
    image: IMAGES.discover06,
    videoSrc: VIDEOS.discoverSecondary,
    verified: true,
  },
  {
    id: "disc-11",
    title: "Siolim Riverfront Orchard Plots",
    builderOrSource: "Clear Title · North Goa",
    market: "Secondary Market",
    category: "Open Plots",
    city: "Goa",
    corridor: "Siolim",
    price: "₹2.3 Cr",
    config: "3,600 sq ft · Orchard Front",
    statusTag: "Clear Title",
    duration: "05:11",
    image: IMAGES.aerial,
    videoSrc: VIDEOS.discoverSecondary,
    verified: true,
  },
  {
    id: "disc-12",
    title: "One BKC Corner Tower Floor",
    builderOrSource: "Commercial Desk · BKC",
    market: "Primary Market",
    category: "Commercial",
    city: "Mumbai",
    corridor: "BKC",
    price: "₹7.5 Cr+",
    config: "2,600 sq ft · Grade-A",
    statusTag: "Prime Yield",
    duration: "04:52",
    image: IMAGES.discover09,
    videoSrc: VIDEOS.discoverPrimary,
    verified: true,
  },
  {
    id: "disc-13",
    title: "Sahyadri Foothill Plotted Enclave",
    builderOrSource: "Greenfield Masterplan · Mulshi",
    market: "Primary Market",
    category: "Open Plots",
    city: "Pune",
    corridor: "Mulshi",
    price: "₹1.15 Cr+",
    config: "2,800 sq ft · Valley View",
    statusTag: "Phase I Plots",
    duration: "04:22",
    image: IMAGES.discover10,
    videoSrc: VIDEOS.discoverPrimary,
  },
  {
    id: "disc-14",
    title: "Hebbal Lakeview Suites",
    builderOrSource: "North Corridor · Hebbal",
    market: "Secondary Market",
    category: "Commercial",
    city: "Bengaluru",
    corridor: "Hebbal",
    price: "₹2.4 Cr",
    config: "1,450 sq ft · 6.4% Yield",
    statusTag: "Leased Asset",
    duration: "03:48",
    image: IMAGES.discover04,
    videoSrc: VIDEOS.discoverSecondary,
    verified: true,
  },
  {
    id: "disc-15",
    title: "Noida Sector 150 Horizon Plots",
    builderOrSource: "Expressway Greens · Noida",
    market: "Primary Market",
    category: "Open Plots",
    city: "Delhi NCR",
    corridor: "Sector 150",
    price: "₹1.95 Cr+",
    config: "3,200 sq ft · Gated Park",
    statusTag: "New Release",
    duration: "05:05",
    image: IMAGES.discover12,
    videoSrc: VIDEOS.discoverPrimary,
  },
  {
    id: "disc-16",
    title: "Baner Boutique Duplex",
    builderOrSource: "Verified Owner · West Pune",
    market: "Secondary Market",
    category: "Flats",
    city: "Pune",
    corridor: "Baner",
    price: "₹2.75 Cr",
    config: "3 BHK Duplex · 2,420 sq ft",
    statusTag: "Turnkey Home",
    duration: "04:15",
    image: IMAGES.discover11,
    videoSrc: VIDEOS.discoverSecondary,
    verified: true,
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
