import { useMemo, useState } from "react";
import { m } from "framer-motion";
import { FeaturedVideoBanner, Icon, RV_SPRING } from "../../components/common";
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
  const [compareIds, setCompareIds] = useState<string[]>(["disc-p1", "disc-s1"]);
  const [showCompare, setShowCompare] = useState(false);

  const hero = DISCOVER_HERO[market];

  const handleMarketSwitch = (next: MarketSegment) => {
    setMarket(next);
    setSubFilter("All");
  };

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const filteredItems = useMemo(() => {
    return DISCOVER_ITEMS.filter((item) => {
      if (item.market !== market) return false;
      if (category !== "All Properties" && item.category !== category) return false;
      if (subFilter !== "All" && item.stage !== subFilter) return false;
      return true;
    });
  }, [market, category, subFilter]);

  const compareItems = useMemo(
    () => DISCOVER_ITEMS.filter((item) => compareIds.includes(item.id)),
    [compareIds],
  );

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
      {/* Primary vs Secondary Switcher Cards */}
      <div className="grid grid-cols-2 gap-2.5 mb-3.5" role="tablist" aria-label="Market segment">
        {DISCOVER_MARKETS.map((tab) => {
          const isActive = market === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleMarketSwitch(tab.id)}
              className={`relative text-left p-3 rounded-[4px] border transition rv-pressable overflow-hidden ${
                isActive
                  ? "ios-card border-[var(--accent-border)] bg-[var(--accent-soft)]/35"
                  : "ios-card"
              }`}
            >
              <span
                className={`absolute left-0 top-0 bottom-0 w-[3px] ${
                  isActive ? "bg-[var(--accent)]" : "bg-transparent"
                }`}
              />
              <strong className="block text-[14px] font-extrabold text-[var(--text-primary)] leading-tight">
                {tab.title}
              </strong>
              <span className="block mt-1 text-[10.5px] text-[var(--text-secondary)] leading-snug line-clamp-2">
                {tab.subtitle}
              </span>
            </button>
          );
        })}
      </div>

      {/* Category Underline Bar */}
      <div className="-mx-4 px-4 mb-3.5 border-b border-[var(--border-subtle)] flex items-center gap-1 overflow-x-auto no-scrollbar">
        {DISCOVER_CATEGORIES.map((cat) => {
          const isActive = category === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`relative px-2.5 py-2.5 inline-flex items-center gap-1.5 text-[12px] whitespace-nowrap shrink-0 border-0 bg-transparent ${
                isActive
                  ? "text-[var(--text-primary)] font-extrabold"
                  : "text-[var(--text-secondary)] font-medium"
              }`}
            >
              <Icon
                name={cat.icon}
                size={15}
                className={isActive ? "text-[#c81e32] dark:text-[#ff7a85]" : "text-[var(--text-tertiary)]"}
              />
              <span>{cat.label}</span>
              {isActive && (
                <m.span
                  layoutId="discover-mobile-cat-underline"
                  transition={RV_SPRING}
                  className="absolute left-1.5 right-1.5 bottom-0 h-[2px] rounded-full bg-[#c81e32] dark:bg-[#ff7a85]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Featured Video Banner */}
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

      {/* Sub-Filters + Compare Toggle */}
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <span className="ios-eyebrow">
          {market === "primary" ? "New & Upcoming Videos" : "Resale & Ready Videos"}
        </span>
        <button
          type="button"
          onClick={() => setShowCompare((v) => !v)}
          className={`h-7 px-2.5 rounded-full text-[11px] font-bold inline-flex items-center gap-1 rv-pressable ${
            showCompare
              ? "rv-accent-fill text-white border-0"
              : "rv-glass-pill text-[var(--text-primary)]"
          }`}
        >
          <Icon name="tune" size={13} />
          <span>Compare ({compareItems.length})</span>
        </button>
      </div>

      {/* Mobile Compare Cards Drawer */}
      {showCompare && compareItems.length > 0 && (
        <div className="ios-card p-3.5 mb-3.5 border-[var(--accent-border)] space-y-2.5">
          <div className="flex items-center justify-between">
            <strong className="text-[13px] font-extrabold text-[var(--text-primary)]">
              Primary vs Resale Compare
            </strong>
            <button
              type="button"
              onClick={() => setShowCompare(false)}
              className="text-[11px] font-bold text-[var(--accent)] bg-transparent border-0 p-0"
            >
              Done
            </button>
          </div>
          <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1">
            {compareItems.map((item) => (
              <div
                key={item.id}
                className="min-w-[205px] p-3 rounded-[4px] rv-glass-tile shrink-0 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`px-1.5 py-0.5 rounded-[2px] text-[9px] font-extrabold uppercase ${
                      item.market === "primary"
                        ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                        : "bg-[var(--emerald-soft)] text-[var(--emerald)]"
                    }`}
                  >
                    {item.market === "primary" ? "Primary" : "Resale"}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleCompare(item.id)}
                    className="text-[var(--text-tertiary)] bg-transparent border-0 p-0"
                    aria-label="Remove from compare"
                  >
                    <Icon name="close" size={13} />
                  </button>
                </div>
                <strong className="block text-[13px] font-extrabold text-[var(--text-primary)] line-clamp-1">
                  {item.title}
                </strong>
                <div className="text-[13px] font-extrabold text-[var(--accent)] tabular">
                  {item.price}
                </div>
                <div className="text-[10.5px] text-[var(--text-secondary)]">
                  {item.possessionOrAge}
                </div>
                <div className="text-[10.5px] font-bold text-[var(--emerald)]">
                  {item.trendDelta}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Stage Filter Pills */}
      <div className="-mx-4 px-4 py-1 mb-3.5 flex items-center gap-2 overflow-x-auto no-scrollbar">
        {DISCOVER_SUB_FILTERS[market].map((pill) => {
          const active = subFilter === pill;
          return (
            <button
              key={pill}
              type="button"
              onClick={() => setSubFilter(pill)}
              className={`relative isolate min-h-[32px] px-3 rounded-full text-[11.5px] font-semibold shrink-0 transition rv-pressable ${
                active
                  ? "text-white font-bold border-0"
                  : "rv-glass-pill text-[var(--text-secondary)]"
              }`}
            >
              {active && (
                <m.span
                  layoutId="discover-mobile-subfilter"
                  transition={RV_SPRING}
                  className="absolute inset-0 z-0 pointer-events-none rounded-full rv-accent-fill"
                />
              )}
              <span className="relative z-10">{pill}</span>
            </button>
          );
        })}
      </div>

      {/* Video Cards List */}
      <div className="space-y-3.5">
        {filteredItems.map((item) => {
          const isSaved = saved.has(item.id);
          const isCompared = compareIds.includes(item.id);
          return (
            <article key={item.id} className="ios-card overflow-hidden">
              <div
                onClick={() => openItemVideo(item)}
                className="relative aspect-[16/9] bg-black overflow-hidden cursor-pointer"
              >
                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/15 to-black/25" />

                <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-black/65 backdrop-blur-md border border-white/20 text-white text-[10px] font-bold">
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
                    {item.developerOrSource} · {item.reraOrVerified}
                  </span>
                  <h3
                    onClick={item.market === "primary" ? onProject : onProperty}
                    className="mt-0.5 font-extrabold text-[15.5px] text-[var(--text-primary)] leading-snug"
                  >
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-[11.5px] text-[var(--text-secondary)]">
                    {item.config} · {item.possessionOrAge}
                  </p>
                </div>

                <p className="text-[11px] text-[var(--text-secondary)] p-2 rounded-[4px] rv-glass-tile leading-snug">
                  {item.historyOrTrend}
                </p>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--border-subtle)]">
                  <button
                    type="button"
                    onClick={() => toggleCompare(item.id)}
                    className={`h-8 px-2.5 rounded-[4px] text-[11px] font-bold inline-flex items-center gap-1 ${
                      isCompared
                        ? "bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)]"
                        : "rv-glass-tile text-[var(--text-secondary)]"
                    }`}
                  >
                    <Icon name={isCompared ? "check" : "plus"} size={13} />
                    <span>{isCompared ? "Added" : "Compare"}</span>
                  </button>

                  <div className="flex items-center gap-1.5">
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
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
