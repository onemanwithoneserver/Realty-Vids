import type { ReactNode } from "react";
import type { SelectedVideo, VideoFormat, VideoKind } from "../../lib/types";
import type { Tab3DIconId } from "../../components/common";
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
  alt,
  videoSrc,
  isShort = false,
  isPlaying = false,
  children,
}: {
  src: string;
  alt: string;
  videoSrc: string;
  isShort?: boolean;
  isPlaying?: boolean;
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

      {isPlaying ? (
        isShort ? (
          <div className="relative z-[1] w-full h-full flex items-center justify-center py-1.5">
            <video
              src={videoSrc}
              poster={src}
              autoPlay
              controls
              playsInline
              className="h-full aspect-[9/16] rounded-[4px] bg-black object-contain ring-1 ring-white/25"
            />
          </div>
        ) : (
          <video
            src={videoSrc}
            poster={src}
            autoPlay
            controls
            playsInline
            className="relative z-[1] w-full h-full object-cover"
          />
        )
      ) : (
        children
      )}
    </div>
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
