import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import {
  Icon,
  MobileCardGridSkeleton,
  MobileDiscoverHeroSkeleton,
  MobileSectionSearchTrigger,
  MobileStickyTabBar,
  Modern3DTabIcon,
  RV_EASE,
  RV_SPRING,
  useBriefSkeleton,
  useMobileStickySearch,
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

function MobileDiscoverCard({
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
        className={`group ios-card rounded-[8px] overflow-hidden flex flex-row items-stretch h-full min-h-[272px] ${className}`}
      >
        <div
          onClick={(e) => {
            e.stopPropagation();
            onOpenVideo();
          }}
          className="relative w-[45%] min-w-[138px] max-w-[162px] shrink-0 bg-[#0c0f17] overflow-hidden"
        >
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 z-[1] bg-gradient-to-t from-black/60 via-black/10 to-black/15 pointer-events-none" />

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave();
            }}
            aria-label={isSaved ? "Unsave" : "Save"}
            className={`absolute top-2 right-2 z-10 w-7 h-7 rounded-full grid place-items-center backdrop-blur-md border transition ${
              isSaved
                ? "rv-save-fill border-white/60 text-white"
                : "bg-black/45 border-white/25 text-white"
            }`}
          >
            <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={13} />
          </button>

          <span className="absolute z-[2] inset-0 grid place-items-center pointer-events-none">
            <span className="w-8 h-8 rounded-full bg-white/92 text-[#11131a] group-hover:bg-[#c81e32] group-hover:text-white border border-white/40 group-hover:border-transparent shadow-[0_4px_12px_rgba(0,0,0,0.22)] grid place-items-center transition-all duration-200">
              <PlayArrowRoundedIcon sx={{ fontSize: 17 }} />
            </span>
          </span>

          <span className="pointer-events-none absolute z-[2] bottom-2 right-2 px-1.5 py-0.5 rounded-[4px] bg-black/75 text-white text-[9.5px] font-bold tabular">
            {item.duration}
          </span>
        </div>

        <div className="flex-1 min-w-0 flex flex-col justify-between">
          <div className="p-3 pb-2.5 flex-1 flex flex-col justify-between gap-2">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                <span className="text-[9px] font-bold uppercase tracking-[0.07em] text-[var(--text-tertiary)] truncate">
                  {item.stage}
                </span>
              </div>

              <h3 className="font-bold text-[13px] leading-[1.3] tracking-[-0.015em] text-[var(--text-primary)] line-clamp-2">
                {item.title}
              </h3>

              {item.location && (
                <p className="flex items-center gap-1 text-[11px] font-medium text-[var(--text-secondary)] min-w-0">
                  <Icon name="pin" size={10} className="text-[var(--text-tertiary)] shrink-0" />
                  <span className="truncate">{item.location}</span>
                </p>
              )}

              <p className="text-[10.5px] text-[var(--text-tertiary)] truncate">
                {item.config}
              </p>
            </div>

            <div className="pt-1.5 flex items-baseline justify-between gap-1.5">
              <strong className="text-[14px] font-extrabold tracking-[-0.02em] text-[var(--accent)] tabular leading-none shrink-0">
                {item.price}
              </strong>
              <span className="text-[9px] font-bold text-[#0d7a3e] dark:text-[#34d399] truncate">
                {item.verifiedLabel}
              </span>
            </div>
          </div>

          <div className="px-2.5 h-[44px] shrink-0 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] bg-black/[0.015] dark:bg-white/[0.015]">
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
                className="w-5.5 h-5.5 rounded-full object-cover object-top shrink-0 ring-1 ring-black/10 dark:ring-white/15 group-hover/profile:ring-[#c81e32] transition"
              />
              <span className="text-[11px] font-semibold text-[var(--text-secondary)] group-hover/profile:text-[#c81e32] truncate transition">
                {item.developerOrSource}
              </span>
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenDetail();
              }}
              aria-label={`View details for ${item.title}`}
              className="w-7 h-7 rounded-full bg-[#c81e32]/[0.09] text-[#c81e32] border border-[#c81e32]/25 active:bg-[#c81e32] active:text-white grid place-items-center shrink-0 transition"
            >
              <Icon name="arrow" size={12} />
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      onClick={onOpenDetail}
      className={`group ios-card rounded-[8px] overflow-hidden flex flex-col justify-between h-full ${className}`}
    >
      <div className="flex-1 flex flex-col">
        <div
          onClick={(e) => {
            e.stopPropagation();
            onOpenVideo();
          }}
        >
          <DiscoverMediaFrame
            src={item.image}
            alt={item.title}
            isShort={false}
            compact
            className="aspect-[16/10]"
          >
            <div className="absolute inset-0 z-[1] bg-gradient-to-t from-black/55 via-black/10 to-black/15 pointer-events-none" />

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleSave();
              }}
              aria-label={isSaved ? "Unsave" : "Save"}
              className={`absolute top-2 right-2 z-10 w-7 h-7 rounded-full grid place-items-center backdrop-blur-md border transition ${
                isSaved
                  ? "rv-save-fill border-white/60 text-white"
                  : "bg-black/45 border-white/25 text-white"
              }`}
            >
              <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={13} />
            </button>

            <span className="absolute z-[2] inset-0 grid place-items-center pointer-events-none">
              <span className="w-8 h-8 rounded-full bg-white/92 text-[#11131a] group-hover:bg-[#c81e32] group-hover:text-white border border-white/40 group-hover:border-transparent shadow-[0_4px_12px_rgba(0,0,0,0.22)] grid place-items-center transition-all duration-200">
                <PlayArrowRoundedIcon sx={{ fontSize: 17 }} />
              </span>
            </span>

            <span className="pointer-events-none absolute z-[2] bottom-2 right-2 px-1.5 py-0.5 rounded-[4px] bg-black/75 text-white text-[9.5px] font-bold tabular">
              {item.duration}
            </span>
          </DiscoverMediaFrame>
        </div>

        <div className="p-3 pb-2.5 flex-1 flex flex-col justify-center space-y-1">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-bold text-[13.5px] tracking-[-0.015em] text-[var(--text-primary)] truncate">
              {item.title}
            </h3>
            <strong className="text-[13px] font-extrabold tracking-[-0.015em] text-[var(--accent)] tabular shrink-0">
              {item.price}
            </strong>
          </div>
          <div className="flex items-center justify-between gap-2">
            {item.location ? (
              <p className="flex items-center gap-1 text-[11px] font-medium text-[var(--text-secondary)] min-w-0">
                <Icon name="pin" size={10} className="text-[var(--text-tertiary)] shrink-0" />
                <span className="truncate">{item.location}</span>
              </p>
            ) : (
              <span />
            )}
            <span className="text-[10px] font-semibold text-[var(--text-tertiary)] shrink-0 truncate max-w-[44%]">
              {item.stage}
            </span>
          </div>
        </div>
      </div>

      <div className="px-3 h-[44px] shrink-0 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] bg-black/[0.015] dark:bg-white/[0.015]">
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
            className="w-5.5 h-5.5 rounded-full object-cover object-top shrink-0 ring-1 ring-black/10 dark:ring-white/15 group-hover/profile:ring-[#c81e32] transition"
          />
          <span className="text-[11px] font-semibold text-[var(--text-secondary)] group-hover/profile:text-[#c81e32] truncate transition">
            {item.developerOrSource}
          </span>
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpenDetail();
          }}
          className="!w-auto h-7 px-2.5 rounded-full bg-[#c81e32]/[0.09] text-[#c81e32] border border-[#c81e32]/25 active:bg-[#c81e32] active:text-white text-[10.5px] font-bold inline-flex items-center justify-center gap-1 shrink-0 transition"
        >
          <span>View Details</span>
          <Icon name="arrow" size={11} />
        </button>
      </div>
    </article>
  );
}

function MobilePropertyTypeRow({
  group,
  isSingleCategory,
  saved,
  toggle,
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
  onSelectCategory: (cat: PropertyCategory) => void;
  onResetCategory: () => void;
  onOpenVideo: (item: DiscoverPropertyVideo) => void;
  onEnquire: () => void;
  onProject: () => void;
  onProperty: () => void;
  onOpenProfile?: (author: { name: string; role?: string; avatar?: string }) => void;
}) {
  const railRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const count = group.items.length;
  const safeIndex = Math.max(0, Math.min(activeIndex, Math.max(0, count - 1)));
  const showLeftArrow = count > 1 && safeIndex > 0;
  const showRightArrow = count > 1 && safeIndex < count - 1;

  useEffect(() => {
    setActiveIndex(0);
    if (railRef.current) {
      railRef.current.scrollTo({ left: 0, behavior: "auto" });
    }
  }, [count]);

  const scrollToSlide = useCallback(
    (nextIndex: number) => {
      const clamped = Math.max(0, Math.min(nextIndex, count - 1));
      setActiveIndex(clamped);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          const rail = railRef.current;
          const slide = slideRefs.current[clamped];
          if (!rail || !slide) return;
          if (clamped === 0) {
            rail.scrollTo({ left: 0, behavior: "smooth" });
          } else if (clamped === count - 1) {
            rail.scrollTo({
              left: Math.max(0, rail.scrollWidth - rail.clientWidth),
              behavior: "smooth",
            });
          } else {
            const centeredLeft = Math.max(
              0,
              slide.offsetLeft - (rail.clientWidth - slide.offsetWidth) / 2,
            );
            rail.scrollTo({ left: centeredLeft, behavior: "smooth" });
          }
        });
      });
    },
    [count],
  );

  useEffect(() => {
    const rail = railRef.current;
    if (!rail || count <= 1) return;
    let settleTimer: number | undefined;

    const syncNearestSlide = () => {
      const maxScroll = Math.max(0, rail.scrollWidth - rail.clientWidth);
      if (rail.scrollLeft <= 8) {
        setActiveIndex(0);
        return;
      }
      if (maxScroll > 0 && rail.scrollLeft >= maxScroll - 8) {
        setActiveIndex(count - 1);
        return;
      }
      const railCenter = rail.scrollLeft + rail.clientWidth / 2;
      let bestIdx = safeIndex;
      let bestDist = Infinity;
      slideRefs.current.forEach((slide, idx) => {
        if (!slide) return;
        const center = slide.offsetLeft + slide.offsetWidth / 2;
        const dist = Math.abs(center - railCenter);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });
      setActiveIndex(bestIdx);
    };

    const onScroll = () => {
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(syncNearestSlide, 110);
    };

    rail.addEventListener("scroll", onScroll, { passive: true });
    rail.addEventListener("scrollend", syncNearestSlide, { passive: true });
    return () => {
      window.clearTimeout(settleTimer);
      rail.removeEventListener("scroll", onScroll);
      rail.removeEventListener("scrollend", syncNearestSlide);
    };
  }, [count, safeIndex]);

  return (
    <section aria-label={group.category.label} className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Modern3DTabIcon name={group.category.icon} active size={17} className="shrink-0" />
          <h2 className="text-[14.5px] font-bold tracking-[-0.015em] text-[var(--text-primary)] truncate">
            {group.category.label}
          </h2>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {isSingleCategory ? (
            <button
              type="button"
              onClick={onResetCategory}
              className="h-6 px-2 rounded-full bg-transparent border border-[var(--border-subtle)] text-[10.5px] font-bold text-[var(--text-secondary)]"
            >
              All
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onSelectCategory(group.category.id)}
              className="inline-flex items-center gap-0.5 text-[11.5px] font-bold text-[#c81e32] bg-transparent border-0 p-0 cursor-pointer"
            >
              <span>View all</span>
              <Icon name="chevron" size={13} />
            </button>
          )}
        </div>
      </div>

      <div className="relative">
        <div
          ref={railRef}
          className="relative flex items-stretch gap-2.5 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-1"
        >
          {group.items.map((item, idx) => (
            <div
              key={item.id}
              ref={(el) => {
                slideRefs.current[idx] = el;
              }}
              className={`shrink-0 flex ${
                count > 1
                  ? `w-[84%] ${idx === 0 ? "snap-start" : idx === count - 1 ? "snap-end" : "snap-center"}`
                  : "w-full snap-center"
              }`}
            >
              <MobileDiscoverCard
                item={item}
                isSaved={saved.has(item.id)}
                className="w-full"
                onToggleSave={() => toggle(item.id)}
                onOpenVideo={() => onOpenVideo(item)}
                onEnquire={onEnquire}
                onOpenDetail={item.market === "secondary" ? onProperty : onProject}
                onOpenProfile={onOpenProfile}
              />
            </div>
          ))}
        </div>

        {showLeftArrow && (
          <m.button
            key={`${group.category.id}-mobile-left`}
            type="button"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.16, ease: RV_EASE }}
            onClick={(e) => {
              e.stopPropagation();
              scrollToSlide(safeIndex - 1);
            }}
            aria-label={`Previous ${group.category.label}`}
            className="absolute left-0 top-[34%] -translate-y-1/2 z-20 w-7 h-7 rounded-full inline-flex items-center justify-center bg-white dark:bg-[#161a29] border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[#c81e32] hover:text-[#c81e32] shadow-[0_2px_10px_rgba(15,23,42,0.14)] transition cursor-pointer rv-pressable"
          >
            <ChevronLeftRoundedIcon sx={{ fontSize: 16 }} />
          </m.button>
        )}

        {showRightArrow && (
          <m.button
            key={`${group.category.id}-mobile-right`}
            type="button"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.16, ease: RV_EASE }}
            onClick={(e) => {
              e.stopPropagation();
              scrollToSlide(safeIndex + 1);
            }}
            aria-label={`Next ${group.category.label}`}
            className="absolute right-0 top-[34%] -translate-y-1/2 z-20 w-7 h-7 rounded-full inline-flex items-center justify-center bg-white dark:bg-[#161a29] border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[#c81e32] hover:text-[#c81e32] shadow-[0_2px_10px_rgba(15,23,42,0.14)] transition cursor-pointer rv-pressable"
          >
            <ChevronRightRoundedIcon sx={{ fontSize: 16 }} />
          </m.button>
        )}
      </div>
    </section>
  );
}

export function MobileDiscover({
  saved,
  toggle,
  onVideo,
  onProject,
  onProperty,
  onEnquire,
  onOpenProfile,
}: DiscoverProps) {
  const [market, setMarket] = useState<MarketSegment>("primary");
  const [category, setCategory] = useState<PropertyCategory>("All Properties");

  const hero = DISCOVER_HERO[market];
  const spotlight = DISCOVER_SPOTLIGHT[market];

  const stickySearch = useMobileStickySearch();
  const normalizedQuery = stickySearch.searchQuery.trim().toLowerCase();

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
    <section className="rv-page-mobile flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <div
          className="inline-flex items-center p-0.5 rounded-full rv-glass-tile border border-[var(--border-subtle)] shrink-0"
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
                onClick={() => setMarket(tab.id)}
                className={`relative isolate h-7.5 px-2.5 rounded-full inline-flex items-center gap-1 text-[11px] font-medium transition rv-pressable ${
                  active ? "text-white font-bold" : "text-[var(--text-secondary)]"
                }`}
              >
                {active && (
                  <m.span
                    layoutId="discover-main-mobile-market"
                    transition={RV_SPRING}
                    className="absolute inset-0 z-0 pointer-events-none rounded-full rv-accent-fill"
                  />
                )}
                <span className="relative z-10">{tab.shortTitle}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence initial={false}>
          {!stickySearch.isStuck && (
            <m.div
              key="discover-header-search"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.16, ease: RV_EASE }}
              className="flex-1 min-w-0"
            >
              <MobileSectionSearchTrigger
                active={stickySearch.searchOpen}
                hasQuery={normalizedQuery.length > 0}
                query={stickySearch.searchQuery}
                onClear={() => stickySearch.setSearchQuery("")}
                placeholder="Search properties…"
                onClick={() => stickySearch.setSearchOpen((v) => !v)}
                ariaLabel="Search discover properties"
              />
            </m.div>
          )}
        </AnimatePresence>
      </div>

      {isSwitchingView ? (
        <MobileDiscoverHeroSkeleton showTabsRow={!normalizedQuery} cardCount={3} />
      ) : (
        <>
      {!normalizedQuery && (
        <div className="space-y-2.5">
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
            className="relative h-[186px] rounded-[4px] overflow-hidden bg-black border border-[var(--border-subtle)] shadow-[var(--shadow-sm)]"
          >
            <img src={hero.image} alt={hero.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/45" />
            <div className="absolute top-0 left-0 right-0 flex items-start justify-between gap-2">
              <span className="px-2.5 py-1 rounded-br-[4px] rv-accent-fill text-[9.5px] font-bold tracking-wider uppercase text-white">
                {hero.ribbon}
              </span>
              <span className="px-2.5 py-1 rounded-bl-[4px] bg-black/70 backdrop-blur-md border-b border-l border-white/15 text-[9.5px] font-bold uppercase text-white tabular truncate">
                {hero.location}
              </span>
            </div>
            <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2.5">
              <div className="min-w-0 flex-1 space-y-0.5">
                <span className="block text-[9.5px] font-bold uppercase tracking-wider text-[#ffa3aa] truncate">
                  {hero.facts}
                </span>
                <strong className="block text-[15px] font-bold text-white leading-tight truncate">
                  {hero.title}
                </strong>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  market === "primary" ? onProject() : onProperty();
                }}
                className="btn-ios-primary !w-auto !min-h-[28px] h-[28px] px-2.5 rounded-[4px] text-[11px] font-bold inline-flex items-center gap-1 shrink-0"
              >
                <span>Inspect</span>
                <Icon name="arrow" size={12} />
              </button>
            </div>
          </div>

          <div
            onClick={market === "primary" ? onProject : onProperty}
            className="bg-white p-3 rounded-[4px] border border-black/[0.08] shadow-[var(--shadow-sm)] text-[#111116] flex items-center gap-3"
          >
            <img
              src={spotlight.image}
              alt={spotlight.title}
              className="w-14 h-14 rounded-[4px] object-cover border border-black/10 shrink-0"
            />
            <div className="min-w-0 flex-1 space-y-0.5">
              <div className="flex items-center gap-1.5">
                <span className="px-1.5 py-0.5 rounded-[2px] bg-white border border-[#c81e32]/35 text-[#c81e32] text-[8.5px] font-bold tracking-wider uppercase shrink-0">
                  {spotlight.badge}
                </span>
                <span className="text-[10px] font-medium text-[#5d5f6e] truncate">
                  {spotlight.subtitle}
                </span>
              </div>
              <strong className="block text-[13px] font-bold text-[#111116] truncate">
                {spotlight.title}
              </strong>
              <div className="pt-0.5 flex items-center justify-between gap-2">
                <span className="text-[12px] font-bold text-[#c81e32] tabular">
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
                    className="w-7 h-7 rounded-[4px] bg-[#0d7a3e] text-white shadow-[0_3px_10px_rgba(13,122,62,0.22)] grid place-items-center rv-pressable"
                  >
                    <Icon name="mail" size={13} />
                  </button>
                  <span
                    role="tooltip"
                    className="pointer-events-none absolute bottom-full right-0 mb-1.5 px-2 py-0.5 rounded-[4px] bg-[#111116] dark:bg-white text-white dark:text-[#111116] text-[10px] font-bold whitespace-nowrap opacity-0 group-hover/enquire:opacity-100 group-focus-within/enquire:opacity-100 transition shadow-sm z-30"
                  >
                    {spotlight.cta}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div
        ref={stickySearch.sentinelRef}
        className="h-px w-full pointer-events-none -my-2"
        aria-hidden="true"
      />

      <MobileStickyTabBar
        ariaLabel="Property types"
        stickyBarRef={stickySearch.stickyBarRef}
        isStuck={stickySearch.isStuck}
        showSearchControl
        searchOpen={stickySearch.searchOpen}
        onToggleSearch={() => stickySearch.setSearchOpen((v) => !v)}
        searchQuery={stickySearch.searchQuery}
        onChangeSearchQuery={stickySearch.setSearchQuery}
        searchPlaceholder="Search properties, users, companies…"
        previewItems={buildDiscoverSearchPreview(filteredItems, (item) =>
          item.market === "secondary" ? onProperty() : onProject(),
        )}
        totalMatches={filteredItems.length}
        inputRef={stickySearch.inputRef}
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
              className={`h-7.5 px-2.5 rounded-[4px] inline-flex items-center gap-1 text-[11px] whitespace-nowrap shrink-0 border transition rv-pressable ${
                active
                  ? "bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)] font-bold"
                  : "rv-glass-tile border-[var(--border-subtle)] text-[var(--text-secondary)] font-medium"
              }`}
            >
              <Modern3DTabIcon name={cat.icon} active={active} size={14} />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </MobileStickyTabBar>

      {filteredItems.length === 0 ? (
        <div className="rounded-[8px] bg-white/90 dark:bg-[#141724] border border-[var(--border-subtle)] p-6 text-center space-y-2">
          <strong className="block text-[13.5px] font-bold text-[var(--text-primary)]">
            No matching properties found
          </strong>
          <p className="text-[12px] text-[var(--text-secondary)]">
            No properties matched "{stickySearch.searchQuery.trim()}".
          </p>
          <button
            type="button"
            onClick={() => stickySearch.setSearchQuery("")}
            className="h-8 px-3.5 rounded-full bg-[#c81e32] text-white text-[11.5px] font-bold border-0 cursor-pointer"
          >
            Clear Search
          </button>
        </div>
      ) : isFeedView ? (
        <div className="space-y-3.5 overflow-x-hidden">
          {infiniteFeedItems.map(({ item, renderKey }) => (
            <MobileDiscoverCard
              key={renderKey}
              item={item}
              isSaved={saved.has(item.id)}
              onToggleSave={() => toggle(item.id)}
              onOpenVideo={() => openItemVideo(item)}
              onEnquire={onEnquire}
              onOpenDetail={item.market === "secondary" ? onProperty : onProject}
              onOpenProfile={onOpenProfile}
            />
          ))}

          {loadingMore && <MobileCardGridSkeleton count={1} />}

          <div ref={sentinelRef} className="py-3 flex items-center justify-center">
            {!loadingMore && (
              <button
                type="button"
                onClick={loadMore}
                className="h-8 px-4 rounded-full rv-glass-pill text-[11.5px] font-bold text-[var(--text-secondary)] rv-pressable"
              >
                Load More
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {groupedSections.map((group) => (
            <MobilePropertyTypeRow
              key={`${market}-${group.category.id}`}
              group={group}
              isSingleCategory={category !== "All Properties"}
              saved={saved}
              toggle={toggle}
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
