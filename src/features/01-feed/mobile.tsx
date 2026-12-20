import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { useUploadStore } from "../../lib/upload-store";
import { Icon, RV_SPRING } from "../../components/common";
import {
  deleteFeedTab,
  LINKEDIN_VIDEO_POSTS,
  loadFeedTabs,
  mapPublishedFilmsToFeedPosts,
  useInfiniteFeedPosts,
  useLikedPosts,
  type FeedProps,
} from "./data";
import {
  FeedPostCard,
  FeedReelsSlider,
  LiveHomeUploadCard,
  ManageFeedTabsDialog,
} from "./desktop";

export function MobileFeed({
  saved,
  toggle,
  onVideo,
  onProject,
  onCreateFeed,
  onOpenThirdParty,
  onOpenOwnProfile,
}: FeedProps) {
  const { activeJob, publishedFilms } = useUploadStore();
  const [tabs, setTabs] = useState<string[]>(() => loadFeedTabs());
  const [feed, setFeed] = useState<string>("All");
  const [sliderIndex, setSliderIndex] = useState<number | null>(null);
  const [manageOpen, setManageOpen] = useState(false);
  const { likedIds, toggleLike } = useLikedPosts();

  useEffect(() => {
    const onCreated = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      const newTab = customEvent.detail;
      setTabs(loadFeedTabs());
      if (newTab) setFeed(newTab);
    };
    const onDeleted = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      const deletedTab = customEvent.detail;
      setTabs(loadFeedTabs());
      setFeed((curr) => (curr === deletedTab ? "All" : curr));
    };
    window.addEventListener("rv:feed-tab-created", onCreated);
    window.addEventListener("rv:feed-tab-deleted", onDeleted);
    return () => {
      window.removeEventListener("rv:feed-tab-created", onCreated);
      window.removeEventListener("rv:feed-tab-deleted", onDeleted);
    };
  }, []);

  const handleDeleteTab = (tabToDelete: string) => {
    deleteFeedTab(tabToDelete);
    setTabs((prev) => prev.filter((t) => t !== tabToDelete));
    if (feed === tabToDelete) {
      setFeed("All");
      setSliderIndex(null);
    }
  };

  const allPosts = useMemo(() => {
    const userPosts = mapPublishedFilmsToFeedPosts(publishedFilms);
    return [...userPosts, ...LINKEDIN_VIDEO_POSTS];
  }, [publishedFilms]);

  const posts = useMemo(() => {
    if (feed === "All") return allPosts;
    const exact = allPosts.filter((p) => p.topic === feed);
    return exact.length > 0 ? exact : allPosts;
  }, [allPosts, feed]);

  const { feedEntries, loading, sentinelRef } = useInfiniteFeedPosts(posts, feed, 5);

  return (
    <section className="rv-page-mobile !py-0 !px-2 !pt-0">
      <div
        className="sticky top-0 z-20 -mx-3 px-3 scroll-px-3 py-2 rv-liquid-bar flex items-center gap-2 overflow-x-auto no-scrollbar mb-3"
        role="tablist"
        aria-label="Feed topics"
      >
        {tabs.map((item) => {
          const active = feed === item;
          return (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setFeed(item);
                setSliderIndex(null);
              }}
              className={`relative isolate min-h-[34px] px-3.5 rounded-full text-[12px] font-medium shrink-0 transition rv-pressable ${
                active
                  ? "text-white font-bold border-0"
                  : "rv-glass-pill text-[var(--text-secondary)]"
              }`}
            >
              {active && (
                <m.span
                  layoutId="feed-mobile-tab"
                  transition={RV_SPRING}
                  className="absolute inset-0 z-0 pointer-events-none rounded-full rv-accent-fill"
                />
              )}
              <span className="relative z-10">{item}</span>
            </button>
          );
        })}

        <div className="ml-auto flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onCreateFeed}
            aria-label="Create custom feed"
            className="w-8 h-8 rounded-full rv-glass-pill text-[var(--accent)] hover:border-[var(--accent-border)] grid place-items-center shrink-0 rv-pressable"
          >
            <Icon name="plus" size={18} />
          </button>

          <button
            type="button"
            onClick={() => setManageOpen(true)}
            aria-label="All feed lists"
            className="w-8 h-8 rounded-full rv-glass-pill text-[var(--text-primary)] hover:border-[var(--accent-border)] hover:text-[var(--accent)] grid place-items-center shrink-0 rv-pressable"
          >
            <Icon name="list" size={16} />
          </button>
        </div>
      </div>

      <ManageFeedTabsDialog
        isOpen={manageOpen}
        tabs={tabs}
        activeFeed={feed}
        onSelectFeed={(selected) => {
          setFeed(selected);
          setSliderIndex(null);
        }}
        onDeleteTab={handleDeleteTab}
        onCreateNew={onCreateFeed}
        onClose={() => setManageOpen(false)}
      />

      <div className="space-y-4">
        <AnimatePresence>
          {activeJob && <LiveHomeUploadCard key={activeJob.id} job={activeJob} compact />}
        </AnimatePresence>

        {feedEntries.map(({ post, sourceIndex, renderKey }) => (
          <FeedPostCard
            key={renderKey}
            post={post}
            isPlaying={false}
            onStartPlay={() => setSliderIndex(sourceIndex)}
            onStopPlay={() => setSliderIndex(null)}
            liked={likedIds.has(post.id)}
            onToggleLike={() => toggleLike(post.id)}
            saved={saved}
            toggle={toggle}
            onVideo={onVideo}
            onProject={onProject}
            onOpenProfile={post.isUserUpload ? onOpenOwnProfile : onOpenThirdParty}
            compact
          />
        ))}

        {loading && (
          <div className="ios-card p-3 space-y-2.5" aria-label="Loading more videos" role="status">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full rv-skeleton shrink-0" />
              <div className="flex-1 space-y-1.5">
                <div className="h-3 w-32 rounded-[4px] rv-skeleton" />
                <div className="h-2.5 w-16 rounded-[4px] rv-skeleton" />
              </div>
            </div>
            <div className="aspect-video w-full rounded-[4px] rv-skeleton" />
          </div>
        )}

        <div ref={sentinelRef} className="h-8" aria-hidden="true" />
      </div>

      {sliderIndex !== null && (
        <FeedReelsSlider
          posts={posts}
          initialIndex={sliderIndex}
          likedIds={likedIds}
          onToggleLike={toggleLike}
          saved={saved}
          toggle={toggle}
          onProject={onProject}
          onOpenThirdParty={onOpenThirdParty}
          onOpenOwnProfile={onOpenOwnProfile}
          onClose={() => setSliderIndex(null)}
        />
      )}
    </section>
  );
}
