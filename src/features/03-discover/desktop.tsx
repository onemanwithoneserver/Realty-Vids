import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import {
  FeaturedVideoBanner,
  GlassReveal,
  Icon,
  Modern3DTabIcon,
  RV_EASE,
  RV_SPRING,
} from "../../components/common";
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

export function DesktopDiscover({
  saved,
  toggle,
  onVideo,
  onProject,
  onProperty,
  onEnquire,
  previewPaused,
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
    <section className="rv-page">
      <div className="mb-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]">
          <div className="min-w-0">
            <h1 className="ios-large-title text-[30px] xl:text-[34px] leading-tight">
              Discover
            </h1>
          </div>

          <div
            role="tablist"
            aria-label="Market segment"
            className="inline-flex items-center p-1 rounded-full rv-glass-pill border border-[var(--border-strong)] shadow-[var(--shadow-xs)] shrink-0"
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
                  className={`relative isolate h-10 px-4 rounded-full inline-flex items-center gap-2 text-[13px] transition cursor-pointer rv-pressable ${
                    isActive
                      ? "text-white font-bold"
                      : "text-[var(--text-secondary)] font-semibold hover:text-[var(--text-primary)]"
                  }`}
                >
                  {isActive && (
                    <m.span
                      layoutId="discover-desktop-market-pill"
                      transition={RV_SPRING}
                      className="absolute inset-0 z-0 pointer-events-none rounded-full rv-accent-fill shadow-[var(--accent-glow)]"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-2">
                    <Modern3DTabIcon name={tab.icon} active={isActive} size={20} />
                    <span className="whitespace-nowrap">{tab.title}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative flex items-center justify-between gap-4 pt-3.5">
          <div
            className="flex items-center gap-2 overflow-x-auto no-scrollbar min-w-0 flex-1 py-0.5"
            role="tablist"
            aria-label="Property categories"
          >
            {DISCOVER_CATEGORIES.map((cat) => {
              const isActive = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setCategory(cat.id)}
                  className={`relative isolate h-10 px-3.5 rounded-[4px] inline-flex items-center gap-2.5 text-[13px] whitespace-nowrap transition-all cursor-pointer shrink-0 rv-pressable border ${
                    isActive
                      ? "bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)] font-extrabold shadow-[var(--shadow-xs)]"
                      : "rv-glass-tile border-[var(--border-subtle)] text-[var(--text-secondary)] font-semibold hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <Modern3DTabIcon name={cat.icon} active={isActive} size={18} />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          <div ref={filterRef} className="relative py-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setFilterOpen((v) => !v)}
              aria-haspopup="listbox"
              aria-expanded={filterOpen}
              className={`h-8 px-3 rounded-full text-[12px] font-bold inline-flex items-center gap-1.5 transition cursor-pointer rv-pressable ${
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
      </div>

      <div className="mb-7">
        <FeaturedVideoBanner
          image={hero.image}
          videoSrc={hero.videoSrc}
          eyebrow={hero.eyebrow}
          title={hero.title}
          creator={hero.creator}
          category={`${market === "primary" ? "Primary Market" : "Secondary Market"} · ${category}`}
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

      <div className="flex items-center justify-between gap-3 mb-4">
        <h2 className="ios-section-title text-[22px]">
          {market === "primary" ? "Primary Market Walkthroughs" : "Secondary Market Walkthroughs"}
        </h2>
        <span className="text-[12px] font-semibold text-[var(--text-secondary)] tabular">
          {filteredItems.length} videos
        </span>
      </div>

      {filteredItems.length === 0 ? (
        <div className="ios-card p-10 text-center">
          <p className="text-[14.5px] font-bold text-[var(--text-primary)]">
            No {market === "primary" ? "primary" : "secondary"} videos match this selection.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("All Properties");
              setSubFilter("All");
            }}
            className="mt-3 h-9 px-4 rounded-full rv-accent-fill text-white text-[12px] font-bold cursor-pointer"
          >
            Show All
          </button>
        </div>
      ) : (
        <GlassReveal className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 rv-stagger">
          {filteredItems.map((item) => {
            const isSaved = saved.has(item.id);
            return (
              <m.article
                key={item.id}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.2, ease: RV_EASE }}
                className="group ios-card ios-card-interactive overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div
                    onClick={() => openItemVideo(item)}
                    className="relative aspect-[16/10] bg-black overflow-hidden cursor-pointer"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/15 to-black/28" />

                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/68 backdrop-blur-md border border-white/20 text-white text-[10.5px] font-bold">
                        <span className="w-4 h-4 rounded-full bg-[#c81e32] grid place-items-center shrink-0">
                          <Icon name="playTriangle" size={11} className="text-white" />
                        </span>
                        <span className="tabular">{item.duration}</span>
                        <span className="opacity-55">·</span>
                        <span>{item.badge}</span>
                      </span>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggle(item.id);
                        }}
                        aria-label={isSaved ? "Unsave" : "Save"}
                        className={`w-8 h-8 rounded-full grid place-items-center backdrop-blur-md border transition cursor-pointer ${
                          isSaved
                            ? "rv-save-fill text-white border-white/60"
                            : "bg-black/50 border-white/25 text-white hover:bg-black/75"
                        }`}
                      >
                        <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={15} />
                      </button>
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                      <div className="min-w-0">
                        <span className="block text-[11px] font-semibold text-white/85 truncate">
                          {item.views} views · {item.location}
                        </span>
                        <strong className="block text-[17px] font-extrabold text-white tabular leading-tight">
                          {item.price}
                        </strong>
                      </div>
                      <span className="px-2 py-0.5 rounded-[2px] bg-emerald-950/80 border border-emerald-400/40 text-emerald-200 text-[10.5px] font-bold shrink-0">
                        {item.trendDelta}
                      </span>
                    </div>
                  </div>

                  <div className="p-4 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="ios-eyebrow truncate">{item.developerOrSource}</span>
                      <span className="text-[10.5px] font-bold text-[var(--emerald)] inline-flex items-center gap-1 shrink-0">
                        <Icon name="verified" size={13} />
                        {item.verifiedLabel}
                      </span>
                    </div>

                    <h3
                      onClick={item.market === "primary" ? onProject : onProperty}
                      className="font-extrabold text-[16.5px] leading-snug text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors cursor-pointer line-clamp-1"
                    >
                      {item.title}
                    </h3>

                    <p className="text-[12px] font-medium text-[var(--text-secondary)]">
                      {item.config} · {item.possessionOrAge}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {item.amenities.map((amenity) => (
                        <span
                          key={amenity}
                          className="px-2 py-0.5 rounded-[2px] rv-glass-tile text-[10.5px] font-semibold text-[var(--text-secondary)]"
                        >
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-4 py-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => openItemVideo(item)}
                    className="h-8 px-3 rounded-[4px] rv-glass-tile text-[11.5px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Icon name="playTriangle" size={14} className="text-[#c81e32] dark:text-[#ff7a85]" />
                    <span>Watch Video</span>
                  </button>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={onEnquire}
                      className="h-8 px-2.5 rounded-[4px] rv-glass-tile text-[11.5px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      Enquire
                    </button>
                    <button
                      type="button"
                      onClick={item.market === "primary" ? onProject : onProperty}
                      className="h-8 px-3 rounded-[4px] rv-glass-tile group-hover:bg-[var(--accent)] group-hover:border-transparent text-[var(--text-primary)] group-hover:text-white inline-flex items-center gap-1 text-[11.5px] font-bold transition-all cursor-pointer"
                    >
                      <span>{item.market === "primary" ? "Project" : "Property"}</span>
                      <Icon name="arrow" size={13} />
                    </button>
                  </div>
                </div>
              </m.article>
            );
          })}
        </GlassReveal>
      )}
    </section>
  );
}
