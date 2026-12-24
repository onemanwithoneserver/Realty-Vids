import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import {
  DesktopCardGridSkeleton,
  Icon,
  Modern3DTabIcon,
  RV_EASE,
  RV_SPRING,
  type Tab3DIconId,
} from "../../../components/common";
import { useInfiniteFeedItems } from "../../../lib/feed-utils";
import { useViewport } from "../../../lib/viewport";
import { useHorizontalTabOverflow } from "../../12-project-detail/data";
import {
  formatViewsCompact,
  getCategoryMeta,
  InsightMediaFrame,
  truncateWords,
} from "../data";
import {
  InsightEngagementHub,
  InsightSidebarPulse,
  type EngagementPanelTab,
} from "../engagement";
import { useInsightDetailState, type InsightDetailProps } from "./data";

type InsightReadTabId = "overview" | "takeaways" | "images" | "related-videos" | "engage";

const READ_TABS: readonly {
  id: InsightReadTabId;
  label: string;
  icon: Tab3DIconId;
}[] = [
  { id: "overview", label: "Overview", icon: "industryUpdates" },
  { id: "takeaways", label: "Key Takeaways", icon: "expertAdvice" },
  { id: "images", label: "Images", icon: "localityInsights" },
  { id: "related-videos", label: "Related Videos", icon: "learn" },
  { id: "engage", label: "Comments & Polls", icon: "expertTalks" },
];

export function DesktopInsightDetail({
  slug,
  initialMediaMode = "video",
  initialTab,
  scrollToComments = false,
  saved,
  toggle,
  onBack,
  onOpenInsight,
  onOpenAuthor,
}: InsightDetailProps) {
  const reduceMotion = useReducedMotion();
  const { onShareFeedback } = useViewport();
  const state = useInsightDetailState(slug, initialMediaMode);
  const article = state.article;

  const [activeTab, setActiveTab] = useState<InsightReadTabId>(initialTab ?? "overview");
  const [engagementTab, setEngagementTab] = useState<EngagementPanelTab>("comments");
  const [briefingNavOpen, setBriefingNavOpen] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);
  const [heroImage, setHeroImage] = useState<string>(article?.coverImage ?? "");
  const tabOverflow = useHorizontalTabOverflow(`${article?.id ?? ""}-${activeTab}`);

  useEffect(() => {
    setHeroImage(article?.coverImage ?? "");
    setActiveTab(initialTab ?? "overview");
    setEngagementTab("comments");
    setBriefingNavOpen(false);
    setActiveSectionId(null);
    if (scrollToComments || initialTab === "engage") {
      window.setTimeout(() => {
        document
          .getElementById("insight-engagement-hub")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 120);
    }
  }, [article?.id, article?.coverImage, initialTab, scrollToComments]);

  const infiniteRelated = useInfiniteFeedItems(
    state.relatedVideos,
    article?.id ?? "none",
    6,
    6,
  );

  if (!article) {
    return (
      <section className="rv-page !max-w-[1460px] !pt-2 lg:!pt-3 lg:!px-7">
        <div className="max-w-[760px] mx-auto rounded-[8px] bg-white dark:bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-8 text-center space-y-3">
          <p className="text-[15px] font-bold text-[var(--text-primary)]">Article not found</p>
          <button
            type="button"
            onClick={onBack}
            className="h-9 px-4 rounded-full bg-[#c81e32] text-white text-[12.5px] font-bold cursor-pointer"
          >
            Back to Insights
          </button>
        </div>
      </section>
    );
  }

  const catMeta = getCategoryMeta(article.category);
  const isSaved = saved.has(article.id);
  const isShortVideo = article.videoFormat === "portrait";
  const visibleTabs = isShortVideo
    ? READ_TABS.filter((tab) => tab.id !== "takeaways")
    : READ_TABS;
  const previewThumbs = [
    article.coverImage,
    ...state.visualImages.map((g) => g.url).filter((img) => img !== article.coverImage),
  ].slice(0, 3);

  const handleShare = () => {
    if (typeof window !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    onShareFeedback(`Copied link for "${article.title}"`);
  };

  const showBriefing = activeTab === "overview";
  const showTakeaways = !isShortVideo && (activeTab === "overview" || activeTab === "takeaways");
  const showImages = activeTab === "overview" || activeTab === "images";
  const showRelated = activeTab === "overview" || activeTab === "related-videos";
  const showEngage = activeTab === "overview" || activeTab === "engage";

  const jumpToEngagement = (panel: EngagementPanelTab) => {
    setEngagementTab(panel);
    setActiveTab("engage");
    window.setTimeout(() => {
      document
        .getElementById("insight-engagement-hub")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  return (
    <section className="rv-page !max-w-[1460px] !pt-1.5 lg:!pt-2 lg:!px-7 space-y-2.5 pb-10">
      <header className="flex items-center">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to Insights"
          className="w-8 h-8 rounded-full bg-white dark:bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[#c81e32] text-[var(--text-primary)] grid place-items-center cursor-pointer transition rv-pressable shrink-0"
        >
          <Icon name="back" size={13} />
        </button>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
        <div className="xl:col-span-8 min-w-0 space-y-3.5">
          <article className="bg-white dark:bg-[var(--bg-elevated)] rounded-t-[8px] rounded-bl-none rounded-br-[8px] border border-[var(--border-subtle)] shadow-[var(--shadow-sm)] overflow-hidden">
            {isShortVideo ? (
              <div className="flex flex-col sm:flex-row items-stretch">
                <div className="relative w-full sm:w-[300px] lg:w-[330px] h-[470px] sm:h-[520px] lg:h-[560px] bg-[#0c0f17] shrink-0 overflow-hidden flex items-center justify-center">
                  <img
                    src={heroImage || article.coverImage}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover scale-110 blur-[14px] opacity-40 pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-black/30 pointer-events-none" />
                  {state.mediaMode === "video" && article.videoSrc ? (
                    <video
                      ref={state.videoRef}
                      src={article.videoSrc}
                      poster={article.videoPoster || article.coverImage}
                      autoPlay={state.autoPlayVideo}
                      controls
                      playsInline
                      onPlay={() => state.setIsPlayingInline(true)}
                      onPause={() => state.setIsPlayingInline(false)}
                      className="relative z-[1] w-full h-full object-contain"
                    />
                  ) : (
                    <>
                      <img
                        src={heroImage || article.coverImage}
                        alt={article.title}
                        className="relative z-[1] w-full h-full object-contain"
                      />
                      {article.videoSrc && (
                        <button
                          type="button"
                          onClick={() => {
                            state.setAutoPlayVideo(true);
                            state.setMediaMode("video");
                          }}
                          className="absolute z-[2] bottom-3.5 left-3.5 h-8.5 px-3.5 rounded-full bg-white text-[#11131a] hover:bg-[#c81e32] hover:text-white text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition shadow-sm"
                        >
                          <Icon name="playTriangle" size={10} />
                          <span>{article.videoDuration || "Play"}</span>
                        </button>
                      )}
                    </>
                  )}
                  <span
                    style={{ backgroundColor: catMeta.accentColor }}
                    className="absolute z-[2] top-0 left-0 px-2.5 py-1 rounded-br-[4px] text-white text-[9.5px] font-bold tracking-wide uppercase"
                  >
                    Short
                  </span>
                </div>

                <div className="flex-1 min-w-0 sm:h-[520px] lg:h-[560px] p-4 flex flex-col justify-between gap-3">
                  <div className="flex-1 min-h-0 flex flex-col gap-2.5 overflow-y-auto no-scrollbar">
                    <div className="flex items-center justify-between gap-2 shrink-0">
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          style={{ backgroundColor: catMeta.accentColor }}
                          className="h-5 px-2.5 rounded-[4px] text-[9.5px] font-bold uppercase tracking-wider text-white inline-flex items-center shrink-0"
                        >
                          {catMeta.label}
                        </span>
                        <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#c81e32] dark:text-[#ff7a85] truncate">
                          {article.contentType} · {article.videoDuration || "Short"}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => toggle(article.id)}
                          title={isSaved ? "Saved" : "Save insight"}
                          aria-label={isSaved ? "Remove saved insight" : "Save insight"}
                          className={`w-8 h-8 rounded-full grid place-items-center cursor-pointer transition rv-pressable ${
                            isSaved
                              ? "rv-save-fill text-white shadow-[var(--save-glow)]"
                              : "bg-[#f1f5f9] dark:bg-white/[0.08] hover:bg-[#eff6ff] dark:hover:bg-[#3b82f6]/15 hover:text-[#2563eb] dark:hover:text-[#60a5fa] text-[var(--text-primary)]"
                          }`}
                        >
                          <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={handleShare}
                          title="Share insight"
                          aria-label="Share insight"
                          className="w-8 h-8 rounded-full bg-[#f1f5f9] dark:bg-white/[0.08] hover:bg-[#e2e8f0] dark:hover:bg-white/[0.14] text-[var(--text-primary)] grid place-items-center cursor-pointer transition rv-pressable"
                        >
                          <Icon name="share" size={14} />
                        </button>
                      </div>
                    </div>

                    <h1 className="text-[19px] xl:text-[21px] font-bold tracking-[-0.02em] text-[var(--text-primary)] leading-[1.22] shrink-0">
                      {article.title}
                    </h1>

                    <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed shrink-0">
                      {truncateWords(article.summary || article.subtitle, 40)}
                    </p>

                    {article.keyTakeaways.filter(Boolean).length > 0 && (
                      <div className="pt-2.5 border-t border-[var(--border-subtle)] space-y-2">
                        <h2 className="text-[13px] font-bold tracking-[-0.01em] text-[var(--text-primary)]">
                          Key Takeaways
                        </h2>
                        <ul className="space-y-2">
                          {article.keyTakeaways.filter(Boolean).map((point, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2.5 text-[12.5px] text-[var(--text-primary)] leading-relaxed"
                            >
                              <span className="w-5 h-5 rounded-full bg-[#c81e32] text-white text-[10px] font-bold grid place-items-center shrink-0 mt-0.5 tabular">
                                {idx + 1}
                              </span>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2.5">
                    <div className="pt-2.5 border-t border-[var(--border-subtle)] grid grid-cols-3 gap-3">
                      <div className="min-w-0">
                        <span className="block text-[9px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                          Published
                        </span>
                        <strong className="block mt-0.5 text-[11.5px] font-bold text-[var(--text-primary)] truncate">
                          {article.publishedAt}
                        </strong>
                      </div>
                      <div className="min-w-0 border-l border-[var(--border-subtle)] pl-3">
                        <span className="block text-[9px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                          Read Time
                        </span>
                        <strong className="block mt-0.5 text-[11.5px] font-bold text-[#1e3a8a] dark:text-[#93c5fd] truncate">
                          {article.readTime}
                        </strong>
                      </div>
                      <div className="min-w-0 border-l border-[var(--border-subtle)] pl-3">
                        <span className="block text-[9px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                          Reads
                        </span>
                        <strong className="block mt-0.5 text-[11.5px] font-bold text-[#0d7a3e] dark:text-[#34d399] tabular truncate">
                          {formatViewsCompact(article.viewsCount)}
                        </strong>
                      </div>
                    </div>

                    <div className="pt-2.5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          onOpenAuthor?.({
                            name: article.authorName,
                            role: article.authorRole,
                            avatar: article.authorAvatar,
                          })
                        }
                        aria-label={`View profile of ${article.authorName}`}
                        className="group/author flex items-center gap-2 min-w-0 bg-transparent border-0 p-1 -m-1 rounded-[4px] hover:bg-[#f4f6f9] dark:hover:bg-white/[0.06] text-left cursor-pointer transition rv-pressable"
                      >
                        <img
                          src={article.authorAvatar}
                          alt={article.authorName}
                          className="w-7.5 h-7.5 rounded-full object-cover border border-[var(--border-subtle)] group-hover/author:border-[#c81e32] shrink-0 transition-colors"
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1">
                            <strong className="text-[12px] font-bold text-[var(--text-primary)] group-hover/author:text-[#c81e32] truncate transition-colors">
                              {article.authorName}
                            </strong>
                            {article.authorVerified && (
                              <Icon
                                name="verified"
                                size={12}
                                className="text-[#0d7a3e] dark:text-[#34d399]"
                              />
                            )}
                          </div>
                          <span className="block text-[10px] text-[var(--text-tertiary)] truncate">
                            {article.authorRole}
                          </span>
                        </div>
                      </button>

                      <span className="px-2.5 py-0.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[10px] font-bold text-[var(--text-secondary)] shrink-0">
                        {article.difficulty}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <div className="group/stage relative w-full h-[320px] sm:h-[380px] lg:h-[440px] xl:h-[480px] bg-[#0c0f17] overflow-hidden">
                  {state.mediaMode === "video" && article.videoSrc ? (
                    <video
                      ref={state.videoRef}
                      src={article.videoSrc}
                      poster={article.videoPoster || article.coverImage}
                      autoPlay={state.autoPlayVideo}
                      controls
                      playsInline
                      onPlay={() => state.setIsPlayingInline(true)}
                      onPause={() => state.setIsPlayingInline(false)}
                      className="w-full h-full object-contain bg-black"
                    />
                  ) : (
                    <>
                      <img
                        src={heroImage || article.coverImage}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover/stage:scale-[1.02] transition duration-700"
                      />
                      <div className="absolute inset-0 bg-black/15 pointer-events-none" />

                      <div className="absolute inset-x-3.5 bottom-3 flex items-center justify-between gap-2">
                        {article.videoSrc ? (
                          <button
                            type="button"
                            onClick={() => {
                              state.setAutoPlayVideo(true);
                              state.setMediaMode("video");
                            }}
                            className="h-8 px-3.5 rounded-full bg-white text-[#11131a] hover:bg-[#c81e32] hover:text-white text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition shadow-sm"
                          >
                            <Icon name="playTriangle" size={10} />
                            <span>{article.videoDuration || "Play Video"}</span>
                          </button>
                        ) : (
                          <span />
                        )}

                        <div className="hidden sm:flex items-center gap-1.5">
                          {previewThumbs.map((thumb, idx) => {
                            const active = (heroImage || article.coverImage) === thumb;
                            return (
                              <button
                                key={thumb}
                                type="button"
                                onClick={() => setHeroImage(thumb)}
                                aria-label={`Preview image ${idx + 1}`}
                                className={`w-11 h-7 rounded-[4px] overflow-hidden transition cursor-pointer p-0 ${
                                  active
                                    ? "ring-2 ring-white opacity-100 scale-105"
                                    : "opacity-75 hover:opacity-100"
                                }`}
                              >
                                <img src={thumb} alt="" className="w-full h-full object-cover" />
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </>
                  )}
                </div>

                <div className="p-4 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        style={{ backgroundColor: catMeta.accentColor }}
                        className="h-5 px-2.5 rounded-[4px] text-[10px] font-bold uppercase tracking-wider text-white inline-flex items-center shrink-0"
                      >
                        {catMeta.label}
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#c81e32] dark:text-[#ff7a85] truncate">
                        {article.contentType}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => toggle(article.id)}
                        title={isSaved ? "Saved" : "Save insight"}
                        aria-label={isSaved ? "Remove saved insight" : "Save insight"}
                        className={`w-8 h-8 rounded-full grid place-items-center cursor-pointer transition rv-pressable ${
                          isSaved
                            ? "rv-save-fill text-white shadow-[var(--save-glow)]"
                            : "bg-[#f1f5f9] dark:bg-white/[0.08] hover:bg-[#eff6ff] dark:hover:bg-[#3b82f6]/15 hover:text-[#2563eb] dark:hover:text-[#60a5fa] text-[var(--text-primary)]"
                        }`}
                      >
                        <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={handleShare}
                        title="Share insight"
                        aria-label="Share insight"
                        className="w-8 h-8 rounded-full bg-[#f1f5f9] dark:bg-white/[0.08] hover:bg-[#e2e8f0] dark:hover:bg-white/[0.14] text-[var(--text-primary)] grid place-items-center cursor-pointer transition rv-pressable"
                      >
                        <Icon name="share" size={14} />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <h1 className="text-[19px] xl:text-[21px] font-bold tracking-[-0.02em] text-[var(--text-primary)] leading-[1.2]">
                      {article.title}
                    </h1>
                    <p className="text-[12.5px] text-[var(--text-secondary)] leading-relaxed">
                      {truncateWords(article.summary || article.subtitle, 26)}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        onOpenAuthor?.({
                          name: article.authorName,
                          role: article.authorRole,
                          avatar: article.authorAvatar,
                        })
                      }
                      aria-label={`View profile of ${article.authorName}`}
                      className="group/author flex items-center gap-2 min-w-0 bg-transparent border-0 p-1 -m-1 rounded-[4px] hover:bg-[#f4f6f9] dark:hover:bg-white/[0.06] text-left cursor-pointer transition rv-pressable"
                    >
                      <img
                        src={article.authorAvatar}
                        alt={article.authorName}
                        className="w-7.5 h-7.5 rounded-full object-cover border border-[var(--border-subtle)] group-hover/author:border-[#c81e32] shrink-0 transition-colors"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1">
                          <strong className="text-[12px] font-bold text-[var(--text-primary)] group-hover/author:text-[#c81e32] truncate transition-colors">
                            {article.authorName}
                          </strong>
                          {article.authorVerified && (
                            <Icon
                              name="verified"
                              size={12}
                              className="text-[#0d7a3e] dark:text-[#34d399]"
                            />
                          )}
                        </div>
                        <span className="block text-[10px] text-[var(--text-tertiary)] truncate">
                          {article.authorRole}
                        </span>
                      </div>
                    </button>

                    <div className="flex items-center gap-2.5 text-[11.5px] shrink-0">
                      <span className="font-medium text-[var(--text-secondary)]">
                        {article.publishedAt}
                      </span>
                      <span className="text-[var(--text-tertiary)]">·</span>
                      <span className="font-bold text-[#1e3a8a] dark:text-[#93c5fd]">
                        {article.readTime}
                      </span>
                      <span className="text-[var(--text-tertiary)]">·</span>
                      <span className="font-bold text-[#0d7a3e] dark:text-[#34d399] tabular">
                        {formatViewsCompact(article.viewsCount)}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[10px] font-bold text-[var(--text-secondary)]">
                        {article.difficulty}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </article>

          <div className="!mt-0 rv-project-sticky-tabs w-fit max-w-full">
            <div className="rv-liquid-dock rounded-t-none rounded-b-[8px] !border-t-0 px-2 pt-1 pb-1.5 inline-flex items-center gap-1 max-w-full">
              {tabOverflow.canScrollLeft && (
                <button
                  type="button"
                  onClick={() => tabOverflow.scrollBy("left")}
                  aria-label="Scroll tabs left"
                  className="w-7 h-7 rounded-full inline-flex items-center justify-center shrink-0 bg-[var(--bg-surface)] border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[#c81e32] hover:text-[#c81e32] transition cursor-pointer rv-pressable"
                >
                  <Icon name="chevron" size={14} className="rotate-180" />
                </button>
              )}
              <div
                ref={tabOverflow.scrollerRef}
                className="flex items-center gap-0.5 min-w-0 overflow-x-auto no-scrollbar"
                role="tablist"
                aria-label="Insight sections"
              >
                {visibleTabs.map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative isolate h-8 px-2.5 rounded-full text-[11.5px] inline-flex items-center gap-1.5 shrink-0 cursor-pointer transition whitespace-nowrap bg-transparent border-0 ${
                        active
                          ? "text-white font-bold"
                          : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-medium"
                      }`}
                    >
                      {active && (
                        <m.span
                          layoutId="insight-read-tab-pill"
                          transition={RV_SPRING}
                          className="absolute inset-0 z-0 rounded-full bg-[#c81e32] shadow-[0_4px_12px_rgba(200,30,50,0.28)]"
                        />
                      )}
                      <Modern3DTabIcon
                        name={tab.icon}
                        active={active}
                        size={15}
                        className="relative z-10"
                      />
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
              {tabOverflow.canScrollRight && (
                <button
                  type="button"
                  onClick={() => tabOverflow.scrollBy("right")}
                  aria-label="Scroll tabs right"
                  className="w-7 h-7 rounded-full inline-flex items-center justify-center shrink-0 bg-[var(--bg-surface)] border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[#c81e32] hover:text-[#c81e32] transition cursor-pointer rv-pressable"
                >
                  <Icon name="chevron" size={14} />
                </button>
              )}
            </div>
          </div>

          {showTakeaways && article.keyTakeaways.filter(Boolean).length > 0 && (
            <section className="bg-white dark:bg-[var(--bg-elevated)] rounded-[8px] border border-[var(--border-subtle)] p-4 shadow-[var(--shadow-xs)] space-y-2.5">
              <h2 className="text-[15.5px] font-bold tracking-[-0.015em] text-[var(--text-primary)]">
                Key Takeaways
              </h2>
              <ul className="space-y-2">
                {article.keyTakeaways.filter(Boolean).map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-[13.5px] text-[var(--text-primary)] leading-relaxed"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#c81e32] text-white text-[10px] font-bold grid place-items-center shrink-0 mt-0.5 tabular">
                      {idx + 1}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {showBriefing && article.sections.length > 0 && (
            <section className="bg-white dark:bg-[var(--bg-elevated)] rounded-[8px] border border-[var(--border-subtle)] p-4 shadow-[var(--shadow-xs)] space-y-4">
              {article.sections.map((section) => (
                <div
                  key={section.id}
                  id={`insight-sec-${section.id}`}
                  className="scroll-mt-24 space-y-2"
                >
                  <h2 className="text-[17.5px] font-bold tracking-[-0.015em] text-[var(--text-primary)] leading-snug">
                    {section.heading}
                  </h2>

                  <div className="space-y-2.5">
                    {section.paragraphs.filter(Boolean).map((para, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-[14px] leading-[1.7] text-[var(--text-secondary)]"
                      >
                        {para}
                      </p>
                    ))}
                  </div>

                  {section.stat && section.stat.value && (
                    <div className="p-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] flex items-center gap-3">
                      <span className="px-2.5 py-1 rounded-[4px] bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[16px] font-bold text-[#c81e32] tabular shrink-0">
                        {section.stat.value}
                      </span>
                      <p className="text-[13px] font-medium text-[var(--text-primary)] leading-snug">
                        {section.stat.label}
                      </p>
                    </div>
                  )}

                  {section.pullQuote && (
                    <blockquote className="border-l-[3px] border-[#c81e32] pl-3.5 py-0.5">
                      <p className="text-[14.5px] font-bold text-[var(--text-primary)] leading-snug">
                        “{section.pullQuote}”
                      </p>
                    </blockquote>
                  )}
                </div>
              ))}
            </section>
          )}

          {showEngage && (
            <div id="insight-engagement-hub" className="scroll-mt-24">
              <InsightEngagementHub
                articleId={article.id}
                articleTitle={article.title}
                authorName={article.authorName}
                authorRole={article.authorRole}
                authorAvatar={article.authorAvatar}
                onFeedbackToast={onShareFeedback}
                initialTab={engagementTab}
                layoutPrefix="desktop-insight-eng"
              />
            </div>
          )}

          {showImages && state.visualImages.length > 0 && (
            <section className="bg-white dark:bg-[var(--bg-elevated)] rounded-[8px] border border-[var(--border-subtle)] p-4 shadow-[var(--shadow-xs)] space-y-3">
              <h2 className="text-[15.5px] font-bold tracking-[-0.015em] text-[var(--text-primary)]">
                Related Images
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {state.visualImages.map((photo, idx) => (
                  <button
                    key={`${photo.url}-${idx}`}
                    type="button"
                    onClick={() => state.setLightboxImage(photo)}
                    className="group text-left rounded-[8px] overflow-hidden bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] hover:border-[#c81e32] cursor-pointer transition"
                  >
                    <div className="aspect-[16/10] bg-black overflow-hidden">
                      <img
                        src={photo.url}
                        alt={photo.caption}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <p className="p-2.5 text-[12px] text-[var(--text-secondary)] leading-snug">
                      {photo.caption}
                    </p>
                  </button>
                ))}
              </div>
            </section>
          )}

          {showRelated && state.relatedVideos.length > 0 && (
            <section className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-[16px] font-bold text-[var(--text-primary)]">
                  Related Videos
                </h2>
                <button
                  type="button"
                  onClick={onBack}
                  className="text-[12px] font-bold text-[#c81e32] inline-flex items-center gap-1 cursor-pointer hover:underline"
                >
                  <span>All Insights</span>
                  <Icon name="arrow" size={12} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 items-stretch">
                {infiniteRelated.entries.map(({ renderKey, item: rel }) => {
                  const relCat = getCategoryMeta(rel.category);
                  const relShort = rel.videoFormat === "portrait";
                  return (
                    <m.article
                      key={renderKey}
                      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      whileHover={reduceMotion ? undefined : { y: -2 }}
                      transition={{ duration: 0.18, ease: RV_EASE }}
                      onClick={() => onOpenInsight(rel.slug, true)}
                      className="group h-full flex flex-col justify-between rounded-[8px] bg-white dark:bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] overflow-hidden cursor-pointer shadow-[var(--shadow-xs)] hover:shadow-[var(--shadow-md)] transition"
                    >
                      <InsightMediaFrame
                        src={rel.videoPoster || rel.coverImage}
                        alt={rel.title}
                        isShort={relShort}
                        className="aspect-[16/9]"
                      >
                        <span
                          style={{ backgroundColor: relCat.accentColor }}
                          className="absolute z-[2] top-0 left-0 h-5.5 px-2.5 rounded-br-[4px] text-[10px] font-bold text-white inline-flex items-center gap-1"
                        >
                          <span>{relCat.label}</span>
                          {relShort && <span>· Short</span>}
                        </span>
                        {rel.videoSrc && (
                          <span className="absolute z-[2] bottom-2 left-2 h-6 pl-1.5 pr-2 rounded-full bg-black/80 backdrop-blur-md border border-white/25 text-white text-[10px] font-bold inline-flex items-center gap-1 tabular">
                            <span className="w-3.5 h-3.5 rounded-full bg-[#c81e32] grid place-items-center">
                              <Icon name="playTriangle" size={8} />
                            </span>
                            <span>{rel.videoDuration || "Play"}</span>
                          </span>
                        )}
                      </InsightMediaFrame>

                      <div className="p-3 flex-1 flex flex-col justify-between gap-1.5">
                        <div className="space-y-1">
                          <span className="block text-[10px] font-bold text-[#c81e32]">
                            {rel.contentType} · {rel.readTime}
                          </span>
                          <h3 className="text-[14px] font-bold text-[var(--text-primary)] group-hover:text-[#c81e32] line-clamp-2 leading-snug transition-colors">
                            {rel.title}
                          </h3>
                        </div>
                        <p className="text-[11.5px] text-[var(--text-secondary)] leading-relaxed">
                          {truncateWords(rel.summary, 14)}
                        </p>
                      </div>
                    </m.article>
                  );
                })}
              </div>

              {infiniteRelated.loadingMore && <DesktopCardGridSkeleton count={2} />}
              <div ref={infiniteRelated.sentinelRef} className="h-6 w-full" aria-hidden="true" />
            </section>
          )}
        </div>

        <aside className="xl:col-span-4 xl:sticky xl:top-[calc(var(--preview-bar-h)+10px)] space-y-3.5">
          <InsightSidebarPulse
            articleId={article.id}
            onOpenEngagement={jumpToEngagement}
            onFeedbackToast={onShareFeedback}
          />

          {article.sections.length > 0 && (
            <div className="bg-white dark:bg-[var(--bg-elevated)] rounded-[8px] border border-[var(--border-subtle)] shadow-[var(--shadow-xs)] overflow-hidden">
              <button
                type="button"
                aria-expanded={briefingNavOpen}
                onClick={() => setBriefingNavOpen((v) => !v)}
                className="w-full px-3.5 py-3 flex items-center justify-between gap-2.5 text-left bg-transparent border-0 cursor-pointer hover:bg-[#f8fafc] dark:hover:bg-white/[0.03] transition"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-6 h-6 rounded-[4px] bg-[#c81e32]/12 text-[#c81e32] text-[11px] font-bold tabular grid place-items-center shrink-0">
                    {article.sections.length}
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--text-primary)]">
                      In This Briefing
                    </span>
                    {!briefingNavOpen && article.sections[0] && (
                      <span className="block text-[11px] text-[var(--text-tertiary)] truncate">
                        {article.sections[0].heading}
                      </span>
                    )}
                  </div>
                </div>
                <Icon
                  name="expand"
                  size={17}
                  className={`text-[var(--text-tertiary)] shrink-0 transition-transform duration-200 ${
                    briefingNavOpen ? "rotate-180 text-[#c81e32]" : ""
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {briefingNavOpen && (
                  <m.div
                    initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24, ease: RV_EASE }}
                    className="overflow-hidden border-t border-[var(--border-subtle)]"
                  >
                    <nav className="px-3.5 py-2.5">
                      <div className="border-l-2 border-[var(--border-subtle)] pl-3 space-y-1">
                        {article.sections.map((sec, idx) => {
                          const isCurrent = activeSectionId === sec.id;
                          return (
                            <m.button
                              key={sec.id}
                              type="button"
                              whileHover={reduceMotion ? undefined : { x: 2 }}
                              transition={{ duration: 0.14 }}
                              onClick={() => {
                                setActiveSectionId(sec.id);
                                setActiveTab("overview");
                                window.setTimeout(() => state.scrollToSection(sec.id), 40);
                              }}
                              className="w-full py-1.5 text-left flex items-start gap-2 bg-transparent border-0 cursor-pointer group"
                            >
                              <span
                                className={`text-[10.5px] font-bold tabular mt-0.5 shrink-0 ${
                                  isCurrent ? "text-[#c81e32]" : "text-[var(--text-tertiary)] group-hover:text-[#c81e32]"
                                }`}
                              >
                                0{idx + 1}
                              </span>
                              <span
                                className={`text-[12px] leading-snug transition-colors ${
                                  isCurrent
                                    ? "font-bold text-[#c81e32]"
                                    : "font-medium text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]"
                                }`}
                              >
                                {sec.heading}
                              </span>
                            </m.button>
                          );
                        })}
                      </div>
                    </nav>
                  </m.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </aside>
      </div>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {state.lightboxImage && (
              <m.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => state.setLightboxImage(null)}
                className="fixed inset-0 z-[260] bg-black/85 backdrop-blur-md flex items-center justify-center p-5"
                role="dialog"
                aria-modal="true"
                aria-label="Image preview"
              >
                <m.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-w-[920px] w-full rounded-[8px] overflow-hidden bg-[#11131a] border border-white/15 shadow-2xl"
                >
                  <button
                    type="button"
                    onClick={() => state.setLightboxImage(null)}
                    aria-label="Close image preview"
                    className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/75 text-white grid place-items-center cursor-pointer"
                  >
                    <Icon name="close" size={16} />
                  </button>
                  <img
                    src={state.lightboxImage.url}
                    alt={state.lightboxImage.caption}
                    className="w-full max-h-[75vh] object-contain bg-black"
                  />
                  {state.lightboxImage.caption && (
                    <p className="px-4 py-3 text-[12.5px] text-white/85 border-t border-white/10">
                      {state.lightboxImage.caption}
                    </p>
                  )}
                </m.div>
              </m.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
