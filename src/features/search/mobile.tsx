import { useState } from "react";
import { Icon } from "../../components/common";
import { SearchPopup } from "./SearchPopup";
import {
  SEARCH_EXPLORE_GRID,
  useInfiniteExploreFeed,
  type SearchExploreItem,
  type SearchPageProps,
  type SearchProfileItem,
} from "./data";

export function MobileSearch({
  saved,
  toggle,
  onVideo,
  onProject,
  onProperty,
  onLocation,
  onExpert,
}: SearchPageProps) {
  const [query, setQuery] = useState("");
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const isShowingResults = isPopupOpen && query.trim().length > 0;

  const { feedItems, loading, sentinelRef, isInfinite } = useInfiniteExploreFeed(
    SEARCH_EXPLORE_GRID,
    "",
    6,
  );

  const openProfile = (profile: SearchProfileItem) => {
    if (profile.target === "expert" && onExpert) onExpert();
    else onProject();
  };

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
    <section className="rv-page-mobile !pt-1.5 !px-2.5 !pb-[calc(var(--mobile-tabbar-h)+16px)] space-y-2.5">
      <div className="w-full">
        <button
          type="button"
          onClick={() => setIsPopupOpen(true)}
          aria-label="Open search"
          className="w-full h-10 px-3.5 rounded-full rv-glass-pill border-[var(--border-strong)] flex items-center gap-2 text-left rv-pressable"
        >
          <Icon name="search" size={16} className="text-[var(--accent)] shrink-0" />
          <span
            className={`flex-1 text-[13px] truncate ${
              query ? "text-[var(--text-primary)]" : "text-[var(--text-tertiary)]"
            }`}
          >
            {query || "Search profiles or places…"}
          </span>
        </button>
      </div>

      <SearchPopup
        isOpen={isPopupOpen}
        query={query}
        setQuery={setQuery}
        onClose={() => setIsPopupOpen(false)}
        onProfile={openProfile}
        onPlace={onLocation}
        compact
      />

      {!isShowingResults && feedItems.length > 0 && (
        <div className="space-y-2.5">
          <div className="grid grid-cols-2 auto-rows-[184px] gap-2 grid-flow-dense">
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
                  className={`group relative rounded-[8px] overflow-hidden bg-black border border-[var(--border-subtle)] shadow-[var(--shadow-sm)] cursor-pointer ${
                    useTall ? "row-span-2" : ""
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/15 pointer-events-none" />

                  <div className="absolute top-2 left-2 right-2 flex items-center justify-between gap-1.5 z-10">
                    <span className="px-1.5 py-0.5 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-[8.5px] font-bold tracking-wider uppercase text-white inline-flex items-center gap-1">
                      {item.isReel && <Icon name="play" size={8} className="text-[#ffa3aa]" />}
                      <span>{item.isReel ? item.duration : item.type}</span>
                    </span>

                    {toggle && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggle(item.id);
                        }}
                        aria-label={isSaved ? "Remove from saved" : "Save item"}
                        className={`w-6 h-6 rounded-full grid place-items-center backdrop-blur-md border transition rv-pressable ${
                          isSaved
                            ? "rv-save-fill border-white/60 text-white"
                            : "bg-black/40 border-white/20 text-white"
                        }`}
                      >
                        <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={12} />
                      </button>
                    )}
                  </div>

                  <div className="absolute inset-x-2 bottom-2 flex items-end justify-between gap-1.5 z-10">
                    <div className="min-w-0 flex-1">
                      <span className="block text-[9px] font-bold text-[#ffa3aa] tabular truncate drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
                        {item.metric}
                      </span>
                      <h2 className="font-bold text-[11px] text-white leading-tight truncate drop-shadow-[0_1px_2px_rgba(0,0,0,0.7)]">
                        {item.title}
                      </h2>
                    </div>

                    <span
                      aria-hidden="true"
                      className="w-5 h-5 rounded-full bg-black/40 backdrop-blur-md border border-white/25 text-white grid place-items-center shrink-0"
                    >
                      <Icon name="chevron" size={12} />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>

          {loading && (
            <div className="grid grid-cols-2 gap-2" aria-label="Loading more explore items">
              <div className="h-[184px] rv-skeleton rounded-[8px]" />
              <div className="h-[184px] rv-skeleton rounded-[8px]" />
            </div>
          )}

          {isInfinite && <div ref={sentinelRef} className="h-4" aria-hidden="true" />}
        </div>
      )}
    </section>
  );
}
