import { useEffect } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { IMAGES, VIDEOS } from "../../lib/assets";
import type { SelectedVideo, VideoFormat, VideoKind } from "../../lib/types";
import { Icon, RV_EASE, type Tab3DIconId } from "../../components/common";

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
  shortTitle: string;
}

export const DISCOVER_MARKETS: readonly DiscoverMarketTab[] = [
  { id: "primary", icon: "primaryMarket", title: "Primary Market", shortTitle: "Primary" },
  { id: "secondary", icon: "secondaryMarket", title: "Secondary Market", shortTitle: "Secondary" },
] as const;

export interface DiscoverCategoryCard {
  id: PropertyCategory;
  label: string;
  icon: Tab3DIconId;
  image: string;
  yoyGrowth: string;
  avgPrice: string;
  tagline: string;
  note: string;
}

export const DISCOVER_CATEGORIES: readonly DiscoverCategoryCard[] = [
  {
    id: "All Properties",
    label: "All Properties",
    icon: "allProperties",
    image: IMAGES.discover01,
    yoyGrowth: "+16.4%",
    avgPrice: "₹42K / sq ft",
    tagline: "Primary & Resale Video Index",
    note: "Verified walkthroughs across newly launched towers, coastal villas, plots, and ready homes.",
  },
  {
    id: "Flats",
    label: "Flats",
    icon: "flats",
    image: IMAGES.tower,
    yoyGrowth: "+14.8%",
    avgPrice: "₹51K / sq ft",
    tagline: "Seafront & Sky-Deck Residences",
    note: "RERA-verified high-rise apartments and ready-to-occupy residences across prime corridors.",
  },
  {
    id: "Villas",
    label: "Villas",
    icon: "villas",
    image: IMAGES.pool,
    yoyGrowth: "+22.1%",
    avgPrice: "₹28K / sq ft",
    tagline: "Gated Estates & Coastal Retreats",
    note: "Private-pool villas and low-density courtyard estates with strong capital appreciation.",
  },
  {
    id: "Open Plots",
    label: "Open Plots",
    icon: "openPlots",
    image: IMAGES.aerial,
    yoyGrowth: "+24.5%",
    avgPrice: "₹6.8K / sq ft",
    tagline: "Clear-Title NA Plotted Enclaves",
    note: "Serviced land parcels near expressways, airport corridors, and hillside communities.",
  },
  {
    id: "Commercial",
    label: "Commercial",
    icon: "commercial",
    image: IMAGES.lounge,
    yoyGrowth: "6.1% Yield",
    avgPrice: "₹36K / sq ft",
    tagline: "Grade-A Office & Retail Floors",
    note: "Institutional strata offices and leased corporate suites with steady rental escalation.",
  },
] as const;

export const DISCOVER_SUB_FILTERS: Record<MarketSegment, readonly string[]> = {
  primary: ["All", "New Launch", "Under Construction", "Pre-Launch", "Upcoming"],
  secondary: ["All", "Ready to Move", "Owner Direct", "Resale Villa & Plot", "Price Trend"],
};

export interface DiscoverHeroConfig {
  ribbon: string;
  location: string;
  facts: string;
  title: string;
  description: string;
  image: string;
  videoSrc: string;
  ctaLabel: string;
  kind: VideoKind;
}

export const DISCOVER_HERO: Record<MarketSegment, DiscoverHeroConfig> = {
  primary: {
    ribbon: "Primary Launch",
    location: "WORLI · FROM ₹6.8 CR",
    facts: "K RAHEJA CORP · 3 & 4 BHK · 06:24",
    title: "Aurelia. See life from here.",
    description:
      "Cinematic walkthrough of Worli's new seafront landmark covering sky decks, amenities and floor plates.",
    image: IMAGES.discover01,
    videoSrc: VIDEOS.discoverPrimary,
    ctaLabel: "Inspect Project",
    kind: "project",
  },
  secondary: {
    ribbon: "Verified Resale",
    location: "ALTAMOUNT RD · ₹9.4 CR",
    facts: "OWNER DIRECT · OC VERIFIED · 05:18",
    title: "Altamount. Ready to step in.",
    description:
      "Ready-to-occupy 24th-floor residence with verified ownership history, OC compliance and 3Y value trends.",
    image: IMAGES.interior,
    videoSrc: VIDEOS.discoverSecondary,
    ctaLabel: "Inspect Home",
    kind: "property",
  },
};

export const DISCOVER_SPOTLIGHT = {
  primary: {
    badge: "AD",
    subtitle: "Oberoi Realty · Lower Parel",
    title: "The Terraces Pre-Launch Tower B",
    offer: "Floor-rise waiver up to level 28 · Pre-release EOI",
    price: "₹5.6 – 9.1 Cr",
    cta: "Enquire",
    image: IMAGES.city,
  },
  secondary: {
    badge: "AD",
    subtitle: "Owner Direct · Prabhadevi",
    title: "Sky-Deck 4 BHK Duplex · 38th Floor",
    offer: "Full OC · Zero GST · +14.7% value gain since handover",
    price: "₹14.8 Cr",
    cta: "Enquire",
    image: IMAGES.discover13,
  },
} as const;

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
  badge: string;
  verifiedLabel: string;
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
    location: "Worli Seaface",
    price: "₹6.8 Cr",
    config: "3 & 4 BHK · Dec 2028",
    possessionOrAge: "Possession Dec 2028",
    duration: "06:24",
    badge: "New Launch",
    verifiedLabel: "MahaRERA",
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
    price: "₹4.25 Cr",
    config: "4 BHK Villas · Dec 2027",
    possessionOrAge: "Possession Dec 2027",
    duration: "07:12",
    badge: "Under Construction",
    verifiedLabel: "RERA Escrow",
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
    location: "Lower Parel",
    price: "₹5.6 Cr",
    config: "3 & 4 BHK · Pre-Launch",
    possessionOrAge: "Pre-Launch · Q4 2029",
    duration: "05:08",
    badge: "Pre-Launch",
    verifiedLabel: "EOI Access",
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
    price: "₹1.85 Cr",
    config: "2,500–4,600 sq ft Plots",
    possessionOrAge: "Handover Q2 2027",
    duration: "04:46",
    badge: "Upcoming",
    verifiedLabel: "NA Clear",
    trendDelta: "+24.5% 3Y",
    image: IMAGES.aerial,
    videoSrc: VIDEOS.preview,
  },
  {
    id: "disc-p5",
    market: "primary",
    category: "Commercial",
    stage: "New Launch",
    title: "BKC One · Boutique Grade-A Suites",
    developerOrSource: "Godrej Properties",
    location: "BKC, Mumbai",
    price: "₹4.9 Cr",
    config: "1,180–3,050 sq ft Suites",
    possessionOrAge: "Possession Jun 2028",
    duration: "05:54",
    badge: "Builder Offer",
    verifiedLabel: "IGBC Platinum",
    trendDelta: "6.1% Yield",
    image: IMAGES.lounge,
    videoSrc: VIDEOS.insightsBanner,
  },
  {
    id: "disc-p6",
    market: "primary",
    category: "Flats",
    stage: "Under Construction",
    title: "Maison 77 · Boutique Bandra Homes",
    developerOrSource: "Maison Developers",
    location: "Pali Hill, Bandra",
    price: "₹8.2 Cr",
    config: "3 BHK · Mar 2027",
    possessionOrAge: "Possession Mar 2027",
    duration: "04:32",
    badge: "Boutique Tower",
    verifiedLabel: "MahaRERA",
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
    location: "Altamount Rd",
    price: "₹9.4 Cr",
    config: "3 BHK · 2,180 sq ft · 2019",
    possessionOrAge: "Ready · 2019 Build",
    duration: "05:18",
    badge: "Ready to Occupy",
    verifiedLabel: "OC Verified",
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
    location: "Chapel Rd, Bandra",
    price: "₹7.75 Cr",
    config: "3 BHK · Renovated 2024",
    possessionOrAge: "Ready · Renovated",
    duration: "04:40",
    badge: "Resale",
    verifiedLabel: "Society NOC",
    trendDelta: "+12.8% 2Y",
    image: IMAGES.discover07,
    videoSrc: VIDEOS.preview,
  },
  {
    id: "disc-s3",
    market: "secondary",
    category: "Villas",
    stage: "Resale Villa & Plot",
    title: "Private Coastal Villa · Alibaug",
    developerOrSource: "Owner Direct",
    location: "Sasawane, Alibaug",
    price: "₹12.2 Cr",
    config: "4 BHK Villa · 3,450 sq ft",
    possessionOrAge: "Ready · 2021 Build",
    duration: "06:48",
    badge: "Resale Villa",
    verifiedLabel: "Title Verified",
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
    config: "4,500 sq ft Corner Plot",
    possessionOrAge: "Immediate Registration",
    duration: "03:56",
    badge: "Resale Plot",
    verifiedLabel: "NA Clear",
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
    location: "Chakala, Andheri E",
    price: "₹3.6 Cr",
    config: "2,400 sq ft · Active Lease",
    possessionOrAge: "Tenanted · 2020 Build",
    duration: "04:15",
    badge: "Tenanted Resale",
    verifiedLabel: "Lease Checked",
    trendDelta: "5.8% Yield",
    image: IMAGES.skyline,
    videoSrc: VIDEOS.opportunitiesBanner,
  },
  {
    id: "disc-s6",
    market: "secondary",
    category: "Flats",
    stage: "Ready to Move",
    title: "Sky-Deck Duplex · Prabhadevi",
    developerOrSource: "Owner Direct",
    location: "Prabhadevi, Mumbai",
    price: "₹14.8 Cr",
    config: "4 BHK Duplex · 2,940 sq ft",
    possessionOrAge: "Ready · 2022 Handover",
    duration: "06:02",
    badge: "Ready Duplex",
    verifiedLabel: "Full OC",
    trendDelta: "+14.7% Since OC",
    image: IMAGES.discover13,
    videoSrc: VIDEOS.discoverSecondary,
  },
] as const;

export function getDiscoverBulletPoints(
  item: DiscoverPropertyVideo,
  limit?: number,
): string[] {
  const candidates = [
    item.config,
    item.possessionOrAge,
    `${item.developerOrSource} · ${item.verifiedLabel}`,
    `${item.stage} · ${item.category}`,
  ]
    .map((entry) => entry.trim())
    .filter(Boolean);

  const unique: string[] = [];
  for (const point of candidates) {
    if (!unique.some((existing) => existing.toLowerCase() === point.toLowerCase())) {
      unique.push(point);
    }
  }
  return typeof limit === "number" ? unique.slice(0, limit) : unique;
}

export function getDiscoverSummaryParagraph(item: DiscoverPropertyVideo): string {
  return `${item.developerOrSource} offers ${item.config} in ${item.location} (${item.possessionOrAge}), backed by ${item.verifiedLabel} verification with ${item.trendDelta} market performance.`;
}

export function DiscoverDetailDialog({
  item,
  isSaved,
  onToggleSave,
  onClose,
  onViewDetails,
}: {
  item: DiscoverPropertyVideo | null;
  isSaved: boolean;
  onToggleSave: () => void;
  onClose: () => void;
  onViewDetails: (item: DiscoverPropertyVideo) => void;
}) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [item, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {item && (
        <m.div
          key="discover-detail-dialog-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[150] bg-slate-950/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-5"
        >
          <m.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.92, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, scale: 0.94, y: 6 }}
            transition={{ duration: 0.22, ease: RV_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[460px] max-h-[88vh] flex flex-col bg-white dark:bg-[#141724] rounded-[8px] border border-[var(--border-subtle)] shadow-[0_28px_70px_rgba(15,23,42,0.42)] overflow-hidden"
          >
            <div className="px-4 sm:px-5 py-3 bg-[#f8fafc] dark:bg-white/[0.03] border-b border-[var(--border-subtle)] flex items-center justify-between gap-2.5 shrink-0">
              <div className="min-w-0 flex items-center gap-2 flex-wrap">
                <span className="px-2 py-0.5 rounded-[4px] bg-[#c81e32] text-[10px] font-bold tracking-wide text-white shrink-0">
                  {item.badge}
                </span>
                <span className="text-[11.5px] font-medium text-[var(--text-tertiary)] truncate">
                  {item.location}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close property dialog"
                className="w-8 h-8 rounded-full bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[#c81e32] hover:border-[#c81e32]/40 grid place-items-center cursor-pointer shrink-0 transition rv-pressable"
              >
                <Icon name="close" size={14} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-5 flex flex-col gap-4">
              <div className="space-y-2">
                <h2 className="text-[18px] font-bold tracking-[-0.02em] text-[var(--text-primary)] leading-snug">
                  {item.title}
                </h2>

                <div className="flex items-baseline gap-2.5 flex-wrap">
                  <strong className="text-[20px] font-bold text-[#c81e32] tabular">
                    {item.price}
                  </strong>
                  <span className="px-2 py-0.5 rounded-[4px] bg-[#0d7a3e]/10 text-[#0d7a3e] dark:text-[#34d399] text-[10.5px] font-bold">
                    {item.verifiedLabel}
                  </span>
                </div>

                <p className="text-[13px] text-[var(--text-secondary)] leading-[1.55] pt-0.5">
                  {getDiscoverSummaryParagraph(item)}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  {
                    label: "Trend",
                    value: item.trendDelta,
                    tone: "text-[#0d7a3e] dark:text-[#34d399]",
                  },
                  {
                    label: "Stage",
                    value: item.stage,
                    tone: "text-[var(--text-primary)]",
                  },
                  {
                    label: "Category",
                    value: item.category,
                    tone: "text-[var(--text-primary)]",
                  },
                  {
                    label: "Duration",
                    value: item.duration,
                    tone: "text-[var(--text-primary)]",
                  },
                ].map((metric) => (
                  <div
                    key={metric.label}
                    className="min-w-0 rounded-[4px] border border-[var(--border-subtle)] bg-white dark:bg-white/[0.02] overflow-hidden"
                  >
                    <span className="block px-2.5 py-1 bg-[#f8fafc] dark:bg-white/[0.04] border-b border-[var(--border-subtle)] text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                      {metric.label}
                    </span>
                    <strong
                      className={`block px-2.5 py-1.5 text-[12px] font-bold leading-snug tabular ${metric.tone}`}
                    >
                      {metric.value}
                    </strong>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <span className="block text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                  Key Highlights
                </span>
                <ul className="space-y-2">
                  {getDiscoverBulletPoints(item).map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-[13px] text-[var(--text-secondary)] leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#c81e32] shrink-0 mt-[8px]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="px-4 sm:px-5 py-3 bg-[#f8fafc] dark:bg-white/[0.02] border-t border-[var(--border-subtle)] flex items-center justify-between gap-3 shrink-0">
              <span className="text-[11px] font-medium text-[var(--text-tertiary)] truncate">
                {item.developerOrSource}
              </span>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={onToggleSave}
                  className={`h-8 px-3 rounded-[4px] border text-[12px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition rv-pressable ${
                    isSaved
                      ? "bg-[#c81e32]/10 border-[#c81e32]/35 text-[#c81e32]"
                      : "bg-white dark:bg-white/[0.06] border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--text-primary)]"
                  }`}
                >
                  <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={13} />
                  <span>{isSaved ? "Saved" : "Save"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onViewDetails(item)}
                  className="btn-ios-primary !w-auto !min-h-[32px] h-8 px-3.5 rounded-[4px] text-[12px] font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  <span>View Details</span>
                  <Icon name="arrow" size={14} />
                </button>
              </div>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

export interface DiscoverProps {
  saved: Set<string>;
  toggle: (id: string) => void;
  onVideo: (kind: VideoKind, format?: VideoFormat, selected?: SelectedVideo) => void;
  onProject: () => void;
  onProperty: () => void;
  onEnquire: () => void;
  previewPaused: boolean;
}

export interface DiscoverGridProps extends DiscoverProps {
  onMoreItem: (item: DiscoverPropertyVideo) => void;
}
