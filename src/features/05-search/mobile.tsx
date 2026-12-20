import { useMemo, useState } from "react";
import { m } from "framer-motion";
import { useUploadStore } from "../../lib/upload-store";
import { Icon, RV_EASE, RV_VIEWPORT, SmoothImage } from "../../components/common";
import { useLikedPosts } from "../01-feed/data";
import { FeedReelsSlider } from "../01-feed/desktop";
import { SearchPopup } from "./01-search-popup";
import {
  buildSearchExploreWithUploads,
  useInfiniteExploreFeed,
  type SearchExploreItem,
  type SearchPageProps,
  type SearchProfileItem,
} from "./data";

const EMPTY_SAVED = new Set<string>();
const NOOP_TOGGLE = () => {};

export function MobileSearch({
  saved,
  toggle,
  onProject,
  onProperty,
  onLocation,
  onExpert,
}: SearchPageProps) {
  const { publishedFilms } = useUploadStore();
  const [query, setQuery] = useState("");
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [sliderIndex, setSliderIndex] = useState<number | null>(null);
  const { likedIds, toggleLike } = useLikedPosts();

  const { gridItems, videoPosts } = useMemo(
    () => buildSearchExploreWithUploads(publishedFilms),
    [publishedFilms],
  );

  const isShowingResults = isPopupOpen && query.trim().length > 0;

  const { feedItems, loading, sentinelRef, isInfinite } = useInfiniteExploreFeed(
    gridItems,
    "",
    6,
  );

  const openProfile = (profile: SearchProfileItem) => {
    if (profile.target === "expert" && onExpert) onExpert();
    else onProject();
  };

  const openItem = (item: SearchExploreItem) => {
    if (item.target === "video" || item.isReel) {
      const idx = videoPosts.findIndex((p) => p.id === item.id);
      if (idx >= 0) {
        setSliderIndex(idx);
        return;
      }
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
                <m.article
                  key={renderKey}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={RV_VIEWPORT}
                  whileTap={{ scale: 0.975 }}
                  transition={{ duration: 0.24, delay: Math.min((idx % 6) * 0.03, 0.14), ease: RV_EASE }}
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
                  className={`group relative rounded-[4px] overflow-hidden bg-black border border-[var(--border-subtle)] shadow-[var(--shadow-sm)] cursor-pointer ${
                    useTall ? "row-span-2" : ""
                  }`}
                >
                  <SmoothImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/45 pointer-events-none" />

                  <div className="absolute top-2 left-2 right-2 flex items-center justify-between gap-1.5 z-10">
                    <span className="px-1.5 py-0.5 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-[8.5px] font-bold tracking-wider uppercase text-white inline-flex items-center gap-1">
                      <Icon name="play" size={8} className="text-[#c81e32]" />
                      <span>{item.duration}</span>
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

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onProperty();
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") e.stopPropagation();
                      }}
                      aria-label={`Open ${item.title} property page`}
                      title="Open property page"
                      className="w-5 h-5 rounded-full bg-black/40 hover:bg-[var(--accent-fill)] backdrop-blur-md border border-white/25 hover:border-transparent text-white grid place-items-center shrink-0 cursor-pointer rv-pressable transition"
                    >
                      <Icon name="chevron" size={12} />
                    </button>
                  </div>
                </m.article>
              );
            })}
          </div>

          {loading && (
            <div className="grid grid-cols-2 gap-2" aria-label="Loading more explore items">
              <div className="h-[184px] rv-skeleton rounded-[4px]" />
              <div className="h-[184px] rv-skeleton rounded-[4px]" />
            </div>
          )}

          {isInfinite && <div ref={sentinelRef} className="h-4" aria-hidden="true" />}
        </div>
      )}

      {sliderIndex !== null && (
        <FeedReelsSlider
          posts={videoPosts}
          initialIndex={sliderIndex}
          likedIds={likedIds}
          onToggleLike={toggleLike}
          saved={saved ?? EMPTY_SAVED}
          toggle={toggle ?? NOOP_TOGGLE}
          onProject={onProperty}
          onClose={() => setSliderIndex(null)}
          ctaLabel="View Property"
        />
      )}
    </section>
  );
}
