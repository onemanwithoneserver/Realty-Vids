import { useMemo, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { GlassReveal, Icon, PlayButton, RV_EASE, RV_SPRING } from "../../components/common";
import {
  DISCOVER_CATALOGUE,
  DISCOVER_CATEGORIES,
  DISCOVER_CITIES,
  DISCOVER_CITY_HERO,
  DISCOVER_MARKETS,
  DISCOVER_VIDEO_VIDEOS,
  type DiscoverProps,
} from "./data";

export function DesktopDiscover({
  saved,
  toggle,
  onVideo,
  onProject,
  onProperty,
  onPrimary,
  onSecondary,
  onEnquire,
}: DiscoverProps) {
  const reduceMotion = useReducedMotion();
  const [category, setCategory] = useState("All Properties");
  const [market, setMarket] = useState("Primary Market");
  const [cityId, setCityId] = useState("All");

  const isResale = market === "Secondary Market";
  const activeCity = DISCOVER_CITIES.find((c) => c.id === cityId) ?? DISCOVER_CITIES[0];
  const heroSet = DISCOVER_CITY_HERO[cityId] ?? DISCOVER_CITY_HERO.All;
  const hero = heroSet[isResale ? "secondary" : "primary"];
  const videoSrc = isResale ? DISCOVER_VIDEO_VIDEOS.secondary : DISCOVER_VIDEO_VIDEOS.primary;

  const filteredInventory = useMemo(() => {
    const exact = DISCOVER_CATALOGUE.filter((item) => {
      const mMatch = item.market === market;
      const cMatch = category === "All Properties" || item.category === category;
      const cityMatch = cityId === "All" || item.city === cityId;
      return mMatch && cMatch && cityMatch;
    });
    if (exact.length > 0) return exact;

    const byCityAndCategory = DISCOVER_CATALOGUE.filter((item) => {
      const cMatch = category === "All Properties" || item.category === category;
      const cityMatch = cityId === "All" || item.city === cityId;
      return cMatch && cityMatch;
    });
    if (byCityAndCategory.length > 0) return byCityAndCategory;

    const byCity = DISCOVER_CATALOGUE.filter((item) => cityId === "All" || item.city === cityId);
    return byCity.length > 0 ? byCity : DISCOVER_CATALOGUE;
  }, [category, cityId, market]);

  return (
    <section className="rv-page">
      <div className="ios-card p-5 lg:p-6 mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="ios-eyebrow">Across Cities · Pan-India Property Atlas</span>
          <h1 className="ios-large-title text-[34px] xl:text-[40px] mt-1">Explore Across Cities</h1>
          <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
            Compare verified flagship launches and owner homes across 6 major Indian markets.
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <div
            className="inline-flex items-center gap-1.5"
            role="group"
            aria-label="Choose property market"
          >
            {DISCOVER_MARKETS.map((item) => {
              const active = market === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setMarket(item.id)}
                  className={`relative isolate h-10 px-4 rounded-full inline-flex items-center gap-2 text-[13px] font-semibold transition rv-pressable cursor-pointer ${
                    active
                      ? "text-white font-bold border-0"
                      : "rv-glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {active && (
                    <m.span
                      layoutId="discover-market-seg"
                      transition={RV_SPRING}
                      className="absolute inset-0 z-0 pointer-events-none rounded-full rv-accent-fill"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {active && (
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.85)]"
                        aria-hidden="true"
                      />
                    )}
                    {item.id}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={isResale ? onSecondary : onPrimary}
            className="btn-ios-primary !min-h-[42px] h-10 px-4 text-[13px]"
          >
            <span>{isResale ? "All Resale Homes" : "All City Projects"}</span>
            <Icon name="arrow" size={16} />
          </button>
        </div>
      </div>

      <div className="mb-6">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="ios-eyebrow">Select City Destination</span>
          {cityId !== "All" && (
            <button
              type="button"
              onClick={() => setCityId("All")}
              className="text-[12px] font-bold text-[var(--accent)] hover:underline bg-transparent border-0 p-0 cursor-pointer"
            >
              Show All 6 Cities
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {DISCOVER_CITIES.map((city) => {
            const active = cityId === city.id;
            return (
              <button
                key={city.id}
                type="button"
                onClick={() => setCityId(city.id)}
                className={`group relative h-[96px] rounded-[8px] overflow-hidden text-left border transition-all duration-200 rv-pressable cursor-pointer ${
                  active
                    ? "border-[var(--accent)] ring-2 ring-[var(--accent)]/35 shadow-[var(--accent-glow)] scale-[1.02]"
                    : "border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:-translate-y-0.5"
                }`}
              >
                <img
                  src={city.image}
                  alt={city.label}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
                <div
                  className={`absolute inset-0 transition-colors ${
                    active
                      ? "bg-gradient-to-t from-[#881326]/90 via-black/45 to-black/25"
                      : "bg-gradient-to-t from-black/85 via-black/45 to-black/20"
                  }`}
                />

                <div className="relative z-10 h-full p-2.5 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={`px-1.5 py-0.5 rounded-[4px] text-[9.5px] font-bold tabular backdrop-blur-md ${
                        active ? "bg-white text-[#b91133]" : "bg-black/50 text-white/90"
                      }`}
                    >
                      {city.yoyGrowth}
                    </span>
                    {active && (
                      <span className="w-4 h-4 rounded-full bg-white text-[#b91133] grid place-items-center">
                        <Icon name="check" size={11} />
                      </span>
                    )}
                  </div>

                  <div>
                    <strong className="block text-[13.5px] font-extrabold text-white leading-tight truncate">
                      {city.label}
                    </strong>
                    <span className="block text-[10px] text-white/75 truncate mt-0.5">
                      {city.avgPrice}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <GlassReveal className="grid grid-cols-1 xl:grid-cols-12 gap-6 mb-7 items-stretch">
        <div
          onClick={() =>
            onVideo(isResale ? "property" : "project", "landscape", {
              title: hero.title.replace("\n", " "),
              creator: isResale ? "Realty Vids Resale Desk" : "Realty Vids Studios",
              creatorMeta: `${activeCity.label} · ${market} · ${hero.facts}`,
              poster: hero.image,
              eyebrow: `${activeCity.label.toUpperCase()} · ${isResale ? "HOME TOUR" : "PROJECT PREMIERE"}`,
              videoSrc,
            })
          }
          className="xl:col-span-8 relative min-h-[340px] rounded-[8px] overflow-hidden bg-black border border-white/20 shadow-[var(--shadow-lg)] group cursor-pointer"
        >
          <AnimatePresence mode="wait">
            <m.img
              key={`${cityId}-${market}-hero-img`}
              src={hero.image}
              alt={hero.title}
              initial={reduceMotion ? false : { opacity: 0.4, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0.4 }}
              transition={{ duration: 0.35, ease: RV_EASE }}
              className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
            />
          </AnimatePresence>
          <div className="rv-hero-scrim" />

          <div className="absolute top-5 left-5 right-5 flex items-center justify-between gap-2 z-10">
            <span className="rv-badge-glass inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#34d399]" />
              {isResale ? "Verified Resale Spotlight" : "City Flagship Premiere"}
            </span>
            <span className="rv-badge-glass tabular">{hero.location}</span>
          </div>

          <div className="absolute bottom-5 left-5 right-5 z-10 p-4 rounded-[8px] bg-black/45 backdrop-blur-xl border border-white/20 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-lg">
              <span className="text-[10px] font-bold tracking-[0.12em] uppercase text-[#ffa3aa]">
                {hero.facts}
              </span>
              <h2 className="mt-1 font-extrabold text-[26px] xl:text-[30px] leading-tight text-white whitespace-pre-line">
                {hero.title}
              </h2>
              <p className="mt-1.5 text-[13px] text-white/85 line-clamp-2">{hero.description}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  isResale ? onProperty() : onProject();
                }}
                className="btn-ios-glass !min-h-[40px] h-10 px-4 text-[13px] transition-all duration-200 group-hover:bg-[var(--accent-fill)] group-hover:border-transparent group-hover:text-white group-hover:shadow-[var(--accent-glow)]"
              >
                <span>{isResale ? "Inspect Home" : "Inspect Project"}</span>
                <Icon name="arrow" size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="xl:col-span-4 ios-card p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="ios-eyebrow">City Market Snapshot</span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[var(--emerald-soft)] text-[var(--emerald)] tabular">
                {activeCity.yoyGrowth}
              </span>
            </div>
            <h3 className="text-[22px] font-extrabold text-[var(--text-primary)] tracking-[-0.02em] mt-1">
              {activeCity.label}
            </h3>
            <p className="mt-1.5 text-[12.5px] text-[var(--text-secondary)] leading-relaxed">
              {activeCity.note}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="p-3 rounded-[8px] rv-glass-tile">
              <span className="block text-[10px] font-bold tracking-wider uppercase text-[var(--text-tertiary)]">
                Benchmark Price
              </span>
              <strong className="block mt-1 text-[15px] font-extrabold text-[var(--text-primary)] tabular">
                {activeCity.avgPrice}
              </strong>
            </div>
            <div className="p-3 rounded-[8px] rv-glass-tile">
              <span className="block text-[10px] font-bold tracking-wider uppercase text-[var(--text-tertiary)]">
                Active Supply
              </span>
              <strong className="block mt-1 text-[15px] font-extrabold text-[var(--accent)] tabular">
                {activeCity.inventory}
              </strong>
            </div>
          </div>

          <div>
            <span className="block text-[10px] font-bold tracking-wider uppercase text-[var(--text-tertiary)] mb-2">
              Key Micro-Markets
            </span>
            <div className="flex flex-wrap gap-1.5">
              {activeCity.microMarkets.map((hub) => (
                <button
                  key={hub}
                  type="button"
                  onClick={() => {
                    if (cityId === "All" && DISCOVER_CITIES.some((c) => c.id === hub)) {
                      setCityId(hub);
                    }
                  }}
                  className={`px-2.5 py-1 rounded-[4px] rv-glass-tile text-[11px] font-semibold text-[var(--text-primary)] border border-[var(--border-subtle)] ${
                    cityId === "All"
                      ? "hover:border-[var(--accent-border)] hover:text-[var(--accent)] cursor-pointer"
                      : "cursor-default"
                  }`}
                >
                  {hub}
                </button>
              ))}
            </div>
          </div>
        </div>
      </GlassReveal>

      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <nav
          aria-label="Property categories"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1"
        >
          {DISCOVER_CATEGORIES.map((item) => {
            const active = category === item.label;
            return (
              <button
                key={item.label}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(item.label)}
                className={`relative isolate h-10 px-4 rounded-full inline-flex items-center gap-2 text-[13px] font-semibold transition shrink-0 rv-pressable cursor-pointer ${
                  active
                    ? "text-white font-bold border-0"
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
                <span className="relative z-10 inline-flex items-center justify-center shrink-0">
                  <Icon name={item.icon} size={18} />
                </span>
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  {active && (
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.85)]"
                      aria-hidden="true"
                    />
                  )}
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>

        <span className="text-[12px] font-semibold text-[var(--text-secondary)] px-3 py-1.5 rounded-full rv-glass-pill tabular">
          {filteredInventory.length} matches in {activeCity.label}
        </span>
      </div>

      <GlassReveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 rv-stagger">
        {filteredInventory.map((item) => {
          const isSaved = saved.has(item.id);
          const detailFn = item.market === "Secondary Market" ? onProperty : onProject;
          return (
            <m.article
              key={item.id}
              onClick={detailFn}
              whileHover={reduceMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.22, ease: RV_EASE }}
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
                  <div className="absolute inset-0 bg-gradient-to-t from-black/78 via-transparent to-black/25" />

                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="rv-badge-glass">{item.statusTag}</span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggle(item.id);
                      }}
                      aria-label={isSaved ? "Unsave property" : "Save property"}
                      className={`w-9 h-9 rounded-full grid place-items-center backdrop-blur-xl border transition-all duration-200 cursor-pointer ${
                        isSaved
                          ? "rv-save-fill border-white/60 shadow-[var(--save-glow)] scale-105"
                          : "bg-black/45 border-white/30 text-white hover:bg-black/75"
                      }`}
                    >
                      <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={18} />
                    </button>
                  </div>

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
                    className="absolute bottom-3 left-3 h-9 pl-1.5 pr-3.5 rounded-full bg-black/55 group-hover:bg-[var(--accent-fill)] group-hover:border-transparent group-hover:shadow-[var(--accent-glow)] backdrop-blur-xl border border-white/30 text-white text-[12px] font-semibold inline-flex items-center gap-2 transition-all duration-200 tabular cursor-pointer"
                  >
                    <span className="scale-75 -ml-1">
                      <PlayButton small />
                    </span>
                    <span>Tour · {item.duration}</span>
                  </button>
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="ios-eyebrow">
                      {item.city} · {item.corridor}
                    </span>
                    <span className="text-[11px] font-bold text-[var(--text-tertiary)] uppercase tracking-wider">
                      {item.category}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-3 mt-1.5">
                    <h3 className="font-extrabold text-[19px] text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors truncate">
                      {item.title}
                    </h3>
                    <strong className="font-extrabold text-[18px] text-[var(--accent)] tabular shrink-0">
                      {item.price}
                    </strong>
                  </div>
                  <p className="mt-1 text-[13px] text-[var(--text-secondary)] truncate">
                    {item.builderOrSource}
                  </p>
                  <div className="mt-3 flex items-center gap-2 flex-wrap">
                    <span className="px-2.5 py-1 rounded-[4px] rv-glass-tile text-[11px] font-semibold text-[var(--text-primary)] tabular">
                      {item.config}
                    </span>
                    {item.verified && (
                      <span className="rv-badge-verified !py-0.5 !px-2 !text-[10px]">
                        <Icon name="verified" size={12} />
                        Verified
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="px-5 pb-4 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onEnquire();
                  }}
                  className="h-9 px-3.5 rounded-[4px] rv-glass-tile text-[12px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition rv-pressable cursor-pointer"
                >
                  Enquire
                </button>
                <span className="h-9 px-4 rounded-[4px] rv-glass-tile group-hover:bg-[var(--accent)] group-hover:border-transparent text-[var(--text-primary)] group-hover:text-white inline-flex items-center gap-1.5 text-[12px] font-bold transition-all duration-200">
                  <span>View Details</span>
                  <Icon name="arrow" size={15} />
                </span>
              </div>
            </m.article>
          );
        })}
      </GlassReveal>
    </section>
  );
}
