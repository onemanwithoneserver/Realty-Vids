import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import type { SelectedVideo, VideoFormat, VideoKind } from "../../lib/types";
import {
  Icon,
  RV_EASE,
  shortenSearchLabel,
  type SectionSearchPreviewItem,
  type Tab3DIconId,
} from "../../components/common";
import type { LinkedInVideoPost } from "../01-feed/data";
import {
  OPPORTUNITY_CATEGORIES_META,
  type OpportunityCategoryId,
  type OpportunityDeal,
} from "../../lib/opportunities-store";

export const page = { path: "/opportunities", label: "Opportunities" } as const;

export type OpportunityMode = "all" | "high-yield";

export const OPPORTUNITY_MODES: readonly { id: OpportunityMode; label: string }[] = [
  { id: "all", label: "All Verified" },
  { id: "high-yield", label: "High Yield" },
] as const;

export interface OpportunityCategoryFilter {
  id: "All" | OpportunityCategoryId;
  label: string;
  icon: Tab3DIconId;
}

export const OPPORTUNITY_CATEGORY_FILTERS: readonly OpportunityCategoryFilter[] = [
  { id: "All", label: "All Deals", icon: "allProperties" },
  ...OPPORTUNITY_CATEGORIES_META.map((cat) => ({
    id: cat.id,
    label: cat.label,
    icon: cat.icon,
  })),
];

export function getOpportunityAdvisorName(deal: Pick<OpportunityDeal, "id">): string {
  const advisors = [
    "Rohan Kulkarni",
    "Meera Nair",
    "Aarav Sen",
    "Kavita Joshi",
    "Devansh Mehta",
    "Nisha Verma",
  ];
  const code = deal.id.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return advisors[code % advisors.length];
}

export function buildOpportunitySearchPreview(
  deals: readonly OpportunityDeal[],
  onSelect: (deal: OpportunityDeal) => void,
): SectionSearchPreviewItem[] {
  const seenUsers = new Set<string>();
  const userRows: SectionSearchPreviewItem[] = [];
  const propertyRows: SectionSearchPreviewItem[] = [];

  for (const deal of deals) {
    const userName = getOpportunityAdvisorName(deal);
    const propertyName = shortenSearchLabel(deal.title.split("·")[0]?.trim() || deal.title, 4);

    if (!seenUsers.has(userName) && userRows.length < 3) {
      seenUsers.add(userName);
      userRows.push({
        id: `user-${deal.id}`,
        kind: "user",
        sectionLabel: deal.developerOrDesk,
        title: userName,
        subtitle: `${propertyName} · ${deal.roiPotential}`,
        onSelect: () => onSelect(deal),
      });
    }

    if (propertyRows.length < 5) {
      propertyRows.push({
        id: deal.id,
        kind: "property",
        sectionLabel: deal.category,
        title: propertyName,
        subtitle: `${deal.developerOrDesk} · ${deal.offerValue} · ${deal.roiPotential}`,
        onSelect: () => onSelect(deal),
      });
    }
  }

  return [...propertyRows, ...userRows];
}

export function getOpportunityCategoryMeta(category: OpportunityCategoryId) {
  return (
    OPPORTUNITY_CATEGORIES_META.find((item) => item.id === category) ??
    OPPORTUNITY_CATEGORIES_META[0]
  );
}

export function interleaveOpportunityFormats<T extends OpportunityDeal>(items: readonly T[]): T[] {
  const shorts = items.filter((item) => item.videoFormat === "portrait");
  const longs = items.filter((item) => item.videoFormat !== "portrait");
  if (shorts.length === 0 || longs.length === 0) return [...items];

  const mixed: T[] = [];
  const maxLen = Math.max(shorts.length, longs.length);
  for (let i = 0; i < maxLen; i += 1) {
    if (i < longs.length) mixed.push(longs[i]);
    if (i < shorts.length) mixed.push(shorts[i]);
  }
  return mixed;
}

export function OpportunityMediaStage({
  src,
  isShort = false,
  children,
}: {
  src: string;
  isShort?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className="relative aspect-[16/9] bg-[#0c0f17] overflow-hidden">
      {isShort && (
        <>
          <img
            src={src}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover scale-110 blur-[12px] opacity-50 pointer-events-none"
          />
          <div className="absolute inset-0 bg-black/30 pointer-events-none" />
        </>
      )}

      {children}
    </div>
  );
}

export function opportunityToVideoPost(deal: OpportunityDeal): LinkedInVideoPost {
  return {
    id: deal.id,
    creator: deal.developerOrDesk,
    creatorInitials: deal.developerOrDesk
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word[0])
      .join("")
      .toUpperCase(),
    avatarTone: getOpportunityCategoryMeta(deal.category).accentColor,
    actionLabel: "",
    postedAgo: "",
    verified: false,
    topic: deal.category,
    title: deal.title,
    poster: deal.image,
    videoSrc: deal.videoSrc,
    duration: deal.duration,
    format: deal.videoFormat ?? "landscape",
    kind: "property",
    contextTitle: deal.location,
    contextMeta: deal.offerValue,
    views: "",
    likesCount: "",
  };
}

export function getOpportunityBulletPoints(
  deal: OpportunityDeal,
  limit?: number,
): string[] {
  const advisoryLines = deal.recommendationInsight
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);

  const candidates = [
    ...deal.highlights,
    ...advisoryLines,
    `${deal.growthIndicator} · ${deal.demandSignal}`,
    deal.reraId,
  ]
    .map((item) => item.trim())
    .filter(Boolean);

  const unique: string[] = [];
  for (const point of candidates) {
    if (!unique.some((existing) => existing.toLowerCase() === point.toLowerCase())) {
      unique.push(point);
    }
  }
  return typeof limit === "number" ? unique.slice(0, limit) : unique;
}

export function getOpportunityDialogBullets(deal: OpportunityDeal): string[] {
  const extraAdvisory = deal.recommendationInsight
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(1);

  const candidates = [...deal.highlights, ...extraAdvisory, deal.reraId]
    .map((item) => item.trim())
    .filter(Boolean);

  const unique: string[] = [];
  for (const point of candidates) {
    if (!unique.some((existing) => existing.toLowerCase() === point.toLowerCase())) {
      unique.push(point);
    }
  }
  return unique;
}

export function OpportunityDetailDialog({
  deal,
  isSaved,
  onToggleSave,
  onClose,
  onPlay,
  primaryLabel = "Play Video",
}: {
  deal: OpportunityDeal | null;
  isSaved: boolean;
  onToggleSave: () => void;
  onClose: () => void;
  onPlay: () => void;
  primaryLabel?: string;
}) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!deal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [deal, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {deal && (
        <m.div
          key="opp-detail-dialog-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={deal.title}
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
                <span
                  style={{ backgroundColor: getOpportunityCategoryMeta(deal.category).accentColor }}
                  className="px-2 py-0.5 rounded-[4px] text-[10px] font-bold tracking-wide text-white shrink-0"
                >
                  {deal.category}
                </span>
                <span className="text-[11.5px] font-medium text-[var(--text-tertiary)] truncate">
                  {deal.location}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close opportunity dialog"
                className="w-8 h-8 rounded-full bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[#c81e32] hover:border-[#c81e32]/40 grid place-items-center cursor-pointer shrink-0 transition rv-pressable"
              >
                <Icon name="close" size={14} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-5 flex flex-col gap-4">
              <div className="space-y-2">
                <h2 className="text-[18px] font-bold tracking-[-0.02em] text-[var(--text-primary)] leading-snug">
                  {deal.title}
                </h2>

                <div className="flex items-baseline gap-2.5 flex-wrap">
                  <strong className="text-[20px] font-bold text-[#c81e32] tabular">
                    {deal.offerValue}
                  </strong>
                  <span className="text-[12.5px] text-[var(--text-tertiary)] line-through tabular">
                    {deal.benchmarkValue}
                  </span>
                  <span className="px-2 py-0.5 rounded-[4px] bg-[#0d7a3e]/10 text-[#0d7a3e] dark:text-[#34d399] text-[10.5px] font-bold">
                    {deal.savingsOrEdge}
                  </span>
                </div>

                <p className="text-[13px] text-[var(--text-secondary)] leading-[1.55] pt-0.5">
                  {deal.recommendationInsight
                    .split(/\r?\n/)
                    .map((line) => line.trim())
                    .filter(Boolean)[0] ?? deal.recommendationInsight}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  {
                    label: "ROI",
                    value: deal.roiPotential,
                    tone: "text-[#0d7a3e] dark:text-[#34d399]",
                  },
                  {
                    label: "Growth",
                    value: deal.growthIndicator,
                    tone: "text-[var(--text-primary)]",
                  },
                  {
                    label: "Demand",
                    value: deal.demandSignal,
                    tone: "text-[var(--text-primary)]",
                  },
                  {
                    label: "Duration",
                    value: deal.duration,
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
                  {getOpportunityDialogBullets(deal).map((point) => (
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
                {deal.developerOrDesk}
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
                  onClick={onPlay}
                  className="btn-ios-primary !w-auto !min-h-[32px] h-8 px-3.5 rounded-[4px] text-[12px] font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  <span className="w-[18px] h-[18px] rounded-full bg-white/20 grid place-items-center shrink-0">
                    <Icon name="playTriangle" size={10} />
                  </span>
                  <span>{primaryLabel}</span>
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

export interface OpportunitiesProps {
  saved: Set<string>;
  toggle: (id: string) => void;
  onVideo: (kind: VideoKind, format?: VideoFormat, selected?: SelectedVideo) => void;
  onOpportunity: (propertyType?: string) => void;
  onEnquire: () => void;
  previewPaused: boolean;
}

export interface OpportunityGridProps extends OpportunitiesProps {
  onPlayDeal: (deals: readonly OpportunityDeal[], selectedId: string) => void;
  onMoreDeal: (deals: readonly OpportunityDeal[], deal: OpportunityDeal) => void;
}
