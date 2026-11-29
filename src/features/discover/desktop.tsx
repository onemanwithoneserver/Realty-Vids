import { useMemo, useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import { useViewport } from "../../lib/viewport";
import {
  formatRadiusKm,
  GlassReveal,
  Icon,
  PlayButton,
  RV_EASE,
  RV_SPRING,
} from "../../components/common";
import {
  DISCOVER_CATALOGUE,
  DISCOVER_CATEGORIES,
  DISCOVER_CORRIDORS,
  DISCOVER_HERO_OPTIONS,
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
  const { locationLabel, radiusKm } = useViewport();
  const reduceMotion = useReducedMotion();
  const [category, setCategory] = useState("All Properties");
  const [market, setMarket] = useState("Primary Market");
  const [corridorId, setCorridorId] = useState("All");

  const isResale = market === "Secondary Market";
  const hero = DISCOVER_HERO_OPTIONS[category][isResale ? "secondary" : "primary"];
  const videoSrc = isResale ? DISCOVER_VIDEO_VIDEOS.secondary : DISCOVER_VIDEO_VIDEOS.primary;
  const activeCorridor =
    DISCOVER_CORRIDORS.find((c) => c.id === corridorId) ?? DISCOVER_CORRIDORS[0];

  const filteredInventory = useMemo(() => {
    const exact = DISCOVER_CATALOGUE.filter((item) => {
      const mMatch = item.market === market;
      const cMatch = category === "All Properties" || item.category === category;
      const rMatch = corridorId === "All" || item.corridor === corridorId;
      return mMatch && cMatch && rMatch;
    });
    if (exact.length > 0) return exact;
    const byCategoryOrMarket = DISCOVER_CATALOGUE.filter(
      (item) => item.market === market || item.category === category,
    );
    return byCategoryOrMarket.length > 0 ? byCategoryOrMarket : DISCOVER_CATALOGUE;
  }, [category, corridorId, market]);

  return (
    <section className="rv-page">
      <div className="ios-card p-5 lg:p-6 mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="ios-eyebrow">
            Spatial Property Explorer · {locationLabel} ({formatRadiusKm(radiusKm)})
          </span>
          <h1 className="ios-large-title text-[36px] xl:text-[42px] mt-1">Discover</h1>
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
                  <span
                    className={`relative z-10 text-[11px] font-bold tabular ${
                      active ? "text-white/90" : "text-[var(--accent)]"
                    }`}
                  >
                    {item.inventoryBadge.split(" ")[0]}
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
            <span>{isResale ? "All 186 Homes" : "All 42 Projects"}</span>
            <Icon name="arrow" size={16} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 mb-7 items-stretch">
        <div
          onClick={() =>
            onVideo(isResale ? "property" : "project", "landscape", {
              title: hero.title,
              creator: isResale ? "Realty Vids Resale Desk" : "Realty Vids Studios",
              creatorMeta: `${market} · ${category} · ${hero.facts}`,
              poster: hero.image,
              eyebrow: `${isResale ? "HOME TOUR" : "PROJECT EXHIBITION"}`,
              videoSrc,
            })
          }
          className="xl:col-span-7 relative min-h-[340px] rounded-[var(--radius-xl)] overflow-hidden bg-black border border-white/20 shadow-[var(--shadow-lg)] group cursor-pointer"
        >
          <img
            src={hero.image}
            alt={hero.title}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
          />
          <div className="rv-hero-scrim" />

          <div className="absolute top-5 left-5 right-5 flex items-center justify-between gap-2 z-10">
            <span className="rv-badge-glass">
              {isResale ? "Verified Resale Spotlight" : "Architectural Premiere"}
            </span>
            <span className="rv-badge-glass tabular">{hero.location}</span>
          </div>

          <div className="absolute bottom-5 left-5 right-5 z-10 p-4 rounded-[8px] bg-black/40 backdrop-blur-xl border border-white/20 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-md">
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
                className="btn-ios-glass !min-h-[40px] h-10 px-4 text-[13px]"
              >
                <span>{isResale ? "Inspect Home" : "Inspect Project"}</span>
                <Icon name="arrow" size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="xl:col-span-5 ios-card p-4 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="ios-eyebrow">Micro-Market Radar</span>
              <strong className="block text-[16px] font-extrabold text-[var(--text-primary)]">
                Select a corridor to filter
              </strong>
            </div>
            <span className="px-2.5 py-1 rounded-[4px] rv-glass-tile text-[11px] font-bold text-[var(--accent)] tabular">
              {activeCorridor.avgPrice}
            </span>
          </div>

          <div className="rv-radar-map relative flex-1 min-h-[190px] rounded-[8px]">
            <span className="rv-radar-ring w-28 h-28" />
            <span className="rv-radar-ring w-48 h-48 opacity-65" />

            {DISCOVER_CORRIDORS.filter((c) => c.id !== "All").map((pin) => {
              const selected = corridorId === pin.id;
              return (
                <button
                  key={pin.id}
                  type="button"
                  onClick={() => setCorridorId(selected ? "All" : pin.id)}
                  style={{ left: `${pin.left}%`, top: `${pin.top}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 px-2.5 py-1 rounded-full text-[11px] font-bold border transition rv-pressable inline-flex items-center gap-1 ${
                    selected
                      ? "rv-accent-fill border-transparent text-white scale-105"
                      : "ios-glass-heavy border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[var(--accent-border)]"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${selected ? "bg-white" : "bg-[var(--accent)]"}`}
                  />
                  <span>{pin.id}</span>
                </button>
              );
            })}
          </div>

          <div className="p-3 rounded-[8px] rv-glass-tile flex items-center justify-between gap-3">
            <div className="min-w-0">
              <strong className="block text-[13px] font-bold text-[var(--text-primary)] truncate">
                {activeCorridor.label} · {activeCorridor.inventory}
              </strong>
              <span className="block text-[11px] text-[var(--text-secondary)] truncate">
                {activeCorridor.note}
              </span>
            </div>
            {corridorId !== "All" && (
              <button
                type="button"
                onClick={() => setCorridorId("All")}
                className="px-2.5 py-1 rounded-[4px] rv-glass-pill text-[11px] font-bold text-[var(--accent)] shrink-0"
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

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
                className={`relative isolate h-10 px-4 rounded-full inline-flex items-center gap-2 text-[13px] font-semibold transition shrink-0 rv-pressable ${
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
          {filteredInventory.length} curated matches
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
                      className={`w-9 h-9 rounded-full grid place-items-center backdrop-blur-xl border transition-all duration-200 ${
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
                          creatorMeta: `${item.corridor} · ${item.config}`,
                          poster: item.image,
                          eyebrow: `${item.category.toUpperCase()} · ${item.duration}`,
                          videoSrc: item.videoSrc,
                        },
                      );
                    }}
                    className="absolute bottom-3 left-3 h-9 pl-1.5 pr-3.5 rounded-full bg-black/55 hover:bg-[var(--accent-fill)] backdrop-blur-xl border border-white/30 text-white text-[12px] font-semibold inline-flex items-center gap-2 transition tabular"
                  >
                    <span className="scale-75 -ml-1">
                      <PlayButton small />
                    </span>
                    <span>Tour · {item.duration}</span>
                  </button>
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="ios-eyebrow">{item.corridor}</span>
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
                  className="h-9 px-3.5 rounded-[4px] rv-glass-tile text-[12px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition rv-pressable"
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
