import { useMemo, useState } from "react";
import { m } from "framer-motion";
import { useViewport } from "../../lib/viewport";
import { formatRadiusKm, Icon, PlayButton, RV_SPRING } from "../../components/common";
import {
  DISCOVER_CATALOGUE,
  DISCOVER_CATEGORIES,
  DISCOVER_CORRIDORS,
  DISCOVER_MARKETS,
  type DiscoverProps,
} from "./data";

export function MobileDiscover({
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
  const [category, setCategory] = useState("All Properties");
  const [market, setMarket] = useState("Primary Market");
  const [corridorId, setCorridorId] = useState("All");
  const isResale = market === "Secondary Market";

  const filtered = useMemo(() => {
    const exact = DISCOVER_CATALOGUE.filter((item) => {
      const mMatch = item.market === market;
      const cMatch = category === "All Properties" || item.category === category;
      const rMatch = corridorId === "All" || item.corridor === corridorId;
      return mMatch && cMatch && rMatch;
    });
    return exact.length > 0 ? exact : DISCOVER_CATALOGUE.filter((item) => item.market === market);
  }, [category, corridorId, market]);

  return (
    <section className="rv-page-mobile">
      <div className="ios-card p-4 mb-3.5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="ios-eyebrow">
              {locationLabel} · {formatRadiusKm(radiusKm)}
            </span>
            <h1 className="ios-large-title text-[30px] mt-0.5">Discover Atlas</h1>
          </div>
          <button
            type="button"
            onClick={isResale ? onSecondary : onPrimary}
            className="h-9 px-3 rounded-full rv-glass-pill text-[12px] font-bold text-[var(--accent)] inline-flex items-center gap-1 shrink-0 rv-pressable"
          >
            <span>{isResale ? "186 Homes" : "42 Projects"}</span>
            <Icon name="arrow" size={14} />
          </button>
        </div>

        <div
          className="w-full grid grid-cols-2 gap-2 mt-3.5"
          role="group"
          aria-label="Choose market"
        >
          {DISCOVER_MARKETS.map((item) => {
            const active = market === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setMarket(item.id)}
                className={`relative isolate py-2 px-3 rounded-full text-center transition rv-pressable ${
                  active ? "text-white border-0" : "rv-glass-pill text-[var(--text-secondary)]"
                }`}
              >
                {active && (
                  <m.span
                    layoutId="mobile-market-seg"
                    transition={RV_SPRING}
                    className="absolute inset-0 z-0 pointer-events-none rounded-full rv-accent-fill"
                  />
                )}
                <strong className="relative z-10 block text-[12px] font-bold">{item.id}</strong>
                <small
                  className={`relative z-10 block text-[10px] font-medium truncate tabular ${
                    active ? "text-white/90" : "text-[var(--text-secondary)]"
                  }`}
                >
                  {item.inventoryBadge}
                </small>
              </button>
            );
          })}
        </div>
      </div>

      <div className="-mx-5 px-5 py-1 flex items-center gap-2 overflow-x-auto no-scrollbar">
        {DISCOVER_CORRIDORS.map((pin) => {
          const active = corridorId === pin.id;
          return (
            <button
              key={pin.id}
              type="button"
              onClick={() => setCorridorId(pin.id)}
              className={`min-h-[34px] px-3.5 rounded-full inline-flex items-center gap-1.5 text-[12px] font-semibold shrink-0 border transition rv-pressable ${
                active
                  ? "rv-accent-fill border-transparent text-white font-bold"
                  : "rv-glass-pill text-[var(--text-secondary)]"
              }`}
            >
              <Icon name="pin" size={14} />
              <span>{pin.label}</span>
            </button>
          );
        })}
      </div>

      <nav
        aria-label="Property categories"
        className="-mx-5 px-5 py-1 my-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar"
      >
        {DISCOVER_CATEGORIES.map((item) => {
          const active = category === item.label;
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => setCategory(item.label)}
              className={`relative isolate min-h-[34px] px-3.5 rounded-full inline-flex items-center gap-1.5 text-[12px] font-semibold shrink-0 transition rv-pressable ${
                active
                  ? "text-white font-bold border-0"
                  : "rv-glass-pill text-[var(--text-secondary)]"
              }`}
            >
              {active && (
                <m.span
                  layoutId="discover-mobile-cat-pill"
                  transition={RV_SPRING}
                  className="absolute inset-0 z-0 pointer-events-none rounded-full rv-accent-fill"
                />
              )}
              <span className="relative z-10 inline-flex items-center">
                <Icon name={item.icon} size={16} />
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

      <div className="space-y-4 mt-3">
        {filtered.map((item) => {
          const isSaved = saved.has(item.id);
          const detailFn = item.market === "Secondary Market" ? onProperty : onProject;
          return (
            <article key={item.id} onClick={detailFn} className="ios-card overflow-hidden">
              <div className="relative aspect-[16/10] bg-black">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />
                <span className="rv-badge-glass absolute top-3 left-3">{item.statusTag}</span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggle(item.id);
                  }}
                  aria-label="Save"
                  className={`absolute top-3 right-3 w-9 h-9 rounded-full grid place-items-center backdrop-blur-xl border transition ${
                    isSaved
                      ? "rv-save-fill border-white/60 shadow-[var(--save-glow)]"
                      : "bg-black/45 border-white/30 text-white"
                  }`}
                >
                  <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={18} />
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
                        creatorMeta: `${item.corridor} · ${item.config}`,
                        poster: item.image,
                        eyebrow: `${item.category.toUpperCase()} · ${item.duration}`,
                        videoSrc: item.videoSrc,
                      },
                    );
                  }}
                  className="absolute bottom-3 left-3 h-8 pl-1.5 pr-3 rounded-full bg-black/55 backdrop-blur-xl border border-white/30 text-white text-[11px] font-semibold inline-flex items-center gap-1.5 tabular"
                >
                  <span className="scale-75 -ml-1">
                    <PlayButton small />
                  </span>
                  <span>Tour · {item.duration}</span>
                </button>
              </div>

              <div className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="ios-eyebrow">{item.corridor}</span>
                  <span className="text-[11px] font-bold text-[var(--accent)] tabular">
                    {item.price}
                  </span>
                </div>
                <h2 className="mt-1 font-bold text-[17px] text-[var(--text-primary)]">
                  {item.title}
                </h2>
                <p className="mt-0.5 text-[12px] text-[var(--text-secondary)]">
                  {item.builderOrSource} · {item.config}
                </p>

                <div className="flex items-center justify-between gap-2 mt-3 pt-2.5 border-t border-[var(--border-subtle)]">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onEnquire();
                    }}
                    className="h-8 px-3 rounded-[4px] rv-glass-tile text-[12px] font-bold text-[var(--text-secondary)]"
                  >
                    Enquire
                  </button>
                  <span className="h-8 px-3 rounded-[4px] rv-glass-tile text-[var(--text-primary)] inline-flex items-center gap-1.5 text-[12px] font-bold">
                    <span>View Details</span>
                    <Icon name="arrow" size={14} />
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
