import { IMAGES, VIDEOS } from "../../lib/assets";
import type { SelectedVideo, VideoFormat, VideoKind } from "../../lib/types";
import type { IconName } from "../../components/common/data";

export const page = { path: "/discover", label: "Discover" } as const;

export type MarketSegment = "primary" | "secondary";
export type PropertyCategory =
  | "All Properties"
  | "Flats"
  | "Villas"
  | "Open Plots"
  | "Commercial";

export interface DiscoverMarketTab {
  id: MarketSegment;
  title: string;
  subtitle: string;
  countLabel: string;
}

export const DISCOVER_MARKETS: readonly DiscoverMarketTab[] = [
  {
    id: "primary",
    title: "Primary Market",
    subtitle: "New launches and builder projects",
    countLabel: "24 Verified Projects",
  },
  {
    id: "secondary",
    title: "Secondary Market",
    subtitle: "Resale properties and owner/broker inventory",
    countLabel: "31 Ready Homes",
  },
] as const;

export const DISCOVER_CATEGORIES: readonly {
  id: PropertyCategory;
  label: string;
  icon: IconName;
}[] = [
  { id: "All Properties", label: "All Properties", icon: "play" },
  { id: "Flats", label: "Flats", icon: "apartment" },
  { id: "Villas", label: "Villas", icon: "villa" },
  { id: "Open Plots", label: "Open Plots", icon: "plot" },
  { id: "Commercial", label: "Commercial", icon: "commercial" },
] as const;

export const DISCOVER_SUB_FILTERS: Record<MarketSegment, readonly string[]> = {
  primary: ["All", "New Launch", "Under Construction", "Pre-Launch", "Upcoming"],
  secondary: ["All", "Ready to Move", "Owner Direct", "Resale Villa & Plot", "Price Trend +10%"],
};

export interface DiscoverHeroConfig {
  eyebrow: string;
  title: string;
  creator: string;
  category: string;
  duration: string;
  badge: string;
  summary: string;
  image: string;
  videoSrc: string;
  detailsLabel: string;
  kind: VideoKind;
}

export const DISCOVER_HERO: Record<MarketSegment, DiscoverHeroConfig> = {
  primary: {
    eyebrow: "FEATURED PROJECT WALKTHROUGH",
    title: "Aurelia.\nSee life from here.",
    creator: "Realty Vids Studios",
    category: "Primary Market · All Properties",
    duration: "06:24",
    badge: "WORLI · FROM ₹6.8 CR",
    summary:
      "A cinematic first look at a new Worli seafront landmark — floor plates, sky decks, amenities and coastal access.",
    image: IMAGES.discover01,
    videoSrc: VIDEOS.discoverPrimary,
    detailsLabel: "View Project",
    kind: "project",
  },
  secondary: {
    eyebrow: "FEATURED RESALE WALKTHROUGH",
    title: "Altamount.\nReady to step in.",
    creator: "Realty Vids Verified Resale",
    category: "Secondary Market · Ready to Occupy",
    duration: "05:18",
    badge: "ALTAMOUNT RD · ₹9.4 CR",
    summary:
      "Walk through a previously owned 24th-floor residence with verified ownership history, OC records and 3-year value trends.",
    image: IMAGES.interior,
    videoSrc: VIDEOS.discoverSecondary,
    detailsLabel: "View Property",
    kind: "property",
  },
};

export interface DiscoverPropertyVideo {
  id: string;
  market: MarketSegment;
  category: Exclude<PropertyCategory, "All Properties">;
  stage: string;
  title: string;
  subtitle: string;
  developerOrSource: string;
  location: string;
  price: string;
  pricePerSqft: string;
  config: string;
  possessionOrAge: string;
  duration: string;
  views: string;
  badge: string;
  reraOrVerified: string;
  amenities: readonly string[];
  locationInsight: string;
  historyOrTrend: string;
  trendDelta: string;
  image: string;
  videoSrc: string;
}

export const DISCOVER_ITEMS: readonly DiscoverPropertyVideo[] = [
  // PRIMARY MARKET
  {
    id: "disc-p1",
    market: "primary",
    category: "Flats",
    stage: "New Launch",
    title: "Aurelia Residences · Seafront Sky Decks",
    subtitle: "New residential development with private cantilevered decks",
    developerOrSource: "K Raheja Corp",
    location: "Worli Seaface, Mumbai",
    price: "₹6.8 – 11.2 Cr",
    pricePerSqft: "₹54,200 / sq ft",
    config: "3 & 4 BHK · 1,680–2,640 sq ft",
    possessionOrAge: "Possession Dec 2028",
    duration: "06:24",
    views: "18.4K views",
    badge: "NEW LAUNCH",
    reraOrVerified: "MahaRERA Verified",
    amenities: ["Infinity Sky Pool", "Private Lift Lobby", "Wellness Club"],
    locationInsight: "4 mins to Coastal Road promenade & Worli Sea Link",
    historyOrTrend: "Phase 1 launched 8% below Worli waterfront benchmark",
    trendDelta: "+16.4% 3Y Est.",
    image: IMAGES.tower,
    videoSrc: VIDEOS.discoverPrimary,
  },
  {
    id: "disc-p2",
    market: "primary",
    category: "Villas",
    stage: "Under Construction",
    title: "The Reserve · Coastal Courtyard Villas",
    subtitle: "Low-density gated estate with private plunge pools",
    developerOrSource: "Lodha Luxury",
    location: "Alibaug · Mandwa Corridor",
    price: "₹4.25 – 7.8 Cr",
    pricePerSqft: "₹21,800 / sq ft",
    config: "4 BHK Villas · 3,200 sq ft",
    possessionOrAge: "Possession Dec 2027",
    duration: "07:12",
    views: "14.2K views",
    badge: "UNDER CONSTRUCTION",
    reraOrVerified: "RERA & Escrow Audited",
    amenities: ["Private Pool", "Club Pavilion", "Helipad & Jetty Shuttle"],
    locationInsight: "18 mins via Ro-Ro ferry from Mumbai Ferry Wharf",
    historyOrTrend: "78% Phase 1 absorbed; villa land value up sharply post-MTHL",
    trendDelta: "+22.1% 3Y Est.",
    image: IMAGES.pool,
    videoSrc: VIDEOS.feedBanner,
  },
  {
    id: "disc-p3",
    market: "primary",
    category: "Flats",
    stage: "Pre-Launch",
    title: "The Terraces · Pre-Launch Tower B",
    subtitle: "Early-access developer allocation before public release",
    developerOrSource: "Oberoi Realty",
    location: "Lower Parel, Mumbai",
    price: "₹5.6 – 9.1 Cr",
    pricePerSqft: "₹46,500 / sq ft",
    config: "3 & 4 BHK · 1,540–2,380 sq ft",
    possessionOrAge: "Pre-Launch · Q4 2029",
    duration: "05:08",
    views: "11.9K views",
    badge: "PRE-LAUNCH",
    reraOrVerified: "Expression of Interest",
    amenities: ["3-Level Sky Lounge", "EV Superchargers", "Kids Studio"],
    locationInsight: "Walkable to Lower Parel business district & Metro Line 3",
    historyOrTrend: "Pre-launch floor-rise waiver active for first 30 buyers",
    trendDelta: "+14.8% Pre-Launch Edge",
    image: IMAGES.city,
    videoSrc: VIDEOS.opportunitiesBanner,
  },
  {
    id: "disc-p4",
    market: "primary",
    category: "Open Plots",
    stage: "Upcoming",
    title: "North Gardens · Serviced Villa Plots",
    subtitle: "Clear-title NA plotted enclave near airport corridor",
    developerOrSource: "Hiranandani Communities",
    location: "Panvel · Navi Mumbai",
    price: "₹1.85 – 3.4 Cr",
    pricePerSqft: "₹7,400 / sq ft",
    config: "2,500–4,600 sq ft Plots",
    possessionOrAge: "Infra Handover Q2 2027",
    duration: "04:46",
    views: "9.6K views",
    badge: "UPCOMING",
    reraOrVerified: "NA Order & Title Clear",
    amenities: ["Underground Utilities", "4-Acre Central Park", "24/7 Perimeter"],
    locationInsight: "12 mins to Navi Mumbai International Airport terminal",
    historyOrTrend: "Infrastructure corridor prices rose 31% in 24 months",
    trendDelta: "+24.5% 3Y Est.",
    image: IMAGES.aerial,
    videoSrc: VIDEOS.preview,
  },
  {
    id: "disc-p5",
    market: "primary",
    category: "Commercial",
    stage: "New Launch",
    title: "BKC One · Boutique Grade-A Office Suites",
    subtitle: "LEED Platinum strata offices with institutional leasing desk",
    developerOrSource: "Godrej Properties",
    location: "Bandra Kurla Complex, Mumbai",
    price: "₹4.9 – 12.6 Cr",
    pricePerSqft: "₹41,500 / sq ft",
    config: "1,180–3,050 sq ft Suites",
    possessionOrAge: "Possession Jun 2028",
    duration: "05:54",
    views: "8.7K views",
    badge: "DEVELOPER OFFERING",
    reraOrVerified: "RERA & IGBC Pre-Cert",
    amenities: ["Concierge Atrium", "Boardroom Deck", "Automated Valet"],
    locationInsight: "Adjacent to Bullet Train terminus & BKC Metro hub",
    historyOrTrend: "Grade-A BKC vacancy below 6.4% with steady rental escalation",
    trendDelta: "6.1% Target Yield",
    image: IMAGES.lounge,
    videoSrc: VIDEOS.insightsBanner,
  },
  {
    id: "disc-p6",
    market: "primary",
    category: "Flats",
    stage: "Under Construction",
    title: "Maison 77 · Boutique Bandra Residences",
    subtitle: "Two-per-floor residences crafted for natural cross-ventilation",
    developerOrSource: "Maison Developers",
    location: "Pali Hill, Bandra West",
    price: "₹8.2 – 10.4 Cr",
    pricePerSqft: "₹61,000 / sq ft",
    config: "3 BHK · 1,640 sq ft",
    possessionOrAge: "Possession Mar 2027",
    duration: "04:32",
    views: "12.3K views",
    badge: "BOUTIQUE TOWER",
    reraOrVerified: "MahaRERA Verified",
    amenities: ["Rooftop Garden", "Acoustic Glazing", "2 Car Parks"],
    locationInsight: "Quiet tree-lined Pali Hill lane · 5 mins to Carter Road",
    historyOrTrend: "92% structural work complete; limited top-floor inventory",
    trendDelta: "+13.2% 3Y Est.",
    image: IMAGES.discover05,
    videoSrc: VIDEOS.discoverPrimary,
  },

  // SECONDARY MARKET
  {
    id: "disc-s1",
    market: "secondary",
    category: "Flats",
    stage: "Owner Direct",
    title: "Sea-Facing 3 BHK · Altamount Road",
    subtitle: "Previously owned high-floor home with uninterrupted Arabian Sea views",
    developerOrSource: "Verified Owner Direct",
    location: "Altamount Road, South Mumbai",
    price: "₹9.4 Cr",
    pricePerSqft: "₹43,120 / sq ft",
    config: "3 BHK · 2,180 sq ft Carpet",
    possessionOrAge: "Ready to Occupy · 2019 Build",
    duration: "05:18",
    views: "15.1K views",
    badge: "READY TO OCCUPY",
    reraOrVerified: "OC & Share Cert Checked",
    amenities: ["Sea-View Deck", "2 Covered Parks", "Society Pool"],
    locationInsight: "Prime South Mumbai enclave · zero GST on ready transfer",
    historyOrTrend: "Single owner since 2019 · ₹8.1 Cr (2023) → ₹9.4 Cr (+16.0%)",
    trendDelta: "+16.0% 3Y Value",
    image: IMAGES.interior,
    videoSrc: VIDEOS.discoverSecondary,
  },
  {
    id: "disc-s2",
    market: "secondary",
    category: "Flats",
    stage: "Ready to Move",
    title: "Garden-Level 3 BHK · Bandra West",
    subtitle: "Renovated ready-to-move apartment in an established boutique society",
    developerOrSource: "Verified Broker · Exclusive",
    location: "Chapel Road, Bandra West",
    price: "₹7.75 Cr",
    pricePerSqft: "₹47,250 / sq ft",
    config: "3 BHK · 1,640 sq ft",
    possessionOrAge: "Ready · Renovated 2024",
    duration: "04:40",
    views: "10.8K views",
    badge: "RENOVATED RESALE",
    reraOrVerified: "Society NOC Ready",
    amenities: ["Private Sit-Out", "Italian Kitchen", "Pet Friendly"],
    locationInsight: "Walkable to Pali Market, cafes and international schools",
    historyOrTrend: "2 previous owners · Area comps up 12.8% over 24 months",
    trendDelta: "+12.8% 2Y Value",
    image: IMAGES.discover07,
    videoSrc: VIDEOS.preview,
  },
  {
    id: "disc-s3",
    market: "secondary",
    category: "Villas",
    stage: "Resale Villa & Plot",
    title: "Private Coastal Villa · Alibaug Resale",
    subtitle: "Fully furnished 4 BHK resale villa with mature tropical garden",
    developerOrSource: "Verified Owner Direct",
    location: "Sasawane, Alibaug",
    price: "₹12.2 Cr",
    pricePerSqft: "₹35,360 / sq ft",
    config: "4 BHK Villa · 3,450 sq ft",
    possessionOrAge: "Ready · 2021 Build",
    duration: "06:48",
    views: "13.4K views",
    badge: "RESALE VILLA",
    reraOrVerified: "7/12 & Title Verified",
    amenities: ["40ft Lap Pool", "Staff Quarters", "Solar Backup"],
    locationInsight: "9 mins from Mandwa Jetty · high weekend rental demand",
    historyOrTrend: "Earned ₹42L gross holiday yield in FY25 · +19% land appreciation",
    trendDelta: "+19.4% 3Y Value",
    image: IMAGES.discover09,
    videoSrc: VIDEOS.discoverSecondary,
  },
  {
    id: "disc-s4",
    market: "secondary",
    category: "Open Plots",
    stage: "Resale Villa & Plot",
    title: "Corner Gated Resale Plot · Lonavala",
    subtitle: "East-facing hill-view resale plot inside completed gated community",
    developerOrSource: "Verified Owner Direct",
    location: "Tungarli, Lonavala",
    price: "₹2.65 Cr",
    pricePerSqft: "₹5,880 / sq ft",
    config: "4,500 sq ft Corner Plot",
    possessionOrAge: "Immediate Registration",
    duration: "03:56",
    views: "7.9K views",
    badge: "RESALE PLOT",
    reraOrVerified: "NA Clear · Encumbrance Free",
    amenities: ["Compound Wall", "Internal Concrete Road", "Water & Power"],
    locationInsight: "10 mins from Expressway exit · surrounded by built villas",
    historyOrTrend: "Purchased in 2018 at ₹1.45 Cr · +82% cumulative value growth",
    trendDelta: "+14.5% CAGR",
    image: IMAGES.discover11,
    videoSrc: VIDEOS.feedBanner,
  },
  {
    id: "disc-s5",
    market: "secondary",
    category: "Commercial",
    stage: "Price Trend +10%",
    title: "Tenanted Office Floor · Andheri East",
    subtitle: "Resale Grade-A commercial unit with active corporate lease",
    developerOrSource: "Verified Broker · Institutional",
    location: "Chakala, Andheri East",
    price: "₹3.6 Cr",
    pricePerSqft: "₹15,000 / sq ft",
    config: "2,400 sq ft Warm Shell",
    possessionOrAge: "Tenanted · 2020 Build",
    duration: "04:15",
    views: "6.8K views",
    badge: "TENANTED RESALE",
    reraOrVerified: "Lease & OC Verified",
    amenities: ["Metro Connectivity", "4 Reserved Bays", "100% DG Backup"],
    locationInsight: "3 mins to Chakala Metro & 10 mins to Mumbai Airport T2",
    historyOrTrend: "Active 5-year lease at 5.8% net yield · +11.4% 2Y capital gain",
    trendDelta: "+11.4% + 5.8% Yield",
    image: IMAGES.skyline,
    videoSrc: VIDEOS.opportunitiesBanner,
  },
  {
    id: "disc-s6",
    market: "secondary",
    category: "Flats",
    stage: "Ready to Move",
    title: "Sky-Deck Duplex · Prabhadevi Resale",
    subtitle: "38th-floor duplex with private lift lobby & verified sub-registrar comps",
    developerOrSource: "Verified Owner Direct",
    location: "Prabhadevi, Mumbai",
    price: "₹14.8 Cr",
    pricePerSqft: "₹50,340 / sq ft",
    config: "4 BHK Duplex · 2,940 sq ft",
    possessionOrAge: "Ready · 2022 Handover",
    duration: "06:02",
    views: "16.5K views",
    badge: "READY DUPLEX",
    reraOrVerified: "Full OC & Tax Paid",
    amenities: ["Double-Height Living", "3 Car Parks", "Sea-Link View"],
    locationInsight: "Direct access to Worli-Bandra Sea Link & Dadar corridor",
    historyOrTrend: "Resale value up ₹1.9 Cr since 2022 handover (+14.7%)",
    trendDelta: "+14.7% Since OC",
    image: IMAGES.discover13,
    videoSrc: VIDEOS.discoverSecondary,
  },
] as const;

export interface DiscoverProps {
  saved: Set<string>;
  toggle: (id: string) => void;
  onVideo: (kind: VideoKind, format?: VideoFormat, selected?: SelectedVideo) => void;
  onProject: () => void;
  onProperty: () => void;
  onEnquire: () => void;
  previewPaused: boolean;
}
