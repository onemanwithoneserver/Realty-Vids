import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { FeaturedVideoBanner, Icon, Modern3DTabIcon, RV_EASE, RV_SPRING } from "../../components/common";
import {
  DISCOVER_CATEGORIES,
  DISCOVER_HERO,
  DISCOVER_ITEMS,
  DISCOVER_MARKETS,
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
  previewPaused,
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

  const handleMarketSwitch = (next: MarketSegment) => {
    setMarket(next);
    setSubFilter("All");
    setFilterOpen(false);
  };

  const filteredItems = useMemo(() => {
    return DISCOVER_ITEMS.filter((item) => {
      if (item.market !== market) return false;
      if (category !== "All Properties" && item.category !== category) return false;
      if (subFilter !== "All" && item.stage !== subFilter) return false;
      return true;
    });
  }, [market, category, subFilter]);

  const openItemVideo = (item: DiscoverPropertyVideo) => {
    onVideo(item.market === "primary" ? "project" : "property", "landscape", {
      title: item.title,
      creator: item.developerOrSource,
      creatorMeta: `${item.location} · ${item.price}`,
      poster: item.image,
      eyebrow: `${item.badge} · ${item.duration}`,
      videoSrc: item.videoSrc,
    });
  };

  return (
    <section className="rv-page-mobile">
      <div className="mb-3.5">
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
          <h1 className="ios-large-title text-[22px] leading-none shrink-0">Discover</h1>

          <div
            role="tablist"
            aria-label="Market segment"
            className="inline-flex items-center p-0.5 rounded-full rv-glass-pill border border-[var(--border-strong)] shrink-0"
          >
            {DISCOVER_MARKETS.map((tab) => {
              const isActive = market === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleMarketSwitch(tab.id)}
                  className={`relative isolate h-8 px-2.5 rounded-full inline-flex items-center gap-1.5 text-[11px] transition rv-pressable ${
                    isActive
                      ? "text-white font-bold"
                      : "text-[var(--text-secondary)] font-semibold"
                  }`}
                >
                  {isActive && (
                    <m.span
                      layoutId="discover-mobile-market-pill"
                      transition={RV_SPRING}
                      className="absolute inset-0 z-0 pointer-events-none rounded-full rv-accent-fill"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1">
                    <Modern3DTabIcon name={tab.icon} active={isActive} size={16} />
                    <span className="whitespace-nowrap">
                      {tab.id === "primary" ? "Primary" : "Secondary"}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="-mx-1 px-1 pt-2.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {DISCOVER_CATEGORIES.map((cat) => {
            const isActive = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`relative h-9 px-3 rounded-[4px] inline-flex items-center gap-1.5 text-[11.5px] whitespace-nowrap shrink-0 border transition rv-pressable ${
                  isActive
                    ? "bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)] font-extrabold"
                    : "rv-glass-tile border-[var(--border-subtle)] text-[var(--text-secondary)] font-semibold"
                }`}
              >
                <Modern3DTabIcon name={cat.icon} active={isActive} size={16} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mb-4">
        <FeaturedVideoBanner
          image={hero.image}
          videoSrc={hero.videoSrc}
          eyebrow={hero.eyebrow}
          title={hero.title}
          creator={hero.creator}
          category={`${market === "primary" ? "Primary" : "Secondary"} · ${category}`}
          duration={hero.duration}
          summary={hero.summary}
          badge={hero.badge}
          verified
          previewPaused={previewPaused}
          onWatch={() =>
            onVideo(hero.kind, "landscape", {
              title: hero.title.replace("\n", " "),
              creator: hero.creator,
              creatorMeta: hero.badge,
              poster: hero.image,
              eyebrow: `${hero.eyebrow} · ${hero.duration}`,
              videoSrc: hero.videoSrc,
            })
          }
          onDetails={market === "primary" ? onProject : onProperty}
          detailsLabel={hero.detailsLabel}
        />
      </div>

      <div className="flex items-center justify-between gap-2 mb-3.5">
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
        {filteredItems.map((item) => {
          const isSaved = saved.has(item.id);
          return (
            <article key={item.id} className="ios-card overflow-hidden">
              <div
                onClick={() => openItemVideo(item)}
                className="relative aspect-[16/9] bg-black overflow-hidden cursor-pointer"
              >
                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/15 to-black/25" />

                <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-black/68 backdrop-blur-md border border-white/20 text-white text-[10px] font-bold">
                    <span className="w-3.5 h-3.5 rounded-full bg-[#c81e32] grid place-items-center">
                      <Icon name="playTriangle" size={10} className="text-white" />
                    </span>
                    <span className="tabular">{item.duration}</span>
                    <span>· {item.badge}</span>
                  </span>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggle(item.id);
                    }}
                    className={`w-8 h-8 rounded-full grid place-items-center backdrop-blur-md border ${
                      isSaved
                        ? "rv-save-fill text-white border-white/60"
                        : "bg-black/50 border-white/25 text-white"
                    }`}
                  >
                    <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={15} />
                  </button>
                </div>

                <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-end justify-between gap-2">
                  <div>
                    <span className="block text-[10.5px] text-white/85">{item.location}</span>
                    <strong className="block text-[16px] font-extrabold text-white tabular leading-tight">
                      {item.price}
                    </strong>
                  </div>
                  <span className="px-2 py-0.5 rounded-[2px] bg-emerald-950/80 border border-emerald-400/40 text-emerald-200 text-[10px] font-bold">
                    {item.trendDelta}
                  </span>
                </div>
              </div>

              <div className="p-3.5 space-y-2.5">
                <div>
                  <span className="ios-eyebrow">
                    {item.developerOrSource} · {item.verifiedLabel}
                  </span>
                  <h3
                    onClick={item.market === "primary" ? onProject : onProperty}
                    className="mt-0.5 font-extrabold text-[15px] text-[var(--text-primary)] leading-snug"
                  >
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-[11.5px] text-[var(--text-secondary)]">
                    {item.config} · {item.possessionOrAge}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--border-subtle)]">
                  <button
                    type="button"
                    onClick={onEnquire}
                    className="h-8 px-2.5 rounded-[4px] rv-glass-tile text-[11px] font-bold text-[var(--text-secondary)]"
                  >
                    Enquire
                  </button>
                  <button
                    type="button"
                    onClick={item.market === "primary" ? onProject : onProperty}
                    className="h-8 px-3 rounded-[4px] rv-accent-fill text-white text-[11.5px] font-bold inline-flex items-center gap-1"
                  >
                    <span>{item.market === "primary" ? "Project" : "Property"}</span>
                    <Icon name="arrow" size={13} />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
