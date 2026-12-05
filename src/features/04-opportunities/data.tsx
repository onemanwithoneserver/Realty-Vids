import { IMAGES, VIDEOS } from "../../lib/assets";
import type { SelectedVideo, VideoFormat, VideoKind } from "../../lib/types";
import type { Tab3DIconId } from "../../components/common";

export const page = { path: "/opportunities", label: "Opportunities" } as const;

export const OPPORTUNITY_CATEGORIES: readonly {
  label: string;
  icon: Tab3DIconId;
  detail: string;
}[] = [
  { label: "Hot Deals", icon: "hotDeals", detail: "12% below comps" },
  { label: "Early Launches", icon: "earlyLaunches", detail: "Pre-release access" },
  { label: "Investment Picks", icon: "investmentPicks", detail: "5.8%+ yield" },
  { label: "Special Offers", icon: "specialOffers", detail: "Stamp duty perks" },
  { label: "Rental Income", icon: "rentalIncome", detail: "Tenanted assets" },
  { label: "Ready to Move", icon: "readyToMove", detail: "OC received" },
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
  }
> = {
  "Hot Deals": {
    badge: "12%",
    label: "BELOW BENCHMARK",
    title: "Why this Lower Parel\nhome stands apart.",
    summary:
      "A concise video review of the residence, terms, evidence and relevant comparisons.",
    location: "Hot Deals · Lower Parel",
    duration: "04:36",
    image: IMAGES.interior,
    videoSrc: VIDEOS.opportunitiesBanner,
  },
  "Early Launches": {
    badge: "FIRST",
    label: "EARLY ACCESS",
    title: "See The Terraces before\nits public release.",
    summary: "Pre-launch walkthrough covering floor-rise waivers and developer track record.",
    location: "Early Launches · Worli Seaface",
    duration: "06:10",
    image: IMAGES.tower,
    videoSrc: VIDEOS.discoverPrimary,
  },
  "Investment Picks": {
    badge: "5.8%",
    label: "YIELD STORY",
    title: "A rental-income case\nworth understanding.",
    summary: "BKC suite breakdown with locked corporate lease and yield projections.",
    location: "Investment Picks · BKC",
    duration: "05:18",
    image: IMAGES.lounge,
    videoSrc: VIDEOS.preview,
  },
  "Special Offers": {
    badge: "₹18L",
    label: "VALUE INCLUDED",
    title: "Parking and stamp duty,\nclearly explained.",
    summary: "All-inclusive builder terms on corner sky-deck residences in Worli.",
    location: "Special Offers · Worli",
    duration: "04:04",
    image: IMAGES.city,
    videoSrc: VIDEOS.feedBanner,
  },
  "Rental Income": {
    badge: "24 MO",
    label: "LEASE ASSURED",
    title: "Inside an assured-rental\ncommercial arrangement.",
    summary: "Escrow-verified rent schedule and corporate tenant covenant.",
    location: "Rental Income · Andheri East",
    duration: "03:52",
    image: IMAGES.skyline,
    videoSrc: VIDEOS.discoverSecondary,
  },
  "Ready to Move": {
    badge: "READY",
    label: "OC RECEIVED",
    title: "Watch it today.\nMove sooner with 0% GST.",
    summary: "Completed villa walkthrough showing OC compliance and immediate handover.",
    location: "Ready to Move · Alibaug",
    duration: "05:35",
    image: IMAGES.pool,
    videoSrc: VIDEOS.opportunitiesBanner,
  },
};

export interface VerifiedDealEntry {
  id: string;
  category: string;
  title: string;
  location: string;
  advantageBadge: string;
  advantageTone: "accent" | "emerald" | "save";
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
    title: "Parkside Residences · 3 BHK Ready",
    location: "Lower Parel · 1,740 sq ft",
    advantageBadge: "₹80L Below Comp (-12%)",
    advantageTone: "accent",
    benchmarkValue: "₹6.75 Cr",
    offerValue: "₹5.95 Cr",
    investmentScore: 94,
    roiPotential: "14.2% ROI",
    growthIndicator: "+16.8% Growth",
    demandSignal: "3.4x Demand",
    recommendationInsight: "Immediate equity cushion below Q1 adjacent wing registrations.",
    duration: "04:36",
    image: IMAGES.interior,
    videoSrc: VIDEOS.opportunitiesBanner,
  },
  {
    id: "deal-02",
    category: "Investment Picks",
    title: "BKC Grade-A Executive Suite",
    location: "BKC · 1,180 sq ft",
    advantageBadge: "5.8% Net Rental Yield",
    advantageTone: "emerald",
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
    title: "The Terraces Pre-Release Tower B",
    location: "Worli Seaface · 3 & 4 BHK",
    advantageBadge: "Pre-Launch Advantage",
    advantageTone: "save",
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
    title: "Aurelia Sky Decks · Stamp Duty Waiver",
    location: "Worli · 4 BHK Corner",
    advantageBadge: "₹18L Terms Included",
    advantageTone: "emerald",
    benchmarkValue: "₹9.15 Cr",
    offerValue: "₹8.97 Cr",
    investmentScore: 89,
    roiPotential: "12.8% ROI",
    growthIndicator: "+15.4% Trend",
    demandSignal: "3 Corner Left",
    recommendationInsight: "Zero stamp duty surcharge plus two EV-ready parking bays.",
    duration: "04:04",
    image: IMAGES.city,
    videoSrc: VIDEOS.feedBanner,
  },
  {
    id: "deal-05",
    category: "Rental Income",
    title: "Andheri East Media Workspace Floor",
    location: "Andheri East · 2,400 sq ft",
    advantageBadge: "24-Month Lease Assured",
    advantageTone: "save",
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
    title: "The Reserve Finished Garden Villa",
    location: "Alibaug · 4 BHK + Pool",
    advantageBadge: "OC Received · 0% GST",
    advantageTone: "emerald",
    benchmarkValue: "₹5.1 Cr",
    offerValue: "₹4.65 Cr",
    investmentScore: 91,
    roiPotential: "13.9% ROI",
    growthIndicator: "+22.4% MTHL",
    demandSignal: "84% Weekend",
    recommendationInsight: "Ready OC eliminates 5% GST and construction waiting cost.",
    duration: "05:35",
    image: IMAGES.pool,
    videoSrc: VIDEOS.opportunitiesBanner,
  },
] as const;

export interface OpportunitiesProps {
  saved: Set<string>;
  toggle: (id: string) => void;
  onVideo: (kind: VideoKind, format?: VideoFormat, selected?: SelectedVideo) => void;
  onOpportunity: () => void;
  onEnquire: () => void;
  previewPaused: boolean;
}
