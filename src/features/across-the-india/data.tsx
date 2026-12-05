import { CITY_LANDMARK_IMAGES, GALLERY_POOL, IMAGES, VIDEOS } from "../../lib/assets";
import type {
  CuratedRow,
  SelectedVideo,
  VerticalVideoItem,
  VideoFormat,
  VideoKind,
} from "../../lib/types";

export const page = { path: "/across-the-india", label: "Across the India" } as const;

export type MarketId = "Primary Market" | "Secondary Market";
export type CityTier = "Tier 1" | "Tier 2" | "Tier 3";
export type PropertyCategory = "All" | "Flats" | "Villas" | "Plots" | "Commercial";

export const DISCOVER_MARKETS: readonly {
  id: MarketId;
  label: string;
  shortLabel: string;
  detail: string;
  inventoryBadge: string;
}[] = [
  {
    id: "Primary Market",
    label: "New Projects",
    shortLabel: "New Projects",
    detail: "RERA launches & developer phases",
    inventoryBadge: "420+ Launches",
  },
  {
    id: "Secondary Market",
    label: "Resale Homes",
    shortLabel: "Resale Homes",
    detail: "Verified owner & ready-to-move homes",
    inventoryBadge: "310+ Homes",
  },
] as const;

export const DISCOVER_CATEGORIES: readonly PropertyCategory[] = [
  "All",
  "Flats",
  "Villas",
  "Plots",
  "Commercial",
] as const;

export const CITY_TIERS: readonly {
  id: CityTier;
  title: string;
  subtitle: string;
}[] = [
  { id: "Tier 1", title: "Tier 1", subtitle: "Metro Hubs" },
  { id: "Tier 2", title: "Tier 2", subtitle: "High-Growth Cities" },
  { id: "Tier 3", title: "Tier 3", subtitle: "Leisure & Emerging" },
] as const;

export interface DiscoverCity {
  id: string;
  label: string;
  tier: CityTier;
  tagline: string;
  microMarkets: readonly string[];
  avgPrice: string;
  yoyGrowth: string;
  inventory: string;
  note: string;
  image: string;
}

export const ALL_CITIES_SUMMARY = {
  id: "All",
  label: "All India Markets",
  tagline: "12 Cities · Tier 1, 2 & 3",
  microMarkets: ["Mumbai", "Bengaluru", "Delhi NCR", "Hyderabad", "Pune", "Goa"],
  avgPrice: "₹24K / sq ft",
  yoyGrowth: "+13.8%",
  inventory: "684",
  note: "Verified developer launches and owner-listed homes across India's top metro, growth, and leisure corridors.",
  image: IMAGES.aerial,
} as const;

export const DISCOVER_CITIES: readonly DiscoverCity[] = [
  // Tier 1 — Metro Hubs
  {
    id: "Mumbai",
    label: "Mumbai",
    tier: "Tier 1",
    tagline: "Worli · Bandra · BKC",
    microMarkets: ["Worli", "Bandra West", "BKC", "Lower Parel"],
    avgPrice: "₹72K / sq ft",
    yoyGrowth: "+11.4%",
    inventory: "148",
    note: "Seafront towers, South Mumbai heritage residences, and Grade-A business districts.",
    image: CITY_LANDMARK_IMAGES.mumbai,
  },
  {
    id: "Delhi NCR",
    label: "Delhi NCR",
    tier: "Tier 1",
    tagline: "Gurugram · Noida",
    microMarkets: ["Golf Course Rd", "DLF Phase V", "Sector 150", "Lutyens"],
    avgPrice: "₹44K / sq ft",
    yoyGrowth: "+12.8%",
    inventory: "94",
    note: "Golf-facing penthouses, private estates, and greenfield expressway plots.",
    image: CITY_LANDMARK_IMAGES.delhiNcr,
  },
  {
    id: "Bengaluru",
    label: "Bengaluru",
    tier: "Tier 1",
    tagline: "Indiranagar · Whitefield",
    microMarkets: ["Indiranagar", "Whitefield", "Hebbal", "Sadashivanagar"],
    avgPrice: "₹18K / sq ft",
    yoyGrowth: "+14.2%",
    inventory: "112",
    note: "Biophilic courtyard communities and metro-linked tech corridor apartments.",
    image: CITY_LANDMARK_IMAGES.bengaluru,
  },
  {
    id: "Hyderabad",
    label: "Hyderabad",
    tier: "Tier 1",
    tagline: "Jubilee Hills · Kokapet",
    microMarkets: ["Jubilee Hills", "Kokapet", "Financial Dist", "Madhapur"],
    avgPrice: "₹15K / sq ft",
    yoyGrowth: "+15.6%",
    inventory: "76",
    note: "Double-height sky villas and high-yield Grade-A commercial floors.",
    image: CITY_LANDMARK_IMAGES.hyderabad,
  },
  // Tier 2 — High-Growth Cities
  {
    id: "Pune",
    label: "Pune",
    tier: "Tier 2",
    tagline: "Koregaon Park · Baner",
    microMarkets: ["Koregaon Park", "Baner", "Mulshi", "Kharadi"],
    avgPrice: "₹14K / sq ft",
    yoyGrowth: "+10.9%",
    inventory: "68",
    note: "Canopy-lined luxury residences and hillside plotted communities near the Sahyadris.",
    image: CITY_LANDMARK_IMAGES.pune,
  },
  {
    id: "Ahmedabad",
    label: "Ahmedabad",
    tier: "Tier 2",
    tagline: "Ambli · GIFT City",
    microMarkets: ["Ambli-Bopal", "GIFT City", "Sindhu Bhavan", "SG Highway"],
    avgPrice: "₹9.5K / sq ft",
    yoyGrowth: "+13.1%",
    inventory: "52",
    note: "Large-format bungalows and institutional towers anchored around GIFT City.",
    image: CITY_LANDMARK_IMAGES.ahmedabad,
  },
  {
    id: "Jaipur",
    label: "Jaipur",
    tier: "Tier 2",
    tagline: "Vaishali Nagar · C-Scheme",
    microMarkets: ["C-Scheme", "Vaishali Nagar", "Jagatpura", "Ajmer Road"],
    avgPrice: "₹8.2K / sq ft",
    yoyGrowth: "+12.4%",
    inventory: "39",
    note: "Boutique stone-facade villas and gated residential townships with strong end-user demand.",
    image: CITY_LANDMARK_IMAGES.jaipur,
  },
  {
    id: "Kochi",
    label: "Kochi",
    tier: "Tier 2",
    tagline: "Marine Drive · Kakkanad",
    microMarkets: ["Marine Drive", "Kakkanad", "Panampilly", "Edappally"],
    avgPrice: "₹10.4K / sq ft",
    yoyGrowth: "+11.8%",
    inventory: "34",
    note: "Backwater-facing luxury apartments and IT-corridor gated residences.",
    image: CITY_LANDMARK_IMAGES.kochi,
  },
  // Tier 3 — Leisure & Emerging
  {
    id: "Goa",
    label: "Goa",
    tier: "Tier 3",
    tagline: "Assagao · Siolim",
    microMarkets: ["Assagao", "Siolim", "Dona Paula", "Anjuna"],
    avgPrice: "₹26K / sq ft",
    yoyGrowth: "+16.4%",
    inventory: "44",
    note: "Portuguese-inspired coastal pool villas and titled orchard land parcels.",
    image: CITY_LANDMARK_IMAGES.goa,
  },
  {
    id: "Alibaug",
    label: "Alibaug",
    tier: "Tier 3",
    tagline: "Mandwa · Awas",
    microMarkets: ["Mandwa Jetty", "Awas", "Sasawane", "Kihim"],
    avgPrice: "₹21K / sq ft",
    yoyGrowth: "+18.2%",
    inventory: "28",
    note: "Ro-Ro jetty accessible weekend estates and private-pool coastal retreats.",
    image: CITY_LANDMARK_IMAGES.alibaug,
  },
  {
    id: "Dehradun",
    label: "Dehradun",
    tier: "Tier 3",
    tagline: "Rajpur Rd · Mussoorie Foothills",
    microMarkets: ["Rajpur Road", "Jakhan", "Sahastradhara", "Dalanwala"],
    avgPrice: "₹11.2K / sq ft",
    yoyGrowth: "+14.6%",
    inventory: "31",
    note: "Foothill low-rise residences and pine-view second homes with expressway connectivity.",
    image: CITY_LANDMARK_IMAGES.dehradun,
  },
  {
    id: "Lonavala",
    label: "Lonavala",
    tier: "Tier 3",
    tagline: "Tungarli · Pawna Belt",
    microMarkets: ["Tungarli", "Pawna Lake", "Khandala", "Aamby Valley Rd"],
    avgPrice: "₹16.5K / sq ft",
    yoyGrowth: "+15.1%",
    inventory: "24",
    note: "Monsoon valley villas and high-yield managed holiday estates between Mumbai & Pune.",
    image: CITY_LANDMARK_IMAGES.lonavala,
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
      title: "India's Verified New Launches",
      description:
        "Compare RERA-registered towers, gated villas, and plotted estates across 12 markets.",
      location: "PAN-INDIA · 12 CITIES",
      facts: "NEW PROJECTS · 420+ LAUNCHES",
    },
    secondary: {
      image: IMAGES.interior,
      title: "Verified Ready & Owner Homes",
      description:
        "Direct resale apartments, independent estates, and leased commercial floors.",
      location: "VERIFIED RESALE · 12 CITIES",
      facts: "OWNER & READY INVENTORY",
    },
  },
  Mumbai: {
    primary: {
      image: IMAGES.tower,
      title: "Aurelia Worli — Seafront Residences",
      description: "Elevated sky decks and unobstructed Arabian Sea views in South Central Mumbai.",
      location: "TIER 1 · MUMBAI · FROM ₹6.8 CR",
      facts: "3 & 4 BHK · POSSESSION 2028",
    },
    secondary: {
      image: IMAGES.interior,
      title: "Altamount Road — Canopy Suite",
      description: "Independently verified owner-listed residence in prime South Mumbai.",
      location: "TIER 1 · MUMBAI · ₹9.4 CR",
      facts: "3 BHK · 2,180 SQ FT",
    },
  },
  "Delhi NCR": {
    primary: {
      image: IMAGES.skyline,
      title: "Aravalli Ridge — Golf Course Estates",
      description: "Double-height living galleries overlooking the Aravalli greens in Gurugram.",
      location: "TIER 1 · DELHI NCR · ₹11.2 CR",
      facts: "5 BHK ESTATES · NEW PHASE",
    },
    secondary: {
      image: IMAGES.lounge,
      title: "Camellias Crest — Resale Penthouse",
      description: "Ready-to-occupy golf-facing residence with private lift lobby.",
      location: "TIER 1 · DLF PHASE V · ₹14.5 CR",
      facts: "4 BHK · 5,600 SQ FT",
    },
  },
  Bengaluru: {
    primary: {
      image: IMAGES.discover07,
      title: "The Grove Indiranagar — Courtyard Villas",
      description: "Terracotta louvres, mature rain trees, and shaded decks in Central East.",
      location: "TIER 1 · BENGALURU · ₹5.4 CR",
      facts: "4 BHK VILLAS · LOW DENSITY",
    },
    secondary: {
      image: IMAGES.discover09,
      title: "Sadashivanagar — Heritage Estate",
      description: "Sunlit owner-listed independent home steps from Sankey Tank.",
      location: "TIER 1 · BENGALURU · ₹8.9 CR",
      facts: "4,100 SQ FT · READY TO MOVE",
    },
  },
  Hyderabad: {
    primary: {
      image: IMAGES.discover05,
      title: "Jubilee Crest — Sky Villas",
      description: "Cantilevered plunge pools and dramatic sunset views in Jubilee Hills.",
      location: "TIER 1 · HYDERABAD · ₹6.2 CR",
      facts: "4 & 5 BHK SKY VILLAS",
    },
    secondary: {
      image: IMAGES.discover08,
      title: "Madhapur Executive Floor — Leased Yield",
      description: "Grade-A tenanted office floor with Fortune-500 lease terms and 6.9% net return.",
      location: "TIER 1 · HITEC CITY · ₹4.8 CR",
      facts: "2,200 SQ FT · 6.9% NET YIELD",
    },
  },
  Pune: {
    primary: {
      image: IMAGES.discover03,
      title: "Verdant Lane — Koregaon Park",
      description: "Crafted around mature banyan shade and wraparound verandahs.",
      location: "TIER 2 · PUNE · ₹3.4 CR",
      facts: "3 & 4 BHK · POSSESSION 2027",
    },
    secondary: {
      image: IMAGES.discover11,
      title: "Baner Boutique Duplex",
      description: "Architect-designed turnkey resale duplex ready for immediate handover.",
      location: "TIER 2 · PUNE · ₹2.75 CR",
      facts: "3 BHK DUPLEX · 2,420 SQ FT",
    },
  },
  Ahmedabad: {
    primary: {
      image: IMAGES.discover06,
      title: "Riverfront Sovereign — GIFT City",
      description: "High-rise residential & executive suites overlooking the Sabarmati corridor.",
      location: "TIER 2 · AHMEDABAD · ₹2.4 Cr",
      facts: "3 & 4 BHK · GIFT CITY HUB",
    },
    secondary: {
      image: IMAGES.discover08,
      title: "Ambli Private Courtyard Villa",
      description: "Ready 4 BHK gated bungalow on Ambli-Bopal road with landscaped lawn.",
      location: "TIER 2 · AHMEDABAD · ₹4.6 Cr",
      facts: "4 BHK VILLA · 4,800 SQ FT",
    },
  },
  Jaipur: {
    primary: {
      image: IMAGES.discover09,
      title: "Surya Courtyard — C-Scheme",
      description: "Contemporary sandstone residences built around shaded central courtyards.",
      location: "TIER 2 · JAIPUR · ₹2.2 Cr",
      facts: "3 & 4 BHK · LOW RISE",
    },
    secondary: {
      image: IMAGES.discover11,
      title: "Vaishali Nagar Independent Villa",
      description: "Owner-listed corner residence with private terrace garden and solar roof.",
      location: "TIER 2 · JAIPUR · ₹1.95 Cr",
      facts: "4 BHK · READY TO MOVE",
    },
  },
  Kochi: {
    primary: {
      image: IMAGES.discover04,
      title: "Harbour Crest — Marine Drive",
      description: "Backwater-facing sky residences with private marina deck access.",
      location: "TIER 2 · KOCHI · ₹2.6 Cr",
      facts: "3 & 4 BHK · WATERFRONT",
    },
    secondary: {
      image: IMAGES.discover03,
      title: "Panampilly Nagar Garden Home",
      description: "Well-maintained owner residence in Kochi's quietest tree-lined enclave.",
      location: "TIER 2 · KOCHI · ₹2.1 Cr",
      facts: "3 BHK · 2,450 SQ FT",
    },
  },
  Goa: {
    primary: {
      image: IMAGES.pool,
      title: "Casa Maré — Assagao Villas",
      description: "Lime-plaster courtyards, laterite walls, and private lap pools in North Goa.",
      location: "TIER 3 · GOA · ₹5.8 CR",
      facts: "4 BHK VILLAS · 18-MONTH HANDOVER",
    },
    secondary: {
      image: IMAGES.discover10,
      title: "Siolim Riverfront Orchard Plots",
      description: "Clear-title coastal land lined with coconut palms near the Chapora river.",
      location: "TIER 3 · GOA · ₹2.3 CR",
      facts: "3,600 SQ FT · CLEAR TITLE",
    },
  },
  Alibaug: {
    primary: {
      image: IMAGES.discover05,
      title: "The Reserve — Mandwa Coastal Villas",
      description: "18 minutes from South Mumbai via Ro-Ro ferry with private pool decks.",
      location: "TIER 3 · ALIBAUG · ₹4.25 CR",
      facts: "4 BHK VILLAS · JETTY ACCESS",
    },
    secondary: {
      image: IMAGES.pool,
      title: "Awas Grove Weekend Estate",
      description: "Ready 1-acre landscaped bungalow with mature mango orchard.",
      location: "TIER 3 · ALIBAUG · ₹7.8 CR",
      facts: "5 BHK · 1 ACRE PLOT",
    },
  },
  Dehradun: {
    primary: {
      image: IMAGES.discover10,
      title: "Pinecrest Terraces — Rajpur Road",
      description: "Foothill boutique residences framing Mussoorie ridge views.",
      location: "TIER 3 · DEHRADUN · ₹2.15 CR",
      facts: "3 & 4 BHK · VALLEY VIEW",
    },
    secondary: {
      image: IMAGES.discover12,
      title: "Jakhan Orchard Plot & Villa",
      description: "Clear-title residential plot on a quiet cul-de-sac off Rajpur Road.",
      location: "TIER 3 · DEHRADUN · ₹1.65 CR",
      facts: "3,100 SQ FT · CLEAR TITLE",
    },
  },
  Lonavala: {
    primary: {
      image: IMAGES.discover12,
      title: "Pawna Ridge Monsoon Villas",
      description: "Infinity-edge valley villas with turnkey holiday rental management.",
      location: "TIER 3 · LONAVALA · ₹3.6 CR",
      facts: "4 BHK VILLAS · LAKE VIEW",
    },
    secondary: {
      image: IMAGES.discover03,
      title: "Tungarli Hilltop Retreat",
      description: "Owner-listed furnished villa with heated pool and landscaped deck.",
      location: "TIER 3 · LONAVALA · ₹4.1 CR",
      facts: "4 BHK · READY TO MOVE",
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
];

export function buildDiscoverVideos(market: string, category: string): VerticalVideoItem[] {
  const locations = ["Worli", "Bandra", "Indiranagar", "Gurugram", "Jubilee Hills", "Goa"];
  const noun =
    {
      All: "property",
      Flats: "residence",
      Villas: "villa",
      Plots: "plot",
      Commercial: "workspace",
    }[category] ?? "property";
  const inventory = market === "Secondary Market" ? "resale" : "new";
  return locations.map((location, index) => ({
    id: `discover-${market}-${category}-${index}`,
    title: `Walkthrough: ${inventory} ${noun} in ${location}`,
    creator: "Realty Vids Studios",
    creatorMeta: `${market} · ${category}`,
    poster: GALLERY_POOL[index % GALLERY_POOL.length],
    eyebrow: `${category.toUpperCase()} · 04:30`,
    kind: market === "Secondary Market" ? "property" : "project",
    format: "landscape",
    category: `${market} · ${category}`,
    location,
    contextTitle: `${inventory === "new" ? "New project" : "Resale home"} · ${location}`,
    contextMeta: "Verified listing",
    engagement: `${(1.5 + index * 0.3).toFixed(1)}K`,
    verified: market === "Secondary Market",
  }));
}

export interface DiscoverListingItem {
  id: string;
  title: string;
  builderOrSource: string;
  market: MarketId;
  category: Exclude<PropertyCategory, "All">;
  city: string;
  tier: CityTier;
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
    builderOrSource: "K Raheja Corp",
    market: "Primary Market",
    category: "Flats",
    city: "Mumbai",
    tier: "Tier 1",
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
    builderOrSource: "Design Studio",
    market: "Primary Market",
    category: "Villas",
    city: "Bengaluru",
    tier: "Tier 1",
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
    builderOrSource: "Owner Listed",
    market: "Secondary Market",
    category: "Flats",
    city: "Delhi NCR",
    tier: "Tier 1",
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
    builderOrSource: "Prestige Enclave",
    market: "Primary Market",
    category: "Villas",
    city: "Hyderabad",
    tier: "Tier 1",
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
    builderOrSource: "Boutique Estates",
    market: "Primary Market",
    category: "Villas",
    city: "Goa",
    tier: "Tier 3",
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
    builderOrSource: "Urban Canopy",
    market: "Primary Market",
    category: "Flats",
    city: "Pune",
    tier: "Tier 2",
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
    builderOrSource: "Owner Listed",
    market: "Secondary Market",
    category: "Flats",
    city: "Mumbai",
    tier: "Tier 1",
    corridor: "Altamount Road",
    price: "₹9.4 Cr",
    config: "3 BHK · 2,180 sq ft",
    statusTag: "Ready to Move",
    duration: "04:18",
    image: IMAGES.interior,
    videoSrc: VIDEOS.discoverSecondary,
    verified: true,
  },
  {
    id: "disc-08",
    title: "Aravalli Ridge Estates",
    builderOrSource: "DLF Private Desk",
    market: "Primary Market",
    category: "Villas",
    city: "Delhi NCR",
    tier: "Tier 1",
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
    title: "Riverfront Sovereign Suites",
    builderOrSource: "Sabarmati Dev",
    market: "Primary Market",
    category: "Flats",
    city: "Ahmedabad",
    tier: "Tier 2",
    corridor: "GIFT City",
    price: "₹2.4 Cr+",
    config: "3 & 4 BHK · River View",
    statusTag: "New Phase",
    duration: "04:12",
    image: IMAGES.discover06,
    videoSrc: VIDEOS.discoverPrimary,
    verified: true,
  },
  {
    id: "disc-10",
    title: "HITEC City Leased Floor",
    builderOrSource: "Institutional Desk",
    market: "Secondary Market",
    category: "Commercial",
    city: "Hyderabad",
    tier: "Tier 1",
    corridor: "Madhapur",
    price: "₹4.8 Cr",
    config: "2,200 sq ft · 6.9% Yield",
    statusTag: "Tenanted",
    duration: "03:54",
    image: IMAGES.discover08,
    videoSrc: VIDEOS.discoverSecondary,
    verified: true,
  },
  {
    id: "disc-11",
    title: "Siolim Riverfront Orchard Plots",
    builderOrSource: "Clear Title Desk",
    market: "Secondary Market",
    category: "Plots",
    city: "Goa",
    tier: "Tier 3",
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
    title: "Surya Courtyard Residences",
    builderOrSource: "Heritage Builders",
    market: "Primary Market",
    category: "Flats",
    city: "Jaipur",
    tier: "Tier 2",
    corridor: "C-Scheme",
    price: "₹2.2 Cr+",
    config: "3 & 4 BHK · Low Rise",
    statusTag: "New Launch",
    duration: "04:28",
    image: IMAGES.discover09,
    videoSrc: VIDEOS.discoverPrimary,
    verified: true,
  },
  {
    id: "disc-13",
    title: "Harbour Crest Waterfront",
    builderOrSource: "Malabar Estates",
    market: "Primary Market",
    category: "Flats",
    city: "Kochi",
    tier: "Tier 2",
    corridor: "Marine Drive",
    price: "₹2.6 Cr+",
    config: "3 & 4 BHK · Marina Deck",
    statusTag: "Waterfront",
    duration: "04:05",
    image: IMAGES.discover04,
    videoSrc: VIDEOS.discoverPrimary,
    verified: true,
  },
  {
    id: "disc-14",
    title: "The Reserve Coastal Villas",
    builderOrSource: "Lodha Luxury",
    market: "Primary Market",
    category: "Villas",
    city: "Alibaug",
    tier: "Tier 3",
    corridor: "Mandwa Jetty",
    price: "₹4.25 Cr+",
    config: "4 BHK · Private Pool",
    statusTag: "Jetty Access",
    duration: "05:20",
    image: IMAGES.discover05,
    videoSrc: VIDEOS.discoverPrimary,
    verified: true,
  },
  {
    id: "disc-15",
    title: "Pinecrest Foothill Residences",
    builderOrSource: "Doon Atelier",
    market: "Primary Market",
    category: "Flats",
    city: "Dehradun",
    tier: "Tier 3",
    corridor: "Rajpur Road",
    price: "₹2.15 Cr+",
    config: "3 & 4 BHK · Ridge View",
    statusTag: "New Launch",
    duration: "04:40",
    image: IMAGES.discover10,
    videoSrc: VIDEOS.discoverPrimary,
    verified: true,
  },
  {
    id: "disc-16",
    title: "Pawna Ridge Valley Villas",
    builderOrSource: "Sahyadri Retreats",
    market: "Primary Market",
    category: "Villas",
    city: "Lonavala",
    tier: "Tier 3",
    corridor: "Pawna Belt",
    price: "₹3.6 Cr+",
    config: "4 BHK · Infinity Pool",
    statusTag: "Managed Estate",
    duration: "04:55",
    image: IMAGES.discover12,
    videoSrc: VIDEOS.discoverPrimary,
    verified: true,
  },
  {
    id: "disc-17",
    title: "One BKC Corner Tower Floor",
    builderOrSource: "Commercial Desk",
    market: "Primary Market",
    category: "Commercial",
    city: "Mumbai",
    tier: "Tier 1",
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
    id: "disc-18",
    title: "Baner Boutique Duplex",
    builderOrSource: "Owner Listed",
    market: "Secondary Market",
    category: "Flats",
    city: "Pune",
    tier: "Tier 2",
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

export interface SponsoredProjectItem {
  id: string;
  title: string;
  developer: string;
  city: string;
  corridor: string;
  price: string;
  config: string;
  offer: string;
  reraId: string;
  duration: string;
  image: string;
  videoSrc: string;
}

export const FEATURED_MARKET_AD = {
  id: "ad-lodha-worli",
  badge: "AD · DEVELOPER PARTNER",
  title: "Lodha Seaface Residences",
  subtitle: "Worli, Mumbai · 3 & 4 BHK Sky Decks",
  offer: "Pre-launch EOI open · 20:80 payment plan",
  price: "From ₹7.2 Cr",
  cta: "View Offer",
  image: IMAGES.tower,
} as const;

export const SPONSORED_PROJECTS: readonly SponsoredProjectItem[] = [
  {
    id: "spon-aurelia",
    title: "Aurelia Sky Collection",
    developer: "K Raheja Corp",
    city: "Mumbai",
    corridor: "Worli Sea Face",
    price: "From ₹6.8 Cr",
    config: "3 & 4 BHK · Private Decks",
    offer: "Direct developer pricing · Zero floor-rise window",
    reraId: "P51900048210",
    duration: "04:45",
    image: IMAGES.discover02,
    videoSrc: VIDEOS.discoverPrimary,
  },
  {
    id: "spon-reserve",
    title: "The Reserve Coastal Estates",
    developer: "Lodha Luxury",
    city: "Alibaug",
    corridor: "Mandwa Jetty Belt",
    price: "From ₹4.25 Cr",
    config: "4 BHK Pool Villas · 18 mins via Ro-Ro",
    offer: "Complimentary club membership · Phase II release",
    reraId: "P52000051944",
    duration: "05:18",
    image: IMAGES.pool,
    videoSrc: VIDEOS.feedBanner,
  },
] as const;

export interface DiscoverProps {
  saved: Set<string>;
  toggle: (id: string) => void;
  onVideo: (kind: VideoKind, format?: VideoFormat, selected?: SelectedVideo) => void;
  onProject: () => void;
  onProperty: () => void;
  onLocation: () => void;
  onEnquire: () => void;
  previewPaused: boolean;
}
