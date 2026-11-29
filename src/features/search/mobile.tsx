import { useMemo, useState } from "react";
import { Icon } from "../../components/common";
import {
  SEARCH_EXPLORE_GRID,
  useInfiniteExploreFeed,
  type SearchExploreItem,
  type SearchPageProps,
} from "./data";

export function MobileSearch({
  saved,
  toggle,
  onVideo,
  onProject,
  onProperty,
  onLocation,
}: SearchPageProps) {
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
    6,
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
    <section className="rv-page-mobile !pt-1.5 !px-2.5 !pb-[calc(var(--mobile-tabbar-h)+16px)] space-y-2">
      <div className="h-10 px-3 rounded-full rv-glass-tile border-[var(--border-strong)] focus-within:border-[var(--accent)] focus-within:shadow-[0_0_0_3px_var(--accent-soft)] flex items-center gap-2 transition">
        <Icon name="search" size={17} className="text-[var(--accent)] shrink-0" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Projects, reels, homes, localities…"
          className="flex-1 bg-transparent border-0 focus:outline-none text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear query"
            className="w-6 h-6 rounded-full rv-glass-pill text-[var(--text-secondary)] grid place-items-center"
          >
            <Icon name="close" size={13} />
          </button>
        )}
      </div>

      {feedItems.length === 0 ? (
        <div className="ios-card p-5 text-center space-y-2">
          <span className="w-9 h-9 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] grid place-items-center mx-auto">
            <Icon name="search" size={18} />
          </span>
          <h2 className="font-bold text-[15px] text-[var(--text-primary)]">
            No matching listings or reels
          </h2>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="btn-ios-primary !min-h-[34px] px-3.5 text-[12px] mx-auto"
          >
            Reset Search
          </button>
        </div>
      ) : (
        <div className="space-y-2">
          <div className="grid grid-cols-2 auto-rows-[160px] gap-2 grid-flow-dense">
            {feedItems.map(({ item, renderKey }, idx) => {
              const useTall = feedItems.length >= 4 && (idx % 6 === 0 || idx % 6 === 4);
              const isSaved = saved?.has(item.id) ?? false;

              return (
                <article
                  key={renderKey}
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
                  className={`group relative rounded-[8px] overflow-hidden bg-black border border-[var(--border-subtle)] cursor-pointer ${
                    useTall ? "row-span-2" : ""
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/25 pointer-events-none" />

                  {toggle && (
                    <div className="absolute top-2 right-2 z-10">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggle(item.id);
                        }}
                        aria-label={isSaved ? "Remove from saved" : "Save item"}
                        className={`w-7 h-7 rounded-full grid place-items-center backdrop-blur-xl border transition rv-pressable ${
                          isSaved
                            ? "rv-save-fill border-white/60 text-white"
                            : "bg-black/45 border-white/25 text-white"
                        }`}
                      >
                        <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={13} />
                      </button>
                    </div>
                  )}

                  <div className="absolute inset-x-2 bottom-2 flex items-center justify-between gap-1.5 z-10">
                    <h2 className="min-w-0 flex-1 font-bold text-[12px] text-white leading-tight truncate">
                      {item.title}
                    </h2>

                    <span
                      aria-hidden="true"
                      className="w-7 h-7 rounded-full bg-white/20 backdrop-blur-xl border border-white/35 text-white grid place-items-center shrink-0"
                    >
                      <Icon name="chevron" size={16} />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>

          {loading && (
            <div className="grid grid-cols-2 gap-2" aria-label="Loading more explore items">
              <div className="h-[168px] rv-skeleton rounded-[8px]" />
              <div className="h-[168px] rv-skeleton rounded-[8px]" />
            </div>
          )}

          {isInfinite && <div ref={sentinelRef} className="h-4" aria-hidden="true" />}
        </div>
      )}
    </section>
  );
}
