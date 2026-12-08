import { IMAGES, VIDEOS } from "../../lib/assets";
import type { SelectedVideo, VideoFormat, VideoKind } from "../../lib/types";
import type { Tab3DIconId } from "../../components/common";

export const page = { path: "/insights", label: "Insights" } as const;

export interface InsightCategoryCard {
  label: string;
  icon: Tab3DIconId;
  image: string;
  badge: string;
  tagline: string;
  note: string;
  signalMetric: string;
  signalLabel: string;
}

export const INSIGHT_CATEGORIES: readonly InsightCategoryCard[] = [
  {
    label: "Learn",
    icon: "learn",
    image: IMAGES.discover02,
    badge: "05:42",
    tagline: "Buyer & Investor Fundamentals",
    note: "Your real estate knowledge bank — practical guides to carpet area, timelines and RERA checks.",
    signalMetric: "10 Guides",
    signalLabel: "Video Learning Bank",
  },
  {
    label: "Market Updates",
    icon: "marketUpdates",
    image: IMAGES.skyline,
    badge: "Q2 Data",
    tagline: "Supply, Rates & Absorption",
    note: "Quarterly macroeconomic briefings on home loan spreads, housing demand and launches.",
    signalMetric: "8.35% Avg",
    signalLabel: "Home Loan Benchmark",
  },
  {
    label: "Expert Advice",
    icon: "expertAdvice",
    image: IMAGES.discover03,
    badge: "RERA",
    tagline: "Legal & Compliance Checklists",
    note: "Advisor reviews covering title search, escrow discipline and builder agreement clauses.",
    signalMetric: "98.4% Clear",
    signalLabel: "Escrow Audit Rate",
  },
  {
    label: "Locality Insights",
    icon: "localityInsights",
    image: IMAGES.discover01,
    badge: "Corridors",
    tagline: "Micro-Market Video Deep Dives",
    note: "Understand connectivity, infrastructure catalysts and daily livability across prime nodes.",
    signalMetric: "-24 min",
    signalLabel: "Coastal Link Commute",
  },
  {
    label: "Expert Talks",
    icon: "expertTalks",
    image: IMAGES.lounge,
    badge: "Round Table",
    tagline: "Independent Specialist Debates",
    note: "Candid video panels comparing end-use buying, rental yields and capital appreciation.",
    signalMetric: "5.8% Net",
    signalLabel: "Grade-A Office Yield",
  },
  {
    label: "Industry Updates",
    icon: "industryUpdates",
    image: IMAGES.aerial,
    badge: "FY26 Tax",
    tagline: "Government Policies & Taxation",
    note: "Plain-language video breakdowns of stamp duty, capital gains tax and municipal FSI rules.",
    signalMetric: "12.5% / 20%",
    signalLabel: "LTCG Policy Watch",
  },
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
    eyebrow: "RHEA MEHTA · 05:42",
    title: "How to read a project before you visit.",
    description:
      "A practical video guide to timelines, RERA approvals and the questions worth asking.",
    creator: "Rhea Mehta",
    duration: "05:42",
    badge: "VIDEO LESSON",
    poster: IMAGES.discover02,
    videoSrc: VIDEOS.insightsBanner,
  },
  "Market Updates": {
    eyebrow: "REALTY VIDS RESEARCH · 08:15",
    title: "Is 2026 the year to buy — or wait?",
    description: "Three market voices unpack rates, supply and key residential corridors.",
    creator: "Realty Vids Research",
    duration: "08:15",
    badge: "MARKET REPORT",
    poster: IMAGES.skyline,
    videoSrc: VIDEOS.preview,
  },
  "Expert Advice": {
    eyebrow: "NAINA SHAH · 06:28",
    title: "Five questions to ask before you shortlist.",
    description: "Independent advisors share the legal and builder checks that matter most.",
    creator: "Naina Shah",
    duration: "06:28",
    badge: "BUYING GUIDE",
    poster: IMAGES.discover03,
    videoSrc: VIDEOS.insightsBanner,
  },
  "Locality Insights": {
    eyebrow: "MIRA SHAH · 07:04",
    title: "Worli beyond the skyline.",
    description: "Connectivity, supply pipeline and daily livability through local voices.",
    creator: "Mira Shah",
    duration: "07:04",
    badge: "LOCALITY VIDEO",
    poster: IMAGES.discover01,
    videoSrc: VIDEOS.discoverPrimary,
  },
  "Expert Talks": {
    eyebrow: "VIKRAM SETHI · 11:20",
    title: "What informed buyers are doing differently.",
    description: "Candid discussion with three Mumbai residential & commercial specialists.",
    creator: "Vikram Sethi",
    duration: "11:20",
    badge: "EXPERT OPINION",
    poster: IMAGES.lounge,
    videoSrc: VIDEOS.insightsBanner,
  },
  "Industry Updates": {
    eyebrow: "ANIKA DESAI · 05:18",
    title: "What the latest policy changes mean for you.",
    description: "Plain-language video guide on stamp duty, capital gains tax & RERA updates.",
    creator: "Anika Desai",
    duration: "05:18",
    badge: "POLICY & TAX",
    poster: IMAGES.aerial,
    videoSrc: VIDEOS.feedBanner,
  },
};

export const INSIGHT_EXPERT_SPOTLIGHT = {
  badge: "AD",
  subtitle: "Chief Property Economist · Mumbai",
  title: "Rhea Mehta · Realty Vids Learning",
  offer: "Macro cycles, RERA compliance & registered price indices",
  cta: "Meet Expert",
  image: IMAGES.discover02,
} as const;

export interface InsightLesson {
  id: string;
  moduleCode: string;
  topic: string;
  contentType: Exclude<InsightContentFormat, "All Formats">;
  title: string;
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
    title: "Five Clauses in Builder Agreements Worth Reviewing",
    speaker: "Naina Shah",
    speakerRole: "Legal & RERA Advisor",
    duration: "05:27",
    image: IMAGES.discover03,
    videoSrc: VIDEOS.insightsBanner,
  },
  {
    id: "ins-04",
    moduleCode: "BUYING GUIDE",
    topic: "Locality Insights",
    contentType: "Buying & Selling Guides",
    title: "Worli Seaface vs Bandra West: Livability & Liquidity",
    speaker: "Mira Shah",
    speakerRole: "Coastal Corridor Desk",
    duration: "06:54",
    image: IMAGES.discover01,
    videoSrc: VIDEOS.discoverPrimary,
  },
  {
    id: "ins-05",
    moduleCode: "INVESTMENT STRATEGY",
    topic: "Expert Talks",
    contentType: "Investment Strategies",
    title: "End-Use Family vs Capital Appreciation Strategies",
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
    speaker: "Naina Shah",
    speakerRole: "Legal & RERA Advisor",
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
    speaker: "Mira Shah",
    speakerRole: "Coastal Corridor Desk",
    duration: "05:48",
    image: IMAGES.discover05,
    videoSrc: VIDEOS.insightsBanner,
  },
] as const;

export interface InsightsProps {
  saved: Set<string>;
  toggle: (id: string) => void;
  onVideo: (kind: VideoKind, format?: VideoFormat, selected?: SelectedVideo) => void;
  onExpert: () => void;
  previewPaused: boolean;
}
