import { IMAGES, VIDEOS } from "../../lib/assets";
import { buildVerticalPool, createCuratedRow } from "../../lib/feed-utils";
import type { SelectedVideo, VideoFormat, VideoKind } from "../../lib/types";
import type { IconName } from "../../components/common/data";

export const page = { path: "/insights", label: "Insights" } as const;

export const INSIGHT_CATEGORIES: readonly { label: string; icon: IconName; detail: string }[] = [
  { label: "Learn", icon: "play", detail: "Buyer fundamentals" },
  { label: "Market Updates", icon: "spark", detail: "Quarterly data" },
  { label: "Expert Advice", icon: "user", detail: "Advisor checklists" },
  { label: "Locality Insights", icon: "pin", detail: "Micro-markets" },
  { label: "Expert Talks", icon: "compass", detail: "Round tables" },
  { label: "Industry Updates", icon: "list", detail: "Policy & RERA" },
] as const;

export const INSIGHT_CONTENT_FORMATS = [
  "All Formats",
  "Video Learning",
  "Educational Articles",
  "Market Reports",
  "Industry Trends",
  "Expert Opinions",
  "Regulatory Updates",
  "Buying & Selling Guides",
  "Investment Strategies",
  "Legal & Compliance",
  "Policies & Taxation",
] as const;

export type InsightContentFormat = (typeof INSIGHT_CONTENT_FORMATS)[number];

export const INSIGHT_COPY: Record<
  string,
  {
    eyebrow: string;
    title: string;
    description: string;
    creator: string;
    duration: string;
    badge: string;
    poster: string;
    videoSrc: string;
  }
> = {
  Learn: {
    eyebrow: "YOUR REAL ESTATE KNOWLEDGE BANK · LEARN",
    title: "How to read a project\nbefore you visit.",
    description:
      "A practical video guide to timelines, RERA approvals and the questions worth asking.",
    creator: "Rhea Mehta",
    duration: "05:42",
    badge: "VIDEO LESSON",
    poster: IMAGES.discover02,
    videoSrc: VIDEOS.insightsBanner,
  },
  "Market Updates": {
    eyebrow: "MARKET INTELLIGENCE · THE BIG PICTURE",
    title: "Is 2026 the year to buy\n—or wait?",
    description:
      "Three market voices unpack interest rates, new supply and the neighbourhoods worth watching.",
    creator: "Realty Vids Research",
    duration: "08:15",
    badge: "MARKET REPORT",
    poster: IMAGES.skyline,
    videoSrc: VIDEOS.preview,
  },
  "Expert Advice": {
    eyebrow: "EXPERT ADVICE · BUYER PLAYBOOK",
    title: "Five questions to ask\nbefore you shortlist.",
    description:
      "Experienced advisors share the legal, title and builder signals they check before recommending a home.",
    creator: "Naina Shah",
    duration: "06:28",
    badge: "BUYING GUIDE",
    poster: IMAGES.discover03,
    videoSrc: VIDEOS.insightsBanner,
  },
  "Locality Insights": {
    eyebrow: "LOCALITY INSIGHTS · WORLI",
    title: "Worli beyond\nthe skyline.",
    description:
      "Understand connectivity, upcoming infrastructure supply and daily livability through local voices.",
    creator: "Mira Shah",
    duration: "07:04",
    badge: "LOCALITY VIDEO",
    poster: IMAGES.discover01,
    videoSrc: VIDEOS.discoverPrimary,
  },
  "Expert Talks": {
    eyebrow: "EXPERT ROUND TABLE",
    title: "What informed buyers are\ndoing differently.",
    description:
      "A candid video discussion with three independent Mumbai residential & commercial specialists.",
    creator: "Vikram Sethi",
    duration: "11:20",
    badge: "EXPERT OPINION",
    poster: IMAGES.lounge,
    videoSrc: VIDEOS.insightsBanner,
  },
  "Industry Updates": {
    eyebrow: "REGULATORY & TAXATION BRIEF",
    title: "What the latest policy\nchanges mean for you.",
    description:
      "A clear plain-language video briefing on stamp duty, capital gains taxation, FSI and RERA updates.",
    creator: "Anika Desai",
    duration: "05:18",
    badge: "POLICY & TAX",
    poster: IMAGES.aerial,
    videoSrc: VIDEOS.feedBanner,
  },
};

export const INSIGHTS_BANNER_VIDEO = VIDEOS.insightsBanner;

export const insightCuratedRows = [
  createCuratedRow(
    "LEARN",
    "Build your property fluency",
    [
      "How to read carpet area correctly",
      "A simple guide to project timelines",
      "What possession clauses actually mean",
      "Rental yield in under six minutes",
    ],
    3,
    ["VIDEO LESSON"],
    ["Buyer basics", "Project literacy", "Legal context", "Investment basics"],
  ),
  createCuratedRow(
    "MARKET UPDATES",
    "Understand what is changing",
    [
      "The quarter in Mumbai housing demand",
      "Interest rates and the real monthly impact",
      "Where new supply is entering the market",
      "Three signals informed buyers are watching",
    ],
    7,
    ["MARKET UPDATE"],
    ["Mumbai", "Finance", "Supply", "Quarterly outlook"],
  ),
  createCuratedRow(
    "EXPERT ADVICE",
    "Questions worth asking first",
    [
      "Five checks before you shortlist",
      "How an advisor reviews builder credibility",
      "The hidden costs to add to your budget",
      "When a site visit should change your mind",
    ],
    11,
    ["EXPERT TALK"],
    ["Rhea Mehta", "Naina Shah", "Vikram Sethi", "Anika Desai"],
  ),
  createCuratedRow(
    "LOCALITY INSIGHTS · EXPERT TALKS",
    "Know the place behind the price",
    [
      "Worli beyond the skyline",
      "Bandra West through a resident’s routine",
      "The connectivity story reshaping Sewri",
      "A round table on Mumbai’s next corridors",
    ],
    15,
    ["LOCALITY VIDEO", "EXPERT ROUND TABLE"],
    ["Worli", "Bandra West", "Sewri", "Mumbai"],
  ),
];

export const insightVerticalPool = buildVerticalPool(
  "insight",
  [
    "How to compare carpet area without getting lost",
    "What interest-rate changes mean for a real buyer",
    "Five questions to ask before you shortlist",
    "Worli beyond the skyline: a locality video guide",
    "Reading a project timeline in under six minutes",
    "The difference between yield and appreciation",
    "What an independent property advisor checks first",
    "Why maintenance costs belong in your budget",
    "A plain-language guide to possession risk",
    "Three market signals worth watching this quarter",
  ],
  "education",
  ["Learn", "Market Update", "Expert Advice", "Locality Insight"],
  ["Mumbai", "Worli", "Bandra West", "Thane", "Navi Mumbai"],
  ["Rhea Mehta", "Vikram Sethi", "Anika Desai", "Realty Vids Learning"],
  10,
);

export interface MarketSignalItem {
  num: string;
  tag: string;
  title: string;
  detail: string;
  metric: string;
  delta: string;
  duration: string;
  image: string;
  videoSrc: string;
}

export const INSIGHT_SIGNALS: readonly MarketSignalItem[] = [
  {
    num: "01",
    tag: "RATES & CREDIT",
    title: "Repo Hold & Home Loan Spreads",
    detail: "How benchmark lending rates alter 20-year EMI sensitivity on ₹5–9 Cr residences.",
    metric: "8.35% Avg",
    delta: "Stable QoQ",
    duration: "05:14",
    image: IMAGES.skyline,
    videoSrc: VIDEOS.insightsBanner,
  },
  {
    num: "02",
    tag: "CORRIDORS",
    title: "Coastal Road & Sea-Link Compression",
    detail: "Registered buyer demand shifting along Worli, Bandra West and Sewri nodes.",
    metric: "-24 min",
    delta: "+18% Demand",
    duration: "06:42",
    image: IMAGES.discover01,
    videoSrc: VIDEOS.discoverPrimary,
  },
  {
    num: "03",
    tag: "RERA & LEGAL",
    title: "Escrow & OC Completion Discipline",
    detail: "The 3 compliance clauses advisors review before committing capital in pre-OC towers.",
    metric: "98.4% Clear",
    delta: "RERA Audit",
    duration: "04:50",
    image: IMAGES.discover03,
    videoSrc: VIDEOS.preview,
  },
  {
    num: "04",
    tag: "TAX & POLICY",
    title: "Stamp Duty & LTCG Indexation Guide",
    detail: "Practical tax planning for residential upgrades, reinvestment and commercial assets.",
    metric: "12.5% / 20%",
    delta: "FY26 Rules",
    duration: "07:08",
    image: IMAGES.lounge,
    videoSrc: VIDEOS.feedBanner,
  },
] as const;

export interface LearningPathItem {
  id: string;
  level: string;
  title: string;
  description: string;
  lessonCount: number;
  totalDuration: string;
  progressPct: number;
  topics: readonly string[];
  image: string;
  videoSrc: string;
}

export const LEARNING_PATHS: readonly LearningPathItem[] = [
  {
    id: "path-buyer",
    level: "TRACK 01 · FUNDAMENTALS",
    title: "First-Time Homebuyer Fluency",
    description:
      "Master carpet area audits, MahaRERA checks, home loan structuring and possession walkthroughs.",
    lessonCount: 6,
    totalDuration: "32 mins",
    progressPct: 65,
    topics: ["Carpet vs Built-up", "Builder Escrow", "Home Loan EMI", "Possession Checklist"],
    image: IMAGES.discover04,
    videoSrc: VIDEOS.insightsBanner,
  },
  {
    id: "path-investor",
    level: "TRACK 02 · STRATEGY",
    title: "Real Estate Investment & Yield Playbook",
    description:
      "Compare pre-launch appreciation, ready-to-move cash flow, Grade-A office leases and exit liquidity.",
    lessonCount: 5,
    totalDuration: "41 mins",
    progressPct: 40,
    topics: ["Gross vs Net Yield", "Sub-Registrar Comps", "Pre-Launch Risk", "Exit Liquidity"],
    image: IMAGES.discover06,
    videoSrc: VIDEOS.opportunitiesBanner,
  },
  {
    id: "path-legal",
    level: "TRACK 03 · LEGAL & TAX",
    title: "RERA, Legal Compliance & Taxation",
    description:
      "Decode title deeds, OC & CC certificates, Section 54 capital gains exemptions and NRI repatriation.",
    lessonCount: 4,
    totalDuration: "26 mins",
    progressPct: 25,
    topics: ["Title Search", "Agreement Clauses", "Stamp Duty", "Capital Gains Tax"],
    image: IMAGES.discover08,
    videoSrc: VIDEOS.discoverSecondary,
  },
] as const;

export interface InsightLesson {
  id: string;
  moduleCode: string;
  topic: string;
  contentType: Exclude<InsightContentFormat, "All Formats">;
  title: string;
  takeaway: string;
  speaker: string;
  speakerRole: string;
  duration: string;
  image: string;
  videoSrc: string;
}

export const INSIGHT_LESSONS: readonly InsightLesson[] = [
  {
    id: "ins-01",
    moduleCode: "VIDEO LESSON",
    topic: "Learn",
    contentType: "Video Learning",
    title: "How to Audit Carpet vs Loading Ratios Before You Visit",
    takeaway: "Compare RERA sanctioned plan dimensions against marketing floor plates in 4 steps.",
    speaker: "Rhea Mehta",
    speakerRole: "Property Economist",
    duration: "03:18",
    image: IMAGES.discover02,
    videoSrc: VIDEOS.insightsBanner,
  },
  {
    id: "ins-02",
    moduleCode: "MARKET REPORT",
    topic: "Market Updates",
    contentType: "Market Reports",
    title: "Mumbai Supply Pipeline & Absorption Across Q1–Q2",
    takeaway: "Track where new ultra-luxury inventory concentrates versus unsold overhang.",
    speaker: "Realty Vids Research",
    speakerRole: "Quantitative Desk",
    duration: "04:42",
    image: IMAGES.skyline,
    videoSrc: VIDEOS.preview,
  },
  {
    id: "ins-03",
    moduleCode: "LEGAL & RERA",
    topic: "Expert Advice",
    contentType: "Legal & Compliance",
    title: "Five Clauses in Builder Agreements That Deserve Scrutiny",
    takeaway: "Spot possession grace periods, parking demarcations and defect-liability caps.",
    speaker: "Naina Shah",
    speakerRole: "Lead Legal & RERA Advisor",
    duration: "05:27",
    image: IMAGES.discover03,
    videoSrc: VIDEOS.insightsBanner,
  },
  {
    id: "ins-04",
    moduleCode: "BUYING GUIDE",
    topic: "Locality Insights",
    contentType: "Buying & Selling Guides",
    title: "Worli Seaface vs Bandra West: Livability & Resale Liquidity",
    takeaway: "Side-by-side video guide on walkability, coastal views and buyer exit velocity.",
    speaker: "Mira Shah",
    speakerRole: "Design & Coastal Desk",
    duration: "06:54",
    image: IMAGES.discover01,
    videoSrc: VIDEOS.discoverPrimary,
  },
  {
    id: "ins-05",
    moduleCode: "INVESTMENT STRATEGY",
    topic: "Expert Talks",
    contentType: "Investment Strategies",
    title: "End-Use Family vs Capital Appreciation Buyer Strategies",
    takeaway: "Three independent advisors debate holding horizons, yields and society maintenance drag.",
    speaker: "Vikram Sethi",
    speakerRole: "Investment Strategist",
    duration: "11:20",
    image: IMAGES.lounge,
    videoSrc: VIDEOS.insightsBanner,
  },
  {
    id: "ins-06",
    moduleCode: "POLICY & TAX",
    topic: "Industry Updates",
    contentType: "Policies & Taxation",
    title: "Stamp Duty Credits, Capital Gains & Ready-Reckoner Rates",
    takeaway: "Plain-language breakdown of FY26 taxation updates and municipal FSI rules.",
    speaker: "Anika Desai",
    speakerRole: "Policy Analyst",
    duration: "05:18",
    image: IMAGES.aerial,
    videoSrc: VIDEOS.feedBanner,
  },
  {
    id: "ins-07",
    moduleCode: "EDUCATIONAL ARTICLE",
    topic: "Learn",
    contentType: "Educational Articles",
    title: "A Simple Guide to Project Timelines & Escrow Milestones",
    takeaway: "Video explainer + downloadable checklist for verifying quarterly RERA construction logs.",
    speaker: "Rhea Mehta",
    speakerRole: "Property Economist",
    duration: "04:12",
    image: IMAGES.discover10,
    videoSrc: VIDEOS.preview,
  },
  {
    id: "ins-08",
    moduleCode: "REGULATORY UPDATE",
    topic: "Industry Updates",
    contentType: "Regulatory Updates",
    title: "MahaRERA New Quality Assurance & Defect Liability Norms",
    takeaway: "What recent regulatory circulars mean for buyer remedies during the first 5 years.",
    speaker: "Naina Shah",
    speakerRole: "Lead Legal & RERA Advisor",
    duration: "04:55",
    image: IMAGES.discover12,
    videoSrc: VIDEOS.discoverSecondary,
  },
  {
    id: "ins-09",
    moduleCode: "INDUSTRY TRENDS",
    topic: "Market Updates",
    contentType: "Industry Trends",
    title: "Why Low-Density Villa & Plotted Enclaves Are Outperforming",
    takeaway: "Post-MTHL and airport corridor data on second-home and plotted asset appreciation.",
    speaker: "Vikram Sethi",
    speakerRole: "Investment Strategist",
    duration: "06:10",
    image: IMAGES.pool,
    videoSrc: VIDEOS.opportunitiesBanner,
  },
  {
    id: "ins-10",
    moduleCode: "EXPERT OPINION",
    topic: "Expert Talks",
    contentType: "Expert Opinions",
    title: "When a Site Visit Should Make You Walk Away",
    takeaway: "Candid advisor perspective on daylight orientation, noise corridors and approach roads.",
    speaker: "Mira Shah",
    speakerRole: "Design & Coastal Desk",
    duration: "05:48",
    image: IMAGES.discover05,
    videoSrc: VIDEOS.insightsBanner,
  },
] as const;

export const INSIGHT_CONTRIBUTORS = [
  {
    initials: "RM",
    name: "Rhea Mehta",
    role: "Chief Property Economist",
    focus: "Macro Cycles · Registered Price Indices",
  },
  {
    initials: "NS",
    name: "Naina Shah",
    role: "Lead Legal & RERA Advisor",
    focus: "Escrow Review · Title & Possession Terms",
  },
  {
    initials: "VS",
    name: "Vikram Sethi",
    role: "Corridor & Yield Strategist",
    focus: "Infrastructure Nodes · Rental Yields",
  },
] as const;

export interface InsightsProps {
  saved: Set<string>;
  toggle: (id: string) => void;
  onVideo: (kind: VideoKind, format?: VideoFormat, selected?: SelectedVideo) => void;
  onExpert: () => void;
  previewPaused: boolean;
}
