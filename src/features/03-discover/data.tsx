import { IMAGES, VIDEOS } from "../../lib/assets";
import type { SelectedVideo, VideoFormat, VideoKind } from "../../lib/types";
import type { Tab3DIconId } from "../../components/common";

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
  icon: Tab3DIconId;
  title: string;
  shortTitle: string;
}

export const DISCOVER_MARKETS: readonly DiscoverMarketTab[] = [
  { id: "primary", icon: "primaryMarket", title: "Primary Market", shortTitle: "Primary" },
  { id: "secondary", icon: "secondaryMarket", title: "Secondary Market", shortTitle: "Secondary" },
] as const;

export interface DiscoverCategoryCard {
  id: PropertyCategory;
  label: string;
  icon: Tab3DIconId;
  image: string;
  yoyGrowth: string;
  avgPrice: string;
  tagline: string;
  note: string;
}

export const DISCOVER_CATEGORIES: readonly DiscoverCategoryCard[] = [
  {
    id: "All Properties",
    label: "All Properties",
    icon: "allProperties",
    image: IMAGES.discover01,
    yoyGrowth: "+16.4%",
    avgPrice: "₹42K / sq ft",
    tagline: "Primary & Resale Video Index",
    note: "Verified walkthroughs across newly launched towers, coastal villas, plots, and ready homes.",
  },
  {
    id: "Flats",
    label: "Flats",
    icon: "flats",
    image: IMAGES.tower,
    yoyGrowth: "+14.8%",
    avgPrice: "₹51K / sq ft",
    tagline: "Seafront & Sky-Deck Residences",
    note: "RERA-verified high-rise apartments and ready-to-occupy residences across prime corridors.",
  },
  {
    id: "Villas",
    label: "Villas",
    icon: "villas",
    image: IMAGES.pool,
    yoyGrowth: "+22.1%",
    avgPrice: "₹28K / sq ft",
    tagline: "Gated Estates & Coastal Retreats",
    note: "Private-pool villas and low-density courtyard estates with strong capital appreciation.",
  },
  {
    id: "Open Plots",
    label: "Open Plots",
    icon: "openPlots",
    image: IMAGES.aerial,
    yoyGrowth: "+24.5%",
    avgPrice: "₹6.8K / sq ft",
    tagline: "Clear-Title NA Plotted Enclaves",
    note: "Serviced land parcels near expressways, airport corridors, and hillside communities.",
  },
  {
    id: "Commercial",
    label: "Commercial",
    icon: "commercial",
    image: IMAGES.lounge,
    yoyGrowth: "6.1% Yield",
    avgPrice: "₹36K / sq ft",
    tagline: "Grade-A Office & Retail Floors",
    note: "Institutional strata offices and leased corporate suites with steady rental escalation.",
  },
] as const;

export const DISCOVER_SUB_FILTERS: Record<MarketSegment, readonly string[]> = {
  primary: ["All", "New Launch", "Under Construction", "Pre-Launch", "Upcoming"],
  secondary: ["All", "Ready to Move", "Owner Direct", "Resale Villa & Plot", "Price Trend"],
};

export interface DiscoverHeroConfig {
  ribbon: string;
  location: string;
  facts: string;
  title: string;
  description: string;
  image: string;
  videoSrc: string;
  ctaLabel: string;
  kind: VideoKind;
}

export const DISCOVER_HERO: Record<MarketSegment, DiscoverHeroConfig> = {
  primary: {
    ribbon: "Primary Launch",
    location: "WORLI · FROM ₹6.8 CR",
    facts: "K RAHEJA CORP · 3 & 4 BHK · 06:24",
    title: "Aurelia. See life from here.",
    description:
      "Cinematic walkthrough of Worli's new seafront landmark covering sky decks, amenities and floor plates.",
    image: IMAGES.discover01,
    videoSrc: VIDEOS.discoverPrimary,
    ctaLabel: "Inspect Project",
    kind: "project",
  },
  secondary: {
    ribbon: "Verified Resale",
    location: "ALTAMOUNT RD · ₹9.4 CR",
    facts: "OWNER DIRECT · OC VERIFIED · 05:18",
    title: "Altamount. Ready to step in.",
    description:
      "Ready-to-occupy 24th-floor residence with verified ownership history, OC compliance and 3Y value trends.",
    image: IMAGES.interior,
    videoSrc: VIDEOS.discoverSecondary,
    ctaLabel: "Inspect Home",
    kind: "property",
  },
};

export const DISCOVER_SPOTLIGHT = {
  primary: {
    badge: "AD",
    subtitle: "Oberoi Realty · Lower Parel",
    title: "The Terraces Pre-Launch Tower B",
    offer: "Floor-rise waiver up to level 28 · Pre-release EOI",
    price: "₹5.6 – 9.1 Cr",
    cta: "Enquire",
    image: IMAGES.city,
  },
  secondary: {
    badge: "AD",
    subtitle: "Owner Direct · Prabhadevi",
    title: "Sky-Deck 4 BHK Duplex · 38th Floor",
    offer: "Full OC · Zero GST · +14.7% value gain since handover",
    price: "₹14.8 Cr",
    cta: "Enquire",
    image: IMAGES.discover13,
  },
} as const;

export interface DiscoverPropertyVideo {
  id: string;
  market: MarketSegment;
  category: Exclude<PropertyCategory, "All Properties">;
  stage: string;
  title: string;
  developerOrSource: string;
  location: string;
  price: string;
  config: string;
  possessionOrAge: string;
  duration: string;
  badge: string;
  verifiedLabel: string;
  trendDelta: string;
  image: string;
  videoSrc: string;
}

export const DISCOVER_ITEMS: readonly DiscoverPropertyVideo[] = [
  {
    id: "disc-p1",
    market: "primary",
    category: "Flats",
    stage: "New Launch",
    title: "Aurelia Residences · Seafront Sky Decks",
    developerOrSource: "K Raheja Corp",
    location: "Worli Seaface",
    price: "₹6.8 Cr",
    config: "3 & 4 BHK · Dec 2028",
    possessionOrAge: "Possession Dec 2028",
    duration: "06:24",
    badge: "New Launch",
    verifiedLabel: "MahaRERA",
    trendDelta: "+16.4% 3Y",
    image: IMAGES.tower,
    videoSrc: VIDEOS.discoverPrimary,
  },
  {
    id: "disc-p2",
    market: "primary",
    category: "Villas",
    stage: "Under Construction",
    title: "The Reserve · Coastal Courtyard Villas",
    developerOrSource: "Lodha Luxury",
    location: "Alibaug · Mandwa",
    price: "₹4.25 Cr",
    config: "4 BHK Villas · Dec 2027",
    possessionOrAge: "Possession Dec 2027",
    duration: "07:12",
    badge: "Under Construction",
    verifiedLabel: "RERA Escrow",
    trendDelta: "+22.1% 3Y",
    image: IMAGES.pool,
    videoSrc: VIDEOS.feedBanner,
  },
  {
    id: "disc-p3",
    market: "primary",
    category: "Flats",
    stage: "Pre-Launch",
    title: "The Terraces · Pre-Launch Tower B",
    developerOrSource: "Oberoi Realty",
    location: "Lower Parel",
    price: "₹5.6 Cr",
    config: "3 & 4 BHK · Pre-Launch",
    possessionOrAge: "Pre-Launch · Q4 2029",
    duration: "05:08",
    badge: "Pre-Launch",
    verifiedLabel: "EOI Access",
    trendDelta: "+14.8% Edge",
    image: IMAGES.city,
    videoSrc: VIDEOS.opportunitiesBanner,
  },
  {
    id: "disc-p4",
    market: "primary",
    category: "Open Plots",
    stage: "Upcoming",
    title: "North Gardens · Serviced Villa Plots",
    developerOrSource: "Hiranandani",
    location: "Panvel · Navi Mumbai",
    price: "₹1.85 Cr",
    config: "2,500–4,600 sq ft Plots",
    possessionOrAge: "Handover Q2 2027",
    duration: "04:46",
    badge: "Upcoming",
    verifiedLabel: "NA Clear",
    trendDelta: "+24.5% 3Y",
    image: IMAGES.aerial,
    videoSrc: VIDEOS.preview,
  },
  {
    id: "disc-p5",
    market: "primary",
    category: "Commercial",
    stage: "New Launch",
    title: "BKC One · Boutique Grade-A Suites",
    developerOrSource: "Godrej Properties",
    location: "BKC, Mumbai",
    price: "₹4.9 Cr",
    config: "1,180–3,050 sq ft Suites",
    possessionOrAge: "Possession Jun 2028",
    duration: "05:54",
    badge: "Builder Offer",
    verifiedLabel: "IGBC Platinum",
    trendDelta: "6.1% Yield",
    image: IMAGES.lounge,
    videoSrc: VIDEOS.insightsBanner,
  },
  {
    id: "disc-p6",
    market: "primary",
    category: "Flats",
    stage: "Under Construction",
    title: "Maison 77 · Boutique Bandra Homes",
    developerOrSource: "Maison Developers",
    location: "Pali Hill, Bandra",
    price: "₹8.2 Cr",
    config: "3 BHK · Mar 2027",
    possessionOrAge: "Possession Mar 2027",
    duration: "04:32",
    badge: "Boutique Tower",
    verifiedLabel: "MahaRERA",
    trendDelta: "+13.2% 3Y",
    image: IMAGES.discover05,
    videoSrc: VIDEOS.discoverPrimary,
  },
  {
    id: "disc-s1",
    market: "secondary",
    category: "Flats",
    stage: "Owner Direct",
    title: "Sea-Facing 3 BHK · Altamount Road",
    developerOrSource: "Owner Direct",
    location: "Altamount Rd",
    price: "₹9.4 Cr",
    config: "3 BHK · 2,180 sq ft · 2019",
    possessionOrAge: "Ready · 2019 Build",
    duration: "05:18",
    badge: "Ready to Occupy",
    verifiedLabel: "OC Verified",
    trendDelta: "+16.0% 3Y",
    image: IMAGES.interior,
    videoSrc: VIDEOS.discoverSecondary,
  },
  {
    id: "disc-s2",
    market: "secondary",
    category: "Flats",
    stage: "Ready to Move",
    title: "Garden-Level 3 BHK · Bandra West",
    developerOrSource: "Verified Broker",
    location: "Chapel Rd, Bandra",
    price: "₹7.75 Cr",
    config: "3 BHK · Renovated 2024",
    possessionOrAge: "Ready · Renovated",
    duration: "04:40",
    badge: "Resale",
    verifiedLabel: "Society NOC",
    trendDelta: "+12.8% 2Y",
    image: IMAGES.discover07,
    videoSrc: VIDEOS.preview,
  },
  {
    id: "disc-s3",
    market: "secondary",
    category: "Villas",
    stage: "Resale Villa & Plot",
    title: "Private Coastal Villa · Alibaug",
    developerOrSource: "Owner Direct",
    location: "Sasawane, Alibaug",
    price: "₹12.2 Cr",
    config: "4 BHK Villa · 3,450 sq ft",
    possessionOrAge: "Ready · 2021 Build",
    duration: "06:48",
    badge: "Resale Villa",
    verifiedLabel: "Title Verified",
    trendDelta: "+19.4% 3Y",
    image: IMAGES.discover09,
    videoSrc: VIDEOS.discoverSecondary,
  },
  {
    id: "disc-s4",
    market: "secondary",
    category: "Open Plots",
    stage: "Resale Villa & Plot",
    title: "Corner Gated Resale Plot · Lonavala",
    developerOrSource: "Owner Direct",
    location: "Tungarli, Lonavala",
    price: "₹2.65 Cr",
    config: "4,500 sq ft Corner Plot",
    possessionOrAge: "Immediate Registration",
    duration: "03:56",
    badge: "Resale Plot",
    verifiedLabel: "NA Clear",
    trendDelta: "+14.5% CAGR",
    image: IMAGES.discover11,
    videoSrc: VIDEOS.feedBanner,
  },
  {
    id: "disc-s5",
    market: "secondary",
    category: "Commercial",
    stage: "Price Trend",
    title: "Tenanted Office Floor · Andheri East",
    developerOrSource: "Institutional Resale",
    location: "Chakala, Andheri E",
    price: "₹3.6 Cr",
    config: "2,400 sq ft · Active Lease",
    possessionOrAge: "Tenanted · 2020 Build",
    duration: "04:15",
    badge: "Tenanted Resale",
    verifiedLabel: "Lease Checked",
    trendDelta: "5.8% Yield",
    image: IMAGES.skyline,
    videoSrc: VIDEOS.opportunitiesBanner,
  },
  {
    id: "disc-s6",
    market: "secondary",
    category: "Flats",
    stage: "Ready to Move",
    title: "Sky-Deck Duplex · Prabhadevi",
    developerOrSource: "Owner Direct",
    location: "Prabhadevi, Mumbai",
    price: "₹14.8 Cr",
    config: "4 BHK Duplex · 2,940 sq ft",
    possessionOrAge: "Ready · 2022 Handover",
    duration: "06:02",
    badge: "Ready Duplex",
    verifiedLabel: "Full OC",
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
