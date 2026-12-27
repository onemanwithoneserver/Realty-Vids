import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import {
  DesktopCardGridSkeleton,
  DesktopDiscoverHeroSkeleton,
  DesktopSectionSearch,
  GlassReveal,
  Icon,
  Modern3DTabIcon,
  RV_EASE,
  RV_SPRING,
  useBriefSkeleton,
  useHorizontalScrollArrows,
} from "../../components/common";
import { useInfiniteFeedItems } from "../../lib/feed-utils";
import {
  buildDiscoverSearchPreview,
  DISCOVER_CATEGORIES,
  DISCOVER_HERO,
  DISCOVER_ITEMS,
  DISCOVER_MARKETS,
  DISCOVER_SPOTLIGHT,
  DiscoverMediaFrame,
  getDiscoverAdvisorAvatar,
  getDiscoverAdvisorName,
  groupDiscoverItemsByType,
  interleaveShortAndLongDiscover,
  type DiscoverGroupedSection,
  type DiscoverPropertyVideo,
  type DiscoverProps,
  type MarketSegment,
  type PropertyCategory,
} from "./data";

function DesktopDiscoverCard({
  item,
  isSaved,
  className = "",
  onToggleSave,
  onOpenVideo,
  onOpenDetail,
  onOpenProfile,
}: {
  item: DiscoverPropertyVideo;
  isSaved: boolean;
  reduceMotion?: boolean | null;
  className?: string;
  onToggleSave: () => void;
  onOpenVideo: () => void;
  onEnquire?: () => void;
  onOpenDetail: () => void;
  onOpenProfile?: (author: { name: string; role?: string; avatar?: string }) => void;
}) {
  const advisorAvatar = getDiscoverAdvisorAvatar(item);
  const isShort = item.videoFormat === "portrait";

  if (isShort) {
    return (
      <article
        onClick={onOpenDetail}
        className={`group ios-card rounded-[8px] hover:border-[var(--accent-border)] hover:shadow-[var(--shadow-md)] transition-all duration-200 overflow-hidden flex flex-row items-stretch h-full min-h-[304px] xl:min-h-[322px] cursor-pointer ${className}`}
      >
        <div
          onClick={(e) => {
            e.stopPropagation();
            onOpenVideo();
          }}
          className="relative w-[46%] shrink-0 bg-[#0c0f17] overflow-hidden cursor-pointer"
        >
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
          />
          <div className="absolute inset-0 z-[1] bg-gradient-to-t from-black/60 via-black/5 to-black/10 group-hover:from-black/75 group-hover:via-black/35 group-hover:to-black/25 transition-colors duration-300 pointer-events-none" />

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave();
            }}
            aria-label={isSaved ? "Unsave" : "Save"}
            className={`absolute top-2 right-2 z-10 w-7 h-7 rounded-full grid place-items-center backdrop-blur-sm border transition-colors cursor-pointer rv-pressable ${
              isSaved
                ? "rv-save-fill border-white/40 text-white"
                : "bg-black/45 border-white/25 text-white hover:bg-black/70"
            }`}
          >
            <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={13} />
          </button>

          <span className="absolute z-[2] inset-0 grid place-items-center pointer-events-none">
            <span className="w-9 h-9 rounded-full bg-white/92 text-[#11131a] group-hover:bg-[#c81e32] group-hover:text-white group-hover:scale-105 border border-white/40 group-hover:border-transparent shadow-[0_4px_14px_rgba(0,0,0,0.24)] grid place-items-center transition-all duration-200">
              <PlayArrowRoundedIcon sx={{ fontSize: 19 }} />
            </span>
          </span>

          <span className="pointer-events-none absolute z-[2] bottom-2 right-2 px-1.5 py-0.5 rounded-[4px] bg-black/80 text-white text-[10px] font-bold tabular opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            {item.duration}
          </span>
        </div>

        <div className="flex-1 min-w-0 flex flex-col justify-between">
          <div className="p-3.5 pb-3 flex-1 flex flex-col justify-between gap-2">
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                <span className="text-[9.5px] font-bold uppercase tracking-[0.07em] text-[var(--text-tertiary)] truncate">
                  {item.stage}
                </span>
              </div>

              <h3 className="font-bold text-[13.5px] leading-[1.3] tracking-[-0.015em] text-[var(--text-primary)] group-hover:text-[var(--accent)] line-clamp-2 transition-colors">
                {item.title}
              </h3>

              {item.location && (
                <p className="flex items-center gap-1 text-[11.5px] font-medium text-[var(--text-secondary)] min-w-0">
                  <Icon name="pin" size={11} className="text-[var(--text-tertiary)] shrink-0" />
                  <span className="truncate">{item.location}</span>
                </p>
              )}

              <p className="text-[11px] text-[var(--text-tertiary)] truncate">
                {item.config}
              </p>
            </div>

            <div className="pt-2 flex items-baseline justify-between gap-1.5">
              <strong className="text-[15px] font-extrabold tracking-[-0.02em] text-[var(--accent)] tabular leading-none shrink-0">
                {item.price}
              </strong>
              <span className="text-[9.5px] font-bold text-[#0d7a3e] dark:text-[#34d399] truncate">
                {item.verifiedLabel}
              </span>
            </div>
          </div>

          <div className="px-3 h-[46px] shrink-0 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] bg-black/[0.015] dark:bg-white/[0.015]">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenProfile?.({
                  name: item.developerOrSource,
                  role: "Verified Developer & Advisory Desk",
                  avatar: advisorAvatar,
                });
              }}
              aria-label={`View profile of ${item.developerOrSource}`}
              className="group/profile flex items-center gap-1.5 min-w-0 bg-transparent border-0 p-0 text-left cursor-pointer rounded-[4px] focus:outline-none"
            >
              <img
                src={advisorAvatar}
                alt={item.developerOrSource}
                className="w-6 h-6 rounded-full object-cover object-top shrink-0 ring-1 ring-black/10 dark:ring-white/15 group-hover/profile:ring-[#c81e32] transition"
              />
              <span className="text-[11.5px] font-semibold text-[var(--text-secondary)] group-hover/profile:text-[#c81e32] group-hover/profile:underline truncate transition">
                {item.developerOrSource}
              </span>
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenDetail();
              }}
              title="View Details"
              aria-label={`View details for ${item.title}`}
              className="w-7 h-7 rounded-full bg-[#c81e32]/[0.08] text-[#c81e32] border border-[#c81e32]/20 group-hover:bg-[#c81e32] group-hover:text-white group-hover:border-[#c81e32] grid place-items-center shrink-0 transition-all duration-200 cursor-pointer rv-pressable"
            >
              <Icon
                name="arrow"
                size={13}
                className="group-hover:translate-x-[1px] transition-transform"
              />
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      onClick={onOpenDetail}
      className={`group ios-card rounded-[8px] hover:border-[var(--accent-border)] hover:shadow-[var(--shadow-md)] transition-all duration-200 overflow-hidden flex flex-col justify-between h-full cursor-pointer ${className}`}
    >
      <div className="flex-1 flex flex-col">
        <div
          onClick={(e) => {
            e.stopPropagation();
            onOpenVideo();
          }}
          className="cursor-pointer"
        >
          <DiscoverMediaFrame
            src={item.image}
            alt={item.title}
            isShort={false}
            className="aspect-[16/10]"
          >
            <div className="absolute inset-0 z-[1] bg-gradient-to-t from-black/55 via-black/5 to-black/10 group-hover:from-black/75 group-hover:via-black/35 group-hover:to-black/25 transition-colors duration-300 pointer-events-none" />

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleSave();
              }}
              aria-label={isSaved ? "Unsave" : "Save"}
              className={`absolute top-2 right-2 z-10 w-7 h-7 rounded-full grid place-items-center backdrop-blur-sm border transition-colors cursor-pointer rv-pressable ${
                isSaved
                  ? "rv-save-fill border-white/40 text-white"
                  : "bg-black/45 border-white/25 text-white hover:bg-black/70"
              }`}
            >
              <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={13} />
            </button>

            <span className="absolute z-[2] inset-0 grid place-items-center pointer-events-none">
              <span className="w-9 h-9 rounded-full bg-white/92 text-[#11131a] group-hover:bg-[#c81e32] group-hover:text-white group-hover:scale-105 border border-white/40 group-hover:border-transparent shadow-[0_4px_14px_rgba(0,0,0,0.24)] grid place-items-center transition-all duration-200">
                <PlayArrowRoundedIcon sx={{ fontSize: 19 }} />
              </span>
            </span>

            <span className="pointer-events-none absolute z-[2] bottom-2 right-2 px-1.5 py-0.5 rounded-[4px] bg-black/80 text-white text-[10px] font-bold tabular opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              {item.duration}
            </span>
          </DiscoverMediaFrame>
        </div>

        <div className="p-3.5 pb-3 flex-1 flex flex-col justify-center space-y-1">
          <div className="flex items-baseline justify-between gap-2.5">
            <h3 className="font-bold text-[14px] tracking-[-0.015em] text-[var(--text-primary)] group-hover:text-[var(--accent)] truncate transition-colors">
              {item.title}
            </h3>
            <strong className="text-[14px] font-extrabold tracking-[-0.015em] text-[var(--accent)] tabular shrink-0">
              {item.price}
            </strong>
          </div>
          <div className="flex items-center justify-between gap-2">
            {item.location ? (
              <p className="flex items-center gap-1 text-[11.5px] font-medium text-[var(--text-secondary)] min-w-0">
                <Icon name="pin" size={11} className="text-[var(--text-tertiary)] shrink-0" />
                <span className="truncate">{item.location}</span>
              </p>
            ) : (
              <span />
            )}
            <span className="text-[10.5px] font-semibold text-[var(--text-tertiary)] shrink-0 truncate max-w-[44%]">
              {item.stage}
            </span>
          </div>
        </div>
      </div>

      <div className="px-3.5 h-[46px] shrink-0 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] bg-black/[0.015] dark:bg-white/[0.015]">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpenProfile?.({
              name: item.developerOrSource,
              role: "Verified Developer & Advisory Desk",
              avatar: advisorAvatar,
            });
          }}
          aria-label={`View profile of ${item.developerOrSource}`}
          className="group/profile flex items-center gap-2 min-w-0 bg-transparent border-0 p-0 text-left cursor-pointer rounded-[4px] focus:outline-none"
        >
          <img
            src={advisorAvatar}
            alt={item.developerOrSource}
            className="w-6 h-6 rounded-full object-cover object-top shrink-0 ring-1 ring-black/10 dark:ring-white/15 group-hover/profile:ring-[#c81e32] transition"
          />
          <span className="text-[11.5px] font-semibold text-[var(--text-secondary)] group-hover/profile:text-[#c81e32] group-hover/profile:underline truncate transition">
            {item.developerOrSource}
          </span>
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpenDetail();
          }}
          className="!w-auto h-7 px-3 rounded-full bg-[#c81e32]/[0.08] text-[#c81e32] border border-[#c81e32]/20 group-hover:bg-[#c81e32] group-hover:text-white group-hover:border-[#c81e32] text-[11px] font-bold inline-flex items-center justify-center gap-1 shrink-0 transition-all duration-200 cursor-pointer rv-pressable"
        >
          <span>View Details</span>
          <Icon
            name="arrow"
            size={12}
            className="group-hover:translate-x-[1px] transition-transform"
          />
        </button>
      </div>
    </article>
  );
}

function DesktopPropertyTypeRow({
  group,
  isSingleCategory,
  saved,
  toggle,
  reduceMotion,
  onSelectCategory,
  onResetCategory,
  onOpenVideo,
  onEnquire,
  onProject,
  onProperty,
  onOpenProfile,
}: {
  group: DiscoverGroupedSection;
  isSingleCategory: boolean;
  saved: Set<string>;
  toggle: (id: string) => void;
  reduceMotion: boolean | null;
  onSelectCategory: (cat: PropertyCategory) => void;
  onResetCategory: () => void;
  onOpenVideo: (item: DiscoverPropertyVideo) => void;
  onEnquire: () => void;
  onProject: () => void;
  onProperty: () => void;
  onOpenProfile?: (author: { name: string; role?: string; avatar?: string }) => void;
}) {
  const { railRef, canScrollLeft, canScrollRight, scrollByStep } = useHorizontalScrollArrows(
    0.72,
    332,
  );

  return (
    <section aria-label={group.category.label} className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <Modern3DTabIcon name={group.category.icon} active size={20} className="shrink-0" />
          <h2 className="text-[16.5px] font-bold tracking-[-0.015em] text-[var(--text-primary)] truncate">
            {group.category.label}
          </h2>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {isSingleCategory ? (
            <button
              type="button"
              onClick={onResetCategory}
              className="h-7 px-2.5 rounded-full bg-transparent hover:bg-black/[0.04] dark:hover:bg-white/[0.06] border border-[var(--border-subtle)] text-[11.5px] font-bold text-[var(--text-secondary)] hover:text-[#c81e32] cursor-pointer transition"
            >
              All Properties
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onSelectCategory(group.category.id)}
              className="inline-flex items-center gap-0.5 text-[12px] font-bold text-[#c81e32] bg-transparent border-0 p-0 cursor-pointer"
            >
              <span>View all</span>
              <Icon name="chevron" size={14} />
            </button>
          )}
        </div>
      </div>

      <div className="relative">
        <div
          ref={railRef}
          className="flex items-stretch gap-4 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-1.5"
        >
          {group.items.map((item) => (
            <DesktopDiscoverCard
              key={item.id}
              item={item}
              isSaved={saved.has(item.id)}
              reduceMotion={reduceMotion}
              className="w-[322px] xl:w-[344px] shrink-0 snap-center"
              onToggleSave={() => toggle(item.id)}
              onOpenVideo={() => onOpenVideo(item)}
              onEnquire={onEnquire}
              onOpenDetail={item.market === "secondary" ? onProperty : onProject}
              onOpenProfile={onOpenProfile}
            />
          ))}
        </div>

        <AnimatePresence>
          {canScrollLeft && (
            <m.button
              key={`${group.category.id}-left`}
              type="button"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.16, ease: RV_EASE }}
              onClick={(e) => {
                e.stopPropagation();
                scrollByStep(-1);
              }}
              aria-label={`Scroll ${group.category.label} left`}
              className="absolute left-0 top-[97px] xl:top-[104px] -translate-y-1/2 z-20 w-8 h-8 rounded-full inline-flex items-center justify-center bg-white dark:bg-[#161a29] border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[#c81e32] hover:text-[#c81e32] shadow-[0_2px_10px_rgba(15,23,42,0.14)] transition cursor-pointer rv-pressable"
            >
              <ChevronLeftRoundedIcon sx={{ fontSize: 17 }} />
            </m.button>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {canScrollRight && (
            <m.button
              key={`${group.category.id}-right`}
              type="button"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.16, ease: RV_EASE }}
              onClick={(e) => {
                e.stopPropagation();
                scrollByStep(1);
              }}
              aria-label={`Scroll ${group.category.label} right`}
              className="absolute right-0 top-[97px] xl:top-[104px] -translate-y-1/2 z-20 w-8 h-8 rounded-full inline-flex items-center justify-center bg-white dark:bg-[#161a29] border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[#c81e32] hover:text-[#c81e32] shadow-[0_2px_10px_rgba(15,23,42,0.14)] transition cursor-pointer rv-pressable"
            >
              <ChevronRightRoundedIcon sx={{ fontSize: 17 }} />
            </m.button>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

export function DesktopDiscover({
  saved,
  toggle,
  onVideo,
  onProject,
  onProperty,
  onEnquire,
  onOpenProfile,
}: DiscoverProps) {
  const reduceMotion = useReducedMotion();
  const [market, setMarket] = useState<MarketSegment>("primary");
  const [category, setCategory] = useState<PropertyCategory>("All Properties");
  const [searchQuery, setSearchQuery] = useState("");
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const tabRail = useHorizontalScrollArrows(0.55, 160);

  useEffect(() => {
    const rail = tabRail.railRef.current;
    if (!rail) return;
    const selected = rail.querySelector<HTMLElement>('[aria-selected="true"]');
    if (selected) tabRail.centerElement(selected);
  }, [category, tabRail]);

  const hero = DISCOVER_HERO[market];
  const spotlight = DISCOVER_SPOTLIGHT[market];

  const handleMarketSwitch = (next: MarketSegment) => {
    setMarket(next);
  };

  const marketItems = useMemo(
    () => DISCOVER_ITEMS.filter((item) => item.market === market),
    [market],
  );

  const filteredItems = useMemo(() => {
    return marketItems.filter((item) => {
      if (category !== "All Properties" && item.category !== category) return false;
      if (normalizedQuery) {
        const advisor = getDiscoverAdvisorName(item);
        const hay =
          `${item.title} ${advisor} ${item.location} ${item.developerOrSource} ${item.category} ${item.stage} ${item.badge} ${item.config} ${item.price}`.toLowerCase();
        if (!hay.includes(normalizedQuery)) return false;
      }
      return true;
    });
  }, [marketItems, category, normalizedQuery]);

  const groupedSections = useMemo(
    () => groupDiscoverItemsByType(filteredItems, category),
    [filteredItems, category],
  );

  const feedSourceItems = useMemo(
    () => interleaveShortAndLongDiscover(filteredItems),
    [filteredItems],
  );

  const isFeedView = category !== "All Properties" || normalizedQuery.length > 0;
  const { entries: infiniteFeedItems, loadingMore, sentinelRef, loadMore } = useInfiniteFeedItems(
    feedSourceItems,
    `${market}-${category}-${normalizedQuery}`,
    6,
    6,
  );
  const isSwitchingView = useBriefSkeleton(`${market}-${category}`, 140);

  const openItemVideo = (item: DiscoverPropertyVideo) => {
    onVideo(item.market === "primary" ? "project" : "property", item.videoFormat ?? "landscape", {
      title: item.title,
      creator: item.developerOrSource,
      creatorMeta: `${item.location} · ${item.price}`,
      poster: item.image,
      eyebrow: `${item.badge.toUpperCase()} · ${item.duration}`,
      videoSrc: item.videoSrc,
    });
  };

  return (
    <section className="rv-page space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4 pb-1">
        <h1 className="ios-large-title text-[30px] xl:text-[34px] leading-tight">Discover</h1>

        <div className="flex flex-wrap items-center gap-3">
          <DesktopSectionSearch
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search properties, users, companies…"
            ariaLabel="Search discover properties"
            previewItems={buildDiscoverSearchPreview(filteredItems, (item) =>
              item.market === "secondary" ? onProperty() : onProject(),
            )}
            totalMatches={filteredItems.length}
          />

          <div
            className="inline-flex items-center p-0.5 rounded-full rv-glass-tile border border-[var(--border-subtle)]"
            role="tablist"
            aria-label="Choose market type"
          >
            {DISCOVER_MARKETS.map((tab) => {
              const active = market === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleMarketSwitch(tab.id)}
                  className={`relative isolate h-8 px-3.5 rounded-full inline-flex items-center gap-1.5 text-[12px] font-medium transition cursor-pointer ${
                    active
                      ? "text-white font-bold"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {active && (
                    <m.span
                      layoutId="discover-main-market-seg"
                      transition={RV_SPRING}
                      className="absolute inset-0 z-0 pointer-events-none rounded-full rv-accent-fill"
                    />
                  )}
                  <span className="relative z-10">{tab.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {isSwitchingView ? (
        <DesktopDiscoverHeroSkeleton showTabsRow={!normalizedQuery} cardCount={6} />
      ) : (
        <>
      {!normalizedQuery && (
        <GlassReveal className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
          <div
            onClick={() =>
              onVideo(hero.kind, "landscape", {
                title: hero.title,
                creator: market === "primary" ? "Realty Vids Studios" : "Realty Vids Resale Desk",
                creatorMeta: hero.facts,
                poster: hero.image,
                eyebrow: `${hero.ribbon.toUpperCase()} · ${hero.location}`,
                videoSrc: hero.videoSrc,
              })
            }
            className="xl:col-span-7 relative min-h-[320px] rounded-[4px] overflow-hidden bg-black border border-[var(--border-subtle)] shadow-[var(--shadow-md)] group cursor-pointer"
          >
            <AnimatePresence mode="wait">
              <m.img
                key={`${market}-${category}-hero`}
                src={hero.image}
                alt={hero.title}
                initial={reduceMotion ? false : { opacity: 0.5, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0.5 }}
                transition={{ duration: 0.28, ease: RV_EASE }}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-black/45" />

            <div className="absolute top-0 left-0 right-0 flex items-start justify-between gap-3 z-10">
              <span className="px-3 py-1 rounded-br-[4px] rv-accent-fill text-[10px] font-bold tracking-[0.08em] uppercase text-white shadow-sm">
                {hero.ribbon}
              </span>
              <span className="px-3 py-1 rounded-bl-[4px] bg-black/70 backdrop-blur-md border-b border-l border-white/15 text-[10.5px] font-bold tracking-wider uppercase text-white tabular">
                {hero.location}
              </span>
            </div>

            <div className="absolute inset-x-5 bottom-5 flex flex-wrap items-end justify-between gap-4 z-10">
              <div className="max-w-md space-y-1">
                <span className="block text-[10.5px] font-bold tracking-[0.08em] uppercase text-[#ffa3aa]">
                  {hero.facts}
                </span>
                <h2 className="font-bold text-[22px] xl:text-[24px] leading-tight text-white">
                  {hero.title}
                </h2>
                <p className="text-[13px] text-white/85 line-clamp-2 leading-relaxed">
                  {hero.description}
                </p>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  market === "primary" ? onProject() : onProperty();
                }}
                className="btn-ios-primary !w-auto !min-h-[36px] h-[36px] px-4 rounded-[4px] text-[12px] font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
              >
                <span>{hero.ctaLabel}</span>
                <Icon name="arrow" size={14} />
              </button>
            </div>
          </div>

          <div className="xl:col-span-5 flex flex-col justify-between gap-4">
            <div className="flex-1 min-h-[150px] bg-white rounded-[4px] border border-black/[0.08] shadow-[var(--shadow-sm)] grid place-items-center p-4">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5d5f6e]">
                AD
              </span>
            </div>

            <div
              onClick={market === "primary" ? onProject : onProperty}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  market === "primary" ? onProject() : onProperty();
                }
              }}
              className="group bg-white rounded-[4px] p-4 border border-black/[0.08] shadow-[var(--shadow-sm)] hover:border-[#c81e32]/45 text-[#111116] flex items-center gap-4 cursor-pointer transition"
            >
              <img
                src={spotlight.image}
                alt={spotlight.title}
                className="w-[80px] h-[80px] rounded-[4px] object-cover border border-black/10 shrink-0 group-hover:scale-105 transition duration-500"
              />
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-1.5 py-0.5 rounded-[2px] bg-white border border-[#c81e32]/35 text-[#c81e32] text-[9px] font-bold tracking-wider uppercase shrink-0">
                    {spotlight.badge}
                  </span>
                  <span className="text-[11px] font-medium text-[#5d5f6e] truncate">
                    {spotlight.subtitle}
                  </span>
                </div>
                <h4 className="text-[15px] font-bold text-[#111116] leading-snug truncate">
                  {spotlight.title}
                </h4>
                <p className="text-[11.5px] text-[#3f4150] truncate">
                  {spotlight.offer}
                </p>
                <div className="pt-1 flex items-center justify-between gap-2">
                  <span className="text-[13.5px] font-bold text-[#c81e32] tabular">
                    {spotlight.price}
                  </span>
                  <div className="relative group/enquire shrink-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onEnquire();
                      }}
                      title={spotlight.cta}
                      aria-label={spotlight.cta}
                      className="w-8 h-8 rounded-[4px] bg-[#0d7a3e] hover:bg-[#096131] text-white shadow-[0_4px_12px_rgba(13,122,62,0.22)] hover:shadow-[0_6px_16px_rgba(13,122,62,0.28)] grid place-items-center transition rv-pressable cursor-pointer"
                    >
                      <Icon name="mail" size={14} />
                    </button>
                    <span
                      role="tooltip"
                      className="pointer-events-none absolute bottom-full right-0 mb-1.5 px-2 py-0.5 rounded-[4px] bg-[#111116] dark:bg-white text-white dark:text-[#111116] text-[10.5px] font-bold whitespace-nowrap opacity-0 group-hover/enquire:opacity-100 group-focus-within/enquire:opacity-100 transition shadow-sm z-30"
                    >
                      {spotlight.cta}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </GlassReveal>
      )}

      <div className="flex items-center gap-1.5 min-w-0">
        {tabRail.canScrollLeft && (
          <button
            type="button"
            onClick={() => tabRail.scrollByStep(-1)}
            aria-label="Scroll property types left"
            className="w-6 h-6 rounded-full inline-flex items-center justify-center shrink-0 bg-white/90 dark:bg-[#1b2030]/90 border border-[var(--border-subtle)] hover:border-[#c81e32]/55 text-[var(--text-primary)] hover:text-[#c81e32] shadow-[0_2px_8px_rgba(15,23,42,0.08)] transition cursor-pointer rv-pressable"
          >
            <ChevronLeftRoundedIcon sx={{ fontSize: 15 }} />
          </button>
        )}

        <div
          ref={tabRail.railRef}
          role="tablist"
          aria-label="Property types"
          className="flex-1 min-w-0 flex items-center gap-1.5 overflow-x-auto no-scrollbar scroll-smooth py-0.5"
        >
          {DISCOVER_CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat.id)}
                className={`h-8 px-2.5 rounded-[4px] inline-flex items-center gap-1.5 text-[11.5px] whitespace-nowrap transition-all cursor-pointer shrink-0 rv-pressable border ${
                  active
                    ? "bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)] font-bold"
                    : "rv-glass-tile border-[var(--border-subtle)] text-[var(--text-secondary)] font-medium hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                <Modern3DTabIcon name={cat.icon} active={active} size={15} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {tabRail.canScrollRight && (
          <button
            type="button"
            onClick={() => tabRail.scrollByStep(1)}
            aria-label="Scroll property types right"
            className="w-6 h-6 rounded-full inline-flex items-center justify-center shrink-0 bg-white/90 dark:bg-[#1b2030]/90 border border-[var(--border-subtle)] hover:border-[#c81e32]/55 text-[var(--text-primary)] hover:text-[#c81e32] shadow-[0_2px_8px_rgba(15,23,42,0.08)] transition cursor-pointer rv-pressable"
          >
            <ChevronRightRoundedIcon sx={{ fontSize: 15 }} />
          </button>
        )}
      </div>

      {filteredItems.length === 0 ? (
        <div className="rounded-[8px] bg-white/95 dark:bg-[#161a29]/95 backdrop-blur-md border border-[var(--border-subtle)] p-10 text-center space-y-2.5">
          <strong className="block text-[15px] font-bold text-[var(--text-primary)]">
            No matching properties found
          </strong>
          <p className="text-[13px] text-[var(--text-secondary)]">
            No listings matched "{searchQuery.trim()}".
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="h-9 px-4 rounded-full bg-[#c81e32] text-white text-[12.5px] font-bold border-0 cursor-pointer"
          >
            Clear Search
          </button>
        </div>
      ) : isFeedView ? (
        <div className="space-y-4">
          <GlassReveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 rv-stagger">
            {infiniteFeedItems.map(({ item, renderKey }) => (
              <DesktopDiscoverCard
                key={renderKey}
                item={item}
                isSaved={saved.has(item.id)}
                reduceMotion={reduceMotion}
                onToggleSave={() => toggle(item.id)}
                onOpenVideo={() => openItemVideo(item)}
                onEnquire={onEnquire}
                onOpenDetail={item.market === "secondary" ? onProperty : onProject}
                onOpenProfile={onOpenProfile}
              />
            ))}
          </GlassReveal>

          {loadingMore && (
            <DesktopCardGridSkeleton count={3} columns="grid-cols-1 md:grid-cols-2 lg:grid-cols-3" />
          )}

          <div ref={sentinelRef} className="py-3 flex items-center justify-center">
            {!loadingMore && (
              <button
                type="button"
                onClick={loadMore}
                className="h-9 px-5 rounded-full rv-glass-pill text-[12px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-border)] transition cursor-pointer rv-pressable"
              >
                Load More Properties
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-7">
          {groupedSections.map((group) => (
            <DesktopPropertyTypeRow
              key={`${market}-${group.category.id}`}
              group={group}
              isSingleCategory={category !== "All Properties"}
              saved={saved}
              toggle={toggle}
              reduceMotion={reduceMotion}
              onSelectCategory={setCategory}
              onResetCategory={() => setCategory("All Properties")}
              onOpenVideo={openItemVideo}
              onEnquire={onEnquire}
              onProject={onProject}
              onProperty={onProperty}
              onOpenProfile={onOpenProfile}
            />
          ))}
        </div>
      )}
        </>
      )}
    </section>
  );
}
