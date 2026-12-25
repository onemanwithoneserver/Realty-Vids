import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import {
  DesktopCardGridSkeleton,
  DesktopSectionSearch,
  GlassReveal,
  Icon,
  Modern3DTabIcon,
  RV_EASE,
  useBriefSkeleton,
  type Tab3DIconId,
} from "../../components/common";
import { useInfiniteFeedItems } from "../../lib/feed-utils";
import {
  INSIGHT_CATEGORIES_META,
  useInsightsStore,
  type InsightCategoryId,
} from "../../lib/insights-store";
import { useViewport } from "../../lib/viewport";
import { ModernSelectDropdown } from "../18-settings/07-project-configuration/data";
import {
  buildInsightSearchPreview,
  formatViewsCompact,
  getCategoryMeta,
  INSIGHT_FORMAT_FILTERS,
  InsightMediaFrame,
  interleaveShortAndLongInsights,
  truncateWords,
  type InsightFormatFilter,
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

export function DesktopInsights({
  saved,
  toggle,
  onOpenInsight,
  onOpenAuthor,
}: InsightsProps) {
  const reduceMotion = useReducedMotion();
  const { onShareFeedback } = useViewport();
  const allInsights = useInsightsStore();
  const [activeCategory, setActiveCategory] = useState<"all" | InsightCategoryId>("all");
  const [contentFormat, setContentFormat] = useState<InsightFormatFilter>("All Formats");
  const [searchQuery, setSearchQuery] = useState("");
  const [leadPlayingVideo, setLeadPlayingVideo] = useState(false);
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const publishedInsights = useMemo(
    () => allInsights.filter((item) => item.status === "published"),
    [allInsights],
  );

  const filterKey = `${activeCategory}-${contentFormat}-${normalizedQuery}`;
  const isFiltering = useBriefSkeleton(`${activeCategory}-${contentFormat}`);

  const filteredInsights = useMemo(() => {
    const exact = publishedInsights.filter((article) => {
      if (activeCategory !== "all" && article.category !== activeCategory) return false;
      if (contentFormat !== "All Formats" && article.contentType !== contentFormat) return false;
      if (normalizedQuery) {
        const hay =
          `${article.title} ${article.subtitle} ${article.summary} ${article.category} ${article.contentType} ${article.authorName} ${article.authorRole} ${article.tags.join(" ")}`.toLowerCase();
        if (!hay.includes(normalizedQuery)) return false;
      }
      return true;
    });
    if (exact.length === 0 && normalizedQuery) return [];
    return exact.length > 0 ? exact : publishedInsights;
  }, [activeCategory, contentFormat, normalizedQuery, publishedInsights]);

  const leadArticle = useMemo(() => {
    if (publishedInsights.length === 0) return null;
    return publishedInsights.find((a) => a.featured) ?? publishedInsights[0] ?? null;
  }, [publishedInsights]);

  useEffect(() => {
    setLeadPlayingVideo(false);
  }, [leadArticle?.id]);

  const feedSource = useMemo(() => {
    if (filteredInsights.length === 0) return [];
    const rest =
      leadArticle && !normalizedQuery
        ? filteredInsights.filter((a) => a.id !== leadArticle.id)
        : filteredInsights;
    return interleaveShortAndLongInsights(rest.length > 0 ? rest : filteredInsights);
  }, [filteredInsights, leadArticle, normalizedQuery]);

  const infiniteFeed = useInfiniteFeedItems(feedSource, filterKey, 6, 6);

  return (
    <section className="rv-page space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4 pb-1">
        <h1 className="ios-large-title text-[30px] xl:text-[34px] leading-tight">Insights</h1>

        <DesktopSectionSearch
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search news headings, users, firms…"
          ariaLabel="Search insights"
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
        />
      </header>

      {leadArticle && !normalizedQuery && (
        <GlassReveal className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
          <m.article
            key={`lead-${leadArticle.id}`}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: RV_EASE }}
            onClick={() => onOpenInsight(leadArticle.slug, true)}
            className="xl:col-span-7 group h-full rounded-[8px] overflow-hidden bg-white dark:bg-[#141724] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] shadow-[0_2px_12px_rgba(15,23,42,0.05)] hover:shadow-[0_14px_32px_rgba(15,23,42,0.1)] flex flex-col cursor-pointer transition-all"
          >
            {leadPlayingVideo && leadArticle.videoSrc ? (
              <div className="relative w-full flex-1 min-h-[248px] max-h-[304px] bg-[#0c0f17] overflow-hidden shrink-0">
                <video
                  src={leadArticle.videoSrc}
                  poster={leadArticle.videoPoster || leadArticle.coverImage}
                  autoPlay
                  controls
                  playsInline
                  onClick={(e) => e.stopPropagation()}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div
                onClick={(e) => {
                  if (leadArticle.videoSrc) {
                    e.stopPropagation();
                    setLeadPlayingVideo(true);
                  }
                }}
                className="w-full flex-1 min-h-[248px] max-h-[304px] shrink-0"
              >
                <InsightMediaFrame
                  src={leadArticle.videoPoster || leadArticle.coverImage}
                  alt={leadArticle.title}
                  isShort={leadArticle.videoFormat === "portrait"}
                  loading="eager"
                  className="w-full h-full"
                >
                  <div className="absolute inset-0 z-[1] bg-black/5 group-hover:bg-black/45 transition-colors duration-300 pointer-events-none" />

                  <span
                    style={{ backgroundColor: getCategoryMeta(leadArticle.category).accentColor }}
                    className="absolute z-[2] top-0 left-0 h-6 px-2.5 rounded-br-[4px] text-[10px] font-bold tracking-[0.02em] text-white inline-flex items-center gap-1 shadow-[0_2px_8px_rgba(15,23,42,0.2)]"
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
                    aria-label={saved.has(leadArticle.id) ? "Remove bookmark" : "Bookmark"}
                    className={`absolute z-[2] top-2 right-2 w-7.5 h-7.5 rounded-full grid place-items-center backdrop-blur-md border cursor-pointer transition ${
                      saved.has(leadArticle.id)
                        ? "rv-save-fill border-white/60 text-white"
                        : "bg-black/55 border-white/25 text-white hover:bg-black/80"
                    }`}
                  >
                    <Icon
                      name={saved.has(leadArticle.id) ? "bookmarkFilled" : "bookmark"}
                      size={13}
                    />
                  </button>

                  {leadArticle.videoSrc && (
                    <>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setLeadPlayingVideo(true);
                        }}
                        aria-label={`Play ${leadArticle.title}`}
                        className="absolute z-[2] inset-0 grid place-items-center bg-transparent border-0 cursor-pointer"
                      >
                        <span className="w-9.5 h-9.5 rounded-full bg-white/88 text-[#11131a] group-hover:bg-[#c81e32] group-hover:text-white border border-white/40 group-hover:border-[#ff7a85]/45 backdrop-blur-md shadow-[0_4px_14px_rgba(0,0,0,0.22)] group-hover:shadow-[0_6px_18px_rgba(200,30,50,0.45)] grid place-items-center transition-all duration-200">
                          <PlayArrowRoundedIcon sx={{ fontSize: 20 }} />
                        </span>
                      </button>

                      {leadArticle.videoDuration && (
                        <span className="pointer-events-none absolute z-[2] bottom-2 right-2 px-1.5 py-0.5 rounded-[4px] bg-black/80 text-white text-[10px] font-bold tabular opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                          {leadArticle.videoDuration}
                        </span>
                      )}
                    </>
                  )}
                </InsightMediaFrame>
              </div>
            )}

            <div className="p-4 flex flex-col gap-2.5">
              <div className="space-y-1">
                <span className="block text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#c81e32]">
                  {leadArticle.contentType} · {leadArticle.publishedAt} · {leadArticle.readTime}
                </span>
                <h2 className="text-[18px] xl:text-[19px] font-bold tracking-[-0.02em] text-[var(--text-primary)] group-hover:text-[#c81e32] line-clamp-2 leading-snug transition-colors">
                  {leadArticle.title}
                </h2>
                <p className="text-[12.5px] text-[var(--text-secondary)] leading-relaxed">
                  {truncateWords(leadArticle.summary, 24)}
                </p>
              </div>

              <div className="pt-2.5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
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
                  className="group/author flex items-center gap-2 min-w-0 bg-transparent border-0 p-0 text-left cursor-pointer rounded-[4px] focus:outline-none"
                >
                  <img
                    src={leadArticle.authorAvatar}
                    alt={leadArticle.authorName}
                    className="w-6.5 h-6.5 rounded-full object-cover border border-[var(--border-subtle)] group-hover/author:border-[#c81e32] shrink-0 transition-colors"
                  />
                  <span className="text-[12px] font-bold text-[var(--text-primary)] group-hover/author:text-[#c81e32] group-hover/author:underline truncate transition-colors">
                    {leadArticle.authorName}
                  </span>
                  <span className="text-[11px] text-[var(--text-tertiary)] shrink-0">
                    · {formatViewsCompact(leadArticle.viewsCount)}
                  </span>
                </button>

                <span className="h-8 px-3.5 rounded-full bg-[#c81e32] text-white text-[11.5px] font-bold inline-flex items-center gap-1.5 shrink-0">
                  <span>Watch &amp; Read</span>
                  <Icon name="arrow" size={12} />
                </span>
              </div>
            </div>
          </m.article>

          <aside className="xl:col-span-5 h-full">
            <PollOfTheDayCarousel onVoted={() => onShareFeedback("Poll vote saved.")} />
          </aside>
        </GlassReveal>
      )}

      <div className="flex items-center justify-between gap-2.5 flex-wrap">
        <div
          className="flex flex-wrap items-center gap-1.5 min-w-0 flex-1"
          role="tablist"
          aria-label="Insight topics"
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
                className={`h-8 px-2.5 rounded-[4px] inline-flex items-center gap-1.5 text-[11.5px] whitespace-nowrap transition-all cursor-pointer shrink-0 rv-pressable border ${
                  active
                    ? "bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)] font-bold"
                    : "rv-glass-tile border-[var(--border-subtle)] text-[var(--text-secondary)] font-medium hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                <Modern3DTabIcon name={tab.icon} active={active} size={15} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="w-[158px] shrink-0">
          <ModernSelectDropdown
            value={contentFormat}
            options={INSIGHT_FORMAT_FILTERS}
            onChange={(next) => setContentFormat(next as InsightFormatFilter)}
            compact
            outlined
            ariaLabel="Filter by format"
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        {isFiltering ? (
          <m.div
            key="insights-grid-skeleton"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
          >
            <DesktopCardGridSkeleton count={6} />
          </m.div>
        ) : (
          <m.div
            key={`insights-feed-${filterKey}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="space-y-4"
          >
            {infiniteFeed.entries.length === 0 ? (
              <div className="rounded-[8px] bg-white/95 dark:bg-[#161a29]/95 backdrop-blur-md border border-[var(--border-subtle)] p-10 text-center space-y-2.5">
                <strong className="block text-[15px] font-bold text-[var(--text-primary)]">
                  No matching insights found
                </strong>
                <p className="text-[13px] text-[var(--text-secondary)]">
                  No insights matched "{searchQuery.trim()}".
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="h-9 px-4 rounded-full bg-[#c81e32] text-white text-[12.5px] font-bold border-0 cursor-pointer"
                >
                  Clear Search
                </button>
              </div>
            ) : (
            <GlassReveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch rv-stagger">
              {infiniteFeed.entries.map(({ renderKey, item: article }) => {
                const isSaved = saved.has(article.id);
                const catMeta = getCategoryMeta(article.category);
                const isShort = article.videoFormat === "portrait";

                return (
                  <m.article
                    key={renderKey}
                    layout
                    initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18, ease: RV_EASE }}
                    onClick={() => onOpenInsight(article.slug, true)}
                    className="group ios-card h-full flex flex-col justify-between rounded-[8px] hover:border-[var(--accent-border)] hover:shadow-[var(--shadow-md)] overflow-hidden cursor-pointer transition-all duration-200"
                  >
                    <InsightMediaFrame
                      src={article.videoPoster || article.coverImage}
                      alt={article.title}
                      isShort={isShort}
                      className="shrink-0 aspect-[16/9]"
                    >
                      <div className="absolute inset-0 z-[1] bg-black/5 group-hover:bg-black/45 transition-colors duration-300 pointer-events-none" />

                      {activeCategory === "all" && (
                        <span
                          style={{ backgroundColor: catMeta.accentColor }}
                          className="absolute z-[2] top-0 left-0 h-6 px-2.5 rounded-br-[4px] text-[10px] font-bold tracking-[0.02em] text-white inline-flex items-center gap-1 shadow-[0_2px_6px_rgba(15,23,42,0.2)]"
                        >
                          <span>{catMeta.label}</span>
                          {isShort && <span>· Short</span>}
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggle(article.id);
                        }}
                        aria-label={isSaved ? "Remove bookmark" : "Bookmark"}
                        className={`absolute z-[2] top-2 right-2 w-7.5 h-7.5 rounded-full grid place-items-center backdrop-blur-md border transition cursor-pointer ${
                          isSaved
                            ? "rv-save-fill border-white/60 text-white"
                            : "bg-black/55 border-white/30 text-white hover:bg-black/80"
                        }`}
                      >
                        <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={13} />
                      </button>

                      {article.videoSrc && (
                        <>
                          <span className="absolute z-[2] inset-0 grid place-items-center pointer-events-none">
                            <span className="w-8.5 h-8.5 rounded-full bg-white/88 text-[#11131a] group-hover:bg-[#c81e32] group-hover:text-white border border-white/40 group-hover:border-[#ff7a85]/45 backdrop-blur-md shadow-[0_4px_14px_rgba(0,0,0,0.22)] group-hover:shadow-[0_6px_18px_rgba(200,30,50,0.45)] grid place-items-center transition-all duration-200">
                              <PlayArrowRoundedIcon sx={{ fontSize: 18 }} />
                            </span>
                          </span>

                          {article.videoDuration && (
                            <span className="pointer-events-none absolute z-[2] bottom-2 right-2 px-1.5 py-0.5 rounded-[4px] bg-black/80 text-white text-[10px] font-bold tabular opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                              {article.videoDuration}
                            </span>
                          )}
                        </>
                      )}
                    </InsightMediaFrame>

                    <div className="p-3.5 flex-1 min-w-0 flex flex-col justify-between gap-2.5">
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2 text-[10.5px] font-bold">
                          <span className="text-[#c81e32] truncate">{article.contentType}</span>
                          <span className="text-[var(--text-tertiary)] shrink-0 tabular">
                            {article.readTime}
                          </span>
                        </div>

                        <h3 className="text-[15px] font-bold tracking-[-0.015em] text-[var(--text-primary)] group-hover:text-[#c81e32] line-clamp-2 leading-snug transition-colors">
                          {article.title}
                        </h3>

                        <p className="text-[12px] text-[var(--text-secondary)] leading-relaxed">
                          {truncateWords(article.summary, 16)}
                        </p>
                      </div>

                      <div className="pt-2.5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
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
                          className="group/author flex items-center gap-2 min-w-0 bg-transparent border-0 p-0 text-left cursor-pointer focus:outline-none"
                        >
                          <img
                            src={article.authorAvatar}
                            alt={article.authorName}
                            className="w-6 h-6 rounded-full object-cover border border-[var(--border-subtle)] group-hover/author:border-[#c81e32] shrink-0 transition-colors"
                          />
                          <span className="text-[11.5px] font-medium text-[var(--text-secondary)] group-hover/author:text-[#c81e32] group-hover/author:underline truncate transition-colors">
                            {article.authorName} · {article.publishedAt}
                          </span>
                        </button>
                        <span className="text-[11px] font-bold text-[#c81e32] inline-flex items-center gap-1 shrink-0">
                          <span>{formatViewsCompact(article.viewsCount)}</span>
                          <Icon name="arrow" size={11} />
                        </span>
                      </div>
                    </div>
                  </m.article>
                );
              })}
            </GlassReveal>
            )}

            {infiniteFeed.loadingMore && <DesktopCardGridSkeleton count={3} />}
            <div ref={infiniteFeed.sentinelRef} className="h-6 w-full" aria-hidden="true" />
          </m.div>
        )}
      </AnimatePresence>
    </section>
  );
}
