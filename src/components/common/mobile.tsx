import { useState, type ReactNode } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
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
  type VerticalFeedProps,
  type VideoCardProps,
} from "./data";
import { PlayOrb, SharedIcon, SmoothImage } from "./desktop";

export function MobilePageSkeleton() {
  return (
    <div className="rv-page-mobile space-y-4" aria-busy="true" aria-label="Loading page">
      <div className="ios-card p-4 space-y-3">
        <div className="h-3.5 w-24 rv-skeleton rounded-full" />
        <div className="h-7 w-3/4 rv-skeleton" />
        <div className="h-3.5 w-1/2 rv-skeleton" />
      </div>
      <div className="space-y-3.5">
        {[0, 1, 2].map((idx) => (
          <div key={idx} className="ios-card overflow-hidden">
            <div className="aspect-[16/10] rv-skeleton rounded-none border-0" />
            <div className="p-3.5 space-y-2">
              <div className="h-4 w-4/5 rv-skeleton" />
              <div className="h-3 w-1/2 rv-skeleton" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MobileCardGridSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-3.5" aria-busy="true" aria-label="Loading items">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="ios-card overflow-hidden">
          <div className="aspect-[16/10] rv-skeleton rounded-none border-0" />
          <div className="p-3.5 space-y-2">
            <div className="h-4 w-4/5 rv-skeleton" />
            <div className="h-3 w-1/2 rv-skeleton" />
          </div>
        </div>
      ))}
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
      initial={reducedMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, ease: RV_EASE }}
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
              className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-xl border border-white/25 grid place-items-center text-white"
            >
              <SharedIcon name={muted ? "mute" : "volume"} size={17} />
            </button>
          )}
        </div>
      </div>

      <div className="absolute bottom-3.5 left-3.5 right-3.5 z-10 p-3.5 rounded-[4px] bg-black/38 backdrop-blur-xl border border-white/18 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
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
          whileTap={reduceMotion ? undefined : { scale: 0.86 }}
          onClick={(e) => {
            e.stopPropagation();
            toggle(saveId);
          }}
          aria-label={isSaved ? "Unsave" : "Save"}
          className={`absolute top-3 right-3 w-10 h-10 rounded-full grid place-items-center backdrop-blur-xl border transition-all duration-200 ${
            isSaved
              ? "rv-save-fill border-white/60 shadow-[var(--save-glow)] scale-105"
              : "bg-black/45 border-white/30 text-white hover:bg-black/75"
          }`}
        >
          <SharedIcon name={isSaved ? "bookmarkFilled" : "bookmark"} size={19} />
        </m.button>
        <div className="absolute inset-0 grid place-items-center pointer-events-none">
          <PlayOrb small />
        </div>
        <span className="absolute bottom-3 right-3 px-2.5 py-0.5 rounded-full bg-black/55 border border-white/20 backdrop-blur-xl text-white text-[11px] font-medium tabular">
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
