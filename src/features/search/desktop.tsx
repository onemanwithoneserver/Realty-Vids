import { useMemo, useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import { Icon, RV_EASE } from "../../components/common";
import {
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

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SEARCH_EXPLORE_GRID.filter((item) => {
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q) ||
        item.metric.toLowerCase().includes(q) ||
        item.creator.toLowerCase().includes(q)
      );
    });
  }, [query]);

  const { feedItems, loading, sentinelRef, isInfinite } = useInfiniteExploreFeed(
    filtered,
    query,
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
      <div className="max-w-[1040px] mx-auto space-y-5">
        <div className="space-y-3.5">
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
                className="w-7 h-7 rounded-full rv-glass-pill grid place-items-center text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <Icon name="close" size={15} />
              </button>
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
              Try another locality, builder, or clear your search to browse the visual stack.
            </p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="btn-ios-primary !min-h-[40px] px-5 text-[13px] mx-auto"
            >
              Reset Search
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-3 auto-rows-[215px] lg:auto-rows-[238px] gap-3 grid-flow-dense">
              {feedItems.map(({ item, renderKey }, idx) => {
                const useTall = feedItems.length >= 6 && (idx % 10 === 2 || idx % 10 === 5);
                const isSaved = saved?.has(item.id) ?? false;

                return (
                  <m.article
                    key={renderKey}
                    initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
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
                    className={`group relative rounded-[8px] overflow-hidden bg-black border border-[var(--border-subtle)] hover:border-[var(--accent-border)] shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] cursor-pointer transition-all duration-200 ${
                      useTall ? "row-span-2" : ""
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/25 pointer-events-none" />

                    {toggle && (
                      <div className="absolute top-3 right-3 z-10">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggle(item.id);
                          }}
                          aria-label={isSaved ? "Remove from saved" : "Save item"}
                          className={`w-8 h-8 rounded-full grid place-items-center backdrop-blur-xl border transition rv-pressable ${
                            isSaved
                              ? "rv-save-fill border-white/60 text-white"
                              : "bg-black/45 border-white/25 text-white hover:bg-black/75"
                          }`}
                        >
                          <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={15} />
                        </button>
                      </div>
                    )}

                    <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2.5 z-10">
                      <h2 className="min-w-0 flex-1 font-extrabold text-[15px] lg:text-[16px] text-white leading-snug truncate">
                        {item.title}
                      </h2>

                      <span
                        aria-hidden="true"
                        className="w-8 h-8 rounded-full bg-white/18 group-hover:bg-[var(--accent-fill)] backdrop-blur-xl border border-white/35 group-hover:border-transparent text-white grid place-items-center shrink-0 transition-all duration-200 group-hover:scale-105 shadow-[0_4px_12px_rgba(0,0,0,0.3)]"
                      >
                        <Icon name="chevron" size={19} />
                      </span>
                    </div>
                  </m.article>
                );
              })}
            </div>

            {loading && (
              <div className="grid grid-cols-3 gap-3" aria-label="Loading more explore items">
                <div className="h-[215px] rv-skeleton rounded-[8px]" />
                <div className="h-[215px] rv-skeleton rounded-[8px]" />
                <div className="h-[215px] rv-skeleton rounded-[8px]" />
              </div>
            )}

            {isInfinite && <div ref={sentinelRef} className="h-4" aria-hidden="true" />}
          </div>
        )}
      </div>
    </section>
  );
}
