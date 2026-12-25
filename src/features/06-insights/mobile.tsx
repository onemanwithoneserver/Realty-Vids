import { useMemo, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import {
  Icon,
  MobileCardGridSkeleton,
  MobileSectionSearchTrigger,
  MobileStickyTabBar,
  Modern3DTabIcon,
  RV_EASE,
  useBriefSkeleton,
  useMobileStickySearch,
  type Tab3DIconId,
} from "../../components/common";
import { useInfiniteFeedItems } from "../../lib/feed-utils";
import {
  INSIGHT_CATEGORIES_META,
  useInsightsStore,
  type InsightCategoryId,
} from "../../lib/insights-store";
import { useViewport } from "../../lib/viewport";
import {
  buildInsightSearchPreview,
  formatViewsCompact,
  getCategoryMeta,
  InsightMediaFrame,
  interleaveShortAndLongInsights,
  truncateWords,
  type InsightsProps,
} from "./data";
import { PollOfTheDayCarousel } from "./poll-of-day";

const CATEGORY_TABS: readonly {
  id: "all" | InsightCategoryId;
  label: string;
  icon: Tab3DIconId;
}[] = [
  { id: "all", label: "All", icon: "settingsInsights" },
  ...INSIGHT_CATEGORIES_META.map((cat) => ({
    id: cat.id,
    label: cat.label,
    icon: cat.icon,
  })),
];

export function MobileInsights({
  saved,
  toggle,
  onOpenInsight,
  onOpenAuthor,
}: InsightsProps) {
  const { onShareFeedback } = useViewport();
  const allInsights = useInsightsStore();
  const [activeCategory, setActiveCategory] = useState<"all" | InsightCategoryId>("all");
  const stickySearch = useMobileStickySearch();
  const normalizedQuery = stickySearch.searchQuery.trim().toLowerCase();

  const publishedInsights = useMemo(
    () => allInsights.filter((item) => item.status === "published"),
    [allInsights],
  );

  const isFiltering = useBriefSkeleton(activeCategory);

  const filteredInsights = useMemo(() => {
    const exact = publishedInsights.filter((article) => {
      if (activeCategory !== "all" && article.category !== activeCategory) return false;
      if (normalizedQuery) {
        const hay =
          `${article.title} ${article.subtitle} ${article.summary} ${article.category} ${article.contentType} ${article.authorName} ${article.authorRole} ${article.tags.join(" ")}`.toLowerCase();
        if (!hay.includes(normalizedQuery)) return false;
      }
      return true;
    });
    if (exact.length === 0 && normalizedQuery) return [];
    return exact.length > 0 ? exact : publishedInsights;
  }, [activeCategory, normalizedQuery, publishedInsights]);

  const leadArticle = useMemo(() => {
    if (publishedInsights.length === 0) return null;
    return publishedInsights.find((a) => a.featured) ?? publishedInsights[0] ?? null;
  }, [publishedInsights]);

  const feedSource = useMemo(() => {
    if (filteredInsights.length === 0) return [];
    const rest =
      leadArticle && !normalizedQuery
        ? filteredInsights.filter((a) => a.id !== leadArticle.id)
        : filteredInsights;
    return interleaveShortAndLongInsights(rest.length > 0 ? rest : filteredInsights);
  }, [filteredInsights, leadArticle, normalizedQuery]);

  const infiniteFeed = useInfiniteFeedItems(
    feedSource,
    `${activeCategory}-${normalizedQuery}`,
    4,
    4,
  );

  return (
    <section className="rv-page-mobile space-y-3.5">
      <div className="flex items-center justify-between gap-2">
        <h1 className="ios-large-title text-[24px] leading-tight">Insights</h1>
        <AnimatePresence initial={false}>
          {!stickySearch.isStuck && (
            <m.div
              key="insights-header-search"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.16, ease: RV_EASE }}
              className="shrink-0"
            >
              <MobileSectionSearchTrigger
                active={stickySearch.searchOpen}
                hasQuery={normalizedQuery.length > 0}
                onClick={() => stickySearch.setSearchOpen((v) => !v)}
                ariaLabel="Search insights"
              />
            </m.div>
          )}
        </AnimatePresence>
      </div>

      {leadArticle && !normalizedQuery && (
        <div className="space-y-3">
          <article
            onClick={() => onOpenInsight(leadArticle.slug, true)}
            className="rounded-[8px] overflow-hidden bg-white dark:bg-[#141724] border border-[var(--border-subtle)] shadow-[0_3px_14px_rgba(15,23,42,0.06)]"
          >
            <InsightMediaFrame
              src={leadArticle.videoPoster || leadArticle.coverImage}
              alt={leadArticle.title}
              isShort={leadArticle.videoFormat === "portrait"}
              loading="eager"
              className="aspect-[16/9]"
            >
              <span
                style={{ backgroundColor: getCategoryMeta(leadArticle.category).accentColor }}
                className="absolute z-[2] top-0 left-0 h-5.5 px-2.5 rounded-br-[4px] text-[9.5px] font-bold tracking-[0.02em] text-white inline-flex items-center gap-1"
              >
                <span>{getCategoryMeta(leadArticle.category).label}</span>
                {leadArticle.videoFormat === "portrait" && <span>· Short</span>}
              </span>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  toggle(leadArticle.id);
                }}
                aria-label="Bookmark"
                className={`absolute z-[2] top-2 right-2 w-7.5 h-7.5 rounded-full grid place-items-center backdrop-blur-md border ${
                  saved.has(leadArticle.id)
                    ? "rv-save-fill border-white/60 text-white"
                    : "bg-black/60 border-white/25 text-white"
                }`}
              >
                <Icon
                  name={saved.has(leadArticle.id) ? "bookmarkFilled" : "bookmark"}
                  size={13}
                />
              </button>

              {leadArticle.videoSrc && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenInsight(leadArticle.slug, true);
                  }}
                  className="absolute z-[2] bottom-2.5 left-2.5 h-7.5 pl-2 pr-3 rounded-full bg-black/80 backdrop-blur-md border border-white/25 text-white text-[10.5px] font-bold inline-flex items-center gap-1.5 tabular"
                >
                  <span className="w-4.5 h-4.5 rounded-full bg-[#c81e32] grid place-items-center">
                    <Icon name="playTriangle" size={9} />
                  </span>
                  <span>Watch · {leadArticle.videoDuration || "Play"}</span>
                </button>
              )}
            </InsightMediaFrame>

            <div className="p-3 space-y-1.5">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-[#c81e32]">
                {leadArticle.contentType} · {leadArticle.readTime}
              </span>
              <h2 className="text-[15.5px] font-bold text-[var(--text-primary)] leading-snug line-clamp-2">
                {leadArticle.title}
              </h2>
              <p className="text-[11.5px] text-[var(--text-secondary)] leading-relaxed">
                {truncateWords(leadArticle.summary, 18)}
              </p>
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--border-subtle)]">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenAuthor?.({
                      name: leadArticle.authorName,
                      role: leadArticle.authorRole,
                      avatar: leadArticle.authorAvatar,
                    });
                  }}
                  aria-label={`View profile of ${leadArticle.authorName}`}
                  className="flex items-center gap-2 min-w-0 bg-transparent border-0 p-0 text-left"
                >
                  <img
                    src={leadArticle.authorAvatar}
                    alt={leadArticle.authorName}
                    className="w-5.5 h-5.5 rounded-full object-cover shrink-0"
                  />
                  <span className="text-[11px] font-bold text-[var(--text-primary)] truncate">
                    {leadArticle.authorName}
                  </span>
                </button>
                <span className="text-[11px] font-bold text-[#c81e32] inline-flex items-center gap-1 shrink-0">
                  <span>Watch &amp; Read</span>
                  <Icon name="arrow" size={11} />
                </span>
              </div>
            </div>
          </article>

          <PollOfTheDayCarousel
            compact
            onVoted={() => onShareFeedback("Poll vote saved.")}
          />
        </div>
      )}

      <div ref={stickySearch.sentinelRef} className="h-px w-full pointer-events-none !mt-0" aria-hidden="true" />

      <MobileStickyTabBar
        ariaLabel="Insight topics"
        stickyBarRef={stickySearch.stickyBarRef}
        isStuck={stickySearch.isStuck}
        showSearchControl
        searchOpen={stickySearch.searchOpen}
        onToggleSearch={() => stickySearch.setSearchOpen((v) => !v)}
        searchQuery={stickySearch.searchQuery}
        onChangeSearchQuery={stickySearch.setSearchQuery}
        searchPlaceholder="Search news headings, users, firms…"
        previewItems={buildInsightSearchPreview(
          filteredInsights,
          (article) => onOpenInsight(article.slug, true),
          onOpenAuthor
            ? (article) =>
                onOpenAuthor({
                  name: article.authorName,
                  role: article.authorRole,
                  avatar: article.authorAvatar,
                })
            : undefined,
        )}
        totalMatches={filteredInsights.length}
        inputRef={stickySearch.inputRef}
      >
        {CATEGORY_TABS.map((tab) => {
          const active = activeCategory === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveCategory(tab.id)}
              className={`h-7.5 px-2.5 rounded-[4px] inline-flex items-center gap-1 text-[11px] whitespace-nowrap shrink-0 border transition rv-pressable ${
                active
                  ? "bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)] font-bold"
                  : "rv-glass-tile border-[var(--border-subtle)] text-[var(--text-secondary)] font-medium"
              }`}
            >
              <Modern3DTabIcon name={tab.icon} active={active} size={14} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </MobileStickyTabBar>

      <AnimatePresence mode="wait">
        {isFiltering ? (
          <m.div
            key="insights-mobile-skeleton"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
          >
            <MobileCardGridSkeleton count={3} />
          </m.div>
        ) : (
          <m.div
            key={`insights-mobile-${activeCategory}-${normalizedQuery}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="space-y-3"
          >
            {infiniteFeed.entries.length === 0 ? (
              <div className="rounded-[8px] bg-white/90 dark:bg-[#141724] border border-[var(--border-subtle)] p-6 text-center space-y-2">
                <strong className="block text-[13.5px] font-bold text-[var(--text-primary)]">
                  No matching insights found
                </strong>
                <p className="text-[12px] text-[var(--text-secondary)]">
                  No insights matched "{stickySearch.searchQuery.trim()}".
                </p>
                <button
                  type="button"
                  onClick={() => stickySearch.setSearchQuery("")}
                  className="h-8 px-3.5 rounded-full bg-[#c81e32] text-white text-[11.5px] font-bold border-0 cursor-pointer"
                >
                  Clear Search
                </button>
              </div>
            ) : (
            <div className="grid grid-cols-1 gap-3">
              {infiniteFeed.entries.map(({ renderKey, item: article }) => {
                const isSaved = saved.has(article.id);
                const catMeta = getCategoryMeta(article.category);
                const isShort = article.videoFormat === "portrait";

                return (
                  <m.article
                    key={renderKey}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18, ease: RV_EASE }}
                    onClick={() => onOpenInsight(article.slug, true)}
                    className="rounded-[8px] bg-white dark:bg-[#141724] border border-[var(--border-subtle)] shadow-[0_3px_12px_rgba(15,23,42,0.05)] overflow-hidden"
                  >
                    <InsightMediaFrame
                      src={article.videoPoster || article.coverImage}
                      alt={article.title}
                      isShort={isShort}
                      className="shrink-0 aspect-[16/9]"
                    >
                      <span
                        style={{ backgroundColor: catMeta.accentColor }}
                        className="absolute z-[2] top-0 left-0 h-5 px-2 rounded-br-[4px] text-[9px] font-bold text-white inline-flex items-center gap-1"
                      >
                        <span>{catMeta.label}</span>
                        {isShort && <span>· Short</span>}
                      </span>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggle(article.id);
                        }}
                        aria-label="Bookmark"
                        className={`absolute z-[2] top-1.5 right-1.5 w-7 h-7 rounded-full grid place-items-center backdrop-blur-md border ${
                          isSaved
                            ? "rv-save-fill border-white/60 text-white"
                            : "bg-black/55 border-white/30 text-white"
                        }`}
                      >
                        <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={12} />
                      </button>

                      {article.videoSrc && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenInsight(article.slug, true);
                          }}
                          className="absolute z-[2] bottom-1.5 left-1.5 h-6 pl-1.5 pr-2 rounded-full bg-black/75 backdrop-blur-md border border-white/25 text-white text-[9.5px] font-bold inline-flex items-center gap-1 tabular"
                        >
                          <Icon name="playTriangle" size={9} />
                          <span>{article.videoDuration || "Play"}</span>
                        </button>
                      )}
                    </InsightMediaFrame>

                    <div className="p-3 flex-1 min-w-0 flex flex-col justify-between gap-1.5">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-2 text-[10px] font-bold">
                          <span className="text-[#c81e32] truncate">{article.contentType}</span>
                          <span className="text-[var(--text-tertiary)] shrink-0">
                            {article.readTime}
                          </span>
                        </div>
                        <h3 className="text-[14px] font-bold text-[var(--text-primary)] line-clamp-2 leading-snug">
                          {article.title}
                        </h3>
                        <p className="text-[11.5px] text-[var(--text-secondary)] leading-relaxed">
                          {truncateWords(article.summary, 14)}
                        </p>
                      </div>

                      <div className="pt-1.5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2 text-[10.5px] text-[var(--text-tertiary)]">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenAuthor?.({
                              name: article.authorName,
                              role: article.authorRole,
                              avatar: article.authorAvatar,
                            });
                          }}
                          aria-label={`View profile of ${article.authorName}`}
                          className="font-medium text-[var(--text-secondary)] truncate bg-transparent border-0 p-0 text-left"
                        >
                          {article.authorName}
                        </button>
                        <span className="shrink-0 tabular">
                          {formatViewsCompact(article.viewsCount)}
                        </span>
                      </div>
                    </div>
                  </m.article>
                );
              })}
            </div>
            )}

            {infiniteFeed.loadingMore && <MobileCardGridSkeleton count={2} />}
            <div ref={infiniteFeed.sentinelRef} className="h-6 w-full" aria-hidden="true" />
          </m.div>
        )}
      </AnimatePresence>
    </section>
  );
}
