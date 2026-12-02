import { useMemo, useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import { Icon, RV_EASE, RV_SPRING } from "../../components/common";
import {
  RECENT_SEARCHES,
  SEARCH_CATEGORIES,
  SEARCH_EXPLORE_GRID,
  useInfiniteExploreFeed,
  type SearchExploreItem,
  type SearchPageProps,
} from "./data";

export function DesktopSearch({
  saved,
  toggle,
  onVideo,
  onProject,
  onProperty,
  onLocation,
}: SearchPageProps) {
  const reduceMotion = useReducedMotion();
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SEARCH_EXPLORE_GRID.filter((item) => {
      const catMatch = activeCategory === "All" || item.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q) ||
        item.metric.toLowerCase().includes(q) ||
        item.creator.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, query]);

  const filterKey =
    query.trim().length > 0 || activeCategory !== "All" ? `${query}::${activeCategory}` : "";
  const { feedItems, loading, sentinelRef, isInfinite } = useInfiniteExploreFeed(
    filtered,
    filterKey,
    10,
  );

  const openItem = (item: SearchExploreItem) => {
    if (item.target === "video" && onVideo) {
      onVideo(item.videoKind ?? "project", item.videoFormat ?? "portrait", {
        title: item.title,
        creator: item.creator,
        creatorMeta: item.meta,
        poster: item.image,
        eyebrow: `${item.type} · ${item.duration ?? "0:45"}`,
        videoSrc: item.videoSrc,
      });
      return;
    }
    if (item.target === "property") onProperty();
    else if (item.target === "location") onLocation();
    else onProject();
  };

  return (
    <section className="rv-page">
      <div className="max-w-[1080px] mx-auto space-y-5">
        <div className="ios-card p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="ios-eyebrow">Visual Discovery Engine</span>
              <h1 className="ios-large-title text-[30px] xl:text-[34px] mt-0.5">
                Search & Explore
              </h1>
            </div>
            <span className="h-8 px-3.5 rounded-full rv-glass-pill text-[12px] font-bold text-[var(--text-secondary)] inline-flex items-center gap-1.5 tabular">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--emerald)]" />
              {filtered.length} verified matches
            </span>
          </div>

          <div className="h-12 px-4 rounded-full rv-glass-tile border-[var(--border-strong)] focus-within:border-[var(--accent)] focus-within:shadow-[0_0_0_4px_var(--accent-soft)] flex items-center gap-3 transition">
            <Icon name="search" size={20} className="text-[var(--accent)] shrink-0" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects, reels, homes, builders or localities…"
              className="flex-1 bg-transparent border-0 focus:outline-none text-[14px] font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear query"
                className="w-7 h-7 rounded-full rv-glass-pill grid place-items-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <Icon name="close" size={15} />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5"
              role="tablist"
              aria-label="Filter explore results"
            >
              {SEARCH_CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(cat)}
                    className={`relative isolate h-9 px-3.5 rounded-full text-[12.5px] font-semibold transition shrink-0 rv-pressable cursor-pointer ${
                      active
                        ? "text-white font-bold border-0"
                        : "rv-glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {active && (
                      <m.span
                        layoutId="search-desktop-cat"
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
                      {cat}
                    </span>
                  </button>
                );
              })}
            </div>

            {!query && (
              <div className="hidden lg:flex items-center gap-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mr-1">
                  Trending
                </span>
                {RECENT_SEARCHES.slice(0, 3).map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="h-7 px-2.5 rounded-full rv-glass-tile hover:border-[var(--accent-border)] text-[11px] font-semibold text-[var(--text-secondary)] hover:text-[var(--accent)] transition cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {feedItems.length === 0 ? (
          <div className="ios-card p-10 text-center space-y-3">
            <span className="w-12 h-12 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] grid place-items-center mx-auto">
              <Icon name="search" size={22} />
            </span>
            <h2 className="ios-section-title text-[20px]">No matching listings or reels</h2>
            <p className="ios-meta max-w-md mx-auto">
              Try another locality, builder, or reset filters to browse the visual stack.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveCategory("All");
              }}
              className="btn-ios-primary !min-h-[40px] px-5 text-[13px] mx-auto"
            >
              Reset Search
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-3 auto-rows-[225px] lg:auto-rows-[248px] gap-3.5 grid-flow-dense">
              {feedItems.map(({ item, renderKey }, idx) => {
                const useTall = feedItems.length >= 6 && (idx % 10 === 2 || idx % 10 === 5);
                const isSaved = saved?.has(item.id) ?? false;

                return (
                  <m.article
                    key={renderKey}
                    initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.985 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    whileHover={reduceMotion ? undefined : { y: -3 }}
                    transition={{
                      duration: 0.28,
                      delay: Math.min((idx % 10) * 0.025, 0.2),
                      ease: RV_EASE,
                    }}
                    onClick={() => openItem(item)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        openItem(item);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`Open ${item.title}`}
                    className={`group relative rounded-[8px] overflow-hidden bg-black border border-[var(--border-subtle)] hover:border-[var(--accent-border)] shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-lg)] cursor-pointer transition-all duration-200 ${
                      useTall ? "row-span-2" : ""
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/30 pointer-events-none" />

                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
                      <span className="rv-badge-glass inline-flex items-center gap-1.5">
                        {item.isReel && <Icon name="play" size={11} className="text-[#ffa3aa]" />}
                        <span>{item.isReel ? `REEL · ${item.duration}` : item.type}</span>
                      </span>

                      {toggle && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggle(item.id);
                          }}
                          aria-label={isSaved ? "Remove from saved" : "Save item"}
                          className={`w-8 h-8 rounded-full grid place-items-center backdrop-blur-xl border transition rv-pressable cursor-pointer ${
                            isSaved
                              ? "rv-save-fill border-white/60 text-white shadow-[var(--save-glow)]"
                              : "bg-black/45 border-white/25 text-white hover:bg-black/75"
                          }`}
                        >
                          <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={15} />
                        </button>
                      )}
                    </div>

                    <div className="absolute inset-x-3 bottom-3 p-2.5 rounded-[8px] bg-black/45 backdrop-blur-xl border border-white/20 flex items-center justify-between gap-2.5 z-10 transition-colors group-hover:bg-black/60">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 text-[10.5px] font-semibold text-white/75 truncate">
                          <span className="text-[#ffa3aa] font-bold tabular">{item.metric}</span>
                          <span>·</span>
                          <span className="truncate">{item.meta}</span>
                        </div>
                        <h2 className="mt-0.5 font-extrabold text-[14.5px] lg:text-[15.5px] text-white leading-snug truncate">
                          {item.title}
                        </h2>
                      </div>

                      <span
                        aria-hidden="true"
                        className="w-8 h-8 rounded-full bg-white/18 group-hover:bg-[var(--accent-fill)] backdrop-blur-xl border border-white/35 group-hover:border-transparent text-white grid place-items-center shrink-0 transition-all duration-200 group-hover:scale-105 shadow-[0_4px_12px_rgba(0,0,0,0.3)]"
                      >
                        <Icon name="chevron" size={18} />
                      </span>
                    </div>
                  </m.article>
                );
              })}
            </div>

            {loading && (
              <div className="grid grid-cols-3 gap-3.5" aria-label="Loading more explore items">
                <div className="h-[225px] rv-skeleton rounded-[8px]" />
                <div className="h-[225px] rv-skeleton rounded-[8px]" />
                <div className="h-[225px] rv-skeleton rounded-[8px]" />
              </div>
            )}

            {isInfinite && <div ref={sentinelRef} className="h-4" aria-hidden="true" />}
          </div>
        )}
      </div>
    </section>
  );
}
