import { IMAGES, VIDEOS } from "../../lib/assets";
import type { SelectedVideo, VideoFormat, VideoKind } from "../../lib/types";
import type { Tab3DIconId } from "../../components/common";

export const page = { path: "/insights", label: "Insights" } as const;

export const INSIGHT_CATEGORIES: readonly {
  label: string;
  icon: Tab3DIconId;
  detail: string;
}[] = [
  { label: "Learn", icon: "learn", detail: "Buyer fundamentals" },
  { label: "Market Updates", icon: "marketUpdates", detail: "Quarterly data" },
  { label: "Expert Advice", icon: "expertAdvice", detail: "Advisor checklists" },
  { label: "Locality Insights", icon: "localityInsights", detail: "Micro-markets" },
  { label: "Expert Talks", icon: "expertTalks", detail: "Round tables" },
  { label: "Industry Updates", icon: "industryUpdates", detail: "Policy & RERA" },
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
    eyebrow: "MARKET UPDATES",
    title: "Is 2026 the year to buy\n—or wait?",
    description: "Three market voices unpack rates, supply and key residential corridors.",
    creator: "Realty Vids Research",
    duration: "08:15",
    badge: "MARKET REPORT",
    poster: IMAGES.skyline,
    videoSrc: VIDEOS.preview,
  },
  "Expert Advice": {
    eyebrow: "EXPERT ADVICE",
    title: "Five questions to ask\nbefore you shortlist.",
    description: "Independent advisors share the legal and builder checks that matter.",
    creator: "Naina Shah",
    duration: "06:28",
    badge: "BUYING GUIDE",
    poster: IMAGES.discover03,
    videoSrc: VIDEOS.insightsBanner,
  },
  "Locality Insights": {
    eyebrow: "LOCALITY INSIGHTS · WORLI",
    title: "Worli beyond\nthe skyline.",
    description: "Connectivity, supply pipeline and daily livability through local voices.",
    creator: "Mira Shah",
    duration: "07:04",
    badge: "LOCALITY VIDEO",
    poster: IMAGES.discover01,
    videoSrc: VIDEOS.discoverPrimary,
  },
  "Expert Talks": {
    eyebrow: "EXPERT ROUND TABLE",
    title: "What informed buyers are\ndoing differently.",
    description: "Candid discussion with three Mumbai residential & commercial specialists.",
    creator: "Vikram Sethi",
    duration: "11:20",
    badge: "EXPERT OPINION",
    poster: IMAGES.lounge,
    videoSrc: VIDEOS.insightsBanner,
  },
  "Industry Updates": {
    eyebrow: "REGULATORY & POLICY BRIEF",
    title: "What the latest policy\nchanges mean for you.",
    description: "Plain-language video guide on stamp duty, capital gains tax & RERA updates.",
    creator: "Anika Desai",
    duration: "05:18",
    badge: "POLICY & TAX",
    poster: IMAGES.aerial,
    videoSrc: VIDEOS.feedBanner,
  },
};

export interface InsightLesson {
  id: string;
  moduleCode: string;
  topic: string;
  contentType: Exclude<InsightContentFormat, "All Formats">;
  title: string;
  speaker: string;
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
  },
  {
    initials: "NS",
    name: "Naina Shah",
    role: "Lead Legal & RERA Advisor",
  },
  {
    initials: "VS",
    name: "Vikram Sethi",
    role: "Corridor & Yield Strategist",
  },
] as const;

export interface InsightsProps {
  saved: Set<string>;
  toggle: (id: string) => void;
  onVideo: (kind: VideoKind, format?: VideoFormat, selected?: SelectedVideo) => void;
  onExpert: () => void;
  previewPaused: boolean;
}
