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

export const INSIGHT_COPY: Record<
  string,
  { eyebrow: string; title: string; description: string; poster: string }
> = {
  Learn: {
    eyebrow: "LEARN THE FUNDAMENTALS",
    title: "How to read a project before you visit.",
    description:
      "A practical video guide to timelines, RERA approvals and the questions worth asking.",
    poster: IMAGES.discover02,
  },
  "Market Updates": {
    eyebrow: "THE BIG PICTURE",
    title: "Is 2026 the year to buy—or wait?",
    description: "Three market voices unpack rates, supply and the neighbourhoods worth watching.",
    poster: IMAGES.skyline,
  },
  "Expert Advice": {
    eyebrow: "EXPERT ADVICE",
    title: "Five questions to ask before you shortlist.",
    description: "Experienced advisors share the signals they check before recommending a home.",
    poster: IMAGES.discover03,
  },
  "Locality Insights": {
    eyebrow: "LOCALITY STORY · WORLI",
    title: "Worli beyond the skyline.",
    description: "Understand connectivity, upcoming supply and daily life through local voices.",
    poster: IMAGES.discover01,
  },
  "Expert Talks": {
    eyebrow: "EXPERT ROUND TABLE",
    title: "What informed buyers are doing differently.",
    description:
      "A candid discussion with three independent Mumbai residential market specialists.",
    poster: IMAGES.lounge,
  },
  "Industry Updates": {
    eyebrow: "INDUSTRY UPDATE",
    title: "What the latest policy changes mean.",
    description: "A clear plain-language briefing on stamp duty, FSI and infrastructure corridors.",
    poster: IMAGES.aerial,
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
  duration: string;
  image: string;
}

export const INSIGHT_SIGNALS: readonly MarketSignalItem[] = [
  {
    num: "01",
    tag: "RATES & CREDIT",
    title: "Repo Hold & Home Loan Spreads",
    detail: "How stable benchmark rates alter 20-year EMI sensitivity on ₹5–9 Cr residences.",
    metric: "8.35% Avg",
    duration: "05:14",
    image: IMAGES.skyline,
  },
  {
    num: "02",
    tag: "CORRIDORS",
    title: "Coastal Road & Sea-Link Compression",
    detail: "Registered buyer demand shifting along Worli, Bandra West and Sewri nodes.",
    metric: "-24 min",
    duration: "06:42",
    image: IMAGES.discover01,
  },
  {
    num: "03",
    tag: "RERA & LEGAL",
    title: "Escrow & OC Completion Discipline",
    detail: "The 3 clauses advisors review before committing capital in pre-OC towers.",
    metric: "Checklist",
    duration: "04:50",
    image: IMAGES.discover03,
  },
  {
    num: "04",
    tag: "COMMERCIAL",
    title: "Grade-A Office Covenant Quality",
    detail: "Why BKC tenanted suites command tighter cap rates than residential assets.",
    metric: "5.8% Net",
    duration: "07:08",
    image: IMAGES.lounge,
  },
] as const;

export interface InsightLesson {
  id: string;
  moduleCode: string;
  topic: string;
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
    moduleCode: "MODULE 01",
    topic: "Learn",
    title: "How to Audit Carpet vs Loading Ratios Before You Visit",
    takeaway: "Compare RERA sanctioned plan dimensions against marketing floor plates in 4 steps.",
    speaker: "Rhea Mehta",
    speakerRole: "Property Economist",
    duration: "05:42",
    image: IMAGES.discover02,
    videoSrc: VIDEOS.insightsBanner,
  },
  {
    id: "ins-02",
    moduleCode: "MACRO BRIEF",
    topic: "Market Updates",
    title: "Mumbai Supply Pipeline & Absorption Across Q1–Q2",
    takeaway: "Track where new ultra-luxury inventory concentrates versus unsold overhang.",
    speaker: "Realty Vids Research",
    speakerRole: "Quantitative Desk",
    duration: "08:15",
    image: IMAGES.skyline,
    videoSrc: VIDEOS.preview,
  },
  {
    id: "ins-03",
    moduleCode: "ADVISOR PLAYBOOK",
    topic: "Expert Advice",
    title: "Five Clauses in Builder Agreements That Deserve Scrutiny",
    takeaway: "Spot possession grace periods, parking demarcations and defect-liability caps.",
    speaker: "Naina Shah",
    speakerRole: "Lead Project Advisor",
    duration: "06:28",
    image: IMAGES.discover03,
    videoSrc: VIDEOS.insightsBanner,
  },
  {
    id: "ins-04",
    moduleCode: "CORRIDOR STUDY",
    topic: "Locality Insights",
    title: "Worli Seaface vs Bandra West: Livability & Liquidity",
    takeaway: "Side-by-side look at walkability, coastal promenade views and resale velocity.",
    speaker: "Mira Shah",
    speakerRole: "Design & Coastal Desk",
    duration: "07:04",
    image: IMAGES.discover01,
    videoSrc: VIDEOS.discoverPrimary,
  },
  {
    id: "ins-05",
    moduleCode: "ROUND TABLE",
    topic: "Expert Talks",
    title: "End-Use Family vs Capital Appreciation Buyer Strategies",
    takeaway: "Three independent advisors debate holding horizons and society maintenance drag.",
    speaker: "Vikram Sethi",
    speakerRole: "Investment Strategist",
    duration: "11:20",
    image: IMAGES.lounge,
    videoSrc: VIDEOS.insightsBanner,
  },
  {
    id: "ins-06",
    moduleCode: "POLICY BRIEF",
    topic: "Industry Updates",
    title: "Stamp Duty Credits, Ready-Reckoner Rates & Redevelopment",
    takeaway: "Plain-language implications of recent municipal FSI updates for South Mumbai.",
    speaker: "Anika Desai",
    speakerRole: "Policy Analyst",
    duration: "05:18",
    image: IMAGES.aerial,
    videoSrc: VIDEOS.feedBanner,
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
