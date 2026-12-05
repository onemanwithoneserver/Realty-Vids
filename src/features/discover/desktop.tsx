import { useMemo, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import {
  FeaturedVideoBanner,
  GlassReveal,
  Icon,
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
  const [compareIds, setCompareIds] = useState<string[]>(["disc-p1", "disc-s1"]);
  const [showCompareMatrix, setShowCompareMatrix] = useState(false);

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
    <section className="rv-page">
      {/* Top 2 Market Switcher Cards (Primary vs Secondary) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5" role="tablist" aria-label="Market segment">
        {DISCOVER_MARKETS.map((tab) => {
          const isActive = market === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleMarketSwitch(tab.id)}
              className={`group relative text-left p-5 rounded-[4px] border transition-all cursor-pointer rv-pressable overflow-hidden ${
                isActive
                  ? "ios-card border-[var(--accent-border)] bg-[var(--accent-soft)]/35 shadow-[var(--shadow-md)]"
                  : "ios-card hover:border-[var(--border-strong)]"
              }`}
            >
              <span
                className={`absolute left-0 top-0 bottom-0 w-[3.5px] transition-opacity ${
                  isActive ? "bg-[var(--accent)] opacity-100" : "bg-transparent opacity-0"
                }`}
              />
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2
                      className={`text-[19px] font-extrabold tracking-[-0.02em] transition-colors ${
                        isActive
                          ? "text-[var(--text-primary)]"
                          : "text-[var(--text-primary)] group-hover:text-[var(--accent)]"
                      }`}
                    >
                      {tab.title}
                    </h2>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-[var(--accent)] shrink-0" />
                    )}
                  </div>
                  <p className="mt-1 text-[13px] text-[var(--text-secondary)]">{tab.subtitle}</p>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-[4px] text-[11px] font-bold shrink-0 border ${
                    isActive
                      ? "bg-[var(--accent)] text-white border-transparent"
                      : "rv-glass-tile text-[var(--text-secondary)] border-[var(--border-subtle)]"
                  }`}
                >
                  {tab.countLabel}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Category Tab Strip (All Properties, Flats, Villas, Open Plots, Commercial) */}
      <div className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] mb-6 overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-1 sm:gap-2" role="tablist" aria-label="Property categories">
          {DISCOVER_CATEGORIES.map((cat) => {
            const isActive = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setCategory(cat.id)}
                className={`relative px-3.5 py-3 inline-flex items-center gap-2 text-[13.5px] whitespace-nowrap transition cursor-pointer border-0 bg-transparent ${
                  isActive
                    ? "text-[var(--text-primary)] font-extrabold"
                    : "text-[var(--text-secondary)] font-medium hover:text-[var(--text-primary)]"
                }`}
              >
                <Icon
                  name={cat.icon}
                  size={17}
                  className={isActive ? "text-[#c81e32] dark:text-[#ff7a85]" : "text-[var(--text-tertiary)]"}
                />
                <span>{cat.label}</span>
                {isActive && (
                  <m.span
                    layoutId="discover-desktop-cat-underline"
                    transition={RV_SPRING}
                    className="absolute left-2 right-2 bottom-0 h-[2.5px] rounded-full bg-[#c81e32] dark:bg-[#ff7a85]"
                  />
                )}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setShowCompareMatrix((v) => !v)}
          className={`mb-2 h-8 px-3.5 rounded-full text-[12px] font-bold inline-flex items-center gap-2 shrink-0 transition cursor-pointer rv-pressable ${
            showCompareMatrix
              ? "rv-accent-fill text-white border-0 shadow-[var(--accent-glow)]"
              : "rv-glass-pill text-[var(--text-primary)] hover:border-[var(--accent-border)]"
          }`}
        >
          <Icon name="tune" size={15} />
          <span>Compare Primary vs Resale ({compareItems.length})</span>
        </button>
      </div>

      {/* Full-width Featured Video Hero Banner */}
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

      {/* Cross-Segment Compare Panel (Primary & Secondary side-by-side) */}
      <AnimatePresence initial={false}>
        {showCompareMatrix && compareItems.length > 0 && (
          <m.div
            initial={reduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: RV_EASE }}
            className="ios-card p-6 mb-7 border-[var(--accent-border)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-[var(--border-subtle)]">
              <div>
                <span className="ios-eyebrow">Side-by-Side Evaluation</span>
                <h3 className="ios-section-title text-[20px] mt-0.5">
                  Compare New Launches &amp; Resale Properties
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowCompareMatrix(false)}
                className="h-8 px-3 rounded-full rv-glass-pill text-[12px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1 cursor-pointer"
              >
                <Icon name="close" size={14} />
                <span>Hide Compare</span>
              </button>
            </div>

            <div className="overflow-x-auto no-scrollbar">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)]">
                    <th className="py-2.5 pr-4 text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] w-36">
                      Metric
                    </th>
                    {compareItems.map((item) => (
                      <th key={item.id} className="py-2.5 px-3 align-top">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span
                              className={`inline-block px-2 py-0.5 rounded-[2px] text-[10px] font-extrabold uppercase tracking-wider mb-1 ${
                                item.market === "primary"
                                  ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                                  : "bg-[var(--emerald-soft)] text-[var(--emerald)]"
                              }`}
                            >
                              {item.market === "primary" ? "Primary · New" : "Secondary · Resale"}
                            </span>
                            <div className="text-[14px] font-extrabold text-[var(--text-primary)] leading-snug">
                              {item.title}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleCompare(item.id)}
                            aria-label={`Remove ${item.title} from compare`}
                            className="w-6 h-6 rounded-full rv-glass-tile grid place-items-center text-[var(--text-tertiary)] hover:text-[var(--accent)] shrink-0 cursor-pointer"
                          >
                            <Icon name="close" size={13} />
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)] text-[13px]">
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[var(--text-tertiary)]">Price &amp; Rate</td>
                    {compareItems.map((item) => (
                      <td key={item.id} className="py-3 px-3">
                        <strong className="block font-extrabold text-[var(--text-primary)] tabular">
                          {item.price}
                        </strong>
                        <span className="text-[11.5px] text-[var(--text-secondary)] tabular">
                          {item.pricePerSqft}
                        </span>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[var(--text-tertiary)]">Readiness</td>
                    {compareItems.map((item) => (
                      <td key={item.id} className="py-3 px-3 font-medium text-[var(--text-primary)]">
                        {item.possessionOrAge}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[var(--text-tertiary)]">
                      Developer / Source
                    </td>
                    {compareItems.map((item) => (
                      <td key={item.id} className="py-3 px-3 text-[var(--text-secondary)]">
                        <span className="block font-semibold text-[var(--text-primary)]">
                          {item.developerOrSource}
                        </span>
                        <span className="text-[11px] text-[var(--emerald)] font-semibold">
                          {item.reraOrVerified}
                        </span>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[var(--text-tertiary)]">
                      History / Trend
                    </td>
                    {compareItems.map((item) => (
                      <td key={item.id} className="py-3 px-3">
                        <span className="inline-block px-2 py-0.5 rounded-[2px] bg-[var(--emerald-soft)] text-[var(--emerald)] text-[11px] font-bold mb-1">
                          {item.trendDelta}
                        </span>
                        <p className="text-[12px] text-[var(--text-secondary)] leading-snug">
                          {item.historyOrTrend}
                        </p>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[var(--text-tertiary)]">Location</td>
                    {compareItems.map((item) => (
                      <td key={item.id} className="py-3 px-3 text-[12px] text-[var(--text-secondary)]">
                        {item.locationInsight}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[var(--text-tertiary)]">Actions</td>
                    {compareItems.map((item) => (
                      <td key={item.id} className="py-3 px-3">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openItemVideo(item)}
                            className="h-8 px-3 rounded-[4px] rv-accent-fill text-white text-[12px] font-bold inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <Icon name="playTriangle" size={14} />
                            <span>Watch</span>
                          </button>
                          <button
                            type="button"
                            onClick={item.market === "primary" ? onProject : onProperty}
                            className="h-8 px-3 rounded-[4px] rv-glass-tile text-[12px] font-bold text-[var(--text-primary)] hover:border-[var(--accent-border)] cursor-pointer"
                          >
                            Details
                          </button>
                        </div>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </m.div>
        )}
      </AnimatePresence>

      {/* Segment Header & Sub-Filters */}
      <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
        <div>
          <span className="ios-eyebrow">
            {market === "primary"
              ? "PRIMARY MARKET · BUILDER & DEVELOPER OFFERINGS"
              : "SECONDARY MARKET · VERIFIED RESALE & READY HOMES"}
          </span>
          <h2 className="ios-section-title text-[24px] mt-1">
            {market === "primary"
              ? "New Launches, Pre-Launch & Under-Construction Walkthroughs"
              : "Ready-to-Occupy Homes, Resale Villas & Market Value Trends"}
          </h2>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 max-w-full">
          {DISCOVER_SUB_FILTERS[market].map((pill) => {
            const active = subFilter === pill;
            return (
              <button
                key={pill}
                type="button"
                onClick={() => setSubFilter(pill)}
                className={`relative isolate h-9 px-3.5 rounded-full text-[12.5px] font-semibold transition shrink-0 cursor-pointer rv-pressable ${
                  active
                    ? "text-white font-bold border-0"
                    : "rv-glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {active && (
                  <m.span
                    layoutId="discover-desktop-subfilter"
                    transition={RV_SPRING}
                    className="absolute inset-0 z-0 pointer-events-none rounded-full rv-accent-fill"
                  />
                )}
                <span className="relative z-10">{pill}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Video-First Property Cards Grid */}
      {filteredItems.length === 0 ? (
        <div className="ios-card p-10 text-center">
          <p className="text-[15px] font-bold text-[var(--text-primary)]">
            No {market === "primary" ? "primary" : "secondary"} videos match this filter yet.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("All Properties");
              setSubFilter("All");
            }}
            className="mt-3 h-9 px-4 rounded-full rv-accent-fill text-white text-[12.5px] font-bold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <GlassReveal className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 rv-stagger">
          {filteredItems.map((item) => {
            const isSaved = saved.has(item.id);
            const isCompared = compareIds.includes(item.id);

            return (
              <m.article
                key={item.id}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.22, ease: RV_EASE }}
                className="group ios-card ios-card-interactive overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Video Poster Header */}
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
                    <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/15 to-black/30" />

                    {/* Top badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/20 text-white text-[10.5px] font-bold tracking-wide">
                        <span className="w-4 h-4 rounded-full bg-[#c81e32] grid place-items-center shrink-0">
                          <Icon name="playTriangle" size={11} className="text-white" />
                        </span>
                        <span className="tabular">{item.duration}</span>
                        <span className="opacity-50">·</span>
                        <span>{item.badge}</span>
                      </span>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggle(item.id);
                        }}
                        aria-label={isSaved ? "Unsave property" : "Save property"}
                        className={`w-8 h-8 rounded-full grid place-items-center backdrop-blur-md border transition cursor-pointer ${
                          isSaved
                            ? "rv-save-fill text-white border-white/60"
                            : "bg-black/50 border-white/25 text-white hover:bg-black/75"
                        }`}
                      >
                        <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={16} />
                      </button>
                    </div>

                    {/* Center Play Orb on hover */}
                    <span className="absolute inset-0 grid place-items-center pointer-events-none">
                      <span className="w-12 h-12 rounded-full bg-black/45 backdrop-blur-md border border-white/40 group-hover:bg-[#c81e32] group-hover:border-white/80 group-hover:scale-110 text-white grid place-items-center transition-all duration-200 shadow-lg">
                        <Icon name="playTriangle" size={24} />
                      </span>
                    </span>

                    {/* Bottom overlay meta */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                      <div className="min-w-0">
                        <span className="block text-[11px] font-semibold text-white/85 truncate">
                          {item.views} · {item.location}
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

                  {/* Body details */}
                  <div className="p-4 space-y-3">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="ios-eyebrow truncate">{item.developerOrSource}</span>
                        <span className="text-[11px] font-bold text-[var(--emerald)] inline-flex items-center gap-1 shrink-0">
                          <Icon name="verified" size={13} />
                          {item.reraOrVerified}
                        </span>
                      </div>
                      <h3
                        onClick={item.market === "primary" ? onProject : onProperty}
                        className="mt-1 font-extrabold text-[17px] leading-snug text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors cursor-pointer"
                      >
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[12.5px] text-[var(--text-secondary)]">
                        {item.config} · {item.possessionOrAge}
                      </p>
                    </div>

                    {/* Amenities chips */}
                    <div className="flex flex-wrap gap-1.5">
                      {item.amenities.map((amenity) => (
                        <span
                          key={amenity}
                          className="px-2 py-0.5 rounded-[2px] rv-glass-tile text-[11px] font-semibold text-[var(--text-secondary)]"
                        >
                          {amenity}
                        </span>
                      ))}
                    </div>

                    {/* Location & History/Trend insights */}
                    <div className="p-2.5 rounded-[4px] rv-glass-tile space-y-1.5 text-[11.5px]">
                      <div className="flex items-start gap-1.5 text-[var(--text-secondary)]">
                        <Icon name="pin" size={14} className="text-[#c81e32] dark:text-[#ff7a85] shrink-0 mt-0.5" />
                        <span className="leading-snug">{item.locationInsight}</span>
                      </div>
                      <div className="flex items-start gap-1.5 text-[var(--text-secondary)]">
                        <Icon name="spark" size={14} className="text-[var(--emerald)] shrink-0 mt-0.5" />
                        <span className="leading-snug">{item.historyOrTrend}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="px-4 py-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      toggleCompare(item.id);
                      if (!isCompared) setShowCompareMatrix(true);
                    }}
                    className={`h-8 px-2.5 rounded-[4px] text-[11.5px] font-bold inline-flex items-center gap-1 transition cursor-pointer ${
                      isCompared
                        ? "bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)]"
                        : "rv-glass-tile text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <Icon name={isCompared ? "check" : "plus"} size={14} />
                    <span>{isCompared ? "Comparing" : "Compare"}</span>
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={onEnquire}
                      className="h-8 px-3 rounded-[4px] rv-glass-tile text-[11.5px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition cursor-pointer"
                    >
                      Enquire
                    </button>
                    <button
                      type="button"
                      onClick={item.market === "primary" ? onProject : onProperty}
                      className="h-8 px-3 rounded-[4px] rv-glass-tile group-hover:bg-[var(--accent)] group-hover:border-transparent text-[var(--text-primary)] group-hover:text-white inline-flex items-center gap-1 text-[12px] font-bold transition-all cursor-pointer"
                    >
                      <span>{item.market === "primary" ? "Project" : "Property"}</span>
                      <Icon name="arrow" size={14} />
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
