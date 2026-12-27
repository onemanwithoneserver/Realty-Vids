import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import {
  DesktopCardGridSkeleton,
  Icon,
  Modern3DTabIcon,
  RV_EASE,
} from "../../../components/common";
import { useInfiniteFeedItems } from "../../../lib/feed-utils";
import { useViewport } from "../../../lib/viewport";
import {
  formatViewsCompact,
  getCategoryMeta,
  InsightMediaFrame,
  truncateWords,
} from "../data";
import {
  InsightSidebarPulse,
  type EngagementPanelTab,
} from "../engagement";
import { useInsightDetailState, type InsightDetailProps } from "./data";
import {
  InsightCollapsibleComments,
  InsightInfoIconButton,
  InsightInformationDialog,
} from "./info-dialog";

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

  const [infoOpen, setInfoOpen] = useState(false);
  const [infoInitialTab, setInfoInitialTab] = useState<
    "overview" | "takeaways" | "images" | "details"
  >("overview");
  const [commentsExpanded, setCommentsExpanded] = useState(
    Boolean(scrollToComments || initialTab === "engage"),
  );
  const [engagementTab, setEngagementTab] = useState<EngagementPanelTab>("comments");

  useEffect(() => {
    const shouldExpand = Boolean(scrollToComments || initialTab === "engage");
    setCommentsExpanded(shouldExpand);
    setEngagementTab("comments");
    if (initialTab === "takeaways" || initialTab === "images") {
      setInfoInitialTab(initialTab);
      setInfoOpen(true);
    } else {
      setInfoInitialTab("overview");
      setInfoOpen(false);
    }
    if (shouldExpand) {
      window.setTimeout(() => {
        document
          .getElementById("insight-engagement-hub")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 120);
    }
  }, [article?.id, initialTab, scrollToComments]);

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

  const handleShare = () => {
    if (typeof window !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    onShareFeedback(`Copied link for "${article.title}"`);
  };

  const jumpToEngagement = (panel: EngagementPanelTab) => {
    setEngagementTab(panel);
    setCommentsExpanded(true);
    window.setTimeout(() => {
      document
        .getElementById("insight-engagement-hub")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  return (
    <section className="rv-page !max-w-[1460px] !pt-1.5 lg:!pt-2 lg:!px-7 space-y-5 pb-10">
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
        <div className="xl:col-span-8 min-w-0 space-y-4">
          <article className="bg-white dark:bg-[var(--bg-elevated)] rounded-[8px] border border-[var(--border-subtle)] shadow-[var(--shadow-sm)] overflow-hidden">
            {isShortVideo ? (
              <div className="flex flex-col sm:flex-row items-stretch">
                <div className="relative w-full sm:w-[210px] lg:w-[228px] min-h-[316px] xl:min-h-[336px] bg-[#0c0f17] shrink-0 overflow-hidden">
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
                      className="w-full h-full object-cover bg-black"
                    />
                  ) : (
                    <>
                      <img
                        src={article.coverImage}
                        alt={article.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/15 pointer-events-none" />
                      {article.videoSrc && (
                        <button
                          type="button"
                          onClick={() => {
                            state.setAutoPlayVideo(true);
                            state.setMediaMode("video");
                          }}
                          className="absolute z-[2] inset-0 grid place-items-center bg-transparent border-0 cursor-pointer"
                          aria-label={`Play ${article.title}`}
                        >
                          <span className="w-11 h-11 rounded-full bg-white/92 hover:bg-[#c81e32] text-[#11131a] hover:text-white grid place-items-center shadow-[0_4px_14px_rgba(0,0,0,0.24)] transition">
                            <PlayArrowRoundedIcon sx={{ fontSize: 24 }} />
                          </span>
                        </button>
                      )}
                    </>
                  )}
                  <span
                    style={{ backgroundColor: catMeta.accentColor }}
                    className="absolute z-[2] top-0 right-0 px-2.5 py-1 rounded-bl-[4px] text-white text-[9.5px] font-bold tracking-wide uppercase pointer-events-none"
                  >
                    {catMeta.label}
                  </span>
                </div>

                <div className="flex-1 min-w-0 flex flex-col justify-between border-t sm:border-t-0 sm:border-l border-[var(--border-subtle)]">
                  <div className="p-5 pb-4 space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.07em] text-[#c81e32] dark:text-[#ff7a85] truncate">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#c81e32] shrink-0" />
                        <span className="truncate">
                          {article.contentType} · {article.videoDuration || "Short"}
                        </span>
                      </span>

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

                    <h1 className="text-[20px] xl:text-[22px] font-bold tracking-[-0.02em] text-[var(--text-primary)] leading-[1.22]">
                      {article.title}
                    </h1>

                    <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed">
                      {truncateWords(article.summary || article.subtitle, 28)}
                    </p>

                    <div className="pt-3 border-t border-[var(--border-subtle)] grid grid-cols-3 gap-3">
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
                  </div>

                  <div className="px-5 h-[56px] shrink-0 border-t border-[var(--border-subtle)] bg-black/[0.015] dark:bg-white/[0.015] flex items-center justify-between gap-2">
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
                        className="w-8 h-8 rounded-full object-cover border border-[var(--border-subtle)] group-hover/author:border-[#c81e32] shrink-0 transition-colors"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1">
                          <strong className="text-[12.5px] font-bold text-[var(--text-primary)] group-hover/author:text-[#c81e32] truncate transition-colors">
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
                        <span className="block text-[10.5px] text-[var(--text-tertiary)] truncate">
                          {article.authorRole}
                        </span>
                      </div>
                    </button>

                    <InsightInfoIconButton
                      onOpen={() => {
                        setInfoInitialTab("overview");
                        setInfoOpen(true);
                      }}
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <div className="group/stage relative w-full h-[320px] sm:h-[380px] lg:h-[430px] xl:h-[460px] bg-[#0c0f17] overflow-hidden">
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
                        src={article.coverImage}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover/stage:scale-[1.02] transition duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/15 pointer-events-none" />
                      {article.videoSrc && (
                        <button
                          type="button"
                          onClick={() => {
                            state.setAutoPlayVideo(true);
                            state.setMediaMode("video");
                          }}
                          aria-label={`Play ${article.title}`}
                          className="absolute inset-0 grid place-items-center bg-transparent border-0 cursor-pointer"
                        >
                          <span className="w-12 h-12 rounded-full bg-white/92 hover:bg-[#c81e32] text-[#11131a] hover:text-white grid place-items-center shadow-[0_4px_14px_rgba(0,0,0,0.24)] transition">
                            <PlayArrowRoundedIcon sx={{ fontSize: 26 }} />
                          </span>
                        </button>
                      )}
                    </>
                  )}
                  <span
                    style={{ backgroundColor: catMeta.accentColor }}
                    className="absolute top-0 right-0 z-10 px-3 py-1 rounded-bl-[4px] text-white text-[10px] font-bold uppercase tracking-[0.08em] shadow-sm pointer-events-none"
                  >
                    {catMeta.label}
                  </span>
                </div>

                <div>
                  <div className="p-4 pb-3.5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 space-y-1">
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.06em] text-[#c81e32] dark:text-[#ff7a85]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#c81e32] shrink-0" />
                          <span>
                            {article.contentType} · {article.readTime}
                          </span>
                        </span>
                        <h1 className="text-[19px] xl:text-[21px] font-bold tracking-[-0.02em] text-[var(--text-primary)] leading-[1.22]">
                          {article.title}
                        </h1>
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
                  </div>

                  <div className="px-4 h-[56px] border-t border-[var(--border-subtle)] bg-black/[0.015] dark:bg-white/[0.015] flex flex-wrap items-center justify-between gap-3">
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
                        className="w-8 h-8 rounded-full object-cover border border-[var(--border-subtle)] group-hover/author:border-[#c81e32] shrink-0 transition-colors"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1">
                          <strong className="text-[12.5px] font-bold text-[var(--text-primary)] group-hover/author:text-[#c81e32] truncate transition-colors">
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
                        <span className="block text-[10.5px] text-[var(--text-tertiary)] truncate">
                          {article.publishedAt} · {formatViewsCompact(article.viewsCount)}
                        </span>
                      </div>
                    </button>

                    <InsightInfoIconButton
                      onOpen={() => {
                        setInfoInitialTab("overview");
                        setInfoOpen(true);
                      }}
                    />
                  </div>
                </div>
              </div>
            )}
          </article>

          <InsightCollapsibleComments
            id="insight-engagement-hub"
            article={article}
            expanded={commentsExpanded}
            onToggle={() => setCommentsExpanded((v) => !v)}
            initialTab={engagementTab}
            onFeedbackToast={onShareFeedback}
            layoutPrefix="desktop-insight-eng"
          />
        </div>

        <aside className="xl:col-span-4 xl:sticky xl:top-[calc(var(--preview-bar-h)+10px)] space-y-3.5">
          <InsightSidebarPulse
            articleId={article.id}
            onOpenEngagement={jumpToEngagement}
            onFeedbackToast={onShareFeedback}
          />
        </aside>
      </div>

      {state.relatedVideos.length > 0 && (
        <section className="space-y-3.5 pt-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <Modern3DTabIcon name="relatedVideos" active size={23} className="shrink-0" />
              <h2 className="text-[18px] font-bold tracking-[-0.02em] text-[var(--text-primary)] truncate">
                Related Videos
              </h2>
            </div>
            <button
              type="button"
              onClick={onBack}
              className="text-[12px] font-bold text-[#c81e32] inline-flex items-center gap-1 cursor-pointer hover:underline bg-transparent border-0 p-0 shrink-0"
            >
              <span>All Insights</span>
              <Icon name="arrow" size={12} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
            {infiniteRelated.entries.map(({ renderKey, item: rel }) => {
              const relCat = getCategoryMeta(rel.category);
              const relShort = rel.videoFormat === "portrait";
              const relSaved = saved.has(rel.id);

              if (relShort) {
                return (
                  <m.article
                    key={renderKey}
                    initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18, ease: RV_EASE }}
                    onClick={() => onOpenInsight(rel.slug, true)}
                    className="group ios-card rounded-[8px] h-full min-h-[290px] flex flex-row items-stretch hover:border-[var(--accent-border)] hover:shadow-[var(--shadow-md)] overflow-hidden cursor-pointer transition-all duration-200"
                  >
                    <div className="relative w-[46%] shrink-0 bg-[#0c0f17] overflow-hidden">
                      <img
                        src={rel.videoPoster || rel.coverImage}
                        alt={rel.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                      />
                      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-black/60 via-black/5 to-black/10 group-hover:from-black/75 group-hover:via-black/35 group-hover:to-black/25 transition-colors duration-300 pointer-events-none" />
                      <span
                        style={{ backgroundColor: relCat.accentColor }}
                        className="absolute z-[2] top-0 left-0 h-5.5 px-2 rounded-br-[4px] text-[9.5px] font-bold text-white inline-flex items-center shadow-[0_2px_6px_rgba(15,23,42,0.2)]"
                      >
                        {relCat.label}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggle(rel.id);
                        }}
                        aria-label={relSaved ? "Remove bookmark" : "Bookmark"}
                        className={`absolute z-[2] top-2 right-2 w-7 h-7 rounded-full grid place-items-center backdrop-blur-sm border transition cursor-pointer rv-pressable ${
                          relSaved
                            ? "rv-save-fill border-white/60 text-white"
                            : "bg-black/45 border-white/25 text-white hover:bg-black/70"
                        }`}
                      >
                        <Icon name={relSaved ? "bookmarkFilled" : "bookmark"} size={13} />
                      </button>
                      <span className="absolute z-[2] inset-0 grid place-items-center pointer-events-none">
                        <span className="w-9 h-9 rounded-full bg-white/92 text-[#11131a] group-hover:bg-[#c81e32] group-hover:text-white group-hover:scale-105 border border-white/40 group-hover:border-transparent shadow-[0_4px_14px_rgba(0,0,0,0.24)] grid place-items-center transition-all duration-200">
                          <PlayArrowRoundedIcon sx={{ fontSize: 19 }} />
                        </span>
                      </span>
                      {rel.videoDuration && (
                        <span className="pointer-events-none absolute z-[2] bottom-2 right-2 px-1.5 py-0.5 rounded-[4px] bg-black/80 text-white text-[10px] font-bold tabular opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                          {rel.videoDuration}
                        </span>
                      )}
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="p-3.5 pb-3 flex-1 flex flex-col justify-between gap-2">
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                            <span className="text-[9.5px] font-bold uppercase tracking-[0.07em] text-[var(--text-tertiary)] truncate">
                              {rel.contentType}
                            </span>
                          </div>
                          <h3 className="text-[13.5px] font-bold tracking-[-0.015em] text-[var(--text-primary)] group-hover:text-[var(--accent)] line-clamp-2 leading-[1.3] transition-colors">
                            {rel.title}
                          </h3>
                          <p className="text-[11.5px] text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                            {truncateWords(rel.summary, 12)}
                          </p>
                        </div>

                        <div className="pt-2 flex items-baseline justify-between gap-1.5">
                          <strong className="text-[12px] font-bold text-[var(--accent)] tabular leading-none truncate">
                            {formatViewsCompact(rel.viewsCount)}
                          </strong>
                          <span className="text-[10px] font-semibold text-[var(--text-tertiary)] shrink-0 tabular">
                            {rel.readTime}
                          </span>
                        </div>
                      </div>

                      <div className="px-3 h-[46px] shrink-0 border-t border-[var(--border-subtle)] bg-black/[0.015] dark:bg-white/[0.015] flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenAuthor?.({
                              name: rel.authorName,
                              role: rel.authorRole,
                              avatar: rel.authorAvatar,
                            });
                          }}
                          className="group/author flex items-center gap-1.5 min-w-0 bg-transparent border-0 p-0 text-left cursor-pointer"
                        >
                          <img
                            src={rel.authorAvatar}
                            alt={rel.authorName}
                            className="w-6 h-6 rounded-full object-cover border border-[var(--border-subtle)] group-hover/author:border-[#c81e32] shrink-0"
                          />
                          <span className="text-[11.5px] font-semibold text-[var(--text-secondary)] group-hover/author:text-[#c81e32] truncate">
                            {rel.authorName}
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
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18, ease: RV_EASE }}
                  onClick={() => onOpenInsight(rel.slug, true)}
                  className="group ios-card rounded-[8px] h-full flex flex-col justify-between hover:border-[var(--accent-border)] hover:shadow-[var(--shadow-md)] overflow-hidden cursor-pointer transition-all duration-200"
                >
                  <div className="flex-1 flex flex-col">
                    <InsightMediaFrame
                      src={rel.videoPoster || rel.coverImage}
                      alt={rel.title}
                      isShort={false}
                      className="aspect-[16/10]"
                    >
                      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-black/55 via-black/5 to-black/10 group-hover:from-black/75 group-hover:via-black/35 group-hover:to-black/25 transition-colors duration-300 pointer-events-none" />
                      <span
                        style={{ backgroundColor: relCat.accentColor }}
                        className="absolute z-[2] top-0 left-0 h-5.5 px-2.5 rounded-br-[4px] text-[10px] font-bold text-white inline-flex items-center shadow-[0_2px_6px_rgba(15,23,42,0.2)]"
                      >
                        {relCat.label}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggle(rel.id);
                        }}
                        aria-label={relSaved ? "Remove bookmark" : "Bookmark"}
                        className={`absolute z-[2] top-2 right-2 w-7 h-7 rounded-full grid place-items-center backdrop-blur-sm border transition cursor-pointer rv-pressable ${
                          relSaved
                            ? "rv-save-fill border-white/60 text-white"
                            : "bg-black/45 border-white/25 text-white hover:bg-black/70"
                        }`}
                      >
                        <Icon name={relSaved ? "bookmarkFilled" : "bookmark"} size={13} />
                      </button>
                      <span className="absolute z-[2] inset-0 grid place-items-center pointer-events-none">
                        <span className="w-9 h-9 rounded-full bg-white/92 text-[#11131a] group-hover:bg-[#c81e32] group-hover:text-white group-hover:scale-105 border border-white/40 group-hover:border-transparent shadow-[0_4px_14px_rgba(0,0,0,0.24)] grid place-items-center transition-all duration-200">
                          <PlayArrowRoundedIcon sx={{ fontSize: 19 }} />
                        </span>
                      </span>
                      {rel.videoDuration && (
                        <span className="pointer-events-none absolute z-[2] bottom-2 right-2 px-1.5 py-0.5 rounded-[4px] bg-black/80 text-white text-[10px] font-bold tabular opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                          {rel.videoDuration}
                        </span>
                      )}
                    </InsightMediaFrame>

                    <div className="p-3.5 pb-3 flex-1 flex flex-col justify-center space-y-1">
                      <div className="flex items-center justify-between gap-2 text-[10px] font-bold">
                        <span className="inline-flex items-center gap-1.5 text-[var(--text-tertiary)] uppercase tracking-[0.06em] truncate">
                          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                          <span className="truncate">{rel.contentType}</span>
                        </span>
                        <span className="shrink-0 tabular text-[var(--text-tertiary)]">
                          {rel.readTime}
                        </span>
                      </div>
                      <h3 className="text-[14px] font-bold tracking-[-0.015em] text-[var(--text-primary)] group-hover:text-[var(--accent)] line-clamp-2 leading-[1.3] transition-colors">
                        {rel.title}
                      </h3>
                    </div>
                  </div>

                  <div className="px-3.5 h-[46px] shrink-0 border-t border-[var(--border-subtle)] bg-black/[0.015] dark:bg-white/[0.015] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenAuthor?.({
                          name: rel.authorName,
                          role: rel.authorRole,
                          avatar: rel.authorAvatar,
                        });
                      }}
                      className="group/author flex items-center gap-2 min-w-0 bg-transparent border-0 p-0 text-left cursor-pointer"
                    >
                      <img
                        src={rel.authorAvatar}
                        alt={rel.authorName}
                        className="w-6 h-6 rounded-full object-cover border border-[var(--border-subtle)] group-hover/author:border-[#c81e32] shrink-0"
                      />
                      <span className="text-[11.5px] font-semibold text-[var(--text-secondary)] group-hover/author:text-[#c81e32] truncate">
                        {rel.authorName}
                      </span>
                    </button>

                    <span className="h-7 px-2.5 rounded-full bg-[#c81e32]/[0.08] text-[#c81e32] border border-[#c81e32]/20 group-hover:bg-[#c81e32] group-hover:text-white group-hover:border-[#c81e32] text-[10.5px] font-bold inline-flex items-center gap-1 shrink-0 transition-all duration-200 tabular">
                      <span>{formatViewsCompact(rel.viewsCount)}</span>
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
          </div>

          {infiniteRelated.loadingMore && <DesktopCardGridSkeleton count={3} />}
          <div ref={infiniteRelated.sentinelRef} className="h-6 w-full" aria-hidden="true" />
        </section>
      )}

      <InsightInformationDialog
        open={infoOpen}
        onClose={() => setInfoOpen(false)}
        article={article}
        visualImages={state.visualImages}
        initialTab={infoInitialTab}
        onSelectImage={(photo) => state.setLightboxImage(photo)}
        onOpenAuthor={onOpenAuthor}
      />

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
