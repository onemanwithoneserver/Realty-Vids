import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import ChatBubbleOutlineRoundedIcon from "@mui/icons-material/ChatBubbleOutlineRounded";
import PollRoundedIcon from "@mui/icons-material/PollRounded";
import {
  DesktopCardGridSkeleton,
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
  formatViewsCompact,
  getCategoryMeta,
  INSIGHT_FORMAT_FILTERS,
  InsightMediaFrame,
  interleaveShortAndLongInsights,
  truncateWords,
  type InsightFormatFilter,
  type InsightsProps,
} from "./data";
import {
  InsightEngagementDialog,
  type EngagementPanelTab,
} from "./engagement";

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
  const [shortNewsSort, setShortNewsSort] = useState<"latest" | "popular">("latest");
  const [leadPlayingVideo, setLeadPlayingVideo] = useState(false);
  const [communityModalTab, setCommunityModalTab] = useState<EngagementPanelTab | null>(null);

  const publishedInsights = useMemo(
    () => allInsights.filter((item) => item.status === "published"),
    [allInsights],
  );

  const filterKey = `${activeCategory}-${contentFormat}`;
  const isFiltering = useBriefSkeleton(filterKey);

  const filteredInsights = useMemo(() => {
    const exact = publishedInsights.filter((article) => {
      if (activeCategory !== "all" && article.category !== activeCategory) return false;
      if (contentFormat !== "All Formats" && article.contentType !== contentFormat) return false;
      return true;
    });
    return exact.length > 0 ? exact : publishedInsights;
  }, [activeCategory, contentFormat, publishedInsights]);

  const leadArticle = useMemo(() => {
    if (publishedInsights.length === 0) return null;
    return publishedInsights.find((a) => a.featured) ?? publishedInsights[0] ?? null;
  }, [publishedInsights]);

  useEffect(() => {
    setLeadPlayingVideo(false);
  }, [leadArticle?.id]);

  const shortNewsList = useMemo(() => {
    const base = leadArticle
      ? publishedInsights.filter((a) => a.id !== leadArticle.id)
      : [...publishedInsights];
    const sorted = [...base];
    if (shortNewsSort === "popular") {
      sorted.sort((a, b) => b.viewsCount - a.viewsCount);
    }
    return interleaveShortAndLongInsights(sorted).slice(0, 4);
  }, [leadArticle, publishedInsights, shortNewsSort]);

  const feedSource = useMemo(() => {
    const usedIds = new Set<string>();
    if (leadArticle) usedIds.add(leadArticle.id);
    for (const item of shortNewsList) usedIds.add(item.id);
    const rest = filteredInsights.filter((a) => !usedIds.has(a.id));
    return interleaveShortAndLongInsights(rest.length > 0 ? rest : filteredInsights);
  }, [filteredInsights, leadArticle, shortNewsList]);

  const infiniteFeed = useInfiniteFeedItems(feedSource, filterKey, 6, 6);

  return (
    <section className="rv-page space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3 pb-1">
        <h1 className="ios-large-title text-[30px] xl:text-[34px] leading-tight">Insights</h1>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => setCommunityModalTab("polls")}
            className="h-9 px-3 rounded-[4px] rv-glass-tile border border-[var(--border-subtle)] hover:border-[#c81e32]/50 text-[12px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer transition rv-pressable"
          >
            <PollRoundedIcon sx={{ fontSize: 16 }} className="text-[#c81e32]" />
            <span>Live Polls</span>
          </button>
          <button
            type="button"
            onClick={() => setCommunityModalTab("comments")}
            className="h-9 px-3 rounded-[4px] rv-glass-tile border border-[var(--border-subtle)] hover:border-[#c81e32]/50 text-[12px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer transition rv-pressable"
          >
            <ChatBubbleOutlineRoundedIcon sx={{ fontSize: 16 }} className="text-[#c81e32]" />
            <span>Comments</span>
          </button>
        </div>
      </header>

      {leadArticle && (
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
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setLeadPlayingVideo(true);
                      }}
                      className="absolute z-[2] bottom-2.5 left-2.5 h-8 pl-2 pr-3.5 rounded-full bg-black/80 hover:bg-[#c81e32] backdrop-blur-md border border-white/30 text-white text-[11.5px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition shadow-lg rv-pressable"
                    >
                      <span className="w-5 h-5 rounded-full bg-[#c81e32] grid place-items-center shrink-0">
                        <Icon name="playTriangle" size={10} className="text-white" />
                      </span>
                      <span>Watch Video · {leadArticle.videoDuration || "Play"}</span>
                    </button>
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

          <aside className="xl:col-span-5 h-full flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2 shrink-0">
              <h2 className="text-[12.5px] font-bold uppercase tracking-[0.08em] text-[var(--text-primary)]">
                Short Sorted News
              </h2>

              <div className="inline-flex items-center p-0.5 rounded-[4px] bg-white dark:bg-[#141724] border border-[var(--border-strong)]">
                {(
                  [
                    { id: "latest", label: "Latest" },
                    { id: "popular", label: "Most Read" },
                  ] as const
                ).map((opt) => {
                  const active = shortNewsSort === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setShortNewsSort(opt.id)}
                      className={`h-6.5 px-2.5 rounded-[2px] text-[10.5px] font-bold cursor-pointer transition border-0 ${
                        active
                          ? "bg-[#c81e32] text-white"
                          : "bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex-1 flex flex-col justify-between gap-2.5">
              {shortNewsList.map((item) => {
                const catMeta = getCategoryMeta(item.category);
                const isSaved = saved.has(item.id);
                const itemShort = item.videoFormat === "portrait";
                return (
                  <m.article
                    key={item.id}
                    whileHover={reduceMotion ? undefined : { x: 2 }}
                    transition={{ duration: 0.16, ease: RV_EASE }}
                    onClick={() => onOpenInsight(item.slug, true)}
                    className="group relative flex-1 min-h-[84px] rounded-[8px] overflow-hidden bg-white dark:bg-[#141724] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] shadow-[0_2px_8px_rgba(15,23,42,0.04)] hover:shadow-[0_8px_20px_rgba(15,23,42,0.08)] py-2.5 pr-2.5 pl-[116px] flex items-center cursor-pointer transition"
                  >
                    <div className="absolute inset-y-0 left-0 w-[104px]">
                      <InsightMediaFrame
                        src={item.videoPoster || item.coverImage}
                        alt={item.title}
                        isShort={itemShort}
                        compact
                        className="w-full h-full"
                      >
                        {item.videoSrc && (
                          <span className="absolute z-[2] bottom-1 left-1 px-1.5 py-0.5 rounded-[2px] bg-black/80 text-white text-[9px] font-bold inline-flex items-center gap-0.5 tabular">
                            <Icon name="playTriangle" size={7} />
                            {item.videoDuration || "Play"}
                          </span>
                        )}
                      </InsightMediaFrame>
                    </div>

                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span
                            style={{ color: catMeta.accentColor }}
                            className="text-[9.5px] font-bold uppercase tracking-[0.06em] truncate"
                          >
                            {catMeta.label} · {item.publishedAt}
                          </span>
                          {itemShort && (
                            <span className="px-1.5 py-0.5 rounded-[2px] bg-[#c81e32]/12 text-[#c81e32] text-[8.5px] font-bold uppercase leading-none shrink-0">
                              Short
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggle(item.id);
                          }}
                          aria-label={isSaved ? "Remove bookmark" : "Bookmark"}
                          className={`w-6 h-6 rounded-full grid place-items-center shrink-0 cursor-pointer transition ${
                            isSaved
                              ? "text-[#1d4ed8] dark:text-[#60a5fa]"
                              : "text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                          }`}
                        >
                          <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={12} />
                        </button>
                      </div>

                      <h3 className="text-[13px] font-bold text-[var(--text-primary)] group-hover:text-[#c81e32] line-clamp-2 leading-snug transition-colors">
                        {item.title}
                      </h3>

                      <p className="text-[11px] text-[var(--text-secondary)] truncate leading-snug">
                        {truncateWords(item.summary, 9)}
                      </p>
                    </div>
                  </m.article>
                );
              })}
            </div>
          </aside>
        </GlassReveal>
      )}

      <div className="flex items-center justify-between gap-2.5 flex-wrap">
        <div
          className="flex flex-wrap items-center gap-2 min-w-0 flex-1"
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
                className={`h-9 px-3.5 rounded-[4px] inline-flex items-center gap-2 text-[12.5px] whitespace-nowrap transition-all cursor-pointer shrink-0 rv-pressable border ${
                  active
                    ? "bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)] font-bold"
                    : "rv-glass-tile border-[var(--border-subtle)] text-[var(--text-secondary)] font-medium hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                <Modern3DTabIcon name={tab.icon} active={active} size={18} />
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
                    whileHover={reduceMotion ? undefined : { y: -2 }}
                    transition={{ duration: 0.18, ease: RV_EASE }}
                    onClick={() => onOpenInsight(article.slug, true)}
                    className="group h-full flex flex-col justify-between rounded-[8px] bg-white dark:bg-[#141724] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] shadow-[0_2px_12px_rgba(15,23,42,0.05)] hover:shadow-[0_14px_32px_rgba(15,23,42,0.1)] dark:shadow-[0_4px_16px_rgba(0,0,0,0.28)] overflow-hidden cursor-pointer transition-all"
                  >
                    <InsightMediaFrame
                      src={article.videoPoster || article.coverImage}
                      alt={article.title}
                      isShort={isShort}
                      className="shrink-0 aspect-[16/9]"
                    >
                      <span
                        style={{ backgroundColor: catMeta.accentColor }}
                        className="absolute z-[2] top-0 left-0 h-6 px-2.5 rounded-br-[4px] text-[10px] font-bold tracking-[0.02em] text-white inline-flex items-center gap-1 shadow-[0_2px_6px_rgba(15,23,42,0.2)]"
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
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenInsight(article.slug, true);
                          }}
                          className="group/play absolute z-[2] bottom-2 left-2 h-7 pl-1.5 pr-2.5 rounded-full bg-black/75 hover:bg-[#c81e32] backdrop-blur-md border border-white/25 text-white text-[11px] font-bold inline-flex items-center gap-1.5 transition tabular cursor-pointer"
                        >
                          <span className="w-4 h-4 rounded-full bg-[#c81e32] group-hover/play:bg-white/20 grid place-items-center shrink-0">
                            <Icon name="playTriangle" size={9} className="text-white" />
                          </span>
                          <span>{article.videoDuration || "Play"}</span>
                        </button>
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

            {infiniteFeed.loadingMore && <DesktopCardGridSkeleton count={3} />}
            <div ref={infiniteFeed.sentinelRef} className="h-6 w-full" aria-hidden="true" />
          </m.div>
        )}
      </AnimatePresence>

      <InsightEngagementDialog
        open={communityModalTab !== null}
        initialTab={communityModalTab ?? "polls"}
        articleId={leadArticle?.id ?? "global"}
        articleTitle={leadArticle?.title ?? "Realty Vids Insights Desk"}
        authorName={leadArticle?.authorName ?? "Rhea Mehta"}
        authorRole={leadArticle?.authorRole ?? "Chief Editorial Analyst"}
        authorAvatar={leadArticle?.authorAvatar ?? ""}
        onClose={() => setCommunityModalTab(null)}
        onFeedbackToast={onShareFeedback}
      />
    </section>
  );
}
