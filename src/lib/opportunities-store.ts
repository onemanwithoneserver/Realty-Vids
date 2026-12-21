import { useSyncExternalStore } from "react";
import { IMAGES, VIDEOS } from "./assets";
import type { Tab3DIconId } from "../components/common";

export type OpportunityCategoryId =
  | "Hot Deals"
  | "Early Launches"
  | "Investment Picks"
  | "Special Offers"
  | "Rental Income"
  | "Ready to Move";

export type OpportunityVideoFormat = "landscape" | "portrait";

export interface OpportunityDeal {
  id: string;
  category: OpportunityCategoryId;
  propertyType: string;
  highYield: boolean;
  signalTag: string;
  title: string;
  location: string;
  advantageBadge: string;
  benchmarkValue: string;
  offerValue: string;
  savingsOrEdge: string;
  investmentScore: number;
  roiPotential: string;
  growthIndicator: string;
  demandSignal: string;
  recommendationInsight: string;
  developerOrDesk: string;
  reraId: string;
  highlights: string[];
  duration: string;
  image: string;
  videoSrc: string;
  videoFormat?: OpportunityVideoFormat;
}

export interface OpportunityCategoryMeta {
  id: OpportunityCategoryId;
  label: string;
  icon: Tab3DIconId;
  tagline: string;
  accentColor: string;
}

export const OPPORTUNITY_CATEGORIES_META: readonly OpportunityCategoryMeta[] = [
  {
    id: "Hot Deals",
    label: "Hot Deals",
    icon: "hotDeals",
    tagline: "Sub-Registrar Comp Price Gaps",
    accentColor: "#c81e32",
  },
  {
    id: "Early Launches",
    label: "Early Launches",
    icon: "earlyLaunches",
    tagline: "Priority Pre-Release Allocations",
    accentColor: "#1d4ed8",
  },
  {
    id: "Investment Picks",
    label: "Investment Picks",
    icon: "investmentPicks",
    tagline: "High-Yield Commercial & Luxury",
    accentColor: "#0d7a3e",
  },
  {
    id: "Special Offers",
    label: "Special Offers",
    icon: "specialOffers",
    tagline: "Stamp Duty & Builder Waivers",
    accentColor: "#b45309",
  },
  {
    id: "Rental Income",
    label: "Rental Income",
    icon: "rentalIncome",
    tagline: "Escrow-Verified Cash Flow",
    accentColor: "#0f766e",
  },
  {
    id: "Ready to Move",
    label: "Ready to Move",
    icon: "readyToMove",
    tagline: "OC Received · 0% GST Handover",
    accentColor: "#6d28d9",
  },
] as const;

export const INITIAL_OPPORTUNITIES: readonly OpportunityDeal[] = [
  {
    id: "deal-01",
    category: "Hot Deals",
    propertyType: "flats",
    highYield: true,
    signalTag: "Below Comp",
    title: "Parkside Residences · 3 BHK Ready",
    location: "Lower Parel · 1,740 sq ft Carpet",
    advantageBadge: "Score 94 · -12% Comp",
    benchmarkValue: "₹6.75 Cr",
    offerValue: "₹5.95 Cr",
    savingsOrEdge: "₹80L Equity Cushion",
    investmentScore: 94,
    roiPotential: "14.2% ROI",
    growthIndicator: "+16.8% Growth",
    demandSignal: "3.4x Demand",
    recommendationInsight:
      "Immediate ₹80L equity cushion verified against Q1 adjacent wing sub-registrar deeds with ready OC.",
    developerOrDesk: "Lower Parel Real Estate Desk",
    reraId: "P51900048210 · OC Received",
    highlights: ["Registered Comp Deeds", "Corner Residence", "0% GST Applicable"],
    duration: "04:36",
    image: IMAGES.interior,
    videoSrc: VIDEOS.opportunitiesBanner,
    videoFormat: "landscape",
  },
  {
    id: "deal-02",
    category: "Investment Picks",
    propertyType: "office-spaces",
    highYield: true,
    signalTag: "5.8%+ Yield",
    title: "BKC Grade-A Executive Suite",
    location: "BKC Mumbai · 1,180 sq ft Carpet",
    advantageBadge: "Score 92 · 5.8% Yield",
    benchmarkValue: "4.3% Avg",
    offerValue: "5.8% p.a.",
    savingsOrEdge: "+1.5% Yield Spread",
    investmentScore: 92,
    roiPotential: "13.4% ROI",
    growthIndicator: "+11.5% Rent",
    demandSignal: "94% Occupied",
    recommendationInsight:
      "Locked 5-year institutional tenant lease with 15% scheduled rent escalation and warm-shell fitout.",
    developerOrDesk: "BKC Institutional Realty",
    reraId: "P51800039144 · Grade-A",
    highlights: ["5-Yr Corporate Lease", "15% Escalation", "2 Reserved Bays"],
    duration: "0:48",
    image: IMAGES.lounge,
    videoSrc: VIDEOS.preview,
    videoFormat: "portrait",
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
    benchmarkValue: "₹7.40 Cr",
    offerValue: "₹6.65 Cr",
    savingsOrEdge: "₹75L Launch Discount",
    investmentScore: 90,
    roiPotential: "14.6% ROI",
    growthIndicator: "+19.2% Infra",
    demandSignal: "78% Subscribed",
    recommendationInsight:
      "Priority floor-rise waiver up to level 28 and coastal-link frontage prior to public phase-two pricing.",
    developerOrDesk: "Worli Pre-Release Desk",
    reraId: "P51900051290 · Phase II",
    highlights: ["Floor-Rise Waived", "Seafront Frontage", "Escrow Protected"],
    duration: "06:10",
    image: IMAGES.tower,
    videoSrc: VIDEOS.discoverPrimary,
    videoFormat: "landscape",
  },
  {
    id: "deal-04",
    category: "Special Offers",
    propertyType: "flats",
    highYield: false,
    signalTag: "Stamp Waiver",
    title: "Aurelia Sky Decks · Stamp Duty Waiver",
    location: "Worli · 4 BHK Corner Sky Deck",
    advantageBadge: "Score 89 · ₹18L Perks",
    benchmarkValue: "₹9.15 Cr",
    offerValue: "₹8.97 Cr",
    savingsOrEdge: "₹18L All-In Savings",
    investmentScore: 89,
    roiPotential: "12.8% ROI",
    growthIndicator: "+15.4% Trend",
    demandSignal: "3 Units Left",
    recommendationInsight:
      "Zero stamp duty surcharge plus two EV-ready tandem parking bays documented in the allotment letter.",
    developerOrDesk: "South Mumbai Advisory",
    reraId: "P51900044018 · Tower A",
    highlights: ["Zero Stamp Duty", "2 EV Tandem Bays", "Private Sky Deck"],
    duration: "0:42",
    image: IMAGES.city,
    videoSrc: VIDEOS.feedBanner,
    videoFormat: "portrait",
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
    benchmarkValue: "₹3.90 Cr",
    offerValue: "₹3.60 Cr",
    savingsOrEdge: "24M Assured Escrow",
    investmentScore: 88,
    roiPotential: "13.1% ROI",
    growthIndicator: "+12.1% Metro",
    demandSignal: "5.2% Vacancy",
    recommendationInsight:
      "Escrow-verified monthly rent disbursement from day one within 300m of Aqua Line interchange.",
    developerOrDesk: "Suburban Commercial Desk",
    reraId: "P51800041902 · OC Ready",
    highlights: ["Day-One Cash Flow", "300m Metro Link", "Pre-Leased Floor"],
    duration: "03:52",
    image: IMAGES.skyline,
    videoSrc: VIDEOS.discoverSecondary,
    videoFormat: "landscape",
  },
  {
    id: "deal-06",
    category: "Ready to Move",
    propertyType: "villas",
    highYield: true,
    signalTag: "0% GST",
    title: "The Reserve Finished Garden Villa",
    location: "Alibaug · 4 BHK Villa + Pool",
    advantageBadge: "Score 91 · 0% GST",
    benchmarkValue: "₹5.10 Cr",
    offerValue: "₹4.65 Cr",
    savingsOrEdge: "5% GST Eliminated",
    investmentScore: 91,
    roiPotential: "13.9% ROI",
    growthIndicator: "+22.4% MTHL",
    demandSignal: "84% Weekend",
    recommendationInsight:
      "Completed coastal villa with Occupancy Certificate, eliminating construction risk and 5% GST overhead.",
    developerOrDesk: "Coastal Estates Desk",
    reraId: "P52000037841 · Ready Keys",
    highlights: ["Immediate Handover", "Private Lap Pool", "0% GST Overhead"],
    duration: "0:54",
    image: IMAGES.pool,
    videoSrc: VIDEOS.opportunitiesBanner,
    videoFormat: "portrait",
  },
] as const;

const STORAGE_KEY = "realty-vids:opportunities:v1";
const listeners = new Set<() => void>();

function hydrateOpportunitiesWithDefaults(items: OpportunityDeal[]): OpportunityDeal[] {
  const defaultMap = new Map(INITIAL_OPPORTUNITIES.map((item) => [item.id, item]));
  return items.map((item) => {
    const def = defaultMap.get(item.id);
    if (!def) return item;
    return {
      ...item,
      videoFormat: item.videoFormat ?? def.videoFormat,
      duration: item.duration || def.duration,
      highlights: item.highlights?.length ? item.highlights : [...def.highlights],
    };
  });
}

function loadInitialOpportunities(): OpportunityDeal[] {
  if (typeof window === "undefined") return [...INITIAL_OPPORTUNITIES];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [...INITIAL_OPPORTUNITIES];
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed) && parsed.length > 0) {
      return hydrateOpportunitiesWithDefaults(parsed as OpportunityDeal[]);
    }
  } catch {
    return [...INITIAL_OPPORTUNITIES];
  }
  return [...INITIAL_OPPORTUNITIES];
}

let opportunitiesSnapshot: OpportunityDeal[] = loadInitialOpportunities();

function persistAndEmit(next: OpportunityDeal[]) {
  opportunitiesSnapshot = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      return;
    }
  }
  for (const listener of listeners) {
    listener();
  }
}

export function subscribeOpportunities(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getOpportunitiesSnapshot(): OpportunityDeal[] {
  return opportunitiesSnapshot;
}

export function useOpportunitiesStore(): OpportunityDeal[] {
  return useSyncExternalStore(
    subscribeOpportunities,
    getOpportunitiesSnapshot,
    getOpportunitiesSnapshot,
  );
}

export function saveOpportunityDeal(deal: OpportunityDeal): OpportunityDeal {
  const normalized: OpportunityDeal = {
    ...deal,
    title: deal.title.trim() || "Untitled Real Estate Opportunity",
    location: deal.location.trim() || "Mumbai Metropolitan Region",
    offerValue: deal.offerValue.trim() || "On Request",
    benchmarkValue: deal.benchmarkValue.trim() || "Market Comp",
    savingsOrEdge: deal.savingsOrEdge.trim() || "Verified Price Advantage",
    roiPotential: deal.roiPotential.trim() || "12.5% ROI",
    growthIndicator: deal.growthIndicator.trim() || "+12.0% Growth",
    demandSignal: deal.demandSignal.trim() || "High Demand",
    signalTag: deal.signalTag.trim() || "Verified",
    advantageBadge:
      deal.advantageBadge.trim() ||
      `Score ${deal.investmentScore || 88} · ${deal.signalTag || "Verified"}`,
    recommendationInsight:
      deal.recommendationInsight.trim() ||
      "Verified real estate deal screened for RERA compliance and comparative valuation edge.",
    developerOrDesk: deal.developerOrDesk.trim() || "Realty Vids Verification Desk",
    reraId: deal.reraId.trim() || "RERA Verified",
    highlights: deal.highlights.map((h) => h.trim()).filter(Boolean),
    image: deal.image || IMAGES.interior,
    videoSrc: deal.videoSrc || VIDEOS.opportunitiesBanner,
    duration: deal.duration || (deal.videoFormat === "portrait" ? "0:45" : "04:15"),
  };

  const exists = opportunitiesSnapshot.some((item) => item.id === normalized.id);
  const next = exists
    ? opportunitiesSnapshot.map((item) => (item.id === normalized.id ? normalized : item))
    : [normalized, ...opportunitiesSnapshot];

  persistAndEmit(next);
  return normalized;
}

export function deleteOpportunityDeal(id: string) {
  const next = opportunitiesSnapshot.filter((item) => item.id !== id);
  persistAndEmit(next);
}

export function createEmptyOpportunityDraft(
  category: OpportunityCategoryId = "Hot Deals",
): OpportunityDeal {
  const catMeta =
    OPPORTUNITY_CATEGORIES_META.find((c) => c.id === category) ?? OPPORTUNITY_CATEGORIES_META[0];
  return {
    id: `deal-${Date.now()}`,
    category,
    propertyType: "flats",
    highYield: true,
    signalTag: catMeta.label,
    title: "",
    location: "",
    advantageBadge: "",
    benchmarkValue: "",
    offerValue: "",
    savingsOrEdge: "",
    investmentScore: 90,
    roiPotential: "13.5% ROI",
    growthIndicator: "+14.0% Growth",
    demandSignal: "High Demand",
    recommendationInsight: "",
    developerOrDesk: "Realty Vids Verification Desk",
    reraId: "",
    highlights: ["RERA Verified", "Escrow Audited", "Sub-Registrar Comp"],
    duration: "",
    image: "",
    videoSrc: "",
    videoFormat: "landscape",
  };
}
