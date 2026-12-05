import { useMemo, useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import { useUploadStore } from "../../lib/upload-store";
import { Icon, RV_EASE } from "../../components/common";
import { useLikedPosts } from "../01-feed/data";
import { FeedReelsSlider } from "../01-feed/desktop";
import { SearchPopup } from "./SearchPopup";
import {
  buildSearchExploreWithUploads,
  useInfiniteExploreFeed,
  type SearchExploreItem,
  type SearchPageProps,
  type SearchProfileItem,
} from "./data";

const EMPTY_SAVED = new Set<string>();
const NOOP_TOGGLE = () => {};

export function DesktopSearch({
  saved,
  toggle,
  onProject,
  onProperty,
  onLocation,
  onExpert,
}: SearchPageProps) {
  const reduceMotion = useReducedMotion();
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
    10,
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
    <section className="rv-page">
      <div className="max-w-[1080px] mx-auto space-y-5">
        <div className="w-full">
          <button
            type="button"
            onClick={() => setIsPopupOpen(true)}
            aria-label="Open search"
            className="w-full h-12 px-4 rounded-full rv-glass-pill border-[var(--border-strong)] hover:border-[var(--accent-border)] flex items-center gap-3 text-left transition cursor-pointer rv-pressable"
          >
            <Icon name="search" size={18} className="text-[var(--accent)] shrink-0" />
            <span
              className={`flex-1 text-[13.5px] font-medium truncate ${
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
        />

        {!isShowingResults && feedItems.length > 0 && (
          <div className="space-y-4">
            <div className="grid grid-cols-3 auto-rows-[248px] lg:auto-rows-[272px] gap-2.5 grid-flow-dense">
              {feedItems.map(({ item, renderKey }, idx) => {
                const useTall = feedItems.length >= 6 && (idx % 10 === 2 || idx % 10 === 5);
                const isSaved = saved?.has(item.id) ?? false;

                return (
                  <m.article
                    key={renderKey}
                    whileHover={reduceMotion ? undefined : { y: -3 }}
                    transition={{ duration: 0.16, ease: RV_EASE }}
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
                    className={`group relative rounded-[4px] overflow-hidden bg-black border border-[var(--border-subtle)] hover:border-[var(--accent-border)] shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-lg)] cursor-pointer transition-all duration-200 ${
                      useTall ? "row-span-2" : ""
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/15 pointer-events-none" />

                    <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 z-10">
                      <span className="px-2 py-0.5 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-[9.5px] font-bold tracking-wider uppercase text-white inline-flex items-center gap-1">
                        <Icon name="play" size={10} className="text-[#c81e32]" />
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
                          className={`w-7 h-7 rounded-full grid place-items-center backdrop-blur-md border transition rv-pressable cursor-pointer ${
                            isSaved
                              ? "rv-save-fill border-white/60 text-white shadow-[var(--save-glow)]"
                              : "bg-black/40 border-white/20 text-white hover:bg-black/70"
                          }`}
                        >
                          <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={13} />
                        </button>
                      )}
                    </div>

                    <div className="absolute inset-x-3 bottom-2.5 flex items-end justify-between gap-2 z-10">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1 text-[10px] font-semibold text-white/80 truncate drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
                          <span className="text-[#ffa3aa] font-bold tabular">{item.metric}</span>
                          <span>·</span>
                          <span className="truncate">{item.meta}</span>
                        </div>
                        <h2 className="font-bold text-[13px] lg:text-[13.5px] text-white leading-tight truncate drop-shadow-[0_1px_2px_rgba(0,0,0,0.7)]">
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
                        className="w-6 h-6 rounded-full bg-black/40 hover:bg-[var(--accent-fill)] backdrop-blur-md border border-white/25 hover:border-transparent text-white grid place-items-center shrink-0 transition-all duration-200 hover:scale-105 cursor-pointer rv-pressable"
                      >
                        <Icon name="chevron" size={14} />
                      </button>
                    </div>
                  </m.article>
                );
              })}
            </div>

            {loading && (
              <div className="grid grid-cols-3 gap-2.5" aria-label="Loading more explore items">
                <div className="h-[248px] rv-skeleton rounded-[4px]" />
                <div className="h-[248px] rv-skeleton rounded-[4px]" />
                <div className="h-[248px] rv-skeleton rounded-[4px]" />
              </div>
            )}

            {isInfinite && <div ref={sentinelRef} className="h-4" aria-hidden="true" />}
          </div>
        )}
      </div>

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
