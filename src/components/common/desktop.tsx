import { useState, type ReactNode } from "react";
import { m, useReducedMotion } from "framer-motion";
import { getThemeBrandAssets } from "../../lib/assets";
import { useViewport } from "../../lib/viewport";
import type { AppTheme, VerticalVideoItem } from "../../lib/types";
import {
  formatRadiusKm,
  ICON_MAP,
  RV_EASE,
  RV_SPRING,
  RV_VIEWPORT,
  useInfiniteVideoFeed,
  useVideoPreview,
  type FeaturedBannerProps,
  type IconName,
  type ResultsToolbarProps,
  type VerticalFeedProps,
  type VideoCardProps,
} from "./data";

export function GlassReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }
  return (
    <m.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={RV_VIEWPORT}
      transition={{ duration: 0.3, delay: Math.min(delay, 0.18), ease: RV_EASE }}
      className={className}
    >
      {children}
    </m.div>
  );
}

export function SmoothImage({
  src,
  alt = "",
  className = "",
  loading = "lazy",
}: {
  src: string;
  alt?: string;
  className?: string;
  loading?: "eager" | "lazy";
}) {
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      {!loaded && <span aria-hidden="true" className="absolute inset-0 rv-skeleton rounded-none border-0" />}
      <img
        src={src}
        alt={alt}
        loading={loading}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`${className} transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
      />
    </>
  );
}

export function DesktopPageSkeleton() {
  return (
    <div className="rv-page space-y-6" aria-busy="true" aria-label="Loading page">
      <div className="ios-card p-6 space-y-4">
        <div className="h-4 w-28 rv-skeleton rounded-full" />
        <div className="h-9 w-2/5 rv-skeleton" />
        <div className="h-4 w-3/5 rv-skeleton" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {[0, 1, 2, 3, 4, 5].map((idx) => (
          <div key={idx} className="ios-card overflow-hidden">
            <div className="aspect-[16/10] rv-skeleton rounded-none border-0" />
            <div className="p-4 space-y-2.5">
              <div className="h-4 w-4/5 rv-skeleton" />
              <div className="h-3.5 w-1/2 rv-skeleton" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DesktopCardGridSkeleton({
  count = 6,
  columns = "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
  portrait = false,
}: {
  count?: number;
  columns?: string;
  portrait?: boolean;
}) {
  return (
    <div className={`grid ${columns} gap-5`} aria-busy="true" aria-label="Loading items">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="ios-card overflow-hidden">
          <div
            className={`${
              portrait ? "aspect-[9/14]" : "aspect-[16/10]"
            } rv-skeleton rounded-none border-0`}
          />
          <div className="p-4 space-y-2.5">
            <div className="h-4 w-4/5 rv-skeleton" />
            <div className="h-3.5 w-1/2 rv-skeleton" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function SharedIcon({
  name,
  size = 22,
  className = "",
}: {
  name: IconName | string;
  size?: number;
  className?: string;
}) {
  if (name === "arrow" || name === "chevron") {
    const Chevron = ICON_MAP.chevron;
    const Arrow = ICON_MAP.arrow;
    return (
      <span
        className={`rv-arrow-switch rv-arrow-forward inline-flex items-center justify-center shrink-0 relative ${className}`}
        style={{ width: size, height: size }}
        aria-hidden="true"
      >
        <Chevron sx={{ fontSize: size }} className="rv-arrow-default" aria-hidden="true" />
        <Arrow sx={{ fontSize: size }} className="rv-arrow-hover" aria-hidden="true" />
      </span>
    );
  }

  const Component = ICON_MAP[name as IconName] ?? ICON_MAP.spark;
  return <Component sx={{ fontSize: size }} className={className} aria-hidden="true" />;
}

export function BrandLogo({
  compact = false,
  themeOverride,
  className = "",
}: {
  compact?: boolean;
  themeOverride?: AppTheme;
  className?: string;
}) {
  const { theme } = useViewport();
  const activeTheme = themeOverride ?? theme;
  const brand = getThemeBrandAssets(activeTheme);

  if (compact) {
    return (
      <div
        className={`w-9 h-9 rounded-[4px] grid place-items-center shrink-0 select-none backdrop-blur-md transition ${
          activeTheme === "dark"
            ? "bg-white/10 border border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
            : "bg-[var(--accent-soft)] border border-[var(--accent-border)] shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]"
        } ${className}`}
      >
        <img src={brand.symbol} alt="Realty Vids" className="w-6 h-6 object-contain" />
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      <span className="rv-brand-logo h-10">
        <img src={brand.logo} alt="Realty Vids" />
      </span>
    </div>
  );
}

export function PlayOrb({ small = false }: { small?: boolean }) {
  return (
    <span className={`rv-play-orb ${small ? "is-sm" : ""}`}>
      <SharedIcon name="playTriangle" size={small ? 24 : 32} />
    </span>
  );
}

export function DesktopDetailHeader(_props: { label: string; onBack: () => void }) {
  return null;
}

export function DesktopFeaturedBanner(props: FeaturedBannerProps) {
  const {
    image,
    videoSrc,
    eyebrow,
    title,
    creator,
    category,
    duration,
    summary,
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
      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.36, ease: RV_EASE }}
      className={`rv-hero-banner rv-hero-banner-desktop group ${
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

      <div className="absolute top-6 left-7 right-7 flex items-center justify-between gap-3 z-10">
        <div className="flex items-center gap-2.5 flex-wrap">
          <span className="rv-badge-glass">
            <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
            {eyebrow}
          </span>
          {verified && (
            <span className="rv-badge-glass !bg-emerald-950/75 !border-emerald-300/45 text-emerald-100">
              <SharedIcon name="verified" size={15} />
              Verified
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {badge && <span className="rv-badge-glass">{badge}</span>}
          <span className="rv-badge-glass tabular">{duration}</span>
          {ready && !failed && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setMuted((v) => !v);
              }}
              aria-label={muted ? "Unmute preview" : "Mute preview"}
              className="w-9 h-9 rounded-full bg-black/50 border border-white/30 backdrop-blur-xl grid place-items-center text-white hover:bg-black/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] transition"
            >
              <SharedIcon name={muted ? "mute" : "volume"} size={18} />
            </button>
          )}
        </div>
      </div>

      <div className="absolute bottom-6 left-7 right-7 flex items-end justify-between gap-8 z-10">
        <div className="max-w-2xl p-5 rounded-[4px] bg-black/32 backdrop-blur-xl border border-white/18 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_16px_40px_rgba(0,0,0,0.32)]">
          <h2 className="font-bold text-[clamp(28px,3vw,42px)] leading-[1.06] tracking-[-0.03em] text-white whitespace-pre-line drop-shadow-sm">
            {title}
          </h2>
          <div className="flex items-center gap-2.5 mt-2.5 text-[13px] text-white/95 font-medium">
            <span className="font-medium text-white">{creator}</span>
            <span className="opacity-65">•</span>
            <span>{category}</span>
          </div>
          <p className="mt-2 text-[14px] leading-relaxed text-white/88 max-w-xl line-clamp-2">
            {summary}
          </p>
          <div className="flex items-center gap-3 mt-4">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onWatch();
              }}
              className="btn-ios-primary !h-11 !px-6 text-[14px]"
            >
              <SharedIcon name="play" size={21} />
              <span>Watch Film</span>
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onDetails();
              }}
              className="btn-ios-glass !h-11 !px-6"
            >
              <span>{detailsLabel}</span>
              <SharedIcon name="arrow" size={18} />
            </button>
          </div>
        </div>
      </div>
    </m.article>
  );
}

export function DesktopVideoCard({
  image,
  title,
  creator,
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
      whileHover={reduceMotion ? undefined : { y: -4 }}
      whileTap={reduceMotion ? undefined : { scale: 0.985 }}
      transition={RV_SPRING}
      className="group ios-card ios-card-interactive overflow-hidden cursor-pointer flex flex-col"
    >
      <div
        className={`relative overflow-hidden bg-black ${
          portrait ? "aspect-[9/14]" : "aspect-[16/10]"
        }`}
      >
        <SmoothImage
          src={image}
          alt=""
          className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/45 pointer-events-none" />
        <span className="rv-badge-glass absolute top-3 left-3 !py-1 !px-2.5">{label}</span>
        <m.button
          type="button"
          whileTap={reduceMotion ? undefined : { scale: 0.86 }}
          onClick={(e) => {
            e.stopPropagation();
            toggle(saveId);
          }}
          aria-label={isSaved ? "Remove saved video" : "Save video"}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full grid place-items-center backdrop-blur-xl border transition-all duration-200 ${
            isSaved
              ? "rv-save-fill border-white/60 shadow-[var(--save-glow)] scale-105"
              : "bg-black/45 border-white/30 text-white hover:bg-black/70 hover:scale-105 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]"
          }`}
        >
          <SharedIcon name={isSaved ? "bookmarkFilled" : "bookmark"} size={19} />
        </m.button>
        <div className="absolute inset-0 grid place-items-center pointer-events-none opacity-90 group-hover:opacity-100 transition">
          <PlayOrb small />
        </div>
        <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-black/55 border border-white/20 backdrop-blur-xl text-white text-[11px] font-medium tracking-wide tabular">
          {duration}
        </span>
      </div>
      <div className="p-4 flex-1 flex flex-col justify-between gap-2">
        <div>
          <h3 className="font-bold text-[15px] leading-snug tracking-[-0.015em] text-[var(--text-primary)] line-clamp-2 group-hover:text-[var(--accent)] transition-colors">
            {title}
          </h3>
          <p className="mt-1.5 text-[13px] font-medium text-[var(--text-secondary)] truncate">
            {creator}
          </p>
        </div>
      </div>
    </m.article>
  );
}

function DesktopVerticalCard({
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
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={RV_VIEWPORT}
      transition={{ duration: 0.32, ease: RV_EASE }}
      className="group ios-card overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 hover:border-[var(--border-strong)]"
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
        aria-label={`Play ${item.title}`}
        className="lg:col-span-7 relative aspect-[16/10] bg-black overflow-hidden group text-left border-0 p-0"
      >
        <SmoothImage
          src={item.poster}
          alt=""
          className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute inset-0 bg-black/45" />
        <span className="rv-badge-glass absolute top-4 left-4">{item.category}</span>
        <span className="rv-badge-glass absolute bottom-4 right-4 tabular">
          {item.eyebrow.split(" · ").at(-1)}
        </span>
        <span className="absolute inset-0 grid place-items-center">
          <PlayOrb />
        </span>
      </button>

      <div className="lg:col-span-5 p-6 flex flex-col justify-between gap-5">
        <div>
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-11 rounded-full bg-[var(--accent)] text-[var(--accent)] font-bold text-[14px] grid place-items-center shrink-0 border border-[var(--accent-border)] shadow-[inset_0_1px_0_var(--glass-edge)]">
                {initials}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <strong className="text-[14px] font-bold text-[var(--text-primary)] truncate">
                    {item.creator}
                  </strong>
                  {item.verified && (
                    <SharedIcon
                      name="verified"
                      size={17}
                      className="text-[var(--emerald)] shrink-0"
                    />
                  )}
                </div>
                <span className="block text-[12px] font-medium text-[var(--text-tertiary)] truncate">
                  {item.creatorMeta}
                </span>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-[4px] rv-glass-tile text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)] shrink-0 tabular">
              {item.category}
            </span>
          </div>

          <h3 className="mt-4 font-bold text-[21px] xl:text-[23px] leading-[1.3] tracking-[-0.03em] text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
            {item.title}
          </h3>

          <p className="mt-2 text-[13px] leading-relaxed text-[var(--text-secondary)] line-clamp-2">
            Curated on-ground walkthrough examining architectural scale, spatial flow, and
            neighbourhood livability.
          </p>

          <div
            onClick={onDetails}
            className="mt-4 p-3 rounded-[4px] rv-glass-tile flex items-center justify-between gap-3 hover:border-[var(--accent-border)] transition cursor-pointer group/ctx"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-[4px] bg-[var(--bg-glass-heavy)] grid place-items-center text-[var(--accent)] shrink-0 shadow-2xs border border-[var(--border-subtle)]">
                <SharedIcon name={item.kind === "education" ? "play" : "pin"} size={17} />
              </div>
              <div className="min-w-0">
                <strong className="block text-[13px] font-bold text-[var(--text-primary)] truncate group-hover/ctx:text-[var(--accent)] transition-colors">
                  {item.contextTitle}
                </strong>
                <span className="block text-[11px] font-medium text-[var(--text-tertiary)] truncate">
                  {item.contextMeta}
                </span>
              </div>
            </div>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-[4px] bg-[var(--bg-glass-heavy)] border border-[var(--border-subtle)] text-[var(--text-secondary)] group-hover/ctx:text-[var(--accent)] transition shrink-0">
              Overview
            </span>
          </div>
        </div>

        <div className="pt-3 border-t border-[var(--border-subtle)]">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setLiked((v) => !v)}
                className={`inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full text-[13px] font-medium border transition rv-pressable tabular ${
                  liked
                    ? "rv-pink-fill border-transparent text-white font-bold"
                    : "rv-glass-pill text-[var(--text-secondary)] hover:text-[#ec4899] hover:border-[#ec4899]/45 hover:bg-[#ec4899]/10"
                }`}
              >
                <SharedIcon name={liked ? "heartFilled" : "heart"} size={18} />
                <span>{liked ? "Liked" : item.engagement}</span>
              </button>
              <button
                type="button"
                onClick={() => onShareFeedback(`Shared "${item.title}"`)}
                className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full text-[13px] font-medium rv-glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition rv-pressable"
              >
                <SharedIcon name="share" size={17} />
                <span>Share</span>
              </button>
              <button
                type="button"
                onClick={() => toggle(saveId)}
                aria-label={isSaved ? "Remove saved video" : "Save video"}
                className={`rv-save-pill inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full text-[13px] font-medium transition rv-pressable ${
                  isSaved ? "is-saved" : ""
                }`}
              >
                <SharedIcon name={isSaved ? "bookmarkFilled" : "bookmark"} size={18} />
                <span>{isSaved ? "Saved" : "Save"}</span>
              </button>
            </div>

            <div className="flex items-center gap-2 ml-auto">
              {onEnquire && item.kind !== "education" && (
                <button
                  type="button"
                  onClick={onEnquire}
                  className="btn-ios-secondary !min-h-[38px] h-10 px-4 text-[13px] font-bold rounded-[4px] shrink-0"
                >
                  <span>Enquire</span>
                </button>
              )}
              {onDetails && (
                <button
                  type="button"
                  onClick={onDetails}
                  className="h-10 px-5 rounded-[4px] rv-glass-tile group-hover:bg-[var(--accent)] group-hover:border-transparent text-[var(--text-primary)] group-hover:text-white group-hover:shadow-[var(--accent-glow)] text-[13px] font-bold inline-flex items-center gap-2 transition-all duration-200 shadow-2xs shrink-0 cursor-pointer"
                >
                  <span>View Details</span>
                  <SharedIcon name="arrow" size={16} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </m.article>
  );
}

export function DesktopVerticalFeed(props: VerticalFeedProps) {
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
    <section className="mt-10 pt-8 border-t border-[var(--border-subtle)]">
      <header className="flex items-end justify-between gap-6 mb-6">
        <div>
          <span className="ios-eyebrow">{eyebrow}</span>
          <h2 className="ios-section-title text-[26px] xl:text-[28px] mt-1.5">{title}</h2>
          <p className="mt-1.5 ios-meta max-w-xl">{description}</p>
        </div>
        <span className="text-[12px] font-medium text-[var(--text-secondary)] px-3.5 py-1.5 rounded-full rv-glass-pill tabular shrink-0">
          Showing {visibleItems.length} of {total} films
        </span>
      </header>

      <div className="space-y-6">
        {visibleItems.map((item) => (
          <DesktopVerticalCard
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
          <div className="ios-card p-5 grid grid-cols-12 gap-5" aria-label="Loading more videos">
            <div className="col-span-7 h-64 rv-skeleton" />
            <div className="col-span-5 space-y-4 py-2">
              <div className="h-10 w-2/3 rv-skeleton" />
              <div className="h-16 w-full rv-skeleton" />
              <div className="h-14 w-full rv-skeleton" />
              <div className="h-10 w-3/4 rv-skeleton" />
            </div>
          </div>
        )}

        {hasMore && !loading && (
          <div className="flex justify-center pt-2">
            <button type="button" onClick={loadMore} className="btn-ios-secondary">
              <span>Load more videos</span>
              <SharedIcon name="expand" size={20} />
            </button>
          </div>
        )}

        {!hasMore && !loading && (
          <div className="ios-card p-6 text-center">
            <SharedIcon name="checkCircle" size={28} className="text-[var(--emerald)] mb-1.5" />
            <strong className="block text-[15px] font-bold text-[var(--text-primary)]">
              You’re all caught up
            </strong>
            <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
              Every verified video matching this selection is displayed above.
            </p>
          </div>
        )}

        <div ref={sentinelRef} data-loaded={visibleItems.length} data-total={total} />
      </div>
    </section>
  );
}

export function DesktopResultsToolbar({ market, count, onBack, onFilters }: ResultsToolbarProps) {
  const { locationLabel, radiusKm } = useViewport();
  const [sort, setSort] = useState("Recommended");
  const formattedRadius = formatRadiusKm(radiusKm);
  const [chips, setChips] = useState([
    `${locationLabel} · ${formattedRadius}`,
    "3–4 BHK",
    "Video Verified",
  ]);

  return (
    <div className="mb-8">
      <DesktopDetailHeader label={`${market.toUpperCase()} INVENTORY`} onBack={onBack} />
      <div className="ios-card p-6 lg:p-7 flex flex-wrap items-end justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              type="button"
              onClick={onBack}
              className="h-8 px-3 rounded-full rv-glass-pill hover:border-[var(--accent-border)] text-[12px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 transition rv-pressable cursor-pointer"
            >
              <SharedIcon name="back" size={13} />
              <span>Back</span>
            </button>
            <span className="ios-eyebrow">
              CITIES · {locationLabel.toUpperCase()} · {formattedRadius.toUpperCase()}
            </span>
          </div>
          <h1 className="ios-large-title text-[36px] xl:text-[42px]">{market}</h1>
          <p className="text-[14px] text-[var(--text-secondary)]">
            {count} curated listings with verified video walkthroughs
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button type="button" onClick={onFilters} className="btn-ios-secondary !min-h-[44px]">
            <SharedIcon name="tune" size={20} />
            <span>Filters</span>
            <span className="w-5 h-5 rounded-full rv-accent-fill text-white text-[11px] font-bold grid place-items-center tabular">
              {chips.length}
            </span>
          </button>
          <label className="inline-flex items-center gap-2.5 h-11 px-4 rounded-full rv-glass-pill text-[13px] font-medium text-[var(--text-secondary)]">
            <span>Sort</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="bg-transparent font-bold text-[var(--text-primary)] border-0 focus:outline-none pr-1"
            >
              <option>Recommended</option>
              <option>Newest</option>
              <option>Price: Low to High</option>
              <option>Possession Date</option>
            </select>
          </label>
        </div>
      </div>

      <div className="flex items-center gap-2.5 flex-wrap mt-4">
        {chips.map((chip) => (
          <span
            key={chip}
            className="inline-flex items-center gap-2 h-9 pl-3.5 pr-2 rounded-full rv-glass-pill text-[13px] font-medium text-[var(--text-primary)]"
          >
            {chip}
            <button
              type="button"
              onClick={() => setChips((prev) => prev.filter((c) => c !== chip))}
              aria-label={`Remove ${chip}`}
              className="w-5 h-5 rounded-full bg-[var(--bg-chip)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] grid place-items-center border-0 transition"
            >
              <SharedIcon name="close" size={14} />
            </button>
          </span>
        ))}
        <button
          type="button"
          onClick={onFilters}
          className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)] backdrop-blur-md text-[13px] font-medium hover:brightness-105 transition"
        >
          <SharedIcon name="plus" size={17} />
          <span>Add filter</span>
        </button>
      </div>
    </div>
  );
}
