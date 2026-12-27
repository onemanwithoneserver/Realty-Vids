import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m } from "framer-motion";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import {
  Icon,
  MobileCardGridSkeleton,
  Modern3DTabIcon,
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

export function MobileInsightDetail({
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
          .getElementById("mobile-insight-engagement-hub")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 120);
    }
  }, [article?.id, initialTab, scrollToComments]);

  const infiniteRelated = useInfiniteFeedItems(
    state.relatedVideos,
    article?.id ?? "none",
    4,
    4,
  );

  if (!article) {
    return (
      <section className="rv-page-mobile !px-3 !pt-2">
        <div className="rounded-[8px] bg-white dark:bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-6 text-center space-y-2.5">
          <p className="text-[14px] font-bold text-[var(--text-primary)]">Article not found</p>
          <button
            type="button"
            onClick={onBack}
            className="h-8.5 px-4 rounded-full bg-[#c81e32] text-white text-[12px] font-bold"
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
        .getElementById("mobile-insight-engagement-hub")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  return (
    <section className="rv-page-mobile !px-2.5 !pt-2 flex flex-col gap-3.5 pb-20">
      <header className="flex items-center">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to Insights"
          className="w-8 h-8 rounded-full bg-white dark:bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)] grid place-items-center shrink-0"
        >
          <Icon name="back" size={13} />
        </button>
      </header>

      <article className="bg-white dark:bg-[var(--bg-elevated)] rounded-[8px] border border-[var(--border-subtle)] shadow-[var(--shadow-sm)] overflow-hidden">
        {isShortVideo ? (
          <div className="relative w-full h-[330px] bg-[#0c0f17] overflow-hidden flex items-center justify-center">
            <img
              src={article.coverImage}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover scale-110 blur-[12px] opacity-55 pointer-events-none"
            />
            <div className="absolute inset-0 bg-black/35 pointer-events-none" />
            <div className="relative z-[1] w-full h-full flex items-center justify-center py-2.5">
              <div className="relative h-full aspect-[9/16] rounded-[4px] overflow-hidden ring-1 ring-white/30 shadow-[0_6px_18px_rgba(0,0,0,0.45)] bg-black">
                {state.mediaMode === "video" && article.videoSrc ? (
                  <video
                    ref={state.videoRef}
                    src={article.videoSrc}
                    poster={article.videoPoster || article.coverImage}
                    autoPlay={state.autoPlayVideo}
                    controls
                    playsInline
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
                        aria-label={`Play ${article.title}`}
                        className="absolute z-[2] inset-0 grid place-items-center bg-transparent border-0"
                      >
                        <span className="w-10 h-10 rounded-full bg-white/92 text-[#11131a] grid place-items-center shadow-[0_4px_14px_rgba(0,0,0,0.24)]">
                          <PlayArrowRoundedIcon sx={{ fontSize: 22 }} />
                        </span>
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>
            <span
              style={{ backgroundColor: catMeta.accentColor }}
              className="absolute z-[2] top-0 right-0 px-2.5 py-1 rounded-bl-[4px] text-[9.5px] font-bold uppercase text-white pointer-events-none"
            >
              {catMeta.label}
            </span>
          </div>
        ) : (
          <div className="relative h-[230px] sm:h-[280px] bg-[#0c0f17]">
            {state.mediaMode === "video" && article.videoSrc ? (
              <video
                ref={state.videoRef}
                src={article.videoSrc}
                poster={article.videoPoster || article.coverImage}
                autoPlay={state.autoPlayVideo}
                controls
                playsInline
                className="w-full h-full object-contain bg-black"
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
                    aria-label={`Play ${article.title}`}
                    className="absolute inset-0 grid place-items-center bg-transparent border-0"
                  >
                    <span className="w-10 h-10 rounded-full bg-white/92 text-[#11131a] grid place-items-center shadow-[0_4px_14px_rgba(0,0,0,0.24)]">
                      <PlayArrowRoundedIcon sx={{ fontSize: 22 }} />
                    </span>
                  </button>
                )}
              </>
            )}
            <span
              style={{ backgroundColor: catMeta.accentColor }}
              className="absolute top-0 right-0 z-10 px-2.5 py-1 rounded-bl-[4px] text-[9.5px] font-bold uppercase text-white pointer-events-none"
            >
              {catMeta.label}
            </span>
          </div>
        )}

        <div className="border-t border-[var(--border-subtle)]">
          <div className="p-3.5 pb-3">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0 space-y-0.5">
                <span className="inline-flex items-center gap-1.5 text-[9.5px] font-bold uppercase tracking-[0.06em] text-[#c81e32] dark:text-[#ff7a85] truncate">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c81e32] shrink-0" />
                  <span className="truncate">
                    {article.contentType} · {article.readTime}
                  </span>
                </span>
                <h1 className="text-[17px] font-bold tracking-[-0.02em] text-[var(--text-primary)] leading-snug">
                  {article.title}
                </h1>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => toggle(article.id)}
                  aria-label={isSaved ? "Remove saved insight" : "Save insight"}
                  className={`w-8 h-8 rounded-full grid place-items-center transition ${
                    isSaved
                      ? "rv-save-fill text-white shadow-[var(--save-glow)]"
                      : "bg-[#f1f5f9] dark:bg-white/[0.08] text-[var(--text-primary)]"
                  }`}
                >
                  <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={14} />
                </button>
                <button
                  type="button"
                  onClick={handleShare}
                  aria-label="Share insight"
                  className="w-8 h-8 rounded-full bg-[#f1f5f9] dark:bg-white/[0.08] text-[var(--text-primary)] grid place-items-center"
                >
                  <Icon name="share" size={14} />
                </button>
              </div>
            </div>
          </div>

          <div className="px-3.5 h-[52px] border-t border-[var(--border-subtle)] bg-black/[0.015] dark:bg-white/[0.015] flex items-center justify-between gap-2">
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
              className="group/author flex items-center gap-2 min-w-0 bg-transparent border-0 p-1 -m-1 rounded-[4px] active:bg-[#f4f6f9] dark:active:bg-white/[0.06] text-left transition"
            >
              <img
                src={article.authorAvatar}
                alt={article.authorName}
                className="w-7.5 h-7.5 rounded-full object-cover border border-[var(--border-subtle)] shrink-0"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-1">
                  <strong className="text-[12px] font-bold text-[var(--text-primary)] group-hover/author:text-[#c81e32] truncate">
                    {article.authorName}
                  </strong>
                  {article.authorVerified && (
                    <Icon name="verified" size={12} className="text-[#0d7a3e] dark:text-[#34d399]" />
                  )}
                </div>
                <span className="block text-[10px] text-[var(--text-tertiary)] truncate">
                  {article.publishedAt} · {formatViewsCompact(article.viewsCount)}
                </span>
              </div>
            </button>

            <InsightInfoIconButton
              compact
              onOpen={() => {
                setInfoInitialTab("overview");
                setInfoOpen(true);
              }}
            />
          </div>
        </div>
      </article>

      <InsightSidebarPulse
        articleId={article.id}
        onOpenEngagement={jumpToEngagement}
        onFeedbackToast={onShareFeedback}
      />

      <InsightCollapsibleComments
        id="mobile-insight-engagement-hub"
        article={article}
        expanded={commentsExpanded}
        onToggle={() => setCommentsExpanded((v) => !v)}
        initialTab={engagementTab}
        onFeedbackToast={onShareFeedback}
        compact
        layoutPrefix="mobile-insight-eng"
      />

      {state.relatedVideos.length > 0 && (
        <section className="space-y-3 pt-1">
          <div className="flex items-center gap-2">
            <Modern3DTabIcon name="relatedVideos" active size={20} className="shrink-0" />
            <h2 className="text-[16px] font-bold tracking-[-0.02em] text-[var(--text-primary)] truncate">
              Related Videos
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {infiniteRelated.entries.map(({ renderKey, item: rel }) => {
              const relCat = getCategoryMeta(rel.category);
              const relShort = rel.videoFormat === "portrait";
              const relSaved = saved.has(rel.id);

              if (relShort) {
                return (
                  <article
                    key={renderKey}
                    onClick={() => onOpenInsight(rel.slug, true)}
                    className="group ios-card rounded-[8px] overflow-hidden flex flex-row items-stretch h-full min-h-[252px]"
                  >
                    <div className="relative w-[45%] min-w-[138px] max-w-[162px] shrink-0 bg-[#0c0f17] overflow-hidden">
                      <img
                        src={rel.videoPoster || rel.coverImage}
                        alt={rel.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-black/60 via-black/10 to-black/15 pointer-events-none" />
                      <span
                        style={{ backgroundColor: relCat.accentColor }}
                        className="absolute z-[2] top-0 left-0 h-5 px-2 rounded-br-[4px] text-[9px] font-bold text-white inline-flex items-center"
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
                        className={`absolute z-[2] top-2 right-2 w-7 h-7 rounded-full grid place-items-center backdrop-blur-md border ${
                          relSaved
                            ? "rv-save-fill border-white/60 text-white"
                            : "bg-black/45 border-white/25 text-white"
                        }`}
                      >
                        <Icon name={relSaved ? "bookmarkFilled" : "bookmark"} size={12} />
                      </button>
                      <span className="absolute z-[2] inset-0 grid place-items-center pointer-events-none">
                        <span className="w-8 h-8 rounded-full bg-white/92 text-[#11131a] group-hover:bg-[#c81e32] group-hover:text-white border border-white/40 group-hover:border-transparent shadow-[0_4px_12px_rgba(0,0,0,0.22)] grid place-items-center transition-all duration-200">
                          <PlayArrowRoundedIcon sx={{ fontSize: 17 }} />
                        </span>
                      </span>
                      {rel.videoDuration && (
                        <span className="pointer-events-none absolute z-[2] bottom-2 right-2 px-1.5 py-0.5 rounded-[4px] bg-black/75 text-white text-[9.5px] font-bold tabular">
                          {rel.videoDuration}
                        </span>
                      )}
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="p-3 pb-2.5 flex-1 flex flex-col justify-between gap-1.5">
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                            <span className="text-[9px] font-bold uppercase tracking-[0.07em] text-[var(--text-tertiary)] truncate">
                              {rel.contentType}
                            </span>
                          </div>
                          <h3 className="text-[13px] font-bold text-[var(--text-primary)] line-clamp-2 leading-[1.3]">
                            {rel.title}
                          </h3>
                          <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                            {truncateWords(rel.summary, 11)}
                          </p>
                        </div>

                        <div className="pt-1.5 flex items-baseline justify-between gap-1.5">
                          <strong className="text-[11.5px] font-bold text-[var(--accent)] tabular leading-none truncate">
                            {formatViewsCompact(rel.viewsCount)}
                          </strong>
                          <span className="text-[9.5px] font-semibold text-[var(--text-tertiary)] shrink-0 tabular">
                            {rel.readTime}
                          </span>
                        </div>
                      </div>

                      <div className="px-2.5 h-[44px] shrink-0 border-t border-[var(--border-subtle)] bg-black/[0.015] dark:bg-white/[0.015] flex items-center justify-between gap-2">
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
                          className="flex items-center gap-1.5 min-w-0 bg-transparent border-0 p-0 text-left"
                        >
                          <img
                            src={rel.authorAvatar}
                            alt={rel.authorName}
                            className="w-5.5 h-5.5 rounded-full object-cover border border-[var(--border-subtle)] shrink-0"
                          />
                          <span className="text-[11px] font-semibold text-[var(--text-secondary)] truncate">
                            {rel.authorName}
                          </span>
                        </button>

                        <span className="w-7 h-7 rounded-full bg-[#c81e32]/[0.09] text-[#c81e32] border border-[#c81e32]/25 grid place-items-center shrink-0">
                          <Icon name="arrow" size={12} />
                        </span>
                      </div>
                    </div>
                  </article>
                );
              }

              return (
                <article
                  key={renderKey}
                  onClick={() => onOpenInsight(rel.slug, true)}
                  className="group ios-card rounded-[8px] overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <InsightMediaFrame
                      src={rel.videoPoster || rel.coverImage}
                      alt={rel.title}
                      isShort={false}
                      compact
                      className="aspect-[16/10]"
                    >
                      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-black/55 via-black/10 to-black/15 pointer-events-none" />
                      <span
                        style={{ backgroundColor: relCat.accentColor }}
                        className="absolute z-[2] top-0 left-0 h-5 px-2 rounded-br-[4px] text-[9px] font-bold text-white inline-flex items-center"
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
                        className={`absolute z-[2] top-2 right-2 w-7 h-7 rounded-full grid place-items-center backdrop-blur-md border ${
                          relSaved
                            ? "rv-save-fill border-white/60 text-white"
                            : "bg-black/45 border-white/25 text-white"
                        }`}
                      >
                        <Icon name={relSaved ? "bookmarkFilled" : "bookmark"} size={12} />
                      </button>
                      <span className="absolute z-[2] inset-0 grid place-items-center pointer-events-none">
                        <span className="w-8 h-8 rounded-full bg-white/92 text-[#11131a] group-hover:bg-[#c81e32] group-hover:text-white border border-white/40 group-hover:border-transparent shadow-[0_4px_12px_rgba(0,0,0,0.22)] grid place-items-center transition-all duration-200">
                          <PlayArrowRoundedIcon sx={{ fontSize: 17 }} />
                        </span>
                      </span>
                      {rel.videoDuration && (
                        <span className="pointer-events-none absolute z-[2] bottom-2 right-2 px-1.5 py-0.5 rounded-[4px] bg-black/75 text-white text-[9.5px] font-bold tabular">
                          {rel.videoDuration}
                        </span>
                      )}
                    </InsightMediaFrame>

                    <div className="p-3 pb-2.5 space-y-1">
                      <div className="flex items-center justify-between gap-2 text-[9.5px] font-bold">
                        <span className="inline-flex items-center gap-1.5 text-[var(--text-tertiary)] uppercase tracking-[0.06em] truncate">
                          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                          <span className="truncate">{rel.contentType}</span>
                        </span>
                        <span className="shrink-0 tabular text-[var(--text-tertiary)]">
                          {rel.readTime}
                        </span>
                      </div>
                      <h3 className="text-[13.5px] font-bold text-[var(--text-primary)] line-clamp-2 leading-[1.3]">
                        {rel.title}
                      </h3>
                    </div>
                  </div>

                  <div className="px-3 h-[44px] shrink-0 border-t border-[var(--border-subtle)] bg-black/[0.015] dark:bg-white/[0.015] flex items-center justify-between gap-2">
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
                      className="flex items-center gap-1.5 min-w-0 bg-transparent border-0 p-0 text-left"
                    >
                      <img
                        src={rel.authorAvatar}
                        alt={rel.authorName}
                        className="w-5.5 h-5.5 rounded-full object-cover border border-[var(--border-subtle)] shrink-0"
                      />
                      <span className="text-[11px] font-semibold text-[var(--text-secondary)] truncate">
                        {rel.authorName}
                      </span>
                    </button>

                    <span className="h-7 px-2.5 rounded-full bg-[#c81e32]/[0.09] text-[#c81e32] border border-[#c81e32]/25 text-[10px] font-bold inline-flex items-center gap-1 shrink-0 tabular">
                      <span>{formatViewsCompact(rel.viewsCount)}</span>
                      <Icon name="arrow" size={10} />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>

          {infiniteRelated.loadingMore && <MobileCardGridSkeleton count={2} />}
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
        compact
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
                className="fixed inset-0 z-[260] bg-black/85 backdrop-blur-md flex items-center justify-center p-3"
                role="dialog"
                aria-modal="true"
                aria-label="Image preview"
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-[460px] rounded-[8px] overflow-hidden bg-[#11131a] border border-white/15"
                >
                  <button
                    type="button"
                    onClick={() => state.setLightboxImage(null)}
                    aria-label="Close image preview"
                    className="absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-black/75 text-white grid place-items-center"
                  >
                    <Icon name="close" size={14} />
                  </button>
                  <img
                    src={state.lightboxImage.url}
                    alt={state.lightboxImage.caption}
                    className="w-full max-h-[70vh] object-contain bg-black"
                  />
                  {state.lightboxImage.caption && (
                    <p className="px-3 py-2.5 text-[11.5px] text-white/85 border-t border-white/10">
                      {state.lightboxImage.caption}
                    </p>
                  )}
                </div>
              </m.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
