import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import {
  Icon,
  MobileCardGridSkeleton,
  Modern3DTabIcon,
  RV_EASE,
  RV_SPRING,
} from "../../components/common";
import { useInfiniteFeedItems } from "../../lib/feed-utils";
import {
  DISCOVER_CATEGORIES,
  DISCOVER_HERO,
  DISCOVER_ITEMS,
  DISCOVER_MARKETS,
  DISCOVER_SPOTLIGHT,
  DISCOVER_SUB_FILTERS,
  type DiscoverPropertyVideo,
  type DiscoverProps,
  type MarketSegment,
  type PropertyCategory,
} from "./data";

export function MobileDiscover({
  saved,
  toggle,
  onVideo,
  onProject,
  onProperty,
  onEnquire,
}: DiscoverProps) {
  const [market, setMarket] = useState<MarketSegment>("primary");
  const [category, setCategory] = useState<PropertyCategory>("All Properties");
  const [subFilter, setSubFilter] = useState("All");
  const [filterOpen, setFilterOpen] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!filterOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!filterRef.current?.contains(e.target as Node)) setFilterOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [filterOpen]);

  const hero = DISCOVER_HERO[market];
  const spotlight = DISCOVER_SPOTLIGHT[market];
  const selectedCategory =
    DISCOVER_CATEGORIES.find((c) => c.id === category) ?? DISCOVER_CATEGORIES[0];

  const handleMarketSwitch = (next: MarketSegment) => {
    setMarket(next);
    setSubFilter("All");
    setFilterOpen(false);
  };

  const filteredItems = useMemo(() => {
    const exact = DISCOVER_ITEMS.filter((item) => {
      if (item.market !== market) return false;
      if (category !== "All Properties" && item.category !== category) return false;
      if (subFilter !== "All" && item.stage !== subFilter) return false;
      return true;
    });
    if (exact.length > 0) return exact;
    return DISCOVER_ITEMS.filter((item) => item.market === market);
  }, [market, category, subFilter]);

  const { entries: infiniteItems, loadingMore, sentinelRef, loadMore } = useInfiniteFeedItems(
    filteredItems,
    `${market}-${category}-${subFilter}`,
    6,
    6,
  );

  const openItemVideo = (item: DiscoverPropertyVideo) => {
    onVideo(item.market === "primary" ? "project" : "property", "landscape", {
      title: item.title,
      creator: item.developerOrSource,
      creatorMeta: `${item.location} · ${item.price}`,
      poster: item.image,
      eyebrow: `${item.badge.toUpperCase()} · ${item.duration}`,
      videoSrc: item.videoSrc,
    });
  };

  return (
    <section className="rv-page-mobile space-y-3.5">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h1 className="ios-large-title text-[24px] leading-tight">Discover</h1>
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
                  className={`relative isolate h-8 px-2.5 rounded-full inline-flex items-center gap-1 text-[11.5px] font-medium transition rv-pressable ${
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
        </div>
      </div>

      <div className="-mx-3 px-3 flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
        {DISCOVER_CATEGORIES.map((cat) => {
          const active = category === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`h-9 px-3 rounded-[4px] inline-flex items-center gap-1.5 text-[12px] whitespace-nowrap shrink-0 border transition rv-pressable ${
                active
                  ? "bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)] font-bold"
                  : "rv-glass-tile border-[var(--border-subtle)] text-[var(--text-secondary)] font-medium"
              }`}
            >
              <Modern3DTabIcon name={cat.icon} active={active} size={17} />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      <div className="space-y-3">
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
          className="relative h-[196px] rounded-[4px] overflow-hidden bg-black border border-[var(--border-subtle)] shadow-[var(--shadow-sm)]"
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
              className="btn-ios-primary !w-auto !min-h-[30px] h-[30px] px-3 rounded-[4px] text-[11px] font-bold inline-flex items-center gap-1 shrink-0"
            >
              <span>Inspect</span>
              <Icon name="arrow" size={12} />
            </button>
          </div>
        </div>

        <div className="bg-white p-3 rounded-[4px] border border-black/[0.08] shadow-[var(--shadow-sm)] text-[#111116] flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-9 h-9 rounded-[4px] bg-[#f8fafc] border border-black/[0.07] grid place-items-center shrink-0">
              <Modern3DTabIcon name={selectedCategory.icon} active size={20} />
            </span>
            <div className="min-w-0">
              <strong className="block text-[13.5px] font-bold text-[#111116] truncate">
                {selectedCategory.label} · {selectedCategory.avgPrice}
              </strong>
              <span className="block text-[10.5px] text-[#5d5f6e] truncate">
                {selectedCategory.tagline}
              </span>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-[#0d7a3e]/10 text-[#0d7a3e] text-[10.5px] font-bold tabular shrink-0">
            {selectedCategory.yoyGrowth}
          </span>
        </div>

        <div
          onClick={market === "primary" ? onProject : onProperty}
          className="bg-white p-3 rounded-[4px] border border-black/[0.08] shadow-[var(--shadow-sm)] text-[#111116] flex items-center gap-3"
        >
          <img
            src={spotlight.image}
            alt={spotlight.title}
            className="w-16 h-16 rounded-[4px] object-cover border border-black/10 shrink-0"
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
            <strong className="block text-[13.5px] font-bold text-[#111116] truncate">
              {spotlight.title}
            </strong>
            <div className="pt-1 flex items-center justify-between gap-2">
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

      <div className="flex items-center justify-between gap-2">
        <span className="ios-eyebrow">
          {market === "primary" ? "Primary Market" : "Secondary Market"} · {filteredItems.length} videos
        </span>

        <div ref={filterRef} className="relative shrink-0">
          <button
            type="button"
            onClick={() => setFilterOpen((v) => !v)}
            aria-haspopup="listbox"
            aria-expanded={filterOpen}
            className={`h-8 px-3 rounded-full text-[11px] font-bold inline-flex items-center gap-1.5 transition rv-pressable ${
              subFilter !== "All" || filterOpen
                ? "rv-accent-fill text-white border-0"
                : "rv-glass-pill text-[var(--text-primary)]"
            }`}
          >
            <Icon name="filter" size={14} />
            <span>{subFilter === "All" ? "Filter" : subFilter}</span>
            <Icon
              name="expand"
              size={13}
              className={`transition-transform duration-150 ${filterOpen ? "rotate-180" : ""}`}
            />
          </button>

          <AnimatePresence>
            {filterOpen && (
              <m.div
                role="listbox"
                aria-label="Filter stage"
                initial={{ opacity: 0, y: -6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.97 }}
                transition={{ duration: 0.15, ease: RV_EASE }}
                className="absolute right-0 top-[calc(100%+6px)] w-48 p-1.5 rounded-[4px] ios-glass-heavy border border-[var(--border-strong)] shadow-[var(--shadow-lg)] z-40 space-y-0.5"
              >
                {DISCOVER_SUB_FILTERS[market].map((option) => {
                  const active = subFilter === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      role="option"
                      aria-selected={active}
                      onClick={() => {
                        setSubFilter(option);
                        setFilterOpen(false);
                      }}
                      className={`w-full h-8 px-2.5 rounded-[4px] flex items-center justify-between gap-2 text-left text-[11.5px] border-0 transition ${
                        active
                          ? "bg-[var(--accent-soft)] text-[var(--accent)] font-bold"
                          : "bg-transparent text-[var(--text-secondary)] font-medium hover:bg-[var(--bg-glass-tile)]"
                      }`}
                    >
                      <span>{option}</span>
                      {active && <Icon name="check" size={14} />}
                    </button>
                  );
                })}
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="space-y-3.5">
        {infiniteItems.map(({ item, renderKey }) => {
          const isSaved = saved.has(item.id);
          const detailFn = item.market === "secondary" ? onProperty : onProject;

          return (
            <article key={renderKey} onClick={detailFn} className="group ios-card overflow-hidden">
              <div className="relative aspect-[16/10] bg-black">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/45" />
                <span className="absolute top-0 left-0 px-2.5 py-1 rounded-br-[4px] bg-black/70 backdrop-blur-md border-b border-r border-white/15 text-[10px] font-bold text-white">
                  {item.badge}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggle(item.id);
                  }}
                  aria-label="Save"
                  className={`absolute top-1.5 right-1.5 w-8 h-8 rounded-full grid place-items-center backdrop-blur-md border transition ${
                    isSaved
                      ? "rv-save-fill border-white/60 text-white"
                      : "bg-black/55 border-white/30 text-white"
                  }`}
                >
                  <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={15} />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    openItemVideo(item);
                  }}
                  className="absolute bottom-1.5 left-1.5 h-7 pl-1.5 pr-2.5 rounded-full bg-black/75 backdrop-blur-md border border-white/25 text-white text-[10.5px] font-medium inline-flex items-center gap-1.5 tabular"
                >
                  <span className="w-4 h-4 rounded-full bg-[#c81e32] grid place-items-center shrink-0">
                    <Icon name="playTriangle" size={10} className="text-white" />
                  </span>
                  <span>Tour · {item.duration}</span>
                </button>
              </div>

              <div className="p-3.5 space-y-1">
                <div className="flex items-center justify-between gap-2 text-[10.5px] font-medium text-[var(--text-tertiary)] uppercase tracking-wider">
                  <span className="truncate">
                    {item.location} · {item.verifiedLabel}
                  </span>
                  <span className="shrink-0 text-[var(--emerald)] font-bold">{item.trendDelta}</span>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="font-bold text-[15.5px] text-[var(--text-primary)] truncate">
                    {item.title}
                  </h2>
                  <strong className="text-[14.5px] font-bold text-[var(--accent)] tabular shrink-0">
                    {item.price}
                  </strong>
                </div>
                <p className="text-[12px] text-[var(--text-secondary)] truncate">
                  {item.config} · {item.developerOrSource}
                </p>

                <div className="flex items-center justify-between gap-2 pt-2.5 mt-2 border-t border-[var(--border-subtle)]">
                  <div className="relative group/enquire shrink-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onEnquire();
                      }}
                      title="Enquire"
                      aria-label="Enquire"
                      className="w-8 h-8 rounded-[4px] bg-[#0d7a3e] text-white shadow-[0_3px_10px_rgba(13,122,62,0.22)] grid place-items-center rv-pressable"
                    >
                      <Icon name="mail" size={14} />
                    </button>
                    <span
                      role="tooltip"
                      className="pointer-events-none absolute bottom-full left-0 mb-1.5 px-2 py-0.5 rounded-[4px] bg-[#111116] dark:bg-white text-white dark:text-[#111116] text-[10px] font-bold whitespace-nowrap opacity-0 group-hover/enquire:opacity-100 group-focus-within/enquire:opacity-100 transition shadow-sm z-30"
                    >
                      Enquire
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      detailFn();
                    }}
                    className="!w-auto btn-ios-primary !min-h-[32px] h-8 px-3.5 rounded-[4px] text-[12px] font-bold inline-flex items-center justify-center gap-1 shrink-0"
                  >
                    <span>View Details</span>
                    <Icon name="arrow" size={14} />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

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
    </section>
  );
}
