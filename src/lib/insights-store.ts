import { useSyncExternalStore } from "react";
import { AVATARS, IMAGES, VIDEOS } from "./assets";
import type { Tab3DIconId } from "../components/common";

export type InsightCategoryId =
  | "Learn"
  | "Market Updates"
  | "Expert Advice"
  | "Locality Insights"
  | "Expert Talks"
  | "Industry Updates";

export type InsightContentType =
  | "News Brief"
  | "Learning Guide"
  | "Market Report"
  | "Policy & Tax"
  | "Legal Explainer"
  | "Video Lesson"
  | "Research Note";

export type InsightStatus = "published" | "draft";
export type InsightDifficulty = "Beginner" | "Intermediate" | "Deep Dive";

export interface InsightSection {
  id: string;
  heading: string;
  paragraphs: string[];
  pullQuote?: string;
  stat?: { value: string; label: string };
}

export interface InsightGalleryItem {
  url: string;
  caption: string;
}

export interface InsightArticle {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  category: InsightCategoryId;
  contentType: InsightContentType;
  status: InsightStatus;
  publishedAt: string;
  readTime: string;
  difficulty: InsightDifficulty;
  authorName: string;
  authorRole: string;
  authorAvatar: string;
  authorVerified: boolean;
  coverImage: string;
  coverCaption: string;
  gallery: InsightGalleryItem[];
  videoSrc?: string;
  videoPoster?: string;
  videoDuration?: string;
  videoTitle?: string;
  videoFormat?: "landscape" | "portrait";
  keyTakeaways: string[];
  sections: InsightSection[];
  tags: string[];
  viewsCount: number;
  helpfulCount: number;
  featured: boolean;
  breaking?: boolean;
}

export interface InsightCategoryMeta {
  id: InsightCategoryId;
  label: string;
  icon: Tab3DIconId;
  tagline: string;
  description: string;
  accentColor: string;
}

export const INSIGHT_CATEGORIES_META: readonly InsightCategoryMeta[] = [
  {
    id: "Learn",
    label: "Learn",
    icon: "learn",
    tagline: "Fundamentals & Playbooks",
    description: "Structured real estate education covering carpet area audits, approvals, financing, and technical due diligence.",
    accentColor: "#c81e32",
  },
  {
    id: "Market Updates",
    label: "Market Updates",
    icon: "marketUpdates",
    tagline: "Macro News & Data",
    description: "Quarterly housing absorption, repo rate movements, credit cycles, and supply pipeline journalism.",
    accentColor: "#1d4ed8",
  },
  {
    id: "Expert Advice",
    label: "Expert Advice",
    icon: "expertAdvice",
    tagline: "Legal & Compliance",
    description: "Independent legal explainers on RERA filings, escrow rules, builder agreements, and title verification.",
    accentColor: "#0d7a3e",
  },
  {
    id: "Locality Insights",
    label: "Locality Insights",
    icon: "localityInsights",
    tagline: "Corridor & Infra Briefings",
    description: "Urban mobility reports examining metro lines, expressways, civic planning, and micro-market livability.",
    accentColor: "#0e7490",
  },
  {
    id: "Expert Talks",
    label: "Expert Talks",
    icon: "expertTalks",
    tagline: "Panels & Interviews",
    description: "Video roundtables and research interviews with urban planners, economists, and structural engineers.",
    accentColor: "#6d28d9",
  },
  {
    id: "Industry Updates",
    label: "Industry Updates",
    icon: "industryUpdates",
    tagline: "Policy & Taxation News",
    description: "Plain-language reporting on capital gains tax, stamp duty revisions, municipal FSI norms, and green codes.",
    accentColor: "#b45309",
  },
] as const;

export const INSIGHT_CONTENT_TYPES: readonly InsightContentType[] = [
  "News Brief",
  "Learning Guide",
  "Market Report",
  "Policy & Tax",
  "Legal Explainer",
  "Video Lesson",
  "Research Note",
] as const;

export const INSIGHT_DIFFICULTIES: readonly InsightDifficulty[] = [
  "Beginner",
  "Intermediate",
  "Deep Dive",
] as const;

export function slugifyInsight(text: string): string {
  return (
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 72) || `insight-${Date.now()}`
  );
}

export const INITIAL_INSIGHTS: readonly InsightArticle[] = [
  {
    id: "ins-01",
    slug: "how-to-audit-rera-carpet-area-and-loading-ratios",
    title: "How to Audit RERA Carpet Area vs Loading Ratios Before Signing Any Agreement",
    subtitle: "A step-by-step technical guide to verifying usable interior floor space, balcony exclusions, and common-area efficiency.",
    summary: "Understand the legal definition of RERA carpet area, spot hidden super built-up markups, and calculate real cost per usable square foot with precision.",
    category: "Learn",
    contentType: "Learning Guide",
    status: "published",
    publishedAt: "Dec 20, 2026",
    readTime: "6 min read",
    difficulty: "Beginner",
    authorName: "Rhea Mehta",
    authorRole: "Chief Property Economist",
    authorAvatar: AVATARS.rheaMehta,
    authorVerified: true,
    coverImage: IMAGES.discover02,
    coverCaption: "Architectural floor-plate comparison illustrating usable RERA carpet boundary versus shared circulation cores.",
    gallery: [
      { url: IMAGES.interior, caption: "Internal partition walls count inside RERA carpet area; external perimeter walls are excluded." },
      { url: IMAGES.discover05, caption: "Balconies, utility decks, and flowerbeds must be itemized separately on sanctioned plans." },
    ],
    videoSrc: VIDEOS.insightsBanner,
    videoPoster: IMAGES.discover02,
    videoDuration: "05:42",
    videoTitle: "Visual Walkthrough: Measuring Usable Floor Space on Sanctioned Drawings",
    keyTakeaways: [
      "RERA mandates pricing strictly on net usable carpet area inside external walls, never on arbitrary super built-up estimates.",
      "Healthy high-rise loading ratios range between 24% and 32%; anything above 40% signals inefficient core design.",
      "Always cross-verify the brochure carpet figure against the sanctioned municipal plan uploaded on your state RERA portal.",
    ],
    sections: [
      {
        id: "sec-definition",
        heading: "What RERA Carpet Area Legally Includes",
        paragraphs: [
          "Under Section 2(k) of the Real Estate (Regulation and Development) Act, carpet area refers strictly to the net usable floor area of an apartment, excluding the area covered by external walls, service shafts, exclusive balconies, and open terraces, while including internal partition walls.",
          "Before RERA came into force, developers frequently quoted super built-up area with loading factors ranging from 25% to over 50%. Even today, marketing collateral occasionally highlights equivalent saleable area alongside statutory carpet figures, making independent verification essential for buyers.",
        ],
        stat: { value: "24% – 32%", label: "Benchmark efficient loading ratio in modern multi-tower developments" },
      },
      {
        id: "sec-audit",
        heading: "Three-Step Sanctioned Plan Verification",
        paragraphs: [
          "Start by downloading the latest approved typical floor plan from the state RERA registration docket. Compare each room's internal dimensions (length multiplied by width) in feet or meters against the summary carpet table in Annexure A of the Agreement for Sale.",
          "Next, isolate exclusive balcony and utility deck areas. While usable daily, these spaces are classified separately from core carpet area and should be priced transparently rather than blended into inflated room totals.",
        ],
        pullQuote: "Never compare two properties solely by ticket price—normalize every quote into rupees per net RERA carpet square foot.",
      },
      {
        id: "sec-checklist",
        heading: "Questions to Document During Your Technical Review",
        paragraphs: [
          "Request the structural column grid overlay to identify dead pockets inside bedrooms and living rooms. Columns protruding into corner walls reduce furniture usability even when total square footage looks generous on paper.",
          "Finally, verify whether the developer reserves a permissible +/- 3% tolerance clause on final carpet area measurement at occupancy certificate stage, and confirm that refund or adjustment mechanics are explicitly stated in the contract.",
        ],
      },
    ],
    tags: ["RERA", "Carpet Area", "Home Buying Basics", "Due Diligence"],
    viewsCount: 18420,
    helpfulCount: 642,
    featured: true,
    breaking: true,
  },
  {
    id: "ins-02",
    slug: "q4-2026-india-housing-credit-and-supply-pipeline-report",
    title: "Q4 2026 Housing Credit & Supply Pipeline: Where Urban Demand Is Shifting",
    subtitle: "Fresh macro data across India's top seven cities reveals tighter inventory overhang, steady mortgage rates, and rising end-user share.",
    summary: "An analytical breakdown of repo-linked mortgage spreads, unsold inventory months across Tier-1 corridors, and what disciplined construction starts mean for 2027.",
    category: "Market Updates",
    contentType: "Market Report",
    status: "published",
    publishedAt: "Dec 18, 2026",
    readTime: "7 min read",
    difficulty: "Intermediate",
    authorName: "Vikram Sethi",
    authorRole: "Macro Research Director",
    authorAvatar: AVATARS.vikramSethi,
    authorVerified: true,
    coverImage: IMAGES.skyline,
    coverCaption: "Metropolitan skyline growth driven by transit-linked residential corridors across Mumbai, Bengaluru, and Hyderabad.",
    gallery: [
      { url: IMAGES.city, caption: "Inventory overhang dipped to 14 months across prime end-user submarkets in Q4." },
      { url: IMAGES.aerial, caption: "Infrastructure-backed peripheral corridors captured 61% of new quarterly launches." },
    ],
    videoSrc: VIDEOS.preview,
    videoPoster: IMAGES.skyline,
    videoDuration: "08:15",
    videoTitle: "Q4 Macro Briefing: Interest Rates, Launches & Unsold Inventory Trends",
    keyTakeaways: [
      "Repo-linked home loan rates stabilized around 8.35%–8.65% for prime credit profiles, keeping EMI-to-income ratios manageable.",
      "Unsold inventory overhang compressed to 14.2 months across Tier-1 metros, down from 21 months three years ago.",
      "End-user households account for nearly 74% of quarterly registrations, reducing speculative volatility.",
    ],
    sections: [
      {
        id: "sec-credit",
        heading: "Interest Rate Stability and Household Affordability",
        paragraphs: [
          "Banking liquidity and moderated retail inflation kept benchmark home loan rates tightly anchored through the second half of 2026. Public and private lenders continued offering 15–25 bps concessions for borrowers with credit scores above 780.",
          "With nominal urban salaried incomes compounding steadily, the EMI-to-monthly-income ratio across Mumbai MMR, Bengaluru, Pune, and Hyderabad held well below historical stress ceilings.",
        ],
        stat: { value: "14.2 Mo", label: "Average Tier-1 unsold inventory overhang in Q4 2026" },
      },
      {
        id: "sec-supply",
        heading: "Disciplined Launches Near Transit Nodes",
        paragraphs: [
          "Unlike earlier upcycles marked by speculative land banking far from civic infrastructure, 2026 launches concentrated heavily within 3 km of operational or near-completion metro interchanges and arterial ring roads.",
          "Mid-premium and larger 3-to-4 bedroom layouts led absorption as hybrid work cemented long-term demand for dedicated study rooms and breathable outdoor balconies.",
        ],
        pullQuote: "Supply discipline—not speculative frenzy—is the defining structural feature of India's current urban housing cycle.",
      },
    ],
    tags: ["Market Data", "Home Loans", "Macroeconomics", "Supply Pipeline"],
    viewsCount: 15290,
    helpfulCount: 518,
    featured: true,
  },
  {
    id: "ins-03",
    slug: "five-builder-agreement-clauses-every-buyer-should-inspect",
    title: "Five Clauses in Builder Agreements That Protect Your Capital Under RERA",
    subtitle: "Legal counsel breaks down possession timelines, force majeure boundaries, defect liability periods, and escrow compliance.",
    summary: "Learn how to review an Agreement for Sale line by line, identify one-sided addendum wording, and verify your statutory rights before paying booking milestones.",
    category: "Expert Advice",
    contentType: "Legal Explainer",
    status: "published",
    publishedAt: "Dec 16, 2026",
    readTime: "8 min read",
    difficulty: "Intermediate",
    authorName: "Mira Shah",
    authorRole: "Real Estate Legal Counsel",
    authorAvatar: AVATARS.miraShah,
    authorVerified: true,
    coverImage: IMAGES.discover03,
    coverCaption: "Statutory documentation and RERA escrow filings form the legal backbone of every compliant residential handover.",
    gallery: [
      { url: IMAGES.discover06, caption: "Verify that possession dates in the Agreement for Sale match the state RERA registration certificate." },
    ],
    videoSrc: VIDEOS.insightsBanner,
    videoPoster: IMAGES.discover03,
    videoDuration: "0:52",
    videoFormat: "portrait",
    videoTitle: "Legal Short: 5 Clauses in the Agreement for Sale",
    keyTakeaways: [
      "The model RERA Agreement for Sale cannot be diluted through unilateral builder addendums.",
      "Five-year structural defect liability obligates the promoter to rectify defects within 30 days of notice.",
      "70% of buyer collections must remain ring-fenced in a dedicated project escrow account audited quarterly.",
    ],
    sections: [
      {
        id: "sec-possession",
        heading: "1. Firm Possession Date and Delay Compensation",
        paragraphs: [
          "Ensure the possession date is recorded as a specific calendar date rather than an open-ended span linked to 'commencement of excavation' or 'receipt of future approvals'. Under RERA rules, delayed handovers entitle allottees to monthly interest at SBI MCLR plus 2%.",
          "Check whether grace periods are duplicated across multiple sub-clauses. Courts have consistently held that vague, rolling extensions contradict statutory buyer protections.",
        ],
        stat: { value: "5 Years", label: "Mandatory statutory structural defect liability window post-handover" },
      },
      {
        id: "sec-escrow",
        heading: "2. Escrow Discipline & Quarterly Engineer Certificates",
        paragraphs: [
          "State RERA dashboards publish Form 1 (Architect), Form 2 (Engineer), and Form 3 (Chartered Accountant) certificates every quarter. Comparing certified construction completion percentages against cash drawn from the 70% escrow account reveals real project health.",
          "Also review the allotment termination and forfeiture clause: standard legal practice caps forfeiture on buyer-initiated cancellation well below arbitrary 20% deductions.",
        ],
        pullQuote: "An hour spent checking Form 1, 2, and 3 filings on the RERA portal prevents years of post-booking uncertainty.",
      },
    ],
    tags: ["Legal", "Agreement for Sale", "Escrow", "RERA Compliance"],
    viewsCount: 14110,
    helpfulCount: 493,
    featured: true,
  },
  {
    id: "ins-04",
    slug: "coastal-corridors-and-metro-interchanges-urban-mobility-study",
    title: "Coastal Roads & Metro Interchanges: How Commute Compression Reshapes City Livability",
    subtitle: "An urban planning study measuring travel-time reductions, social infrastructure density, and neighborhood resilience.",
    summary: "Explore how new sea links, underground metro corridors, and multimodal hubs transform daily commute times and reshape neighborhood quality of life.",
    category: "Locality Insights",
    contentType: "Research Note",
    status: "published",
    publishedAt: "Dec 14, 2026",
    readTime: "6 min read",
    difficulty: "Beginner",
    authorName: "Mira Shah",
    authorRole: "Urban Corridor Analyst",
    authorAvatar: AVATARS.miraShah,
    authorVerified: true,
    coverImage: IMAGES.discover01,
    coverCaption: "High-capacity arterial links and metro transit nodes are reshaping peak-hour urban commute patterns.",
    gallery: [
      { url: IMAGES.discover08, caption: "Walkable transit-oriented nodes show lower household transport costs and stronger civic upkeep." },
      { url: IMAGES.pool, caption: "Access to coastal promenades and public parks increasingly drives neighborhood livability scores." },
    ],
    videoSrc: VIDEOS.discoverPrimary,
    videoPoster: IMAGES.discover01,
    videoDuration: "07:04",
    videoTitle: "Corridor Deep Dive: Measuring Real Peak-Hour Commute Savings",
    keyTakeaways: [
      "Peak-hour travel between South Mumbai and central business nodes fell by up to 24 minutes after coastal link commissioning.",
      "Evaluating a locality requires testing peak weekday traffic, monsoon drainage history, and school/hospital walking radii.",
      "Transit-oriented micro-markets retain stronger rental occupancy across economic cycles.",
    ],
    sections: [
      {
        id: "sec-mobility",
        heading: "Measuring Real Travel Time Over Map Distance",
        paragraphs: [
          "Straight-line distance on a map rarely reflects weekday livability in dense Indian cities. A neighborhood 9 km away with direct metro interchange access routinely outperforms a locality 4 km away constrained by a single arterial bottleneck.",
          "Urban mobility data from 2026 shows that multi-modal corridors combining metro feeder buses, elevated expressways, and pedestrian walkways deliver the sharpest gains in daily resident satisfaction.",
        ],
        stat: { value: "-24 min", label: "Peak-hour commute compression on newly linked coastal corridors" },
      },
      {
        id: "sec-civic",
        heading: "Civic Infrastructure Checklist for Neighborhood Research",
        paragraphs: [
          "Beyond roads and rail, review municipal water supply hours, stormwater drainage upgrades, power substation redundancy, and ambient air quality data across seasons.",
          "Visiting a neighborhood at three distinct times—8:30 AM school rush, 2:00 PM midday, and 9:00 PM evening—exposes noise levels, street lighting, and last-mile parking realities immediately.",
        ],
      },
    ],
    tags: ["Urban Mobility", "Metro Corridors", "Livability", "Infrastructure"],
    viewsCount: 11840,
    helpfulCount: 389,
    featured: false,
  },
  {
    id: "ins-05",
    slug: "capital-gains-tax-ltcg-12-5-vs-20-indexation-explained",
    title: "Capital Gains Tax on Property: Comparing 12.5% Flat Rate vs 20% With Indexation",
    subtitle: "Plain-language taxation guide explaining grandfathering rules, Section 54 exemptions, and holding-period thresholds for resident homeowners.",
    summary: "Clear worked examples comparing both long-term capital gains regimes for properties acquired before July 23, 2024, plus Section 54 and 54EC reinvestment timelines.",
    category: "Industry Updates",
    contentType: "Policy & Tax",
    status: "published",
    publishedAt: "Dec 12, 2026",
    readTime: "7 min read",
    difficulty: "Deep Dive",
    authorName: "Rhea Mehta",
    authorRole: "Chief Property Economist",
    authorAvatar: AVATARS.rheaMehta,
    authorVerified: true,
    coverImage: IMAGES.aerial,
    coverCaption: "Policy and taxation frameworks directly shape net post-tax returns when upgrading or rebalancing residential holdings.",
    gallery: [
      { url: IMAGES.tower, caption: "Retaining stamped cost receipts and improvement invoices is essential for accurate LTCG computation." },
    ],
    videoSrc: VIDEOS.feedBanner,
    videoPoster: IMAGES.aerial,
    videoDuration: "0:44",
    videoFormat: "portrait",
    videoTitle: "Tax Short: 12.5% vs 20% Indexation in 45 Seconds",
    keyTakeaways: [
      "Resident individuals and HUFs selling properties bought before July 23, 2024 can choose the lower tax between 12.5% flat and 20% with CII indexation.",
      "Properties held for more than 24 months qualify for Long-Term Capital Gains treatment.",
      "Section 54 allows reinvesting capital gains into one residential house (or two once in a lifetime if gain is up to Rs 2 Cr) within stipulated timelines.",
    ],
    sections: [
      {
        id: "sec-regimes",
        heading: "How the Dual-Option Grandfathering Rule Works",
        paragraphs: [
          "For residential properties acquired prior to July 23, 2024, resident taxpayers are permitted to compute LTCG under both the new 12.5% flat rate (without Cost Inflation Index adjustment) and the legacy 20% rate (with indexation), paying whichever figure is lower.",
          "As a practical rule of thumb, high-appreciation properties that compounded significantly faster than inflation tend to benefit from the 12.5% rate, whereas slower-appreciating legacy holdings often incur lower tax under 20% with indexation.",
        ],
        stat: { value: "24 Months", label: "Minimum holding period to qualify for Long-Term Capital Gains" },
      },
      {
        id: "sec-exemptions",
        heading: "Reinvestment Windows Under Sections 54 and 54EC",
        paragraphs: [
          "Homeowners upgrading into another residence can claim Section 54 exemption by purchasing a replacement home 1 year prior or within 2 years after sale, or completing construction within 3 years. Unutilized funds before the ITR due date must be parked in a Capital Gains Account Scheme (CGAS).",
          "Alternatively, Section 54EC enables investing up to Rs 50 lakh of long-term gains into notified 5-year infrastructure bonds within 6 months of transfer.",
        ],
        pullQuote: "Document stamp duty, registration fees, and capital renovation bills from day one—every verified rupee reduces taxable gain.",
      },
    ],
    tags: ["Taxation", "LTCG", "Section 54", "Policy News"],
    viewsCount: 21350,
    helpfulCount: 794,
    featured: false,
    breaking: true,
  },
  {
    id: "ins-06",
    slug: "expert-roundtable-end-use-buying-vs-rental-yield-investing",
    title: "Expert Roundtable: Balancing Lifestyle End-Use With Long-Term Asset Liquidity",
    subtitle: "Three independent specialists discuss rental yields, Grade-A commercial REITs, and common mistakes first-time buyers make.",
    summary: "Candid panel insights comparing residential end-use priorities with income-focused commercial yields and disciplined liquidity planning.",
    category: "Expert Talks",
    contentType: "Video Lesson",
    status: "published",
    publishedAt: "Dec 10, 2026",
    readTime: "5 min read",
    difficulty: "Intermediate",
    authorName: "Vikram Sethi",
    authorRole: "Macro Research Director",
    authorAvatar: AVATARS.vikramSethi,
    authorVerified: true,
    coverImage: IMAGES.lounge,
    coverCaption: "Independent economists and urban planners unpack liquidity, rental yields, and long-term ownership costs.",
    gallery: [
      { url: IMAGES.discover09, caption: "Total cost of ownership includes society maintenance, sinking funds, and periodic interior upkeep." },
    ],
    videoSrc: VIDEOS.insightsBanner,
    videoPoster: IMAGES.lounge,
    videoDuration: "11:20",
    videoTitle: "Full Panel: End-Use Homeownership vs Yield-Focused Property Allocation",
    keyTakeaways: [
      "Separate emotional lifestyle needs from financial yield expectations before shortlisting asset classes.",
      "Residential gross rental yields average 2.8%–4.2% in Tier-1 metros, while Grade-A office spaces deliver 6%–8% net yields.",
      "Liquidity at exit depends heavily on society maintenance standards, clear OC status, and mainstream configuration demand.",
    ],
    sections: [
      {
        id: "sec-panel",
        heading: "Why Clarity of Purpose Prevents Buyer Remorse",
        paragraphs: [
          "During the roundtable, panelists noted that most costly missteps occur when buyers try to force a single asset to act simultaneously as a primary family residence, a high-yield rental engine, and a short-term speculative flip.",
          "For end-use households, day-to-day livability—natural ventilation, quiet bedrooms, commute predictability, and strong resident association governance—compounds far more meaningfully over a decade than marginal launch discounts.",
        ],
        stat: { value: "5.8% – 7.5%", label: "Typical Grade-A commercial yield band vs 3.2% residential average" },
      },
      {
        id: "sec-exit",
        heading: "Designing for Exit Liquidity From Day One",
        paragraphs: [
          "Standardized configurations with ample daylight, dual-aspect cross-ventilation, and dedicated covered parking consistently resell 30% faster in secondary markets than oversized niche layouts with high monthly maintenance burdens.",
        ],
      },
    ],
    tags: ["Expert Panel", "Rental Yield", "Liquidity", "Strategy"],
    viewsCount: 9820,
    helpfulCount: 312,
    featured: false,
  },
  {
    id: "ins-07",
    slug: "occupancy-certificate-vs-completion-certificate-legal-guide",
    title: "Occupancy Certificate (OC) vs Completion Certificate (CC): Why Both Matter",
    subtitle: "Learn what municipal authorities inspect before certifying a tower safe for habitation and why partial OCs require extra scrutiny.",
    summary: "A plain-English breakdown of CC, OC, fire NOC, lift licensing, and the legal risks of accepting fit-out possession before statutory occupancy clearance.",
    category: "Expert Advice",
    contentType: "Learning Guide",
    status: "published",
    publishedAt: "Dec 08, 2026",
    readTime: "5 min read",
    difficulty: "Beginner",
    authorName: "Mira Shah",
    authorRole: "Real Estate Legal Counsel",
    authorAvatar: AVATARS.miraShah,
    authorVerified: true,
    coverImage: IMAGES.discover04,
    coverCaption: "Municipal Occupancy Certificates verify structural compliance, fire safety systems, and approved water/sewer connections.",
    gallery: [
      { url: IMAGES.discover07, caption: "Confirm fire NOC and elevator safety licenses are current before moving in." },
    ],
    videoSrc: VIDEOS.discoverSecondary,
    videoPoster: IMAGES.discover04,
    videoDuration: "0:48",
    videoFormat: "portrait",
    videoTitle: "OC vs CC Short: Municipal Clearance Before Keys",
    keyTakeaways: [
      "A Completion Certificate confirms construction conforms to sanctioned plans; an Occupancy Certificate certifies the building is safe to inhabit.",
      "Moving in on 'fit-out possession' without an OC can trigger higher commercial utility tariffs and bank loan disbursement hurdles.",
      "Always verify the OC covers your specific wing and floor level in phased multi-tower projects.",
    ],
    sections: [
      {
        id: "sec-diff",
        heading: "Understanding the Sequence of Municipal Approvals",
        paragraphs: [
          "Once civil construction finishes, the local municipal corporation inspects structural conformity against approved blueprints and issues a Completion Certificate (CC). Following CC, utility clearances—fire safety NOC, aviation clearance, sewage treatment, and potable water connections—are audited to grant the Occupancy Certificate (OC).",
          "Without a valid OC, resale buyers often face home loan rejections from major banks, and municipalities retain statutory powers to levy penalties or restrict permanent water connections.",
        ],
        stat: { value: "100% OC", label: "Required for standard Tier-1 bank resale mortgage approval" },
      },
    ],
    tags: ["Occupancy Certificate", "Legal Basics", "Handover", "Safety"],
    viewsCount: 12640,
    helpfulCount: 441,
    featured: false,
  },
  {
    id: "ins-08",
    slug: "green-building-certifications-igbc-griha-edge-explained",
    title: "Green Building Ratings Explained: How IGBC, GRIHA & EDGE Lower Monthly Living Costs",
    subtitle: "Beyond marketing labels—measurable water recycling, solar common-area power, and thermal facade performance.",
    summary: "Decode India's leading green building standards and learn how passive cooling, rainwater harvesting, and smart metering translate into lower maintenance bills.",
    category: "Industry Updates",
    contentType: "News Brief",
    status: "published",
    publishedAt: "Dec 05, 2026",
    readTime: "5 min read",
    difficulty: "Beginner",
    authorName: "Arjun Kapoor",
    authorRole: "Editorial Lead · Realty Vids",
    authorAvatar: AVATARS.arjunKapoor,
    authorVerified: true,
    coverImage: IMAGES.discover10,
    coverCaption: "High-performance double glazing, shaded overhangs, and rainwater recharge wells cut annual society operating costs.",
    gallery: [
      { url: IMAGES.discover11, caption: "Rooftop solar arrays now offset up to 40% of common-area lighting and elevator loads." },
    ],
    videoSrc: VIDEOS.opportunitiesBanner,
    videoPoster: IMAGES.discover10,
    videoDuration: "04:12",
    videoTitle: "Inside Certified Green Societies: Real Energy & Water Savings",
    keyTakeaways: [
      "IGBC Gold/Platinum and GRIHA ratings audit actual energy efficiency, water recycling, and indoor ventilation.",
      "Double-glazed low-E facade glass can cut summer HVAC electricity consumption by 18%–25%.",
      "Zero-discharge STPs and rainwater recharge pits protect societies from summer tanker dependency.",
    ],
    sections: [
      {
        id: "sec-standards",
        heading: "Distinguishing Pre-Certification From Final Audit Ratings",
        paragraphs: [
          "Many new developments advertise 'IGBC Pre-Certified Gold' during launch. While encouraging, buyers should ask during handover whether the final post-construction certification audit has been completed.",
          "Tangible operational features—solar rooftop net metering for common corridors, EV-ready parking conduits, dual plumbing for recycled flushing water, and low-VOC interior paints—deliver measurable savings every month.",
        ],
        stat: { value: "18% – 25%", label: "Average cooling energy reduction with low-E glazing & passive shading" },
      },
    ],
    tags: ["Sustainability", "Green Buildings", "IGBC", "Energy Efficiency"],
    viewsCount: 8930,
    helpfulCount: 276,
    featured: false,
  },
  {
    id: "ins-9",
    slug: "stamp-duty-and-registration-rebates-across-indian-metros",
    title: "Stamp Duty & Registration Rebates Across Major Indian Metros: 2026 Buyer Guide",
    subtitle: "How state-level concessions for women buyers, affordable housing brackets, and green buildings reduce upfront closing costs.",
    summary: "Compare stamp duty slabs, women-owner concessions, ready-reckoner valuation rules, and metro cess charges across Maharashtra, Karnataka, Telangana, and NCR.",
    category: "Learn",
    contentType: "Policy & Tax",
    status: "published",
    publishedAt: "1 week ago",
    readTime: "6 min read",
    difficulty: "Beginner",
    authorName: "Rhea Mehta",
    authorRole: "Chief Editorial Analyst · Realty Vids",
    authorAvatar: AVATARS.rheaMehta,
    authorVerified: true,
    coverImage: IMAGES.discover11,
    coverCaption: "Closing-cost breakdown comparing state stamp duty slabs and registration caps.",
    gallery: [
      { url: IMAGES.discover11, caption: "Statewise stamp duty comparison for primary residential registries" },
      { url: IMAGES.discover02, caption: "Document checklist required at the Sub-Registrar office" },
    ],
    videoSrc: VIDEOS.insightsBanner,
    videoPoster: IMAGES.discover11,
    videoDuration: "0:39",
    videoFormat: "portrait",
    videoTitle: "Stamp Duty & Rebates Short Explainer",
    keyTakeaways: [
      "Stamp duty is calculated on the higher of agreement value or government circle / ready-reckoner rate.",
      "Joint or sole female ownership reduces stamp duty by 1%–2% in several Indian states.",
      "Registration charges are often capped or fixed at 1% separately from stamp duty.",
    ],
    sections: [
      {
        id: "sec-slabs",
        heading: "Understanding Ready-Reckoner vs. Agreement Value",
        paragraphs: [
          "Even if you negotiate a below-market transaction value, sub-registrar offices levy stamp duty on the government-notified ready-reckoner or circle rate whenever it exceeds your agreement price.",
          "Budgeting an additional 6% to 8% beyond base property value protects buyers from last-minute liquidity crunches during execution.",
        ],
        stat: { value: "1% – 2%", label: "Typical women-buyer stamp duty rebate in eligible states" },
      },
    ],
    tags: ["Stamp Duty", "Registration", "Closing Costs", "Home Buying"],
    viewsCount: 11240,
    helpfulCount: 342,
    featured: false,
  },
  {
    id: "ins-10",
    slug: "structural-audit-and-mivan-construction-quality-explained",
    title: "Mivan Aluminium Formwork vs. Conventional RCC: What Homebuyers Should Inspect",
    subtitle: "A site-engineering explainer covering monolithic concrete strength, seepage prevention, and acoustic behavior in high-rises.",
    summary: "Learn how monolithic aluminium formwork affects wall strength, ceiling finish, seepage risk, and interior renovation flexibility before booking a high-rise flat.",
    category: "Expert Advice",
    contentType: "Video Lesson",
    status: "published",
    publishedAt: "2 weeks ago",
    readTime: "7 min read",
    difficulty: "Intermediate",
    authorName: "Vikram Sethi",
    authorRole: "Principal Architect & Design Critic",
    authorAvatar: AVATARS.vikramSethi,
    authorVerified: true,
    coverImage: IMAGES.discover12,
    coverCaption: "Monolithic shear-wall tower construction using precision aluminium formwork.",
    gallery: [
      { url: IMAGES.discover12, caption: "Monolithic concrete pour eliminating masonry joints" },
      { url: IMAGES.discover06, caption: "Inspecting waterproofing layers on wet-area sunken slabs" },
    ],
    videoSrc: VIDEOS.discoverPrimary,
    videoPoster: IMAGES.discover12,
    videoDuration: "06:42",
    videoTitle: "Inside Mivan Formwork: Pros, Cons & Handover Checks",
    keyTakeaways: [
      "Monolithic RCC shear walls improve seismic resistance and eliminate brick-mortar plaster cracks.",
      "Because every wall is load-bearing concrete, buyers cannot knock down internal partitions after handover.",
      "Thermal-imaging and hose tests around window sills remain essential during pre-handover snagging.",
    ],
    sections: [
      {
        id: "sec-mivan",
        heading: "Why High-Rise Builders Prefer Aluminium Formwork",
        paragraphs: [
          "Mivan technology casts slabs and walls simultaneously in a single pour, delivering smoother surfaces, tighter tolerances, and significantly faster floor-cycle timelines.",
          "Before taking possession, inspect electrical conduit chases, window perimeter sealants, and bathroom slope drainage thoroughly.",
        ],
        pullQuote: "Mivan reduces external seepage joints dramatically, but interior alterations must be finalized before concrete is poured.",
      },
    ],
    tags: ["Construction Quality", "Mivan", "Snagging", "Engineering"],
    viewsCount: 13890,
    helpfulCount: 418,
    featured: false,
  },
  {
    id: "ins-11",
    slug: "grade-a-office-leasing-and-gcc-expansion-corridors-2026",
    title: "Global Capability Centers Drive Record Grade-A Office Absorption Across Six Cities",
    subtitle: "How enterprise tech and BFSI campus expansions are reshaping residential demand along outer ring corridors.",
    summary: "Data-driven briefing on how multi-million sq ft GCC office leases in Bengaluru, Hyderabad, Pune, and NCR translate into sustained housing absorption.",
    category: "Market Updates",
    contentType: "Market Report",
    status: "published",
    publishedAt: "2 weeks ago",
    readTime: "6 min read",
    difficulty: "Deep Dive",
    authorName: "Mira Shah",
    authorRole: "Senior Real Estate Economist",
    authorAvatar: AVATARS.miraShah,
    authorVerified: true,
    coverImage: IMAGES.discover13,
    coverCaption: "Grade-A commercial business park anchoring surrounding residential catchments.",
    gallery: [
      { url: IMAGES.discover13, caption: "Institutional office parks driving mid-to-premium housing demand" },
      { url: IMAGES.city, caption: "Transit-linked commercial spines across Tier-1 metros" },
    ],
    videoSrc: VIDEOS.preview,
    videoPoster: IMAGES.discover13,
    videoDuration: "05:50",
    videoTitle: "GCC Leasing Wave & Residential Spillover Explained",
    keyTakeaways: [
      "Global Capability Centers now account for over 42% of fresh Grade-A office absorption across top cities.",
      "Residential micro-markets within a 20-minute commute of active business parks show lower rental vacancy.",
      "Tracking confirmed occupancy certificates in office parks beats speculative land announcements.",
    ],
    sections: [
      {
        id: "sec-gcc",
        heading: "Connecting Office Employment Nodes to Housing Stability",
        paragraphs: [
          "Commercial leasing velocity serves as a leading indicator for end-user residential demand 12 to 24 months ahead of residential handovers.",
          "Corridors backed by diversified employers across healthcare, fintech, engineering R&D, and enterprise SaaS weather single-sector slowdowns far better.",
        ],
        stat: { value: "42%+", label: "Share of net Grade-A office leasing led by GCC campuses" },
      },
    ],
    tags: ["Commercial Real Estate", "GCC", "Market Report", "Employment Hubs"],
    viewsCount: 10540,
    helpfulCount: 298,
    featured: false,
  },
  {
    id: "ins-12",
    slug: "plotted-development-due-diligence-hmda-dtcp-na-conversion",
    title: "Plotted Development Legal Checklist: NA Conversion, Layout Sanction & Encumbrance",
    subtitle: "Step-by-step verification process for buying residential open plots safely without title disputes.",
    summary: "Essential verification sequence covering 30-year encumbrance certificates, non-agricultural land conversion, final layout release, and boundary demarcation.",
    category: "Learn",
    contentType: "Legal Explainer",
    status: "published",
    publishedAt: "3 weeks ago",
    readTime: "8 min read",
    difficulty: "Intermediate",
    authorName: "Rhea Mehta",
    authorRole: "Chief Editorial Analyst · Realty Vids",
    authorAvatar: AVATARS.rheaMehta,
    authorVerified: true,
    coverImage: IMAGES.aerial,
    coverCaption: "Sanctioned residential plotted community with blacktop internal roads and civic parks.",
    gallery: [
      { url: IMAGES.aerial, caption: "Aerial layout verifying road widths and open civic greens" },
      { url: IMAGES.discover05, caption: "Demarcated corner plot boundaries and utility trenches" },
    ],
    videoSrc: VIDEOS.discoverSecondary,
    videoPoster: IMAGES.aerial,
    videoDuration: "07:05",
    videoTitle: "7 Legal Documents to Verify Before Buying a Plot",
    keyTakeaways: [
      "Always verify both Non-Agricultural (NA) conversion order and final sanctioned layout approval.",
      "Check the 30-year Encumbrance Certificate (EC) and confirm no mortgaged plots are being sold.",
      "Physical survey demarcation must match the approved LP / RERA layout plan exactly.",
    ],
    sections: [
      {
        id: "sec-plot-title",
        heading: "Verifying Mother Deed Chain & Mortgage Release",
        paragraphs: [
          "Planning authorities frequently require developers to mortgage 10% to 15% of plots until internal roads, stormwater drains, and street lighting are completed.",
          "Ensure your chosen plot number is outside the mortgaged schedule or carries a formal mortgage release deed from the development authority.",
        ],
      },
    ],
    tags: ["Plots", "Legal Guide", "Title Search", "HMDA"],
    viewsCount: 16210,
    helpfulCount: 512,
    featured: false,
  },
  {
    id: "ins-13",
    slug: "home-loan-floating-rate-reset-and-prepayment-math",
    title: "Home Loan Prepayment Math: How One Extra EMI a Year Cuts Years Off Your Tenure",
    subtitle: "Understanding repo-linked lending rates, amortization front-loading, and optimal prepayment timing.",
    summary: "See how repo-rate resets affect floating home loans and why early partial prepayments slash total interest outlay far more effectively than late lump sums.",
    category: "Expert Talks",
    contentType: "Learning Guide",
    status: "published",
    publishedAt: "3 weeks ago",
    readTime: "6 min read",
    difficulty: "Beginner",
    authorName: "Mira Shah",
    authorRole: "Senior Real Estate Economist",
    authorAvatar: AVATARS.miraShah,
    authorVerified: true,
    coverImage: IMAGES.lounge,
    coverCaption: "Structuring floating-rate home loan EMIs and annual prepayment milestones.",
    gallery: [
      { url: IMAGES.lounge, caption: "Comparing tenure reduction vs. EMI reduction on partial prepayments" },
      { url: IMAGES.interior, caption: "Long-term ownership cost modeling for 15-to-20 year loans" },
    ],
    videoSrc: VIDEOS.feedBanner,
    videoPoster: IMAGES.lounge,
    videoDuration: "06:08",
    videoTitle: "Home Loan Prepayment Strategy & Rate Reset Rules",
    keyTakeaways: [
      "In the first 7 years of a 20-year mortgage, over 70% of each EMI goes toward interest rather than principal.",
      "Adding just one extra EMI per year directly toward principal can shave 3.5 to 4 years off a 20-year tenure.",
      "Floating-rate individual home loans carry zero prepayment penalty under RBI guidelines.",
    ],
    sections: [
      {
        id: "sec-amortization",
        heading: "Tenure Reduction vs. EMI Reduction",
        paragraphs: [
          "Whenever you make a partial prepayment, instructing your lender to keep the monthly EMI constant while shortening the remaining tenure produces the maximum interest savings.",
          "Also review your spread above the external benchmark (EBLR) annually to ensure existing borrowers receive rate parity with new sanction rates.",
        ],
        stat: { value: "3.8 yrs", label: "Average tenure saved by prepaying one extra EMI annually" },
      },
    ],
    tags: ["Home Loans", "Finance", "EMI", "RBI"],
    viewsCount: 18450,
    helpfulCount: 620,
    featured: false,
  },
  {
    id: "ins-14",
    slug: "transit-oriented-development-fsi-rules-and-skyline-evolution",
    title: "Transit-Oriented Development (TOD) Zones: How Higher FSI Shapes Urban Neighborhoods",
    subtitle: "Decoding walkable station-area zoning, mixed-use podiums, and parking norms around new metro corridors.",
    summary: "An architectural and policy overview of Transit-Oriented Development zones, explaining how elevated FSI within 500m of metro hubs transforms live-work neighborhoods.",
    category: "Locality Insights",
    contentType: "News Brief",
    status: "published",
    publishedAt: "1 month ago",
    readTime: "5 min read",
    difficulty: "Intermediate",
    authorName: "Vikram Sethi",
    authorRole: "Principal Architect & Design Critic",
    authorAvatar: AVATARS.vikramSethi,
    authorVerified: true,
    coverImage: IMAGES.skyline,
    coverCaption: "High-density mixed-use skyline emerging along transit-oriented metro corridors.",
    gallery: [
      { url: IMAGES.skyline, caption: "Vertical mixed-use clusters around rapid transit stations" },
      { url: IMAGES.tower, caption: "Pedestrian podiums integrating retail, offices, and residences" },
    ],
    videoSrc: VIDEOS.opportunitiesBanner,
    videoPoster: IMAGES.skyline,
    videoDuration: "0:46",
    videoFormat: "portrait",
    videoTitle: "TOD Zoning Short: Metro Corridors & Livability",
    keyTakeaways: [
      "TOD policies grant higher Floor Space Index (FSI) within a 500-meter walking radius of mass transit stations.",
      "Well-executed TOD zones blend ground-level retail, shaded footpaths, offices, and mid-to-high-rise housing.",
      "Buyers should evaluate street-level pedestrian design and open green setbacks alongside density.",
    ],
    sections: [
      {
        id: "sec-tod",
        heading: "Balancing Higher Density With Civic Infrastructure",
        paragraphs: [
          "Higher permissible FSI unlocks compact, walkable neighborhoods that lower household commute times and car dependence when paired with upgraded water, power, and footpath capacity.",
          "Projects that dedicate generous ground-plane open plazas while tying seamlessly into station skywalks hold enduring appeal for both tenants and owners.",
        ],
      },
    ],
    tags: ["TOD", "Urban Planning", "Metro", "FSI"],
    viewsCount: 9720,
    helpfulCount: 305,
    featured: false,
  },
];

const INSIGHTS_STORAGE_KEY = "rv_insights_articles_v2";

function hydrateInsightsWithDefaults(items: InsightArticle[]): InsightArticle[] {
  const byId = new Map(INITIAL_INSIGHTS.map((item) => [item.id, item]));
  return items.map((item) => {
    const seed = byId.get(item.id);
    if (!seed) return item;
    return {
      ...item,
      videoFormat: item.videoFormat ?? seed.videoFormat,
      videoDuration: seed.videoFormat === "portrait" ? seed.videoDuration : item.videoDuration,
    };
  });
}

function loadInitialInsights(): InsightArticle[] {
  if (typeof window === "undefined") return [...INITIAL_INSIGHTS];
  try {
    const raw = window.localStorage.getItem(INSIGHTS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return hydrateInsightsWithDefaults(parsed as InsightArticle[]);
      }
    }
    const legacyRaw = window.localStorage.getItem("rv_insights_articles_v1");
    if (legacyRaw) {
      const legacyParsed = JSON.parse(legacyRaw);
      if (Array.isArray(legacyParsed) && legacyParsed.length > 0) {
        const existingIds = new Set(
          (legacyParsed as InsightArticle[]).map((item) => item.id),
        );
        const merged = [
          ...(legacyParsed as InsightArticle[]),
          ...INITIAL_INSIGHTS.filter((item) => !existingIds.has(item.id)),
        ];
        return hydrateInsightsWithDefaults(merged);
      }
    }
    return [...INITIAL_INSIGHTS];
  } catch {
    return [...INITIAL_INSIGHTS];
  }
}

let insightsSnapshot: InsightArticle[] = loadInitialInsights();
const listeners = new Set<() => void>();

function persistAndEmit(next: InsightArticle[]) {
  insightsSnapshot = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(INSIGHTS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      return;
    }
  }
  listeners.forEach((fn) => fn());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): readonly InsightArticle[] {
  return insightsSnapshot;
}

export function useInsightsStore(): readonly InsightArticle[] {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export function getInsightBySlug(slug?: string): InsightArticle | null {
  if (!slug) return insightsSnapshot[0] ?? null;
  return (
    insightsSnapshot.find((item) => item.slug === slug || item.id === slug) ??
    insightsSnapshot[0] ??
    null
  );
}

export function saveInsightArticle(article: InsightArticle) {
  const exists = insightsSnapshot.some((item) => item.id === article.id);
  const normalized: InsightArticle = {
    ...article,
    slug: article.slug.trim() || slugifyInsight(article.title),
  };
  const next = exists
    ? insightsSnapshot.map((item) => (item.id === normalized.id ? normalized : item))
    : [normalized, ...insightsSnapshot];
  persistAndEmit(next);
  return normalized;
}

export function deleteInsightArticle(id: string) {
  const next = insightsSnapshot.filter((item) => item.id !== id);
  persistAndEmit(next);
}

export function toggleInsightStatus(id: string) {
  const next = insightsSnapshot.map((item) =>
    item.id === id
      ? {
          ...item,
          status: (item.status === "published" ? "draft" : "published") as InsightStatus,
        }
      : item,
  );
  persistAndEmit(next);
}

export function toggleInsightFeatured(id: string) {
  const next = insightsSnapshot.map((item) =>
    item.id === id ? { ...item, featured: !item.featured } : item,
  );
  persistAndEmit(next);
}

export function incrementInsightHelpful(id: string) {
  const next = insightsSnapshot.map((item) =>
    item.id === id ? { ...item, helpfulCount: item.helpfulCount + 1 } : item,
  );
  persistAndEmit(next);
}

export function attachVideoToInsight(
  insightId: string,
  payload: {
    videoSrc: string;
    videoPoster: string;
    videoDuration: string;
    videoTitle: string;
    updateCover?: boolean;
  },
): InsightArticle | null {
  let updated: InsightArticle | null = null;
  const next = insightsSnapshot.map((item) => {
    if (item.id !== insightId) return item;
    updated = {
      ...item,
      videoSrc: payload.videoSrc,
      videoPoster: payload.videoPoster,
      videoDuration: payload.videoDuration,
      videoTitle: payload.videoTitle,
      coverImage: payload.updateCover ? payload.videoPoster : item.coverImage,
    };
    return updated;
  });
  if (updated) {
    persistAndEmit(next);
  }
  return updated;
}

export function createEmptyInsightDraft(): InsightArticle {
  const now = new Date();
  const dateLabel = now.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
  return {
    id: `ins-${Date.now()}`,
    slug: "",
    title: "",
    subtitle: "",
    summary: "",
    category: "Learn",
    contentType: "Learning Guide",
    status: "published",
    publishedAt: dateLabel,
    readTime: "5 min read",
    difficulty: "Beginner",
    authorName: "Arjun Kapoor",
    authorRole: "Editorial Lead · Realty Vids",
    authorAvatar: AVATARS.arjunKapoor,
    authorVerified: true,
    coverImage: "",
    coverCaption: "",
    gallery: [],
    videoSrc: "",
    videoPoster: "",
    videoDuration: "",
    videoTitle: "",
    keyTakeaways: [""],
    sections: [
      {
        id: `sec-${Date.now()}`,
        heading: "Key Analysis",
        paragraphs: [""],
      },
    ],
    tags: ["Real Estate Education"],
    viewsCount: 1,
    helpfulCount: 0,
    featured: false,
    breaking: false,
  };
}

export function resetInsightsCatalog() {
  persistAndEmit([...INITIAL_INSIGHTS]);
}
