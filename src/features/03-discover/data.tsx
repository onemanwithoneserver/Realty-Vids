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
  subtitle: string;
  countLabel: string;
}

export const DISCOVER_MARKETS: readonly DiscoverMarketTab[] = [
  {
    id: "primary",
    icon: "primaryMarket",
    title: "Primary Market",
    subtitle: "New launches and builder projects",
    countLabel: "24 Projects",
  },
  {
    id: "secondary",
    icon: "secondaryMarket",
    title: "Secondary Market",
    subtitle: "Resale properties and owner/broker inventory",
    countLabel: "31 Homes",
  },
] as const;

export const DISCOVER_CATEGORIES: readonly {
  id: PropertyCategory;
  label: string;
  icon: Tab3DIconId;
}[] = [
  { id: "All Properties", label: "All Properties", icon: "allProperties" },
  { id: "Flats", label: "Flats", icon: "flats" },
  { id: "Villas", label: "Villas", icon: "villas" },
  { id: "Open Plots", label: "Open Plots", icon: "openPlots" },
  { id: "Commercial", label: "Commercial", icon: "commercial" },
] as const;

export const DISCOVER_SUB_FILTERS: Record<MarketSegment, readonly string[]> = {
  primary: ["All", "New Launch", "Under Construction", "Pre-Launch", "Upcoming"],
  secondary: ["All", "Ready to Move", "Owner Direct", "Resale Villa & Plot", "Price Trend"],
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
    summary: "New Worli seafront tower — sky decks, amenities & RERA details.",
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
    summary: "Ready 24th-floor resale residence with OC records & 3Y value history.",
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
  developerOrSource: string;
  location: string;
  price: string;
  config: string;
  possessionOrAge: string;
  duration: string;
  views: string;
  badge: string;
  verifiedLabel: string;
  amenities: readonly string[];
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
    location: "Worli Seaface, Mumbai",
    price: "₹6.8 – 11.2 Cr",
    config: "3 & 4 BHK · 1,680–2,640 sq ft",
    possessionOrAge: "Possession Dec 2028",
    duration: "06:24",
    views: "18.4K",
    badge: "NEW LAUNCH",
    verifiedLabel: "MahaRERA",
    amenities: ["Sky Pool", "Private Lift", "4m Coastal Rd"],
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
    price: "₹4.25 – 7.8 Cr",
    config: "4 BHK Villas · 3,200 sq ft",
    possessionOrAge: "Possession Dec 2027",
    duration: "07:12",
    views: "14.2K",
    badge: "UNDER CONSTRUCTION",
    verifiedLabel: "RERA Escrow",
    amenities: ["Plunge Pool", "Clubhouse", "Jetty Shuttle"],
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
    location: "Lower Parel, Mumbai",
    price: "₹5.6 – 9.1 Cr",
    config: "3 & 4 BHK · 1,540–2,380 sq ft",
    possessionOrAge: "Pre-Launch · Q4 2029",
    duration: "05:08",
    views: "11.9K",
    badge: "PRE-LAUNCH",
    verifiedLabel: "EOI Access",
    amenities: ["Sky Lounge", "EV Chargers", "Metro Line 3"],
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
    price: "₹1.85 – 3.4 Cr",
    config: "2,500–4,600 sq ft Plots",
    possessionOrAge: "Handover Q2 2027",
    duration: "04:46",
    views: "9.6K",
    badge: "UPCOMING",
    verifiedLabel: "NA Title Clear",
    amenities: ["4-Acre Park", "Airport 12m", "Gated Infra"],
    trendDelta: "+24.5% 3Y",
    image: IMAGES.aerial,
    videoSrc: VIDEOS.preview,
  },
  {
    id: "disc-p5",
    market: "primary",
    category: "Commercial",
    stage: "New Launch",
    title: "BKC One · Boutique Grade-A Office Suites",
    developerOrSource: "Godrej Properties",
    location: "BKC, Mumbai",
    price: "₹4.9 – 12.6 Cr",
    config: "1,180–3,050 sq ft Suites",
    possessionOrAge: "Possession Jun 2028",
    duration: "05:54",
    views: "8.7K",
    badge: "BUILDER OFFER",
    verifiedLabel: "IGBC Platinum",
    amenities: ["Atrium Lobby", "Valet", "Bullet Train Hub"],
    trendDelta: "6.1% Yield",
    image: IMAGES.lounge,
    videoSrc: VIDEOS.insightsBanner,
  },
  {
    id: "disc-p6",
    market: "primary",
    category: "Flats",
    stage: "Under Construction",
    title: "Maison 77 · Boutique Bandra Residences",
    developerOrSource: "Maison Developers",
    location: "Pali Hill, Bandra West",
    price: "₹8.2 – 10.4 Cr",
    config: "3 BHK · 1,640 sq ft",
    possessionOrAge: "Possession Mar 2027",
    duration: "04:32",
    views: "12.3K",
    badge: "BOUTIQUE TOWER",
    verifiedLabel: "MahaRERA",
    amenities: ["Roof Garden", "2 Car Parks", "Pali Hill"],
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
    location: "Altamount Rd, South Mumbai",
    price: "₹9.4 Cr",
    config: "3 BHK · 2,180 sq ft",
    possessionOrAge: "Ready · 2019 Build",
    duration: "05:18",
    views: "15.1K",
    badge: "READY TO OCCUPY",
    verifiedLabel: "OC Verified",
    amenities: ["Sea Deck", "2 Parks", "0% GST"],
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
    location: "Chapel Rd, Bandra West",
    price: "₹7.75 Cr",
    config: "3 BHK · 1,640 sq ft",
    possessionOrAge: "Ready · Renovated 2024",
    duration: "04:40",
    views: "10.8K",
    badge: "RESALE",
    verifiedLabel: "Society NOC",
    amenities: ["Private Patio", "Turnkey", "Pali Market"],
    trendDelta: "+12.8% 2Y",
    image: IMAGES.discover07,
    videoSrc: VIDEOS.preview,
  },
  {
    id: "disc-s3",
    market: "secondary",
    category: "Villas",
    stage: "Resale Villa & Plot",
    title: "Private Coastal Villa · Alibaug Resale",
    developerOrSource: "Owner Direct",
    location: "Sasawane, Alibaug",
    price: "₹12.2 Cr",
    config: "4 BHK Villa · 3,450 sq ft",
    possessionOrAge: "Ready · 2021 Build",
    duration: "06:48",
    views: "13.4K",
    badge: "RESALE VILLA",
    verifiedLabel: "Title Verified",
    amenities: ["40ft Pool", "Solar Power", "Jetty 9m"],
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
    config: "4,500 sq ft Plot",
    possessionOrAge: "Immediate Registration",
    duration: "03:56",
    views: "7.9K",
    badge: "RESALE PLOT",
    verifiedLabel: "NA Clear",
    amenities: ["Corner Lot", "Gated Road", "Utilities"],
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
    location: "Chakala, Andheri East",
    price: "₹3.6 Cr",
    config: "2,400 sq ft · Leased",
    possessionOrAge: "Tenanted · 2020 Build",
    duration: "04:15",
    views: "6.8K",
    badge: "TENANTED RESALE",
    verifiedLabel: "Lease Checked",
    amenities: ["Chakala Metro", "4 Bays", "DG Backup"],
    trendDelta: "5.8% Yield",
    image: IMAGES.skyline,
    videoSrc: VIDEOS.opportunitiesBanner,
  },
  {
    id: "disc-s6",
    market: "secondary",
    category: "Flats",
    stage: "Ready to Move",
    title: "Sky-Deck Duplex · Prabhadevi Resale",
    developerOrSource: "Owner Direct",
    location: "Prabhadevi, Mumbai",
    price: "₹14.8 Cr",
    config: "4 BHK Duplex · 2,940 sq ft",
    possessionOrAge: "Ready · 2022 Handover",
    duration: "06:02",
    views: "16.5K",
    badge: "READY DUPLEX",
    verifiedLabel: "Full OC",
    amenities: ["Double Height", "3 Parks", "Sea-Link View"],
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
