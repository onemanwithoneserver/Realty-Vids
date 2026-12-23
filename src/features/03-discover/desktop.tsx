import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import {
  DesktopCardGridSkeleton,
  GlassReveal,
  Icon,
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

export function DesktopDiscover({
  saved,
  toggle,
  onVideo,
  onProject,
  onProperty,
  onEnquire,
}: DiscoverProps) {
  const reduceMotion = useReducedMotion();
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
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFilterOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [filterOpen]);

  const hero = DISCOVER_HERO[market];
  const spotlight = DISCOVER_SPOTLIGHT[market];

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
    <section className="rv-page space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4 pb-2">
        <h1 className="ios-large-title text-[30px] xl:text-[34px] leading-tight">Discover</h1>

        <div
          className="inline-flex items-center p-1 rounded-full rv-glass-tile border border-[var(--border-subtle)]"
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
                className={`relative isolate h-9 px-4 rounded-full inline-flex items-center gap-2 text-[13px] font-medium transition cursor-pointer ${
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
      </header>

      <div className="flex flex-wrap items-center gap-2.5" role="tablist" aria-label="Property categories">
        {DISCOVER_CATEGORIES.map((cat) => {
          const active = category === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setCategory(cat.id)}
              className={`h-10 px-4 rounded-[4px] inline-flex items-center gap-2.5 text-[13px] whitespace-nowrap transition-all cursor-pointer shrink-0 rv-pressable border ${
                active
                  ? "bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)] font-bold"
                  : "rv-glass-tile border-[var(--border-subtle)] text-[var(--text-secondary)] font-medium hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Modern3DTabIcon name={cat.icon} active={active} size={20} />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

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
          className="xl:col-span-7 relative min-h-[340px] rounded-[4px] overflow-hidden bg-black border border-[var(--border-subtle)] shadow-[var(--shadow-md)] group cursor-pointer"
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
              className="btn-ios-primary !w-auto !min-h-[38px] h-[38px] px-4 rounded-[4px] text-[12.5px] font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <span>{hero.ctaLabel}</span>
              <Icon name="arrow" size={15} />
            </button>
          </div>
        </div>

        <div className="xl:col-span-5 flex flex-col justify-between gap-4">
          <div className="flex-1 min-h-[160px] bg-white rounded-[4px] border border-black/[0.08] shadow-[var(--shadow-sm)] grid place-items-center p-4">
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
              className="w-[82px] h-[82px] rounded-[4px] object-cover border border-black/10 shrink-0 group-hover:scale-105 transition duration-500"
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
              <div className="pt-1.5 flex items-center justify-between gap-2">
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

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <span className="text-[13px] font-bold text-[var(--text-primary)]">
          {market === "primary" ? "Primary Market Videos" : "Secondary Market Videos"}{" "}
        </span>

        <div ref={filterRef} className="relative shrink-0">
          <button
            type="button"
            onClick={() => setFilterOpen((v) => !v)}
            aria-haspopup="listbox"
            aria-expanded={filterOpen}
            className={`h-9 px-3.5 rounded-full text-[12px] font-bold inline-flex items-center gap-1.5 transition cursor-pointer rv-pressable ${
              subFilter !== "All" || filterOpen
                ? "rv-accent-fill text-white border-0 shadow-[var(--accent-glow)]"
                : "rv-glass-pill text-[var(--text-primary)] hover:border-[var(--accent-border)]"
            }`}
          >
            <Icon name="filter" size={15} />
            <span>{subFilter === "All" ? "Filter" : subFilter}</span>
            <Icon
              name="expand"
              size={14}
              className={`transition-transform duration-150 ${filterOpen ? "rotate-180" : ""}`}
            />
          </button>

          <AnimatePresence>
            {filterOpen && (
              <m.div
                role="listbox"
                aria-label="Filter stage"
                initial={reduceMotion ? false : { opacity: 0, y: -6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -4, scale: 0.97 }}
                transition={{ duration: 0.15, ease: RV_EASE }}
                className="absolute right-0 top-[calc(100%+8px)] w-52 p-1.5 rounded-[4px] ios-glass-heavy border border-[var(--border-strong)] shadow-[var(--shadow-lg)] z-40 space-y-0.5"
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
                      className={`w-full h-9 px-3 rounded-[4px] flex items-center justify-between gap-2 text-left text-[12.5px] border-0 transition cursor-pointer ${
                        active
                          ? "bg-[var(--accent-soft)] text-[var(--accent)] font-bold"
                          : "bg-transparent text-[var(--text-secondary)] font-medium hover:bg-[var(--bg-glass-tile)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      <span>{option}</span>
                      {active && <Icon name="check" size={16} />}
                    </button>
                  );
                })}
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <GlassReveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 rv-stagger">
        {infiniteItems.map(({ item, renderKey }) => {
          const isSaved = saved.has(item.id);
          const detailFn = item.market === "secondary" ? onProperty : onProject;

          return (
            <m.article
              key={renderKey}
              onClick={detailFn}
              whileHover={reduceMotion ? undefined : { y: -3 }}
              transition={{ duration: 0.2, ease: RV_EASE }}
              className="group ios-card ios-card-interactive overflow-hidden flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="relative aspect-[16/10] bg-black overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-black/45" />

                  <span className="absolute top-0 left-0 px-3 py-1 rounded-br-[4px] bg-black/70 backdrop-blur-md border-b border-r border-white/15 text-[10.5px] font-bold text-white">
                    {item.badge}
                  </span>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggle(item.id);
                    }}
                    aria-label={isSaved ? "Unsave property" : "Save property"}
                    className={`absolute top-1.5 right-1.5 w-8 h-8 rounded-full grid place-items-center backdrop-blur-md border transition cursor-pointer ${
                      isSaved
                        ? "rv-save-fill border-white/60 text-white"
                        : "bg-black/55 border-white/30 text-white hover:bg-black/80"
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
                    className="group/tour absolute bottom-1.5 left-1.5 h-7 pl-1.5 pr-2.5 rounded-full bg-black/75 hover:bg-[#c81e32] backdrop-blur-md border border-white/25 text-white text-[11px] font-medium inline-flex items-center gap-1.5 transition tabular cursor-pointer"
                  >
                    <span className="w-4 h-4 rounded-full bg-[#c81e32] group-hover/tour:bg-white/20 grid place-items-center shrink-0">
                      <Icon name="playTriangle" size={10} className="text-white" />
                    </span>
                    <span>Tour · {item.duration}</span>
                  </button>
                </div>

                <div className="p-4 space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-[var(--text-tertiary)] uppercase tracking-wider">
                    <span className="truncate">
                      {item.location} · {item.verifiedLabel}
                    </span>
                    <span className="shrink-0 text-[var(--emerald)] font-bold">{item.trendDelta}</span>
                  </div>

                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-bold text-[16.5px] text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors truncate">
                      {item.title}
                    </h3>
                    <strong className="font-bold text-[16px] text-[var(--accent)] tabular shrink-0">
                      {item.price}
                    </strong>
                  </div>

                  <p className="text-[12.5px] text-[var(--text-secondary)] truncate">
                    {item.config} · {item.developerOrSource}
                  </p>
                </div>
              </div>

              <div className="px-4 pb-3.5 pt-2.5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2.5">
                <div className="relative group/enquire shrink-0">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onEnquire();
                    }}
                    title="Enquire"
                    aria-label="Enquire"
                    className="w-9 h-9 rounded-[4px] bg-[#0d7a3e] hover:bg-[#096131] text-white shadow-[0_4px_12px_rgba(13,122,62,0.22)] hover:shadow-[0_6px_18px_rgba(13,122,62,0.3)] grid place-items-center transition rv-pressable cursor-pointer"
                  >
                    <Icon name="mail" size={15} />
                  </button>
                  <span
                    role="tooltip"
                    className="pointer-events-none absolute bottom-full left-0 mb-1.5 px-2 py-0.5 rounded-[4px] bg-[#111116] dark:bg-white text-white dark:text-[#111116] text-[10.5px] font-bold whitespace-nowrap opacity-0 group-hover/enquire:opacity-100 group-focus-within/enquire:opacity-100 transition shadow-sm z-30"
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
                  className="!w-auto btn-ios-primary !min-h-[36px] h-9 px-4 rounded-[4px] text-[12.5px] font-bold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
                >
                  <span>View Details</span>
                  <Icon name="arrow" size={15} />
                </button>
              </div>
            </m.article>
          );
        })}
      </GlassReveal>

      {loadingMore && (
        <div className="pt-2">
          <DesktopCardGridSkeleton count={3} columns="grid-cols-1 md:grid-cols-2 lg:grid-cols-3" />
        </div>
      )}

      <div ref={sentinelRef} className="py-4 flex items-center justify-center">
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
    </section>
  );
}
