import { IMAGES, VIDEOS } from "../../lib/assets";
import type { SelectedVideo, VideoFormat, VideoKind } from "../../lib/types";
import type { Tab3DIconId } from "../../components/common";

export const page = { path: "/opportunities", label: "Opportunities" } as const;

export type OpportunityMode = "all" | "high-yield";

export const OPPORTUNITY_MODES: readonly { id: OpportunityMode; label: string }[] = [
  { id: "all", label: "All Verified" },
  { id: "high-yield", label: "High Yield" },
] as const;

export interface OpportunityCategoryCard {
  label: string;
  icon: Tab3DIconId;
  image: string;
  metricBadge: string;
  tagline: string;
  note: string;
  avgRoi: string;
  scoreLabel: string;
  signals: readonly string[];
}

export const OPPORTUNITY_CATEGORIES: readonly OpportunityCategoryCard[] = [
  {
    label: "Hot Deals",
    icon: "hotDeals",
    image: IMAGES.interior,
    metricBadge: "-12% Comp",
    tagline: "Sub-Registrar Price Gaps",
    note: "See the project, understand the advantage, then decide with audited comparable deeds.",
    avgRoi: "14.2% Est. IRR",
    scoreLabel: "94/100",
    signals: ["Below Comp", "Immediate Equity", "Ready OC"],
  },
  {
    label: "Early Launches",
    icon: "earlyLaunches",
    image: IMAGES.tower,
    metricBadge: "Pre-Release",
    tagline: "Priority Developer Allocations",
    note: "Early-access video walkthroughs with floor-rise waivers prior to public campaigns.",
    avgRoi: "14.6% Est. IRR",
    scoreLabel: "90/100",
    signals: ["Pre-Launch", "Floor Waiver", "Seaface"],
  },
  {
    label: "Investment Picks",
    icon: "investmentPicks",
    image: IMAGES.lounge,
    metricBadge: "5.8% Yield",
    tagline: "Institutional Yield Assets",
    note: "High-conviction commercial and residential picks backed by verified lease covenants.",
    avgRoi: "13.4% Total ROI",
    scoreLabel: "92/100",
    signals: ["5.8%+ Yield", "Locked Lease", "BKC Hub"],
  },
  {
    label: "Special Offers",
    icon: "specialOffers",
    image: IMAGES.city,
    metricBadge: "₹18L Perks",
    tagline: "All-Inclusive Builder Terms",
    note: "Stamp duty waivers and tandem parking allocations documented line by line.",
    avgRoi: "12.8% Est. IRR",
    scoreLabel: "89/100",
    signals: ["Stamp Waiver", "Corner Unit", "EV Bays"],
  },
  {
    label: "Rental Income",
    icon: "rentalIncome",
    image: IMAGES.skyline,
    metricBadge: "24M Lease",
    tagline: "Escrow-Verified Cash Flow",
    note: "Day-one income properties with active corporate tenants and minimal vacancy drag.",
    avgRoi: "13.1% Cash+Gain",
    scoreLabel: "88/100",
    signals: ["Escrow Lease", "Low Vacancy", "Metro Link"],
  },
  {
    label: "Ready to Move",
    icon: "readyToMove",
    image: IMAGES.pool,
    metricBadge: "0% GST",
    tagline: "OC Received · Immediate Keys",
    note: "Finished residences and villas eliminating construction risk and 5% GST overhead.",
    avgRoi: "13.9% Est. IRR",
    scoreLabel: "91/100",
    signals: ["0% GST", "OC Received", "Holiday Yield"],
  },
] as const;

export const OPPORTUNITY_COPY: Record<
  string,
  {
    badge: string;
    label: string;
    title: string;
    summary: string;
    location: string;
    duration: string;
    image: string;
    videoSrc: string;
    propertyType: string;
  }
> = {
  "Hot Deals": {
    badge: "12%",
    label: "BELOW BENCHMARK",
    title: "Why this Lower Parel home stands apart.",
    summary:
      "Concise video review of the residence, registered comp deeds, terms, and documented ₹80L price gap.",
    location: "LOWER PAREL · 04:36",
    duration: "04:36",
    image: IMAGES.interior,
    videoSrc: VIDEOS.opportunitiesBanner,
    propertyType: "flats",
  },
  "Early Launches": {
    badge: "FIRST",
    label: "EARLY ACCESS",
    title: "See The Terraces before public release.",
    summary: "Pre-launch walkthrough covering floor-rise waivers, seaface frontage and RERA milestones.",
    location: "WORLI SEAFACE · 06:10",
    duration: "06:10",
    image: IMAGES.tower,
    videoSrc: VIDEOS.discoverPrimary,
    propertyType: "flats",
  },
  "Investment Picks": {
    badge: "5.8%",
    label: "YIELD STORY",
    title: "A rental-income case worth understanding.",
    summary: "BKC Grade-A suite breakdown with locked 5-year corporate lease and 15% escalation.",
    location: "BKC · 05:18",
    duration: "05:18",
    image: IMAGES.lounge,
    videoSrc: VIDEOS.preview,
    propertyType: "office-spaces",
  },
  "Special Offers": {
    badge: "₹18L",
    label: "VALUE INCLUDED",
    title: "Parking and stamp duty, clearly explained.",
    summary: "All-inclusive builder terms on corner sky-deck residences in Worli.",
    location: "WORLI · 04:04",
    duration: "04:04",
    image: IMAGES.city,
    videoSrc: VIDEOS.feedBanner,
    propertyType: "flats",
  },
  "Rental Income": {
    badge: "24 MO",
    label: "LEASE ASSURED",
    title: "Inside an assured-rental commercial asset.",
    summary: "Escrow-verified rent schedule and corporate tenant covenant in Andheri East.",
    location: "ANDHERI EAST · 03:52",
    duration: "03:52",
    image: IMAGES.skyline,
    videoSrc: VIDEOS.discoverSecondary,
    propertyType: "commercial",
  },
  "Ready to Move": {
    badge: "READY",
    label: "OC RECEIVED",
    title: "Watch it today. Move sooner with 0% GST.",
    summary: "Completed coastal villa walkthrough showing OC compliance and immediate handover.",
    location: "ALIBAUG · 05:35",
    duration: "05:35",
    image: IMAGES.pool,
    videoSrc: VIDEOS.opportunitiesBanner,
    propertyType: "villas",
  },
};

export const OPPORTUNITY_SPOTLIGHT = {
  badge: "AD",
  subtitle: "Score 94/100 · Lower Parel",
  title: "Parkside Residences · 3 BHK Ready",
  offer: "₹80L below adjacent wing registrations · Closes in 6 days",
  price: "₹5.95 Cr",
  cta: "Request Dossier",
  image: IMAGES.interior,
  propertyType: "flats",
} as const;

export interface VerifiedDealEntry {
  id: string;
  category: string;
  propertyType: string;
  highYield: boolean;
  signalTag: string;
  title: string;
  location: string;
  advantageBadge: string;
  benchmarkValue: string;
  offerValue: string;
  investmentScore: number;
  roiPotential: string;
  growthIndicator: string;
  demandSignal: string;
  recommendationInsight: string;
  duration: string;
  image: string;
  videoSrc: string;
}

export const VERIFIED_DEALS_LEDGER: readonly VerifiedDealEntry[] = [
  {
    id: "deal-01",
    category: "Hot Deals",
    propertyType: "flats",
    highYield: true,
    signalTag: "Below Comp",
    title: "Parkside Residences · 3 BHK Ready",
    location: "Lower Parel · 1,740 sq ft",
    advantageBadge: "Score 94 · -12% Comp",
    benchmarkValue: "₹6.75 Cr",
    offerValue: "₹5.95 Cr",
    investmentScore: 94,
    roiPotential: "14.2% ROI",
    growthIndicator: "+16.8% Growth",
    demandSignal: "3.4x Demand",
    recommendationInsight: "Immediate ₹80L equity cushion below Q1 adjacent registrations.",
    duration: "04:36",
    image: IMAGES.interior,
    videoSrc: VIDEOS.opportunitiesBanner,
  },
  {
    id: "deal-02",
    category: "Investment Picks",
    propertyType: "office-spaces",
    highYield: true,
    signalTag: "5.8%+ Yield",
    title: "BKC Grade-A Executive Suite",
    location: "BKC · 1,180 sq ft",
    advantageBadge: "Score 92 · 5.8% Yield",
    benchmarkValue: "4.3% Avg",
    offerValue: "5.8% p.a.",
    investmentScore: 92,
    roiPotential: "13.4% ROI",
    growthIndicator: "+11.5% Rent",
    demandSignal: "94% Occupied",
    recommendationInsight: "Locked 5-year corporate lease with 15% escalation.",
    duration: "05:18",
    image: IMAGES.lounge,
    videoSrc: VIDEOS.preview,
  },
  {
    id: "deal-03",
    category: "Early Launches",
    propertyType: "flats",
    highYield: true,
    signalTag: "Pre-Launch",
    title: "The Terraces Pre-Release Tower B",
    location: "Worli Seaface · 3 & 4 BHK",
    advantageBadge: "Score 90 · Pre-Launch",
    benchmarkValue: "₹7.4 Cr",
    offerValue: "₹6.65 Cr",
    investmentScore: 90,
    roiPotential: "14.6% ROI",
    growthIndicator: "+19.2% Infra",
    demandSignal: "78% Subscribed",
    recommendationInsight: "Floor-rise waiver up to level 28 prior to public launch.",
    duration: "06:10",
    image: IMAGES.tower,
    videoSrc: VIDEOS.discoverPrimary,
  },
  {
    id: "deal-04",
    category: "Special Offers",
    propertyType: "flats",
    highYield: false,
    signalTag: "Stamp Waiver",
    title: "Aurelia Sky Decks · Stamp Duty Waiver",
    location: "Worli · 4 BHK Corner",
    advantageBadge: "Score 89 · ₹18L Perks",
    benchmarkValue: "₹9.15 Cr",
    offerValue: "₹8.97 Cr",
    investmentScore: 89,
    roiPotential: "12.8% ROI",
    growthIndicator: "+15.4% Trend",
    demandSignal: "3 Units Left",
    recommendationInsight: "Zero stamp duty surcharge plus two EV-ready parking bays.",
    duration: "04:04",
    image: IMAGES.city,
    videoSrc: VIDEOS.feedBanner,
  },
  {
    id: "deal-05",
    category: "Rental Income",
    propertyType: "commercial",
    highYield: true,
    signalTag: "Escrow Lease",
    title: "Andheri East Media Workspace Floor",
    location: "Andheri East · 2,400 sq ft",
    advantageBadge: "Score 88 · 24M Lease",
    benchmarkValue: "₹3.9 Cr",
    offerValue: "₹3.6 Cr",
    investmentScore: 88,
    roiPotential: "13.1% ROI",
    growthIndicator: "+12.1% Metro",
    demandSignal: "5.2% Vacancy",
    recommendationInsight: "Escrow-verified monthly rent disbursement from day one.",
    duration: "03:52",
    image: IMAGES.skyline,
    videoSrc: VIDEOS.discoverSecondary,
  },
  {
    id: "deal-06",
    category: "Ready to Move",
    propertyType: "villas",
    highYield: true,
    signalTag: "0% GST",
    title: "The Reserve Finished Garden Villa",
    location: "Alibaug · 4 BHK + Pool",
    advantageBadge: "Score 91 · 0% GST",
    benchmarkValue: "₹5.1 Cr",
    offerValue: "₹4.65 Cr",
    investmentScore: 91,
    roiPotential: "13.9% ROI",
    growthIndicator: "+22.4% MTHL",
    demandSignal: "84% Weekend",
    recommendationInsight: "Ready OC eliminates 5% GST and construction carry cost.",
    duration: "05:35",
    image: IMAGES.pool,
    videoSrc: VIDEOS.opportunitiesBanner,
  },
] as const;

export interface OpportunitiesProps {
  saved: Set<string>;
  toggle: (id: string) => void;
  onVideo: (kind: VideoKind, format?: VideoFormat, selected?: SelectedVideo) => void;
  onOpportunity: (propertyType?: string) => void;
  onEnquire: () => void;
  previewPaused: boolean;
}
