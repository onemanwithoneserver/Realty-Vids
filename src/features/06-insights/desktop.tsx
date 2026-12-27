import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import {
  DesktopCardGridSkeleton,
  DesktopInsightsHeroSkeleton,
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

      {isFiltering ? (
        <DesktopInsightsHeroSkeleton cardCount={6} />
      ) : (
        <>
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
                  <div className="absolute inset-0 z-[1] bg-gradient-to-t from-black/55 via-black/5 to-black/10 group-hover:from-black/75 group-hover:via-black/35 group-hover:to-black/25 transition-colors duration-300 pointer-events-none" />

                  <span
                    style={{ backgroundColor: getCategoryMeta(leadArticle.category).accentColor }}
                    className="absolute z-[2] top-0 left-0 h-5.5 px-2.5 rounded-br-[4px] text-[10px] font-bold tracking-[0.02em] text-white inline-flex items-center shadow-[0_2px_8px_rgba(15,23,42,0.2)]"
                  >
                    {getCategoryMeta(leadArticle.category).label}
                  </span>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggle(leadArticle.id);
                    }}
                    aria-label={saved.has(leadArticle.id) ? "Remove bookmark" : "Bookmark"}
                    className={`absolute z-[2] top-2 right-2 w-7 h-7 rounded-full grid place-items-center backdrop-blur-sm border cursor-pointer transition rv-pressable ${
                      saved.has(leadArticle.id)
                        ? "rv-save-fill border-white/60 text-white"
                        : "bg-black/45 border-white/25 text-white hover:bg-black/70"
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
                        <span className="w-10 h-10 rounded-full bg-white/92 text-[#11131a] group-hover:bg-[#c81e32] group-hover:text-white group-hover:scale-105 border border-white/40 group-hover:border-transparent shadow-[0_4px_14px_rgba(0,0,0,0.24)] grid place-items-center transition-all duration-200">
                          <PlayArrowRoundedIcon sx={{ fontSize: 21 }} />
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

            <div className="flex flex-col justify-between">
              <div className="p-4 pb-3 space-y-1">
                <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.06em] text-[var(--accent)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                  <span className="truncate">
                    {leadArticle.contentType} · {leadArticle.publishedAt} · {leadArticle.readTime}
                  </span>
                </div>
                <h2 className="text-[18px] xl:text-[19px] font-bold tracking-[-0.02em] text-[var(--text-primary)] group-hover:text-[#c81e32] line-clamp-2 leading-snug transition-colors">
                  {leadArticle.title}
                </h2>
                <p className="text-[12.5px] text-[var(--text-secondary)] leading-relaxed">
                  {truncateWords(leadArticle.summary, 24)}
                </p>
              </div>

              <div className="px-4 h-[48px] shrink-0 border-t border-[var(--border-subtle)] bg-black/[0.015] dark:bg-white/[0.015] flex items-center justify-between gap-2">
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
                  <span className="text-[12px] font-semibold text-[var(--text-primary)] group-hover/author:text-[#c81e32] group-hover/author:underline truncate transition-colors">
                    {leadArticle.authorName}
                  </span>
                  <span className="text-[11px] text-[var(--text-tertiary)] shrink-0">
                    · {formatViewsCompact(leadArticle.viewsCount)}
                  </span>
                </button>

                <span className="h-7.5 px-3.5 rounded-full bg-[#c81e32]/[0.08] text-[#c81e32] border border-[#c81e32]/20 group-hover:bg-[#c81e32] group-hover:text-white group-hover:border-[#c81e32] text-[11px] font-bold inline-flex items-center gap-1.5 shrink-0 transition-all duration-200">
                  <span>Watch &amp; Read</span>
                  <Icon
                    name="arrow"
                    size={12}
                    className="group-hover:translate-x-[1px] transition-transform"
                  />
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

                if (isShort) {
                  return (
                    <m.article
                      key={renderKey}
                      layout
                      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.18, ease: RV_EASE }}
                      onClick={() => onOpenInsight(article.slug, true)}
                      className="group ios-card h-full min-h-[304px] xl:min-h-[316px] flex flex-row items-stretch rounded-[8px] hover:border-[var(--accent-border)] hover:shadow-[var(--shadow-md)] overflow-hidden cursor-pointer transition-all duration-200"
                    >
                      <div className="relative w-[46%] shrink-0 bg-[#0c0f17] overflow-hidden">
                        <img
                          src={article.videoPoster || article.coverImage}
                          alt={article.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                        />
                        <div className="absolute inset-0 z-[1] bg-gradient-to-t from-black/60 via-black/5 to-black/10 group-hover:from-black/75 group-hover:via-black/35 group-hover:to-black/25 transition-colors duration-300 pointer-events-none" />

                        {activeCategory === "all" && (
                          <span
                            style={{ backgroundColor: catMeta.accentColor }}
                            className="absolute z-[2] top-0 left-0 h-5.5 px-2 rounded-br-[4px] text-[9.5px] font-bold tracking-[0.02em] text-white inline-flex items-center shadow-[0_2px_6px_rgba(15,23,42,0.2)]"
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
                          aria-label={isSaved ? "Remove bookmark" : "Bookmark"}
                          className={`absolute z-[2] top-2 right-2 w-7 h-7 rounded-full grid place-items-center backdrop-blur-sm border transition cursor-pointer rv-pressable ${
                            isSaved
                              ? "rv-save-fill border-white/60 text-white"
                              : "bg-black/45 border-white/25 text-white hover:bg-black/70"
                          }`}
                        >
                          <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={13} />
                        </button>

                        {article.videoSrc && (
                          <>
                            <span className="absolute z-[2] inset-0 grid place-items-center pointer-events-none">
                              <span className="w-9 h-9 rounded-full bg-white/92 text-[#11131a] group-hover:bg-[#c81e32] group-hover:text-white group-hover:scale-105 border border-white/40 group-hover:border-transparent shadow-[0_4px_14px_rgba(0,0,0,0.24)] grid place-items-center transition-all duration-200">
                                <PlayArrowRoundedIcon sx={{ fontSize: 19 }} />
                              </span>
                            </span>

                            {article.videoDuration && (
                              <span className="pointer-events-none absolute z-[2] bottom-2 right-2 px-1.5 py-0.5 rounded-[4px] bg-black/80 text-white text-[10px] font-bold tabular opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                {article.videoDuration}
                              </span>
                            )}
                          </>
                        )}
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div className="p-3.5 pb-3 flex-1 flex flex-col justify-between gap-2">
                          <div className="space-y-1.5">
                            <div className="flex items-center gap-1.5 min-w-0">
                              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                              <span className="text-[9.5px] font-bold uppercase tracking-[0.07em] text-[var(--text-tertiary)] truncate">
                                {article.contentType}
                              </span>
                            </div>

                            <h3 className="text-[13.5px] font-bold tracking-[-0.015em] text-[var(--text-primary)] group-hover:text-[var(--accent)] line-clamp-2 leading-[1.3] transition-colors">
                              {article.title}
                            </h3>

                            <p className="text-[11.5px] text-[var(--text-secondary)] leading-relaxed line-clamp-3">
                              {truncateWords(article.summary, 14)}
                            </p>
                          </div>

                          <div className="pt-2 flex items-baseline justify-between gap-1.5">
                            <strong className="text-[12px] font-bold text-[var(--accent)] tabular leading-none truncate">
                              {formatViewsCompact(article.viewsCount)}
                            </strong>
                            <span className="text-[10px] font-semibold text-[var(--text-tertiary)] shrink-0 tabular">
                              {article.readTime}
                            </span>
                          </div>
                        </div>

                        <div className="px-3 h-[46px] shrink-0 border-t border-[var(--border-subtle)] bg-black/[0.015] dark:bg-white/[0.015] flex items-center justify-between gap-2">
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
                            className="group/author flex items-center gap-1.5 min-w-0 bg-transparent border-0 p-0 text-left cursor-pointer focus:outline-none"
                          >
                            <img
                              src={article.authorAvatar}
                              alt={article.authorName}
                              className="w-6 h-6 rounded-full object-cover border border-[var(--border-subtle)] group-hover/author:border-[#c81e32] shrink-0 transition-colors"
                            />
                            <span className="text-[11.5px] font-semibold text-[var(--text-secondary)] group-hover/author:text-[#c81e32] group-hover/author:underline truncate transition-colors">
                              {article.authorName}
                            </span>
                          </button>
                          <span className="w-7 h-7 rounded-full bg-[#c81e32]/[0.08] text-[#c81e32] border border-[#c81e32]/20 group-hover:bg-[#c81e32] group-hover:text-white group-hover:border-[#c81e32] grid place-items-center shrink-0 transition-all duration-200">
                            <Icon
                              name="arrow"
                              size={12}
                              className="group-hover:translate-x-[1px] transition-transform"
                            />
                          </span>
                        </div>
                      </div>
                    </m.article>
                  );
                }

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
                    <div className="flex-1 flex flex-col">
                      <InsightMediaFrame
                        src={article.videoPoster || article.coverImage}
                        alt={article.title}
                        isShort={false}
                        className="shrink-0 aspect-[16/9]"
                      >
                        <div className="absolute inset-0 z-[1] bg-gradient-to-t from-black/55 via-black/5 to-black/10 group-hover:from-black/75 group-hover:via-black/35 group-hover:to-black/25 transition-colors duration-300 pointer-events-none" />

                        {activeCategory === "all" && (
                          <span
                            style={{ backgroundColor: catMeta.accentColor }}
                            className="absolute z-[2] top-0 left-0 h-5.5 px-2.5 rounded-br-[4px] text-[10px] font-bold tracking-[0.02em] text-white inline-flex items-center shadow-[0_2px_6px_rgba(15,23,42,0.2)]"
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
                          aria-label={isSaved ? "Remove bookmark" : "Bookmark"}
                          className={`absolute z-[2] top-2 right-2 w-7 h-7 rounded-full grid place-items-center backdrop-blur-sm border transition cursor-pointer rv-pressable ${
                            isSaved
                              ? "rv-save-fill border-white/60 text-white"
                              : "bg-black/45 border-white/25 text-white hover:bg-black/70"
                          }`}
                        >
                          <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={13} />
                        </button>

                        {article.videoSrc && (
                          <>
                            <span className="absolute z-[2] inset-0 grid place-items-center pointer-events-none">
                              <span className="w-9 h-9 rounded-full bg-white/92 text-[#11131a] group-hover:bg-[#c81e32] group-hover:text-white group-hover:scale-105 border border-white/40 group-hover:border-transparent shadow-[0_4px_14px_rgba(0,0,0,0.24)] grid place-items-center transition-all duration-200">
                                <PlayArrowRoundedIcon sx={{ fontSize: 19 }} />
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

                      <div className="p-3.5 pb-3 flex-1 min-w-0 space-y-1.5">
                        <div className="flex items-center justify-between gap-2 text-[10px] font-bold">
                          <span className="inline-flex items-center gap-1.5 text-[var(--text-tertiary)] uppercase tracking-[0.06em] truncate">
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                            <span className="truncate">{article.contentType}</span>
                          </span>
                          <span className="text-[var(--text-tertiary)] shrink-0 tabular">
                            {article.readTime}
                          </span>
                        </div>

                        <h3 className="text-[14px] font-bold tracking-[-0.015em] text-[var(--text-primary)] group-hover:text-[var(--accent)] line-clamp-2 leading-[1.3] transition-colors">
                          {article.title}
                        </h3>

                        <p className="text-[11.5px] text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                          {truncateWords(article.summary, 16)}
                        </p>
                      </div>
                    </div>

                    <div className="px-3.5 h-[46px] shrink-0 border-t border-[var(--border-subtle)] bg-black/[0.015] dark:bg-white/[0.015] flex items-center justify-between gap-2">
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
                        <span className="text-[11.5px] font-semibold text-[var(--text-secondary)] group-hover/author:text-[#c81e32] group-hover/author:underline truncate transition-colors">
                          {article.authorName}
                        </span>
                      </button>
                      <span className="h-7 px-2.5 rounded-full bg-[#c81e32]/[0.08] text-[#c81e32] border border-[#c81e32]/20 group-hover:bg-[#c81e32] group-hover:text-white group-hover:border-[#c81e32] text-[10.5px] font-bold inline-flex items-center gap-1 shrink-0 transition-all duration-200 tabular">
                        <span>{formatViewsCompact(article.viewsCount)}</span>
                        <Icon
                          name="arrow"
                          size={11}
                          className="group-hover:translate-x-[1px] transition-transform"
                        />
                      </span>
                    </div>
                  </m.article>
                );
              })}
            </GlassReveal>
            )}

            {infiniteFeed.loadingMore && <DesktopCardGridSkeleton count={3} />}
            <div ref={infiniteFeed.sentinelRef} className="h-6 w-full" aria-hidden="true" />
          </m.div>
      </AnimatePresence>
        </>
      )}
    </section>
  );
}
