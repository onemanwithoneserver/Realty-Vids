import { useMemo, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import {
  Icon,
  MobileCardGridSkeleton,
  MobileInsightsHeroSkeleton,
  MobileSectionSearchTrigger,
  MobileStickyTabBar,
  Modern3DTabIcon,
  RV_EASE,
  RV_SPRING,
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

const MOBILE_INSIGHT_MODES: readonly {
  id: "all" | "shorts" | "videos";
  label: string;
}[] = [
  { id: "all", label: "All" },
  { id: "shorts", label: "Shorts" },
  { id: "videos", label: "Videos" },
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
  const [mediaMode, setMediaMode] = useState<"all" | "shorts" | "videos">("all");
  const stickySearch = useMobileStickySearch();
  const normalizedQuery = stickySearch.searchQuery.trim().toLowerCase();

  const publishedInsights = useMemo(
    () => allInsights.filter((item) => item.status === "published"),
    [allInsights],
  );

  const isFiltering = useBriefSkeleton(`${activeCategory}-${mediaMode}`);

  const filteredInsights = useMemo(() => {
    const exact = publishedInsights.filter((article) => {
      if (activeCategory !== "all" && article.category !== activeCategory) return false;
      if (mediaMode === "shorts" && article.videoFormat !== "portrait") return false;
      if (mediaMode === "videos" && article.videoFormat === "portrait") return false;
      if (normalizedQuery) {
        const hay =
          `${article.title} ${article.subtitle} ${article.summary} ${article.category} ${article.contentType} ${article.authorName} ${article.authorRole} ${article.tags.join(" ")}`.toLowerCase();
        if (!hay.includes(normalizedQuery)) return false;
      }
      return true;
    });
    if (exact.length === 0 && (normalizedQuery || mediaMode !== "all")) return [];
    return exact.length > 0 ? exact : publishedInsights;
  }, [activeCategory, mediaMode, normalizedQuery, publishedInsights]);

  const leadArticle = useMemo(() => {
    if (publishedInsights.length === 0) return null;
    return publishedInsights.find((a) => a.featured) ?? publishedInsights[0] ?? null;
  }, [publishedInsights]);

  const feedSource = useMemo(() => {
    if (filteredInsights.length === 0) return [];
    const rest =
      leadArticle && !normalizedQuery && mediaMode === "all"
        ? filteredInsights.filter((a) => a.id !== leadArticle.id)
        : filteredInsights;
    return interleaveShortAndLongInsights(rest.length > 0 ? rest : filteredInsights);
  }, [filteredInsights, leadArticle, mediaMode, normalizedQuery]);

  const infiniteFeed = useInfiniteFeedItems(
    feedSource,
    `${activeCategory}-${mediaMode}-${normalizedQuery}`,
    4,
    4,
  );

  return (
    <section className="rv-page-mobile flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <div
          className="inline-flex items-center p-0.5 rounded-full rv-glass-tile border border-[var(--border-subtle)] shrink-0"
          role="group"
          aria-label="Insights media filter"
        >
          {MOBILE_INSIGHT_MODES.map((item) => {
            const active = mediaMode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setMediaMode(item.id)}
                className={`relative isolate h-7.5 px-2.5 rounded-full text-[11px] font-medium transition rv-pressable ${
                  active ? "text-white font-bold" : "text-[var(--text-secondary)]"
                }`}
              >
                {active && (
                  <m.span
                    layoutId="insights-mobile-mode-seg"
                    transition={RV_SPRING}
                    className="absolute inset-0 z-0 pointer-events-none rounded-full rv-accent-fill"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence initial={false}>
          {!stickySearch.isStuck && (
            <m.div
              key="insights-header-search"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.16, ease: RV_EASE }}
              className="flex-1 min-w-0"
            >
              <MobileSectionSearchTrigger
                active={stickySearch.searchOpen}
                hasQuery={normalizedQuery.length > 0}
                query={stickySearch.searchQuery}
                onClear={() => stickySearch.setSearchQuery("")}
                placeholder="Search insights…"
                onClick={() => stickySearch.setSearchOpen((v) => !v)}
                ariaLabel="Search insights"
              />
            </m.div>
          )}
        </AnimatePresence>
      </div>

      {isFiltering ? (
        <MobileInsightsHeroSkeleton cardCount={3} />
      ) : (
        <>
      {leadArticle && !normalizedQuery && (
        <div className="space-y-3">
          <article
            onClick={() => onOpenInsight(leadArticle.slug, true)}
            className="group rounded-[8px] overflow-hidden bg-white dark:bg-[#141724] border border-[var(--border-subtle)] shadow-[0_3px_14px_rgba(15,23,42,0.06)]"
          >
            <InsightMediaFrame
              src={leadArticle.videoPoster || leadArticle.coverImage}
              alt={leadArticle.title}
              isShort={leadArticle.videoFormat === "portrait"}
              loading="eager"
              className="aspect-[16/9]"
            >
              <div className="absolute inset-0 z-[1] bg-gradient-to-t from-black/55 via-black/10 to-black/15 pointer-events-none" />

              <span
                style={{ backgroundColor: getCategoryMeta(leadArticle.category).accentColor }}
                className="absolute z-[2] top-0 left-0 h-5 px-2.5 rounded-br-[4px] text-[9.5px] font-bold tracking-[0.02em] text-white inline-flex items-center"
              >
                {getCategoryMeta(leadArticle.category).label}
              </span>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  toggle(leadArticle.id);
                }}
                aria-label="Bookmark"
                className={`absolute z-[2] top-2 right-2 w-7 h-7 rounded-full grid place-items-center backdrop-blur-md border ${
                  saved.has(leadArticle.id)
                    ? "rv-save-fill border-white/60 text-white"
                    : "bg-black/45 border-white/25 text-white"
                }`}
              >
                <Icon
                  name={saved.has(leadArticle.id) ? "bookmarkFilled" : "bookmark"}
                  size={13}
                />
              </button>

              {leadArticle.videoSrc && (
                <>
                  <span className="absolute z-[2] inset-0 grid place-items-center pointer-events-none">
                    <span className="w-8.5 h-8.5 rounded-full bg-white/92 text-[#11131a] group-hover:bg-[#c81e32] group-hover:text-white border border-white/40 group-hover:border-transparent shadow-[0_4px_12px_rgba(0,0,0,0.22)] grid place-items-center transition-all duration-200">
                      <PlayArrowRoundedIcon sx={{ fontSize: 18 }} />
                    </span>
                  </span>

                  {leadArticle.videoDuration && (
                    <span className="pointer-events-none absolute z-[2] bottom-2 right-2 px-1.5 py-0.5 rounded-[4px] bg-black/75 text-white text-[9.5px] font-bold tabular">
                      {leadArticle.videoDuration}
                    </span>
                  )}
                </>
              )}
            </InsightMediaFrame>

            <div>
              <div className="p-3 pb-2.5 space-y-1">
                <div className="flex items-center gap-1.5 text-[9.5px] font-bold uppercase tracking-[0.06em] text-[var(--accent)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                  <span className="truncate">
                    {leadArticle.contentType} · {leadArticle.readTime}
                  </span>
                </div>
                <h2 className="text-[15.5px] font-bold text-[var(--text-primary)] leading-snug line-clamp-2">
                  {leadArticle.title}
                </h2>
                <p className="text-[11.5px] text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                  {truncateWords(leadArticle.summary, 18)}
                </p>
              </div>
              <div className="px-3 h-[44px] border-t border-[var(--border-subtle)] bg-black/[0.015] dark:bg-white/[0.015] flex items-center justify-between gap-2">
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
                  <span className="text-[11px] font-semibold text-[var(--text-primary)] truncate">
                    {leadArticle.authorName}
                  </span>
                </button>
                <span className="h-7 px-2.5 rounded-full bg-[#c81e32]/[0.09] text-[#c81e32] border border-[#c81e32]/25 text-[10.5px] font-bold inline-flex items-center gap-1 shrink-0">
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

      <div ref={stickySearch.sentinelRef} className="h-px w-full pointer-events-none -my-2" aria-hidden="true" />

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

                if (isShort) {
                  return (
                    <m.article
                      key={renderKey}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.18, ease: RV_EASE }}
                      onClick={() => onOpenInsight(article.slug, true)}
                      className="group ios-card rounded-[8px] overflow-hidden flex flex-row items-stretch h-full min-h-[256px]"
                    >
                      <div className="relative w-[45%] min-w-[138px] max-w-[162px] shrink-0 bg-[#0c0f17] overflow-hidden">
                        <img
                          src={article.videoPoster || article.coverImage}
                          alt={article.title}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 z-[1] bg-gradient-to-t from-black/60 via-black/10 to-black/15 pointer-events-none" />

                        {activeCategory === "all" && (
                          <span
                            style={{ backgroundColor: catMeta.accentColor }}
                            className="absolute z-[2] top-0 left-0 h-5 px-2 rounded-br-[4px] text-[9px] font-bold text-white inline-flex items-center"
                          >
                            {catMeta.label}
                          </span>
                        )}

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggle(article.id);
                          }}
                          aria-label="Bookmark"
                          className={`absolute z-[2] top-2 right-2 w-7 h-7 rounded-full grid place-items-center backdrop-blur-md border ${
                            isSaved
                              ? "rv-save-fill border-white/60 text-white"
                              : "bg-black/45 border-white/25 text-white"
                          }`}
                        >
                          <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={12} />
                        </button>

                        {article.videoSrc && (
                          <>
                            <span className="absolute z-[2] inset-0 grid place-items-center pointer-events-none">
                              <span className="w-8 h-8 rounded-full bg-white/92 text-[#11131a] group-hover:bg-[#c81e32] group-hover:text-white border border-white/40 group-hover:border-transparent shadow-[0_4px_12px_rgba(0,0,0,0.22)] grid place-items-center transition-all duration-200">
                                <PlayArrowRoundedIcon sx={{ fontSize: 17 }} />
                              </span>
                            </span>

                            {article.videoDuration && (
                              <span className="pointer-events-none absolute z-[2] bottom-2 right-2 px-1.5 py-0.5 rounded-[4px] bg-black/75 text-white text-[9.5px] font-bold tabular">
                                {article.videoDuration}
                              </span>
                            )}
                          </>
                        )}
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div className="p-3 pb-2.5 flex-1 flex flex-col justify-between gap-1.5">
                          <div className="space-y-1">
                            <div className="flex items-center gap-1.5 min-w-0">
                              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                              <span className="text-[9px] font-bold uppercase tracking-[0.07em] text-[var(--text-tertiary)] truncate">
                                {article.contentType}
                              </span>
                            </div>
                            <h3 className="text-[13px] font-bold text-[var(--text-primary)] line-clamp-2 leading-[1.3]">
                              {article.title}
                            </h3>
                            <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                              {truncateWords(article.summary, 12)}
                            </p>
                          </div>

                          <div className="pt-1.5 flex items-baseline justify-between gap-1.5">
                            <strong className="text-[11.5px] font-bold text-[var(--accent)] tabular leading-none truncate">
                              {formatViewsCompact(article.viewsCount)}
                            </strong>
                            <span className="text-[9.5px] font-semibold text-[var(--text-tertiary)] shrink-0 tabular">
                              {article.readTime}
                            </span>
                          </div>
                        </div>

                        <div className="px-2.5 h-[44px] shrink-0 border-t border-[var(--border-subtle)] bg-black/[0.015] dark:bg-white/[0.015] flex items-center justify-between gap-2">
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
                            className="flex items-center gap-1.5 min-w-0 bg-transparent border-0 p-0 text-left"
                          >
                            <img
                              src={article.authorAvatar}
                              alt={article.authorName}
                              className="w-5.5 h-5.5 rounded-full object-cover border border-[var(--border-subtle)] shrink-0"
                            />
                            <span className="text-[11px] font-semibold text-[var(--text-secondary)] truncate">
                              {article.authorName}
                            </span>
                          </button>
                          <span className="w-7 h-7 rounded-full bg-[#c81e32]/[0.09] text-[#c81e32] border border-[#c81e32]/25 grid place-items-center shrink-0">
                            <Icon name="arrow" size={12} />
                          </span>
                        </div>
                      </div>
                    </m.article>
                  );
                }

                return (
                  <m.article
                    key={renderKey}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18, ease: RV_EASE }}
                    onClick={() => onOpenInsight(article.slug, true)}
                    className="group ios-card rounded-[8px] overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <InsightMediaFrame
                        src={article.videoPoster || article.coverImage}
                        alt={article.title}
                        isShort={false}
                        className="shrink-0 aspect-[16/9]"
                      >
                        <div className="absolute inset-0 z-[1] bg-gradient-to-t from-black/55 via-black/10 to-black/15 pointer-events-none" />

                        {activeCategory === "all" && (
                          <span
                            style={{ backgroundColor: catMeta.accentColor }}
                            className="absolute z-[2] top-0 left-0 h-5 px-2 rounded-br-[4px] text-[9px] font-bold text-white inline-flex items-center"
                          >
                            {catMeta.label}
                          </span>
                        )}

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggle(article.id);
                          }}
                          aria-label="Bookmark"
                          className={`absolute z-[2] top-2 right-2 w-7 h-7 rounded-full grid place-items-center backdrop-blur-md border ${
                            isSaved
                              ? "rv-save-fill border-white/60 text-white"
                              : "bg-black/45 border-white/25 text-white"
                          }`}
                        >
                          <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={12} />
                        </button>

                        {article.videoSrc && (
                          <>
                            <span className="absolute z-[2] inset-0 grid place-items-center pointer-events-none">
                              <span className="w-8 h-8 rounded-full bg-white/92 text-[#11131a] group-hover:bg-[#c81e32] group-hover:text-white border border-white/40 group-hover:border-transparent shadow-[0_4px_12px_rgba(0,0,0,0.22)] grid place-items-center transition-all duration-200">
                                <PlayArrowRoundedIcon sx={{ fontSize: 17 }} />
                              </span>
                            </span>

                            {article.videoDuration && (
                              <span className="pointer-events-none absolute z-[2] bottom-2 right-2 px-1.5 py-0.5 rounded-[4px] bg-black/75 text-white text-[9.5px] font-bold tabular">
                                {article.videoDuration}
                              </span>
                            )}
                          </>
                        )}
                      </InsightMediaFrame>

                      <div className="p-3 pb-2.5 space-y-1">
                        <div className="flex items-center justify-between gap-2 text-[9.5px] font-bold">
                          <span className="inline-flex items-center gap-1.5 text-[var(--text-tertiary)] uppercase tracking-[0.06em] truncate">
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                            <span className="truncate">{article.contentType}</span>
                          </span>
                          <span className="text-[var(--text-tertiary)] shrink-0">
                            {article.readTime}
                          </span>
                        </div>
                        <h3 className="text-[13.5px] font-bold text-[var(--text-primary)] line-clamp-2 leading-[1.3]">
                          {article.title}
                        </h3>
                        <p className="text-[11.5px] text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                          {truncateWords(article.summary, 14)}
                        </p>
                      </div>
                    </div>

                    <div className="px-3 h-[44px] shrink-0 border-t border-[var(--border-subtle)] bg-black/[0.015] dark:bg-white/[0.015] flex items-center justify-between gap-2">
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
                        className="flex items-center gap-1.5 min-w-0 bg-transparent border-0 p-0 text-left"
                      >
                        <img
                          src={article.authorAvatar}
                          alt={article.authorName}
                          className="w-5.5 h-5.5 rounded-full object-cover border border-[var(--border-subtle)] shrink-0"
                        />
                        <span className="text-[11px] font-semibold text-[var(--text-secondary)] truncate">
                          {article.authorName}
                        </span>
                      </button>
                      <span className="h-7 px-2.5 rounded-full bg-[#c81e32]/[0.09] text-[#c81e32] border border-[#c81e32]/25 text-[10px] font-bold inline-flex items-center gap-1 shrink-0 tabular">
                        <span>{formatViewsCompact(article.viewsCount)}</span>
                        <Icon name="arrow" size={10} />
                      </span>
                    </div>
                  </m.article>
                );
              })}
            </div>
            )}

            {infiniteFeed.loadingMore && <MobileCardGridSkeleton count={2} />}
            <div ref={infiniteFeed.sentinelRef} className="h-6 w-full" aria-hidden="true" />
          </m.div>
      </AnimatePresence>
        </>
      )}
    </section>
  );
}
