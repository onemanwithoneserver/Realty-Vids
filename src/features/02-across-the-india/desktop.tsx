import { useMemo, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import {
  DesktopCardGridSkeleton,
  DesktopDiscoverHeroSkeleton,
  GlassReveal,
  Icon,
  RV_EASE,
  RV_SPRING,
  useBriefSkeleton,
} from "../../components/common";
import { useInfiniteFeedItems } from "../../lib/feed-utils";
import {
  CITY_TIERS,
  DISCOVER_CATALOGUE,
  DISCOVER_CATEGORIES,
  DISCOVER_CITIES,
  DISCOVER_CITY_HERO,
  DISCOVER_MARKETS,
  DISCOVER_VIDEO_VIDEOS,
  FEATURED_MARKET_AD,
  type CityTier,
  type DiscoverProps,
  type MarketId,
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
  const [market, setMarket] = useState<MarketId>("Primary Market");
  const [activeTier, setActiveTier] = useState<CityTier>("Tier 1");
  const [cityId, setCityId] = useState<string>("Mumbai");
  const [corridorFilter, setCorridorFilter] = useState<string | null>(null);
  const [category, setCategory] = useState<PropertyCategory>("All");

  const isResale = market === "Secondary Market";
  const tierCities = useMemo(
    () => DISCOVER_CITIES.filter((c) => c.tier === activeTier),
    [activeTier],
  );
  const selectedCity = tierCities.find((c) => c.id === cityId) ?? tierCities[0];

  const heroSet = DISCOVER_CITY_HERO[selectedCity.id] ?? DISCOVER_CITY_HERO.Mumbai;
  const hero = heroSet[isResale ? "secondary" : "primary"];
  const videoSrc = isResale ? DISCOVER_VIDEO_VIDEOS.secondary : DISCOVER_VIDEO_VIDEOS.primary;

  const filteredInventory = useMemo(() => {
    if (corridorFilter) {
      const corridorKey = corridorFilter.toLowerCase();
      const byCorridor = DISCOVER_CATALOGUE.filter(
        (item) =>
          item.city === selectedCity.id &&
          (item.corridor.toLowerCase().includes(corridorKey) ||
            corridorKey.includes(item.corridor.toLowerCase())),
      );
      if (byCorridor.length > 0) return byCorridor;
    }

    const exactCity = DISCOVER_CATALOGUE.filter((item) => {
      const mMatch = item.market === market;
      const cMatch = category === "All" || item.category === category;
      return mMatch && cMatch && item.city === selectedCity.id;
    });
    if (exactCity.length >= 2) return exactCity;

    const byTierAndCategory = DISCOVER_CATALOGUE.filter((item) => {
      const cMatch = category === "All" || item.category === category;
      return cMatch && item.tier === activeTier;
    });
    if (byTierAndCategory.length > 0) {
      return [
        ...exactCity,
        ...byTierAndCategory.filter((item) => !exactCity.some((e) => e.id === item.id)),
      ];
    }

    return DISCOVER_CATALOGUE.filter((item) => item.tier === activeTier);
  }, [activeTier, category, corridorFilter, market, selectedCity.id]);

  const handleSelectTier = (nextTier: CityTier) => {
    setActiveTier(nextTier);
    setCorridorFilter(null);
    const firstCity = DISCOVER_CITIES.find((c) => c.tier === nextTier);
    if (firstCity) setCityId(firstCity.id);
  };

  const { entries: infiniteInventory, loadingMore, sentinelRef, loadMore } = useInfiniteFeedItems(
    filteredInventory,
    `${market}-${activeTier}-${selectedCity.id}-${corridorFilter ?? ""}-${category}`,
    6,
    6,
  );
  const isLoadingSection = useBriefSkeleton(
    `${market}-${activeTier}-${selectedCity.id}-${corridorFilter ?? ""}-${category}`,
    240,
  );

  return (
    <section className="rv-page space-y-6">

      <header className="flex flex-wrap items-center justify-between gap-4 pb-4 ">
        <h1 className="ios-large-title text-[30px] xl:text-[34px] leading-tight">
          Discover Across India
        </h1>

        <div
          className="inline-flex items-center p-1 rounded-full rv-glass-tile border border-[var(--border-subtle)]"
          role="group"
          aria-label="Choose market type"
        >
          {DISCOVER_MARKETS.map((item) => {
            const active = market === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setMarket(item.id)}
                className={`relative isolate h-9 px-4 rounded-full text-[13px] font-medium transition cursor-pointer ${
                  active
                    ? "text-white font-bold"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {active && (
                  <m.span
                    layoutId="discover-market-seg"
                    transition={RV_SPRING}
                    className="absolute inset-0 z-0 pointer-events-none rounded-full rv-accent-fill"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      {isLoadingSection ? (
        <DesktopDiscoverHeroSkeleton showTabsRow cardCount={6} />
      ) : (
        <>
      <div className="space-y-3">
        <div
          className="inline-flex items-center gap-1.5 p-1 rounded-full rv-glass-tile border border-[var(--border-subtle)]"
          role="tablist"
          aria-label="City tiers"
        >
          {CITY_TIERS.map((tier) => {
            const active = activeTier === tier.id;
            return (
              <button
                key={tier.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectTier(tier.id)}
                className={`relative isolate h-8 px-3.5 rounded-full text-[12px] font-medium transition cursor-pointer rv-pressable ${
                  active
                    ? "text-white font-bold"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {active && (
                  <m.span
                    layoutId="discover-tier-tab"
                    transition={RV_SPRING}
                    className="absolute inset-0 z-0 pointer-events-none rounded-full rv-accent-fill"
                  />
                )}
                <span className="relative z-10">{tier.title}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <m.div
            key={activeTier}
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: reduceMotion ? 0 : 0.18, ease: RV_EASE }}
            className="flex flex-wrap items-stretch gap-3"
          >
            {tierCities.map((city) => {
              const active = selectedCity.id === city.id;
              return (
                <button
                  key={city.id}
                  type="button"
                  onClick={() => {
                    setCityId(city.id);
                    setCorridorFilter(null);
                  }}
                  className={`group w-[184px] ios-card overflow-hidden text-left border transition-all duration-200 rv-pressable cursor-pointer flex flex-col shrink-0 ${
                    active
                      ? "border-[var(--accent)] ring-2 ring-[var(--accent)]/25 shadow-[var(--shadow-md)]"
                      : "border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:-translate-y-0.5"
                  }`}
                >
                  <div className="relative h-[98px] w-full overflow-hidden bg-black">
                    <img
                      src={city.image}
                      alt={city.label}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-black/45 pointer-events-none" />
                    {active && (
                      <m.span
                        initial={reduceMotion ? false : { scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={RV_SPRING}
                        aria-label="Selected"
                        className="absolute top-2 right-2 z-20 w-5 h-5 rounded-full rv-accent-fill border border-white/80 text-white grid place-items-center shadow-[0_4px_12px_rgba(0,0,0,0.35)]"
                      >
                        <Icon name="check" size={12} />
                      </m.span>
                    )}
                  </div>

                  <div className="px-2.5 py-2 flex items-center justify-between gap-1.5">
                    <strong
                      className={`text-[13px] font-bold leading-tight truncate ${
                        active ? "text-[var(--accent)]" : "text-[var(--text-primary)]"
                      }`}
                    >
                      {city.label}
                    </strong>
                  </div>
                </button>
              );
            })}
          </m.div>
        </AnimatePresence>
      </div>

      <GlassReveal className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
        <div
          onClick={() =>
            onVideo(isResale ? "property" : "project", "landscape", {
              title: hero.title,
              creator: isResale ? "Realty Vids Resale Desk" : "Realty Vids Studios",
              creatorMeta: `${selectedCity.label} · Sponsored · ${hero.facts}`,
              poster: hero.image,
              eyebrow: `SPONSORED · ${selectedCity.label.toUpperCase()}`,
              videoSrc,
            })
          }
          className="xl:col-span-7 relative min-h-[340px] rounded-[4px] overflow-hidden bg-black border border-[var(--border-subtle)] shadow-[var(--shadow-md)] group cursor-pointer"
        >
          <AnimatePresence mode="wait">
            <m.img
              key={`${selectedCity.id}-${market}-hero`}
              src={hero.image}
              alt={hero.title}
              initial={reduceMotion ? false : { opacity: 0.5, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0.5 }}
              transition={{ duration: 0.3, ease: RV_EASE }}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-500"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-black/45" />

          <div className="absolute top-0 left-0 right-0 flex items-start justify-between gap-3 z-10">
            <span className="px-3 py-1 rounded-br-[4px] rv-accent-fill text-[10px] font-bold tracking-[0.08em] uppercase text-white shadow-sm">
              Sponsored
            </span>
            <span className="px-3 py-1 rounded-bl-[4px] bg-black/60 backdrop-blur-md border-b border-l border-white/15 text-[10.5px] font-bold tracking-wider uppercase text-white tabular">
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
              <p className="text-[13px] text-white/80 line-clamp-2 leading-relaxed">
                {hero.description}
              </p>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                isResale ? onProperty() : onProject();
              }}
              className="btn-ios-primary !w-auto !min-h-[38px] h-[38px] px-4 rounded-[4px] text-[12.5px] font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <span>{isResale ? "Inspect Home" : "Inspect Project"}</span>
              <Icon name="arrow" size={15} />
            </button>
          </div>
        </div>

        <div className="xl:col-span-5 flex flex-col justify-between gap-4">

          <div className="bg-white rounded-[4px] border border-black/[0.08] shadow-[var(--shadow-sm)] text-[#111116] p-4 space-y-3.5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={selectedCity.image}
                  alt={selectedCity.label}
                  className="w-11 h-11 rounded-[4px] object-cover border border-black/10 shrink-0"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-[19px] font-bold text-[#111116] tracking-[-0.02em] leading-tight truncate">
                      {selectedCity.label}
                    </h3>
                    <span className="px-1.5 py-0.5 rounded-[2px] bg-[#c81e32]/10 border border-[#c81e32]/30 text-[9.5px] font-bold uppercase tracking-wider text-[#c81e32] shrink-0">
                      {selectedCity.tier}
                    </span>
                  </div>
                  <p className="text-[11.5px] font-medium text-[#5d5f6e] truncate mt-0.5">
                    {selectedCity.tagline}
                  </p>
                </div>
              </div>

              <span className="px-2 py-0.5 rounded-full bg-[#0d7a3e]/10 text-[#0d7a3e] text-[11px] font-bold tabular shrink-0">
                {selectedCity.yoyGrowth} YoY
              </span>
            </div>

            <p className="text-[12px] text-[#3f4150] leading-relaxed line-clamp-2">
              {selectedCity.note}
            </p>

            <div className="p-3 rounded-[4px] bg-[#f8fafc] border border-black/[0.07] flex items-center justify-between gap-3">
              <div className="space-y-0.5 min-w-0">
                <span className="block text-[9.5px] font-bold uppercase tracking-wider text-[#5d5f6e]">
                  Benchmark Avg · {selectedCity.inventory} Listings
                </span>
                <strong className="block text-[18px] font-bold text-[#111116] tabular leading-tight">
                  {selectedCity.avgPrice}
                </strong>
              </div>

              <svg
                width="96"
                height="34"
                viewBox="0 0 96 34"
                fill="none"
                className="shrink-0 overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="discover-spark-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M2 28 C16 26, 24 19, 38 21 C52 23, 62 11, 76 12 C84 12.5, 90 6, 94 4 L94 33 L2 33 Z"
                  fill="url(#discover-spark-fill)"
                />
                <m.path
                  key={selectedCity.id}
                  d="M2 28 C16 26, 24 19, 38 21 C52 23, 62 11, 76 12 C84 12.5, 90 6, 94 4"
                  stroke="#10b981"
                  strokeWidth="2"
                  strokeLinecap="round"
                  initial={reduceMotion ? false : { pathLength: 0.2, opacity: 0.4 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.45, ease: RV_EASE }}
                />
                <circle cx="94" cy="4" r="2.5" fill="#10b981" />
              </svg>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--text-tertiary)]">
                  Focus Corridors
                </span>
                {corridorFilter && (
                  <button
                    type="button"
                    onClick={() => setCorridorFilter(null)}
                    className="text-[10.5px] font-bold text-[var(--accent)] hover:underline bg-transparent border-0 p-0 cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {selectedCity.microMarkets.map((hub) => {
                  const active = corridorFilter === hub;
                  return (
                    <button
                      key={hub}
                      type="button"
                      onClick={() => setCorridorFilter(active ? null : hub)}
                      className={`px-2.5 py-1 rounded-[4px] text-[11px] font-medium border transition cursor-pointer rv-pressable ${
                        active
                          ? "rv-accent-fill border-transparent text-white font-bold"
                          : "bg-[var(--bg-subtle)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {hub}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div
            onClick={onProject}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onProject();
              }
            }}
            className="group bg-white rounded-[4px] p-4 border border-black/[0.08] shadow-[var(--shadow-sm)] hover:border-[#c81e32]/45 text-[#111116] flex items-center gap-4 cursor-pointer transition"
          >
            <img
              src={FEATURED_MARKET_AD.image}
              alt={FEATURED_MARKET_AD.title}
              className="w-[82px] h-[82px] rounded-[4px] object-cover border border-black/10 shrink-0 group-hover:scale-105 transition duration-500"
            />
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-1.5 py-0.5 rounded-[2px] bg-white border border-[#c81e32]/35 text-[#c81e32] text-[9px] font-bold tracking-wider uppercase shrink-0">
                  AD
                </span>
                <span className="text-[11px] font-medium text-[#5d5f6e] truncate">
                  {FEATURED_MARKET_AD.subtitle}
                </span>
              </div>
              <h4 className="text-[15px] font-bold text-[#111116] leading-snug truncate">
                {FEATURED_MARKET_AD.title}
              </h4>
              <p className="text-[11.5px] text-[#3f4150] truncate">
                {FEATURED_MARKET_AD.offer}
              </p>
              <div className="pt-1.5 flex items-center justify-between gap-2">
                <span className="text-[13.5px] font-bold text-[#c81e32] tabular">
                  {FEATURED_MARKET_AD.price}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onEnquire();
                  }}
                  className="h-8 px-3 rounded-[4px] bg-[#0d7a3e]/10 border border-[#0d7a3e]/35 text-[#0d7a3e] hover:bg-[#0d7a3e] hover:text-white text-[11.5px] font-bold transition rv-pressable cursor-pointer"
                >
                  {FEATURED_MARKET_AD.cta}
                </button>
              </div>
            </div>
          </div>
        </div>
      </GlassReveal>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <nav
          aria-label="Property type"
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5"
        >
          {DISCOVER_CATEGORIES.map((item) => {
            const active = category === item;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(item)}
                className={`relative isolate h-9 px-4 rounded-full text-[13px] font-medium transition shrink-0 rv-pressable cursor-pointer ${
                  active
                    ? "text-white font-bold"
                    : "rv-glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {active && (
                  <m.span
                    layoutId="discover-desktop-cat-pill"
                    transition={RV_SPRING}
                    className="absolute inset-0 z-0 pointer-events-none rounded-full rv-accent-fill"
                  />
                )}
                <span className="relative z-10">{item}</span>
              </button>
            );
          })}
        </nav>

        <span className="text-[12.5px] font-medium text-[var(--text-secondary)] tabular">
          {filteredInventory.length} {filteredInventory.length === 1 ? "listing" : "listings"} in{" "}
          {selectedCity.label}
        </span>
      </div>

      <GlassReveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 rv-stagger">
        {infiniteInventory.map(({ item, renderKey }) => {
          const isSaved = saved.has(item.id);
          const detailFn = item.market === "Secondary Market" ? onProperty : onProject;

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
                    {item.statusTag}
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
                      onVideo(
                        item.market === "Secondary Market" ? "property" : "project",
                        "landscape",
                        {
                          title: item.title,
                          creator: item.builderOrSource,
                          creatorMeta: `${item.city} · ${item.corridor} · ${item.config}`,
                          poster: item.image,
                          eyebrow: `${item.city.toUpperCase()} · ${item.category.toUpperCase()} · ${item.duration}`,
                          videoSrc: item.videoSrc,
                        },
                      );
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
                      {item.city} · {item.corridor}
                    </span>
                    <span className="shrink-0">{item.tier}</span>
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
                    {item.config} · {item.builderOrSource}
                  </p>
                </div>
              </div>

              <div className="px-4 pb-3.5 pt-2.5 border-t border-[var(--border-subtle)] flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onEnquire();
                  }}
                  className="flex-1 h-9 px-3.5 rounded-[4px] bg-[var(--emerald-soft)] border border-[var(--emerald)]/35 text-[var(--emerald)] hover:bg-[var(--emerald)] hover:text-white text-[12.5px] font-bold transition rv-pressable cursor-pointer"
                >
                  Enquire
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    detailFn();
                  }}
                  className="flex-1 btn-ios-primary !min-h-[36px] h-9 px-3.5 rounded-[4px] text-[12.5px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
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
            className="h-9 px-5 rounded-full rv-glass-pill text-[12px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-border)] inline-flex items-center gap-2 transition cursor-pointer rv-pressable"
          >
            Load More Listings
          </button>
        )}
      </div>
        </>
      )}
    </section>
  );
}
