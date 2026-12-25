import { useMemo, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import {
  Icon,
  MobileCardGridSkeleton,
  MobileDiscoverHeroSkeleton,
  MobileStickyTabBar,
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

export function MobileDiscover({
  saved,
  toggle,
  onVideo,
  onProject,
  onProperty,
  onEnquire,
}: DiscoverProps) {
  const [market, setMarket] = useState<MarketId>("Primary Market");
  const [activeTier, setActiveTier] = useState<CityTier>("Tier 1");
  const [cityId, setCityId] = useState<string>("Mumbai");
  const [category, setCategory] = useState<PropertyCategory>("All");

  const tierCities = useMemo(
    () => DISCOVER_CITIES.filter((c) => c.tier === activeTier),
    [activeTier],
  );
  const selectedCity = tierCities.find((c) => c.id === cityId) ?? tierCities[0];
  const isResale = market === "Secondary Market";
  const heroSet = DISCOVER_CITY_HERO[selectedCity.id] ?? DISCOVER_CITY_HERO.Mumbai;
  const hero = heroSet[isResale ? "secondary" : "primary"];
  const videoSrc = isResale ? DISCOVER_VIDEO_VIDEOS.secondary : DISCOVER_VIDEO_VIDEOS.primary;

  const filtered = useMemo(() => {
    const exactCity = DISCOVER_CATALOGUE.filter((item) => {
      const mMatch = item.market === market;
      const cMatch = category === "All" || item.category === category;
      return mMatch && cMatch && item.city === selectedCity.id;
    });
    if (exactCity.length >= 2) return exactCity;

    const byTier = DISCOVER_CATALOGUE.filter((item) => {
      const cMatch = category === "All" || item.category === category;
      return cMatch && item.tier === activeTier;
    });
    if (byTier.length > 0) {
      return [...exactCity, ...byTier.filter((item) => !exactCity.some((e) => e.id === item.id))];
    }

    return DISCOVER_CATALOGUE.filter((item) => item.tier === activeTier);
  }, [activeTier, category, market, selectedCity.id]);

  const handleSelectTier = (nextTier: CityTier) => {
    setActiveTier(nextTier);
    const firstCity = DISCOVER_CITIES.find((c) => c.tier === nextTier);
    if (firstCity) setCityId(firstCity.id);
  };

  const { entries: infiniteItems, loadingMore, sentinelRef, loadMore } = useInfiniteFeedItems(
    filtered,
    `${market}-${activeTier}-${selectedCity.id}-${category}`,
    6,
    6,
  );
  const isLoadingSection = useBriefSkeleton(
    `${market}-${activeTier}-${selectedCity.id}-${category}`,
    240,
  );

  return (
    <section className="rv-page-mobile space-y-3.5">

      <div className="space-y-3">
        <h1 className="ios-large-title text-[24px] leading-tight">Discover Across India</h1>

        <div
          className="w-full grid grid-cols-2 p-1 rounded-full rv-glass-tile border border-[var(--border-subtle)]"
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
                className={`relative isolate h-9 rounded-full text-[12.5px] font-medium transition rv-pressable ${
                  active ? "text-white font-bold" : "text-[var(--text-secondary)]"
                }`}
              >
                {active && (
                  <m.span
                    layoutId="mobile-market-seg"
                    transition={RV_SPRING}
                    className="absolute inset-0 z-0 pointer-events-none rounded-full rv-accent-fill"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {isLoadingSection ? (
        <MobileDiscoverHeroSkeleton showTabsRow cardCount={3} />
      ) : (
        <>
      <div className="inline-flex items-center gap-1 p-1 rounded-full rv-glass-tile border border-[var(--border-subtle)]">
        {CITY_TIERS.map((tier) => {
          const active = activeTier === tier.id;
          return (
            <button
              key={tier.id}
              type="button"
              onClick={() => handleSelectTier(tier.id)}
              className={`relative isolate h-7 px-3 rounded-full text-[11.5px] font-medium shrink-0 transition rv-pressable ${
                active ? "text-white font-bold" : "text-[var(--text-secondary)]"
              }`}
            >
              {active && (
                <m.span
                  layoutId="discover-mobile-tier-tab"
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
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.16, ease: RV_EASE }}
          className="-mx-3 px-3 flex items-stretch gap-2.5 overflow-x-auto no-scrollbar py-0.5"
        >
          {tierCities.map((city) => {
            const active = selectedCity.id === city.id;
            return (
              <button
                key={city.id}
                type="button"
                onClick={() => setCityId(city.id)}
                className={`w-[144px] shrink-0 ios-card overflow-hidden text-left border transition rv-pressable flex flex-col ${
                  active
                    ? "border-[var(--accent)] ring-2 ring-[var(--accent)]/25"
                    : "border-[var(--border-subtle)]"
                }`}
              >
                <div className="relative h-[82px] w-full overflow-hidden bg-black">
                  <img
                    src={city.image}
                    alt={city.label}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/45 pointer-events-none" />
                  {active && (
                    <span
                      aria-label="Selected"
                      className="absolute top-1.5 right-1.5 z-20 w-5 h-5 rounded-full rv-accent-fill border border-white/80 text-white grid place-items-center shadow-sm"
                    >
                      <Icon name="check" size={11} />
                    </span>
                  )}
                </div>
                <div className="px-2 py-1.5 flex items-center justify-between gap-1">
                  <strong
                    className={`text-[12px] font-bold truncate ${
                      active ? "text-[var(--accent)]" : "text-[var(--text-primary)]"
                    }`}
                  >
                    {city.label}
                  </strong>
                  <span className="px-1.5 py-0.5 rounded-full bg-[var(--emerald-soft)] text-[var(--emerald)] text-[9.5px] font-bold tabular shrink-0">
                    {city.yoyGrowth}
                  </span>
                </div>
              </button>
            );
          })}
        </m.div>
      </AnimatePresence>

      <div className="space-y-3">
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
          className="relative h-[196px] rounded-[4px] overflow-hidden bg-black border border-[var(--border-subtle)] shadow-[var(--shadow-sm)]"
        >
          <img src={hero.image} alt={hero.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/45" />
          <div className="absolute top-0 left-0 right-0 flex items-start justify-between gap-2">
            <span className="px-2.5 py-1 rounded-br-[4px] rv-accent-fill text-[9.5px] font-bold tracking-wider uppercase text-white">
              Sponsored
            </span>
            <span className="px-2.5 py-1 rounded-bl-[4px] bg-black/60 backdrop-blur-md border-b border-l border-white/15 text-[9.5px] font-bold uppercase text-white tabular truncate">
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
                isResale ? onProperty() : onProject();
              }}
              className="btn-ios-primary !w-auto !min-h-[30px] h-[30px] px-3 rounded-[4px] text-[11px] font-bold inline-flex items-center gap-1 shrink-0"
            >
              <span>Inspect</span>
              <Icon name="arrow" size={12} />
            </button>
          </div>
        </div>

        <div className="bg-white p-3 rounded-[4px] border border-black/[0.08] shadow-[var(--shadow-sm)] text-[#111116] space-y-2.5">
          <div className="flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src={selectedCity.image}
                alt={selectedCity.label}
                className="w-9 h-9 rounded-[4px] object-cover border border-black/10 shrink-0"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <strong className="text-[14px] font-bold text-[#111116] truncate">
                    {selectedCity.label}
                  </strong>
                  <span className="px-1.5 py-0.5 rounded-[2px] bg-[#c81e32]/10 border border-[#c81e32]/30 text-[8.5px] font-bold uppercase text-[#c81e32] shrink-0">
                    {selectedCity.tier}
                  </span>
                </div>
                <span className="block text-[10.5px] text-[#5d5f6e] truncate">
                  {selectedCity.tagline}
                </span>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-[#0d7a3e]/10 text-[#0d7a3e] text-[10.5px] font-bold tabular shrink-0">
              {selectedCity.yoyGrowth} YoY
            </span>
          </div>

          <div className="p-2.5 rounded-[4px] bg-[#f8fafc] border border-black/[0.07] flex items-center justify-between gap-2">
            <div>
              <span className="block text-[9px] font-bold uppercase tracking-wider text-[#5d5f6e]">
                Avg Price · {selectedCity.inventory} Listings
              </span>
              <strong className="text-[14.5px] font-bold text-[#111116] tabular">
                {selectedCity.avgPrice}
              </strong>
            </div>
            <svg width="72" height="26" viewBox="0 0 96 34" fill="none" aria-hidden="true">
              <path
                d="M2 28 C16 26, 24 19, 38 21 C52 23, 62 11, 76 12 C84 12.5, 90 6, 94 4"
                stroke="#10b981"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <circle cx="94" cy="4" r="3" fill="#10b981" />
            </svg>
          </div>
        </div>

        <div
          onClick={onProject}
          className="bg-white p-3 rounded-[4px] border border-black/[0.08] shadow-[var(--shadow-sm)] text-[#111116] flex items-center gap-3"
        >
          <img
            src={FEATURED_MARKET_AD.image}
            alt={FEATURED_MARKET_AD.title}
            className="w-16 h-16 rounded-[4px] object-cover border border-black/10 shrink-0"
          />
          <div className="min-w-0 flex-1 space-y-0.5">
            <div className="flex items-center gap-1.5">
              <span className="px-1.5 py-0.5 rounded-[2px] bg-white border border-[#c81e32]/35 text-[#c81e32] text-[8.5px] font-bold tracking-wider uppercase shrink-0">
                AD
              </span>
              <span className="text-[10px] font-medium text-[#5d5f6e] truncate">
                {FEATURED_MARKET_AD.subtitle}
              </span>
            </div>
            <strong className="block text-[13.5px] font-bold text-[#111116] truncate">
              {FEATURED_MARKET_AD.title}
            </strong>
            <div className="pt-1 flex items-center justify-between gap-2">
              <span className="text-[12px] font-bold text-[#c81e32] tabular">
                {FEATURED_MARKET_AD.price}
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onEnquire();
                }}
                className="h-7 px-2.5 rounded-[4px] bg-[#0d7a3e]/10 border border-[#0d7a3e]/35 text-[#0d7a3e] text-[10.5px] font-bold"
              >
                {FEATURED_MARKET_AD.cta}
              </button>
            </div>
          </div>
        </div>
      </div>

      <MobileStickyTabBar ariaLabel="Property type">
        {DISCOVER_CATEGORIES.map((item) => {
          const active = category === item;
          return (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setCategory(item)}
              className={`relative isolate h-8 px-3.5 rounded-full text-[12px] font-medium shrink-0 transition rv-pressable ${
                active ? "text-white font-bold" : "rv-glass-pill text-[var(--text-secondary)]"
              }`}
            >
              {active && (
                <m.span
                  layoutId="discover-mobile-cat-pill"
                  transition={RV_SPRING}
                  className="absolute inset-0 z-0 pointer-events-none rounded-full rv-accent-fill"
                />
              )}
              <span className="relative z-10">{item}</span>
            </button>
          );
        })}
      </MobileStickyTabBar>

      <div className="space-y-3.5">
        {infiniteItems.map(({ item, renderKey }) => {
          const isSaved = saved.has(item.id);
          const detailFn = item.market === "Secondary Market" ? onProperty : onProject;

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
                <span className="absolute top-0 left-0 px-2.5 py-1 rounded-br-[4px] bg-black/60 backdrop-blur-md border-b border-r border-white/15 text-[10px] font-bold text-white">
                  {item.statusTag}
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
                      : "bg-black/45 border-white/25 text-white"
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
                    {item.city} · {item.corridor}
                  </span>
                  <span className="shrink-0">{item.tier}</span>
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
                  {item.config} · {item.builderOrSource}
                </p>

                <div className="flex items-center gap-2 pt-2.5 mt-2 border-t border-[var(--border-subtle)]">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onEnquire();
                    }}
                    className="flex-1 h-8 rounded-[4px] bg-[var(--emerald-soft)] border border-[var(--emerald)]/35 text-[var(--emerald)] text-[12px] font-bold"
                  >
                    Enquire
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      detailFn();
                    }}
                    className="flex-1 btn-ios-primary !min-h-[32px] h-8 rounded-[4px] text-[12px] font-bold inline-flex items-center justify-center gap-1"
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
        </>
      )}
    </section>
  );
}
