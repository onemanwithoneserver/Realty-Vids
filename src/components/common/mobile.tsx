import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import { useViewport } from "../../lib/viewport";
import type { VerticalVideoItem } from "../../lib/types";
import {
  formatRadiusKm,
  RV_EASE,
  RV_SPRING,
  RV_VIEWPORT,
  useHorizontalScrollArrows,
  useInfiniteVideoFeed,
  useVideoPreview,
  type FeaturedBannerProps,
  type ResultsToolbarProps,
  type SectionSearchPreviewItem,
  type VerticalFeedProps,
  type VideoCardProps,
} from "./data";
import {
  PlayOrb,
  SectionSearchResultsStack,
  SharedIcon,
  SmoothImage,
  type PageSkeletonVariant,
} from "./desktop";

export function MobilePageSkeleton({
  variant = "grid",
}: {
  variant?: PageSkeletonVariant;
}) {
  if (variant === "feed") {
    return (
      <div className="rv-page-mobile !py-0 !px-2 !pt-0 space-y-3" aria-busy="true" aria-label="Loading feed">
        <div className="py-2 flex items-center gap-2 overflow-hidden">
          {[56, 86, 76, 72].map((w) => (
            <div key={w} style={{ width: w }} className="h-[34px] rounded-full rv-skeleton shrink-0" />
          ))}
        </div>
        {[0, 1].map((idx) => (
          <div key={idx} className="ios-card p-3 space-y-2.5">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full rv-skeleton shrink-0" />
              <div className="flex-1 space-y-1.5">
                <div className="h-3 w-32 rv-skeleton" />
                <div className="h-2.5 w-20 rv-skeleton" />
              </div>
            </div>
            <div className="aspect-video w-full rounded-[4px] rv-skeleton" />
            <div className="flex items-center justify-between pt-0.5">
              <div className="h-6 w-24 rounded-full rv-skeleton" />
              <div className="h-6 w-16 rounded-full rv-skeleton" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (variant === "detail") {
    return (
      <div className="rv-page-mobile space-y-3.5" aria-busy="true" aria-label="Loading details">
        <div className="aspect-video w-full rounded-[4px] rv-skeleton" />
        <div className="ios-card p-3.5 space-y-2">
          <div className="h-4.5 w-3/4 rv-skeleton" />
          <div className="h-3 w-1/2 rv-skeleton" />
        </div>
        <div className="ios-card p-3.5 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full rv-skeleton shrink-0" />
          <div className="flex-1 space-y-1.5">
            <div className="h-3.5 w-32 rv-skeleton" />
            <div className="h-2.5 w-20 rv-skeleton" />
          </div>
          <div className="h-8 w-20 rounded-full rv-skeleton shrink-0" />
        </div>
        <MobileCardGridSkeleton count={2} />
      </div>
    );
  }

  if (variant === "profile") {
    return (
      <div className="rv-page-mobile space-y-3.5" aria-busy="true" aria-label="Loading profile">
        <div className="ios-card overflow-hidden">
          <div className="h-28 w-full rv-skeleton rounded-none" />
          <div className="px-4 pb-4 space-y-2.5">
            <div className="w-18 h-18 -mt-9 rounded-full rv-skeleton border-4 border-[var(--bg-elevated)]" />
            <div className="h-4.5 w-40 rv-skeleton" />
            <div className="h-3 w-56 rv-skeleton" />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[0, 1, 2].map((idx) => (
            <div key={idx} className="aspect-[9/16] rounded-[4px] rv-skeleton" />
          ))}
        </div>
      </div>
    );
  }

  if (variant === "list") {
    return (
      <div className="rv-page-mobile space-y-3" aria-busy="true" aria-label="Loading list">
        <div className="flex items-center justify-between gap-2">
          <div className="h-6 w-32 rv-skeleton" />
          <div className="h-8 w-24 rounded-full rv-skeleton" />
        </div>
        <div className="ios-card divide-y divide-[var(--border-subtle)] overflow-hidden">
          {[0, 1, 2, 3].map((idx) => (
            <div key={idx} className="p-3 flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full rv-skeleton shrink-0" />
              <div className="flex-1 space-y-1.5">
                <div className="h-3.5 w-2/3 rv-skeleton" />
                <div className="h-2.5 w-1/2 rv-skeleton" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="rv-page-mobile space-y-3.5" aria-busy="true" aria-label="Loading page">
      <div className="flex items-center gap-2 overflow-hidden">
        {[68, 92, 82, 76].map((w) => (
          <div key={w} style={{ width: w }} className="h-8 rounded-[4px] rv-skeleton shrink-0" />
        ))}
      </div>
      <div className="aspect-[16/10] w-full rounded-[4px] rv-skeleton" />
      <MobileCardGridSkeleton count={3} />
    </div>
  );
}

export function MobileCardGridSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-3.5" aria-busy="true" aria-label="Loading items">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="ios-card overflow-hidden">
          <div className="aspect-[16/10] rv-skeleton rounded-none" />
          <div className="p-3 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <div className="h-3.5 w-3/5 rv-skeleton" />
              <div className="h-3.5 w-14 rv-skeleton shrink-0" />
            </div>
            <div className="h-3 w-2/5 rv-skeleton" />
          </div>
          <div className="px-3 pb-2.5 pt-2 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)]">
            <div className="flex items-center gap-2">
              <div className="w-5.5 h-5.5 rounded-full rv-skeleton shrink-0" />
              <div className="h-2.5 w-20 rv-skeleton" />
            </div>
            <div className="h-6 w-14 rounded-full rv-skeleton shrink-0" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function MobileDiscoverHeroSkeleton({
  showTabsRow = true,
  cardCount = 3,
}: {
  showTabsRow?: boolean;
  cardCount?: number;
}) {
  return (
    <div className="space-y-3.5" aria-busy="true" aria-label="Loading listings">
      <div className="space-y-2.5">
        <div className="h-[186px] w-full rounded-[4px] rv-skeleton" />
        <div className="ios-card p-3 flex items-center gap-3">
          <div className="w-14 h-14 rounded-[4px] rv-skeleton shrink-0" />
          <div className="flex-1 min-w-0 space-y-1.5">
            <div className="h-3 w-20 rv-skeleton" />
            <div className="h-3.5 w-4/5 rv-skeleton" />
            <div className="flex items-center justify-between pt-0.5">
              <div className="h-3.5 w-16 rv-skeleton" />
              <div className="w-7 h-7 rounded-[4px] rv-skeleton" />
            </div>
          </div>
        </div>
      </div>

      {showTabsRow && (
        <div className="flex items-center gap-1.5 overflow-hidden py-0.5">
          {[74, 68, 72, 64, 78].map((w, i) => (
            <div key={i} style={{ width: w }} className="h-7.5 rounded-[4px] rv-skeleton shrink-0" />
          ))}
        </div>
      )}

      <MobileCardGridSkeleton count={cardCount} />
    </div>
  );
}

export function MobileInsightsHeroSkeleton({
  cardCount = 3,
}: {
  cardCount?: number;
}) {
  return (
    <div className="space-y-3.5" aria-busy="true" aria-label="Loading insights">
      <div className="ios-card overflow-hidden">
        <div className="aspect-[16/9] w-full rv-skeleton rounded-none" />
        <div className="p-3 space-y-2">
          <div className="h-3 w-32 rv-skeleton" />
          <div className="h-4.5 w-4/5 rv-skeleton" />
          <div className="h-3 w-full rv-skeleton" />
          <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-5.5 h-5.5 rounded-full rv-skeleton" />
              <div className="h-3 w-24 rv-skeleton" />
            </div>
            <div className="h-3.5 w-20 rv-skeleton" />
          </div>
        </div>
      </div>

      <div className="ios-card p-3.5 space-y-2.5">
        <div className="h-3.5 w-24 rv-skeleton" />
        <div className="h-4 w-4/5 rv-skeleton" />
        <div className="space-y-2">
          {[0, 1, 2].map((idx) => (
            <div key={idx} className="h-9 w-full rounded-[4px] rv-skeleton" />
          ))}
        </div>
      </div>

      <div className="flex items-center gap-1.5 overflow-hidden py-0.5">
        {[58, 76, 84, 72, 78].map((w, i) => (
          <div key={i} style={{ width: w }} className="h-7.5 rounded-[4px] rv-skeleton shrink-0" />
        ))}
      </div>

      <MobileCardGridSkeleton count={cardCount} />
    </div>
  );
}

export function HorizontalScrollRail({
  children,
  className = "",
  edgeBleed = true,
  snap = true,
  ariaLabel = "Scrollable items",
}: {
  children: ReactNode;
  className?: string;
  edgeBleed?: boolean;
  snap?: boolean;
  ariaLabel?: string;
}) {
  const { railRef, canScrollLeft, canScrollRight, scrollByStep } = useHorizontalScrollArrows();

  return (
    <div className="relative">
      <div
        ref={railRef}
        aria-label={ariaLabel}
        className={`${
          edgeBleed ? "-mx-5 px-5 scroll-px-5" : ""
        } flex gap-3.5 overflow-x-auto no-scrollbar ${
          snap ? "snap-x snap-mandatory" : ""
        } pt-1 pb-4 ${className}`}
      >
        {children}
      </div>

      <AnimatePresence>
        {canScrollLeft && (
          <m.button
            key="rail-left"
            type="button"
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -6 }}
            transition={{ duration: 0.16, ease: RV_EASE }}
            onClick={(e) => {
              e.stopPropagation();
              scrollByStep(-1);
            }}
            aria-label="Scroll left"
            className={`absolute ${
              edgeBleed ? "-left-5" : "left-0"
            } top-[calc(50%-8px)] -translate-y-1/2 z-20 w-7 h-9 rounded-r-full rounded-l-none ios-glass-heavy border border-l-0 border-[var(--border-strong)] text-[var(--text-primary)] shadow-lg grid place-items-center hover:w-8 active:scale-95 transition-all`}
          >
            <SharedIcon name="back" size={14} />
          </m.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {canScrollRight && (
          <m.button
            key="rail-right"
            type="button"
            initial={{ opacity: 0, x: 6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 6 }}
            transition={{ duration: 0.16, ease: RV_EASE }}
            onClick={(e) => {
              e.stopPropagation();
              scrollByStep(1);
            }}
            aria-label="Scroll right"
            className={`absolute ${
              edgeBleed ? "-right-5" : "right-0"
            } top-[calc(50%-8px)] -translate-y-1/2 z-20 w-7 h-9 rounded-l-full rounded-r-none ios-glass-heavy border border-r-0 border-[var(--border-strong)] text-[var(--text-primary)] shadow-lg grid place-items-center hover:w-8 active:scale-95 transition-all`}
          >
            <SharedIcon name="chevron" size={16} />
          </m.button>
        )}
      </AnimatePresence>
    </div>
  );
}

export function MobileDetailHeader(_props: { label: string; onBack: () => void }) {
  return null;
}

export function MobileFeaturedBanner(props: FeaturedBannerProps) {
  const {
    image,
    videoSrc,
    eyebrow,
    title,
    creator,
    category,
    duration,
    badge,
    verified,
    previewPaused,
    onWatch,
    onDetails,
    detailsLabel,
  } = props;
  const {
    containerRef,
    videoRef,
    shouldLoad,
    ready,
    failed,
    muted,
    setMuted,
    reducedMotion,
    onCanPlay,
    onError,
  } = useVideoPreview(videoSrc, previewPaused);

  return (
    <m.article
      ref={containerRef}
      onClick={onWatch}
      initial={reducedMotion ? false : { opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: RV_EASE }}
      className={`rv-hero-banner rv-hero-banner-mobile ${
        ready && !failed && !reducedMotion ? "is-video-ready" : ""
      }`}
    >
      <img className="rv-hero-media" src={image} alt="" />
      <video
        key={videoSrc}
        ref={videoRef}
        className="rv-hero-media rv-hero-video"
        autoPlay={!reducedMotion}
        muted={muted}
        loop
        playsInline
        preload="metadata"
        poster={image}
        onCanPlay={onCanPlay}
        onError={onError}
        aria-hidden="true"
      >
        {shouldLoad && <source src={videoSrc} type="video/webm" />}
      </video>
      <div className="rv-hero-scrim" />

      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-10">
        <span className="rv-badge-glass !py-1 !px-2.5 truncate max-w-[65%]">
          {verified ? "VERIFIED · " : ""}
          {badge ?? eyebrow}
        </span>
        <div className="flex items-center gap-1.5">
          <span className="rv-badge-glass !py-1 !px-2.5 tabular">{duration}</span>
          {ready && !failed && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setMuted((v) => !v);
              }}
              aria-label={muted ? "Unmute" : "Mute"}
              className="w-8 h-8 rounded-full bg-black/55 backdrop-blur-sm border border-white/25 grid place-items-center text-white"
            >
              <SharedIcon name={muted ? "mute" : "volume"} size={17} />
            </button>
          )}
        </div>
      </div>

      <div className="absolute bottom-3.5 left-3.5 right-3.5 z-10 p-3.5 rounded-[4px] bg-black/45 backdrop-blur-md border border-white/15">
        <span className="text-[10px] font-bold tracking-[0.12em] uppercase text-[#ffa3aa]">
          {eyebrow}
        </span>
        <h2 className="mt-1 font-bold text-[22px] leading-[1.08] tracking-[-0.025em] text-white line-clamp-3">
          {title.replace("\n", " ")}
        </h2>
        <p className="mt-1 text-[12px] text-white/90 truncate">
          <strong className="text-white font-medium">{creator}</strong> · {category}
        </p>
        <div className="grid grid-cols-2 gap-2 mt-3">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onWatch();
            }}
            className="btn-ios-primary !min-h-[42px] !px-3 !text-[13px]"
          >
            <SharedIcon name="play" size={19} />
            <span>Watch Now</span>
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDetails();
            }}
            className="btn-ios-glass !min-h-[42px] !px-3 !text-[13px]"
          >
            <span className="truncate">{detailsLabel}</span>
          </button>
        </div>
      </div>
    </m.article>
  );
}

export function MobileVideoCard({
  image,
  title,
  creator,
  context,
  duration,
  label,
  portrait = false,
  saved,
  saveId,
  toggle,
  onOpen,
}: VideoCardProps) {
  const isSaved = saved.has(saveId);
  const reduceMotion = useReducedMotion();
  return (
    <m.article
      onClick={onOpen}
      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
      transition={RV_SPRING}
      className={`ios-card overflow-hidden shrink-0 snap-start cursor-pointer ${
        portrait ? "w-[192px]" : "w-[276px]"
      }`}
    >
      <div
        className={`relative bg-black overflow-hidden ${
          portrait ? "aspect-[9/13.5]" : "aspect-[16/10]"
        }`}
      >
        <SmoothImage src={image} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/45" />
        <span className="rv-badge-glass absolute top-3 left-3 !py-1 !px-2.5">{label}</span>
        <m.button
          type="button"
          whileTap={reduceMotion ? undefined : { scale: 0.9 }}
          onClick={(e) => {
            e.stopPropagation();
            toggle(saveId);
          }}
          aria-label={isSaved ? "Unsave" : "Save"}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full grid place-items-center backdrop-blur-sm border transition-colors duration-150 ${
            isSaved
              ? "rv-save-fill border-white/40"
              : "bg-black/45 border-white/25 text-white hover:bg-black/70"
          }`}
        >
          <SharedIcon name={isSaved ? "bookmarkFilled" : "bookmark"} size={18} />
        </m.button>
        <div className="absolute inset-0 grid place-items-center pointer-events-none">
          <PlayOrb small />
        </div>
        <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded-[4px] bg-black/68 text-white text-[11px] font-medium tabular">
          {duration}
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-[14px] leading-snug text-[var(--text-primary)] line-clamp-2">
          {title}
        </h3>
        <p className="mt-1.5 text-[12px] text-[var(--text-secondary)] truncate">
          {creator} · {context}
        </p>
      </div>
    </m.article>
  );
}

function MobileVerticalCard({
  item,
  saved,
  toggle,
  onVideo,
  onDetails,
  onEnquire,
}: {
  item: VerticalVideoItem;
  saved: Set<string>;
  toggle: (id: string) => void;
  onVideo: VerticalFeedProps["onVideo"];
  onDetails?: () => void;
  onEnquire?: () => void;
}) {
  const { onShareFeedback } = useViewport();
  const [liked, setLiked] = useState(false);
  const reduceMotion = useReducedMotion();
  const saveId = `vertical-${item.id}`;
  const isSaved = saved.has(saveId);
  const initials = item.creator
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

  return (
    <m.article
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={RV_VIEWPORT}
      transition={{ duration: 0.28, ease: RV_EASE }}
      className="group ios-card overflow-hidden"
    >
      <button
        type="button"
        onClick={() =>
          onVideo(item.kind, item.format, {
            title: item.title,
            creator: item.creator,
            creatorMeta: item.creatorMeta,
            poster: item.poster,
            eyebrow: item.eyebrow,
          })
        }
        className={`relative w-full bg-black overflow-hidden block border-0 p-0 ${
          item.format === "portrait" ? "aspect-[4/4.6]" : "aspect-[16/10]"
        }`}
      >
        <SmoothImage src={item.poster} alt="" className="w-full h-full object-cover" />
        <span className="absolute inset-0 bg-black/45" />
        <span className="rv-badge-glass absolute top-3 left-3">{item.category}</span>
        <span className="rv-badge-glass absolute bottom-3 right-3 tabular">
          {item.eyebrow.split(" · ").at(-1)}
        </span>
        <span className="absolute inset-0 grid place-items-center">
          <PlayOrb />
        </span>
      </button>

      <div className="p-4">
        <div className="flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-full bg-[var(--accent)] text-[var(--accent)] font-bold text-[13px] grid place-items-center shrink-0 border border-[var(--accent-border)]">
              {initials}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1">
                <strong className="text-[13px] font-bold text-[var(--text-primary)] truncate">
                  {item.creator}
                </strong>
                {item.verified && (
                  <SharedIcon
                    name="verified"
                    size={16}
                    className="text-[var(--emerald)] shrink-0"
                  />
                )}
              </div>
              <span className="block text-[11px] font-medium text-[var(--text-tertiary)] truncate">
                {item.creatorMeta}
              </span>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded-[4px] rv-glass-tile text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)] shrink-0 tabular">
            {item.category}
          </span>
        </div>

        <h3 className="mt-3 font-bold text-[18px] leading-snug tracking-[-0.024em] text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
          {item.title}
        </h3>

        <div
          onClick={onDetails}
          className="mt-3 p-2.5 rounded-[4px] rv-glass-tile flex items-center justify-between gap-2 cursor-pointer"
        >
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-7 h-7 rounded-[4px] bg-[var(--bg-glass-heavy)] grid place-items-center text-[var(--accent)] shrink-0 shadow-2xs border border-[var(--border-subtle)]">
              <SharedIcon name={item.kind === "education" ? "play" : "pin"} size={16} />
            </div>
            <div className="min-w-0">
              <strong className="block text-[12px] font-bold text-[var(--text-primary)] truncate">
                {item.contextTitle}
              </strong>
              <span className="block text-[10px] text-[var(--text-tertiary)] truncate">
                {item.contextMeta}
              </span>
            </div>
          </div>
          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-[4px] bg-[var(--bg-glass-heavy)] border border-[var(--border-subtle)] text-[var(--text-secondary)] shrink-0">
            Overview
          </span>
        </div>

        <div className="flex items-center justify-between gap-2 mt-3.5 pt-3 border-t border-[var(--border-subtle)]">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setLiked((v) => !v)}
              className={`inline-flex items-center gap-1.5 h-8 px-2.5 rounded-full text-[12px] font-medium border transition rv-pressable tabular ${
                liked
                  ? "rv-pink-fill border-transparent text-white font-bold"
                  : "rv-glass-pill text-[var(--text-secondary)]"
              }`}
            >
              <SharedIcon name={liked ? "heartFilled" : "heart"} size={16} />
              <span>{liked ? "Liked" : item.engagement}</span>
            </button>
            <button
              type="button"
              onClick={() => onShareFeedback(`Shared "${item.title}"`)}
              aria-label="Share video"
              className="w-8 h-8 rounded-full rv-glass-pill text-[var(--text-secondary)] grid place-items-center rv-pressable"
            >
              <SharedIcon name="share" size={16} />
            </button>
            <button
              type="button"
              onClick={() => toggle(saveId)}
              aria-label={isSaved ? "Remove saved video" : "Save video"}
              className={`rv-save-pill w-8 h-8 rounded-full grid place-items-center transition rv-pressable ${
                isSaved ? "is-saved" : ""
              }`}
            >
              <SharedIcon name={isSaved ? "bookmarkFilled" : "bookmark"} size={16} />
            </button>
          </div>

          <div className="flex items-center gap-1.5 ml-auto">
            {onEnquire && item.kind !== "education" && (
              <button
                type="button"
                onClick={onEnquire}
                className="btn-ios-secondary !min-h-[34px] !px-3 !text-[12px] font-bold rounded-[4px]"
              >
                Enquire
              </button>
            )}
            {onDetails && (
              <button
                type="button"
                onClick={onDetails}
                className="h-[34px] px-3.5 rounded-[4px] rv-glass-tile group-hover:bg-[var(--accent)] group-hover:border-transparent text-[var(--text-primary)] group-hover:text-white group-hover:shadow-[var(--accent-glow)] text-[12px] font-bold inline-flex items-center gap-1.5 transition-all duration-200 shrink-0 cursor-pointer"
              >
                <span>View Details</span>
                <SharedIcon name="arrow" size={14} />
              </button>
            )}
          </div>
        </div>
      </div>
    </m.article>
  );
}

export function MobileVerticalFeed(props: VerticalFeedProps) {
  const {
    eyebrow,
    title,
    description,
    items,
    contextKey,
    saved,
    toggle,
    onVideo,
    onDetails,
    onEnquire,
  } = props;
  const { visibleItems, loading, sentinelRef, hasMore, total, loadMore } = useInfiniteVideoFeed(
    items,
    contextKey,
  );

  return (
    <section className="mt-7 pt-6 border-t border-[var(--border-subtle)]">
      <header className="mb-4">
        <span className="ios-eyebrow">{eyebrow}</span>
        <h2 className="ios-section-title text-[20px] mt-1">{title}</h2>
        <p className="mt-1.5 ios-meta leading-relaxed">{description}</p>
      </header>

      <div className="space-y-5">
        {visibleItems.map((item) => (
          <MobileVerticalCard
            key={item.id}
            item={item}
            saved={saved}
            toggle={toggle}
            onVideo={onVideo}
            onDetails={onDetails}
            onEnquire={onEnquire}
          />
        ))}

        {loading && (
          <div className="ios-card p-3.5 space-y-3" aria-label="Loading more videos">
            <div className="h-48 rv-skeleton" />
            <div className="h-5 w-3/4 rv-skeleton" />
            <div className="h-10 w-full rv-skeleton" />
          </div>
        )}

        {hasMore && !loading && (
          <button type="button" onClick={loadMore} className="btn-ios-secondary w-full">
            <span>Load more videos</span>
          </button>
        )}

        {!hasMore && !loading && (
          <div className="ios-card p-4 text-center">
            <strong className="block text-[14px] font-bold text-[var(--text-primary)]">
              You’re up to date
            </strong>
            <p className="mt-0.5 text-[12px] text-[var(--text-secondary)]">
              All {total} videos in this feed are loaded.
            </p>
          </div>
        )}

        <div ref={sentinelRef} data-loaded={visibleItems.length} data-total={total} />
      </div>
    </section>
  );
}

export function MobileResultsToolbar({ market, count, onBack, onFilters }: ResultsToolbarProps) {
  const { locationLabel, radiusKm } = useViewport();
  const [sort, setSort] = useState("Recommended");
  const formattedRadius = formatRadiusKm(radiusKm);

  return (
    <div className="mb-5">
      <MobileDetailHeader label={market} onBack={onBack} />
      <div className="ios-card p-4">
        <span className="ios-eyebrow">
          {locationLabel.toUpperCase()} · {formattedRadius.toUpperCase()}
        </span>
        <h1 className="ios-large-title text-[28px] mt-1">{market}</h1>
        <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
          {count} matched to your search
        </p>

      <div className="flex items-center gap-2 mt-3.5 overflow-x-auto no-scrollbar pb-0.5">
        <button
          type="button"
          onClick={onFilters}
          className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full rv-accent-fill text-white text-[12px] font-medium border-0 shrink-0"
        >
          <SharedIcon name="tune" size={17} />
          <span>Filters (2)</span>
        </button>
        <label className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full rv-glass-pill text-[12px] font-medium shrink-0">
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="bg-transparent border-0 focus:outline-none font-medium text-[var(--text-primary)]"
          >
            <option>Sort: Recommended</option>
            <option>Sort: Newest</option>
            <option>Price: Low to High</option>
          </select>
        </label>
        <span className="inline-flex items-center h-9 px-3 rounded-full rv-glass-pill text-[12px] font-medium shrink-0">
          3–4 BHK
        </span>
      </div>
      </div>
    </div>
  );
}

export function useMobileStickySearch() {
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const stickyBarRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isStuck, setIsStuck] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const syncStuck = () => {
      const sentinel = sentinelRef.current;
      const bar = stickyBarRef.current;
      if (!sentinel || !bar) return;
      const stickyTop = parseFloat(window.getComputedStyle(bar).top) || 0;
      const next = sentinel.getBoundingClientRect().top <= stickyTop + 2;
      setIsStuck((prev) => (prev === next ? prev : next));
    };

    syncStuck();
    const raf = window.requestAnimationFrame(syncStuck);
    window.addEventListener("scroll", syncStuck, { passive: true });
    window.addEventListener("resize", syncStuck, { passive: true });

    const observer =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(syncStuck) : null;
    if (observer && stickyBarRef.current) {
      observer.observe(stickyBarRef.current);
    }

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", syncStuck);
      window.removeEventListener("resize", syncStuck);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!searchOpen) return;
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 60);
    return () => window.clearTimeout(timer);
  }, [searchOpen]);

  return {
    sentinelRef,
    stickyBarRef,
    inputRef,
    isStuck,
    searchOpen,
    setSearchOpen,
    searchQuery,
    setSearchQuery,
  };
}

export function MobileSectionSearchTrigger({
  active,
  hasQuery,
  onClick,
  ariaLabel = "Search section",
  placeholder = "Search…",
  query = "",
  onClear,
  compact = false,
}: {
  active: boolean;
  hasQuery: boolean;
  onClick: () => void;
  ariaLabel?: string;
  placeholder?: string;
  query?: string;
  onClear?: () => void;
  compact?: boolean;
}) {
  if (compact) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={ariaLabel}
        aria-expanded={active}
        title="Search"
        className={`relative w-8 h-8 rounded-full grid place-items-center shrink-0 transition rv-pressable ${
          active
            ? "rv-accent-fill text-white border-0 shadow-[0_3px_10px_rgba(200,30,50,0.22)]"
            : "bg-white/65 dark:bg-[#161a29]/65 backdrop-blur-md border border-[var(--border-subtle)] hover:border-[#c81e32] text-[var(--text-primary)]"
        }`}
      >
        <SharedIcon name="search" size={14} />
        {hasQuery && !active && (
          <span
            aria-hidden="true"
            className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#c81e32] ring-2 ring-white dark:ring-[#141724]"
          />
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      aria-expanded={active}
      className={`w-full h-8.5 px-3 rounded-full backdrop-blur-md border flex items-center gap-1.5 text-left transition rv-pressable min-w-0 ${
        active || hasQuery
          ? "bg-white dark:bg-[#161a29] border-[#c81e32]/50 shadow-[0_4px_14px_rgba(200,30,50,0.1)]"
          : "bg-white/80 dark:bg-[#161a29]/80 border-[var(--border-subtle)] hover:border-[#c81e32]/45"
      }`}
    >
      <SharedIcon
        name="search"
        size={13}
        className={active || hasQuery ? "text-[#c81e32] shrink-0" : "text-[var(--text-tertiary)] shrink-0"}
      />
      <span
        className={`flex-1 min-w-0 truncate text-[12px] ${
          hasQuery
            ? "font-bold text-[var(--text-primary)]"
            : "font-medium text-[var(--text-tertiary)]"
        }`}
      >
        {hasQuery ? query.trim() : placeholder}
      </span>
      {hasQuery && onClear && (
        <span
          role="button"
          tabIndex={0}
          aria-label="Clear search"
          onClick={(e) => {
            e.stopPropagation();
            onClear();
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.stopPropagation();
              onClear();
            }
          }}
          className="w-4.5 h-4.5 rounded-full bg-[#c81e32]/12 text-[#c81e32] grid place-items-center shrink-0"
        >
          <SharedIcon name="close" size={10} />
        </span>
      )}
    </button>
  );
}

export function MobileStickyTabBar({
  children,
  ariaLabel,
  className = "-mx-3 px-3",
  role = "tablist",
  stickyBarRef,
  isStuck,
  showSearchControl = false,
  searchOpen = false,
  onToggleSearch,
  searchQuery = "",
  onChangeSearchQuery,
  searchPlaceholder = "Search…",
  previewItems = [],
  totalMatches,
  inputRef,
  trailing,
}: {
  children: ReactNode;
  ariaLabel?: string;
  className?: string;
  role?: "tablist" | "group" | "navigation";
  stickyBarRef?: RefObject<HTMLDivElement | null>;
  isStuck?: boolean;
  showSearchControl?: boolean;
  searchOpen?: boolean;
  onToggleSearch?: () => void;
  searchQuery?: string;
  onChangeSearchQuery?: (val: string) => void;
  searchPlaceholder?: string;
  previewItems?: readonly SectionSearchPreviewItem[];
  totalMatches?: number;
  inputRef?: RefObject<HTMLInputElement | null>;
  trailing?: ReactNode;
}) {
  const { railRef, canScrollLeft, canScrollRight, scrollByStep, centerElement } =
    useHorizontalScrollArrows(0.55, 130);
  const internalSentinelRef = useRef<HTMLDivElement | null>(null);
  const internalBarRef = useRef<HTMLDivElement | null>(null);
  const [internalStuck, setInternalStuck] = useState(false);
  const reduceMotion = useReducedMotion();
  const hasQuery = searchQuery.trim().length > 0;
  const usesExternalStuck = typeof isStuck === "boolean";
  const resolvedBarRef = stickyBarRef ?? internalBarRef;
  const resolvedStuck = usesExternalStuck ? isStuck : internalStuck;

  useEffect(() => {
    if (usesExternalStuck) return;
    const syncInternalStuck = () => {
      const sentinel = internalSentinelRef.current;
      const bar = internalBarRef.current;
      if (!sentinel || !bar) return;
      const stickyTop = parseFloat(window.getComputedStyle(bar).top) || 0;
      const next = sentinel.getBoundingClientRect().top <= stickyTop + 2;
      setInternalStuck((prev) => (prev === next ? prev : next));
    };

    syncInternalStuck();
    const raf = window.requestAnimationFrame(syncInternalStuck);
    window.addEventListener("scroll", syncInternalStuck, { passive: true });
    window.addEventListener("resize", syncInternalStuck, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", syncInternalStuck);
      window.removeEventListener("resize", syncInternalStuck);
    };
  }, [usesExternalStuck]);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    const centerActiveTab = () => {
      const selected = rail.querySelector<HTMLElement>('[aria-selected="true"]');
      if (selected) centerElement(selected);
    };

    const raf = window.requestAnimationFrame(centerActiveTab);
    const observer = new MutationObserver(centerActiveTab);
    observer.observe(rail, {
      attributes: true,
      attributeFilter: ["aria-selected"],
      subtree: true,
    });

    return () => {
      window.cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [centerElement, railRef]);

  useEffect(() => {
    if (!searchOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onToggleSearch?.();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onToggleSearch, searchOpen]);

  const floatingOverlay =
    typeof document !== "undefined" && onChangeSearchQuery
      ? createPortal(
          <AnimatePresence>
            {searchOpen && (
              <div
                role="dialog"
                aria-modal="true"
                aria-label={searchPlaceholder}
                className="fixed inset-0 z-[135] flex items-start justify-center px-3 pt-16 sm:pt-20"
              >
                <m.div
                  initial={reduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  onClick={onToggleSearch}
                  className="absolute inset-0 bg-black/30 dark:bg-black/55 backdrop-blur-md"
                />

                <m.div
                  initial={reduceMotion ? false : { opacity: 0, y: -8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: reduceMotion ? 0 : 0.16, ease: RV_EASE }}
                  className="relative z-10 w-full max-w-[404px] rounded-[4px] bg-white/96 dark:bg-[#161a29]/96 backdrop-blur-md border border-[var(--border-strong)] shadow-[var(--shadow-lg)] overflow-hidden"
                >
                  <div className="px-3.5 py-2.5 border-b border-[var(--border-subtle)] flex items-center gap-2.5">
                    <SharedIcon name="search" size={16} className="text-[#c81e32] shrink-0" />
                    <input
                      ref={inputRef}
                      type="text"
                      value={searchQuery}
                      onChange={(e) => onChangeSearchQuery(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          onToggleSearch?.();
                        }
                      }}
                      placeholder={searchPlaceholder}
                      aria-label={searchPlaceholder}
                      className="flex-1 min-w-0 bg-transparent border-0 focus:outline-none text-[13.5px] font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]"
                    />
                    {hasQuery && (
                      <button
                        type="button"
                        onClick={() => {
                          onChangeSearchQuery("");
                          inputRef?.current?.focus();
                        }}
                        aria-label="Clear search"
                        className="w-6 h-6 rounded-full bg-black/[0.06] dark:bg-white/[0.1] text-[var(--text-secondary)] grid place-items-center border-0 shrink-0 cursor-pointer"
                      >
                        <SharedIcon name="close" size={12} />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={onToggleSearch}
                      aria-label="Close search"
                      className="h-7 px-2.5 rounded-full bg-[#f8fafc] dark:bg-white/[0.08] border border-[var(--border-subtle)] text-[11px] font-bold text-[var(--text-secondary)] shrink-0 cursor-pointer"
                    >
                      Done
                    </button>
                  </div>

                  <SectionSearchResultsStack
                    query={searchQuery}
                    previewItems={previewItems}
                    totalMatches={totalMatches}
                    maxHeightClass="max-h-[54vh]"
                    onSelectItem={(item) => {
                      onToggleSearch?.();
                      item.onSelect();
                    }}
                    onDone={() => onToggleSearch?.()}
                  />
                </m.div>
              </div>
            )}
          </AnimatePresence>,
          document.body,
        )
      : null;

  return (
    <>
      {!usesExternalStuck && (
        <div
          ref={internalSentinelRef}
          className="h-px w-full pointer-events-none !my-0"
          aria-hidden="true"
        />
      )}

      <div
        ref={resolvedBarRef}
        className={`rv-mobile-sticky-tabs ${className} py-1.5 transition-[background-color,box-shadow,border-color] duration-200 ${
          resolvedStuck
            ? "bg-white/95 dark:bg-[#141724]/95 backdrop-blur-md border-b border-[var(--border-subtle)] shadow-[0_6px_20px_rgba(15,23,42,0.06)] dark:shadow-[0_8px_24px_rgba(0,0,0,0.42)]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="flex items-center gap-1.5 min-w-0">
          {canScrollLeft && (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                scrollByStep(-1);
              }}
              aria-label="Scroll tabs left"
              className="w-6 h-6 rounded-full inline-flex items-center justify-center shrink-0 bg-white/90 dark:bg-[#1b2030]/90 backdrop-blur-md border border-[var(--border-subtle)] hover:border-[#c81e32]/55 text-[var(--text-primary)] hover:text-[#c81e32] shadow-[0_2px_8px_rgba(15,23,42,0.08)] transition cursor-pointer rv-pressable"
            >
              <ChevronLeftRoundedIcon sx={{ fontSize: 15 }} />
            </button>
          )}

          <div
            ref={railRef}
            role={role === "tablist" ? "tablist" : role === "group" ? "group" : undefined}
            aria-label={ariaLabel}
            onClick={(e) => {
              const btn = (e.target as HTMLElement | null)?.closest<HTMLElement>(
                'button, [role="tab"]',
              );
              if (btn && railRef.current?.contains(btn)) {
                window.requestAnimationFrame(() => centerElement(btn));
              }
            }}
            className="flex-1 min-w-0 flex items-center gap-1.5 overflow-x-auto no-scrollbar scroll-smooth"
          >
            {children}
          </div>

          {canScrollRight && (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                scrollByStep(1);
              }}
              aria-label="Scroll tabs right"
              className="w-6 h-6 rounded-full inline-flex items-center justify-center shrink-0 bg-white/90 dark:bg-[#1b2030]/90 backdrop-blur-md border border-[var(--border-subtle)] hover:border-[#c81e32]/55 text-[var(--text-primary)] hover:text-[#c81e32] shadow-[0_2px_8px_rgba(15,23,42,0.08)] transition cursor-pointer rv-pressable"
            >
              <ChevronRightRoundedIcon sx={{ fontSize: 15 }} />
            </button>
          )}

          {trailing}

          <AnimatePresence initial={false}>
            {showSearchControl && resolvedStuck && onToggleSearch && (
              <m.div
                key="sticky-search-trigger"
                initial={{ opacity: 0, scale: 0.78, width: 0 }}
                animate={{ opacity: 1, scale: 1, width: "auto" }}
                exit={{ opacity: 0, scale: 0.78, width: 0 }}
                transition={{ duration: 0.18, ease: RV_EASE }}
                className="overflow-hidden shrink-0"
              >
                <MobileSectionSearchTrigger
                  compact
                  active={searchOpen}
                  hasQuery={hasQuery}
                  onClick={onToggleSearch}
                  ariaLabel={searchOpen ? "Hide search" : "Open search"}
                />
              </m.div>
            )}
          </AnimatePresence>
        </div>

        {hasQuery && !searchOpen && onChangeSearchQuery && (
          <div className="mt-1.5 flex items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleSearch}
              className="h-7 pl-2.5 pr-1.5 rounded-full bg-white/80 dark:bg-[#161a29]/80 backdrop-blur-md border border-[#c81e32]/35 text-[11.5px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 max-w-full cursor-pointer"
            >
              <SharedIcon name="search" size={12} className="text-[#c81e32] shrink-0" />
              <span className="truncate">{searchQuery.trim()}</span>
              <span
                role="button"
                tabIndex={0}
                aria-label="Clear active search"
                onClick={(e) => {
                  e.stopPropagation();
                  onChangeSearchQuery("");
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.stopPropagation();
                    onChangeSearchQuery("");
                  }
                }}
                className="w-4.5 h-4.5 rounded-full bg-[#c81e32]/12 text-[#c81e32] grid place-items-center shrink-0"
              >
                <SharedIcon name="close" size={10} />
              </span>
            </button>
          </div>
        )}
      </div>

      {floatingOverlay}
    </>
  );
}
