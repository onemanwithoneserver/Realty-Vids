import { IMAGES, VIDEOS } from "../../lib/assets";
import { buildVerticalPool, createCuratedRow } from "../../lib/feed-utils";
import type { SelectedVideo, VideoFormat, VideoKind } from "../../lib/types";
import type { IconName } from "../../components/common/data";

export const page = { path: "/opportunities", label: "Opportunities" } as const;

export const OPPORTUNITY_CATEGORIES: readonly { label: string; icon: IconName; detail: string }[] =
  [
    { label: "Hot Deals", icon: "spark", detail: "12% below comps" },
    { label: "Early Launches", icon: "clock", detail: "Pre-release access" },
    { label: "Investment Picks", icon: "compass", detail: "5.8%+ yield" },
    { label: "Special Offers", icon: "bookmark", detail: "Stamp duty perks" },
    { label: "Rental Income", icon: "home", detail: "Tenanted assets" },
    { label: "Ready to Move", icon: "checkCircle", detail: "OC received" },
  ] as const;

export const OPPORTUNITY_COPY: Record<
  string,
  { badge: string; label: string; title: string; image: string }
> = {
  "Hot Deals": {
    badge: "12%",
    label: "BELOW BENCHMARK",
    title: "Why this Lower Parel home stands apart.",
    image: IMAGES.interior,
  },
  "Early Launches": {
    badge: "FIRST",
    label: "EARLY ACCESS",
    title: "See The Terraces before its public release.",
    image: IMAGES.tower,
  },
  "Investment Picks": {
    badge: "5.8%",
    label: "YIELD STORY",
    title: "A rental-income case worth understanding.",
    image: IMAGES.lounge,
  },
  "Special Offers": {
    badge: "₹18L",
    label: "VALUE INCLUDED",
    title: "Parking and stamp duty, clearly explained.",
    image: IMAGES.city,
  },
  "Rental Income": {
    badge: "24 MO",
    label: "LEASE ASSURED",
    title: "Inside an assured-rental arrangement.",
    image: IMAGES.skyline,
  },
  "Ready to Move": {
    badge: "READY",
    label: "OC RECEIVED",
    title: "Watch it today. Move sooner.",
    image: IMAGES.pool,
  },
};

export const OPPORTUNITY_BANNER_VIDEO = VIDEOS.opportunitiesBanner;

export const opportunityCuratedRows = [
  createCuratedRow(
    "HOT DEALS",
    "Verified value, clearly explained",
    [
      "The evidence behind a Lower Parel price gap",
      "An owner listing below its closest comparable",
      "Where the ₹24L documented benefit comes from",
      "A completed home with the carrying cost removed",
    ],
    0,
    ["VERIFIED DEAL"],
    ["Lower Parel · ₹5.95 Cr", "Bandra West · ₹7.1 Cr", "Powai · ₹3.8 Cr", "Worli · ₹6.4 Cr"],
  ),
  createCuratedRow(
    "EARLY LAUNCHES",
    "See the release before the public campaign",
    [
      "First access to The Terraces",
      "The first inventory release at Harbour One",
      "A plotted phase opens near Panvel",
      "Inside the launch brief for North Gardens",
    ],
    4,
    ["EARLY ACCESS"],
    ["Worli · Builder release", "Sewri · Phase one", "Panvel · Plotted", "Powai · New launch"],
  ),
  createCuratedRow(
    "INVESTMENT PICKS",
    "Understand the return story",
    [
      "A 5.8% rental yield with the lease reviewed",
      "The office suite with a tenant already in place",
      "Why this micro-market has lower vacancy",
      "An income property with costs fully modelled",
    ],
    8,
    ["INVESTMENT REVIEW"],
    ["BKC · Commercial", "Andheri East · Office", "Thane · Residential", "Lower Parel · Mixed use"],
  ),
  createCuratedRow(
    "READY TO MOVE · SPECIAL OFFERS",
    "Watch it today, decide with evidence",
    [
      "OC received: a finished three-bed walkthrough",
      "Parking and stamp duty included, line by line",
      "The remaining ready inventory at Parkside",
      "A villa offer with renovation priced in",
    ],
    12,
    ["READY & VERIFIED"],
    ["Worli · 3 BHK", "Bandra · 2 BHK", "Thane · 3 BHK", "Alibaug · Villa"],
  ),
];

export const opportunityVerticalPool = buildVerticalPool(
  "opportunity",
  [
    "A verified price gap in Lower Parel, broken down",
    "Early access to a launch before public release",
    "The rental-income case behind this compact office",
    "Ready-to-move inventory with the paperwork checked",
    "A stamp-duty benefit, explained line by line",
    "Why this owner listing sits below local comparables",
    "A lease-backed opportunity with evidence attached",
    "The remaining inventory in a completed Worli tower",
    "A resale villa where renovation is already priced in",
    "What makes this offer useful—not just urgent",
  ],
  "opportunity",
  ["Hot Deal", "Early Launch", "Investment Pick", "Ready to Move"],
  ["Lower Parel", "Worli", "BKC", "Bandra West", "Alibaug"],
  ["Verification Desk", "Realty Vids Research", "Naina Shah", "Investment Review"],
  5,
  true,
);

export const OPPORTUNITY_TELEMETRY = [
  { label: "Max Price Gap", value: "-12%", sub: "Below registered comps" },
  { label: "Documented Upside", value: "₹80L", sub: "Highest verified benefit" },
  { label: "Top Rental Yield", value: "5.8%", sub: "Tenanted lease covenants" },
  { label: "Active Windows", value: "6 Deals", sub: "Closing within 14 days" },
] as const;

export interface VerifiedDealEntry {
  id: string;
  category: string;
  title: string;
  location: string;
  advantageBadge: string;
  advantageTone: "accent" | "emerald" | "save";
  benchmarkLabel: string;
  benchmarkValue: string;
  offerLabel: string;
  offerValue: string;
  evidenceNote: string;
  windowNote: string;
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
    benchmarkLabel: "Sub-Registrar Comp",
    benchmarkValue: "₹6.75 Cr",
    offerLabel: "Verified Offer",
    offerValue: "₹5.95 Cr",
    evidenceNote: "Benchmarked across 4 recent Q1 registration deeds in adjacent wings.",
    windowNote: "Closes in 6 days · 2 residences remaining",
    duration: "04:36",
    image: IMAGES.interior,
    videoSrc: VIDEOS.opportunitiesBanner,
  },
  {
    id: "deal-02",
    category: "Investment Picks",
    title: "BKC Grade-A Executive Suite",
    location: "Bandra Kurla Complex · 1,180 sq ft",
    advantageBadge: "5.8% Net Rental Yield",
    advantageTone: "emerald",
    benchmarkLabel: "Micro-Market Avg Yield",
    benchmarkValue: "4.3%",
    offerLabel: "Locked Lease Yield",
    offerValue: "5.8% p.a.",
    evidenceNote: "Corporate tenant locked for 5 years with 15% escalation every 36 months.",
    windowNote: "Institutional allocation · 1 suite available",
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
    benchmarkLabel: "Public Release Price",
    benchmarkValue: "₹7.4 Cr",
    offerLabel: "Early Access Rate",
    offerValue: "₹6.65 Cr",
    evidenceNote: "Includes builder floor-rise waiver up to level 28 before weekend release.",
    windowNote: "Pre-release window · Closes Thursday",
    duration: "06:10",
    image: IMAGES.tower,
    videoSrc: VIDEOS.discoverPrimary,
  },
  {
    id: "deal-04",
    category: "Special Offers",
    title: "Aurelia Sky Decks · Stamp Duty Waiver",
    location: "Worli · 4 BHK Corner Residence",
    advantageBadge: "₹18L Terms Included",
    advantageTone: "emerald",
    benchmarkLabel: "Gross On-Sheet Total",
    benchmarkValue: "₹9.15 Cr",
    offerLabel: "All-Inclusive Net",
    offerValue: "₹8.97 Cr",
    evidenceNote: "Zero stamp duty surcharge plus 2 tandem EV-ready parking bays documented.",
    windowNote: "3 corner residences eligible",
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
    benchmarkLabel: "Vacant Market Avg",
    benchmarkValue: "₹3.9 Cr",
    offerLabel: "Cash-Flowing Price",
    offerValue: "₹3.6 Cr",
    evidenceNote: "Signed escrow schedule guarantees monthly rent disbursement from day one.",
    windowNote: "Escrow-verified · Immediate transfer",
    duration: "03:52",
    image: IMAGES.skyline,
    videoSrc: VIDEOS.discoverSecondary,
  },
  {
    id: "deal-06",
    category: "Ready to Move",
    title: "The Reserve Finished Garden Villa",
    location: "Alibaug · 4 BHK + Pool Court",
    advantageBadge: "OC Received · 0% GST",
    advantageTone: "emerald",
    benchmarkLabel: "New Construction + GST",
    benchmarkValue: "₹5.1 Cr",
    offerLabel: "Ready Registration",
    offerValue: "₹4.65 Cr",
    evidenceNote: "Completed OC avoids 5% under-construction GST and 18-month carry cost.",
    windowNote: "Ready possession · Immediate keys",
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
