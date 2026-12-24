import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m } from "framer-motion";
import {
  Icon,
  MobileCardGridSkeleton,
  Modern3DTabIcon,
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

  const [activeTab, setActiveTab] = useState<InsightReadTabId>(initialTab ?? "overview");
  const [engagementTab, setEngagementTab] = useState<EngagementPanelTab>("comments");
  const [briefingNavOpen, setBriefingNavOpen] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);
  const [heroImage, setHeroImage] = useState<string>(article?.coverImage ?? "");
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const tabOverflow = useHorizontalTabOverflow(`${article?.id ?? ""}-${activeTab}`);
  const { updateOverflow } = tabOverflow;

  useEffect(() => {
    setHeroImage(article?.coverImage ?? "");
    setActiveTab(initialTab ?? "overview");
    setEngagementTab("comments");
    setBriefingNavOpen(false);
    setActiveSectionId(null);
    if (scrollToComments || initialTab === "engage") {
      window.setTimeout(() => {
        document
          .getElementById("mobile-insight-engagement-hub")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 120);
    }
  }, [article?.id, article?.coverImage, initialTab, scrollToComments]);

  useEffect(() => {
    const activeEl = tabRefs.current[activeTab];
    activeEl?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    updateOverflow();
    const timer = window.setTimeout(updateOverflow, 320);
    return () => window.clearTimeout(timer);
  }, [activeTab, updateOverflow]);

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
  const showTakeaways = activeTab === "overview" || activeTab === "takeaways";
  const showImages = activeTab === "overview" || activeTab === "images";
  const showRelated = activeTab === "overview" || activeTab === "related-videos";
  const showEngage = activeTab === "overview" || activeTab === "engage";

  const jumpToEngagement = (panel: EngagementPanelTab) => {
    setEngagementTab(panel);
    setActiveTab("engage");
    window.setTimeout(() => {
      document
        .getElementById("mobile-insight-engagement-hub")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  return (
    <section className="rv-page-mobile !px-2.5 !pt-1.5 space-y-2.5 pb-20">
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

      <article className="bg-white dark:bg-[var(--bg-elevated)] rounded-t-[8px] rounded-b-none border border-[var(--border-subtle)] shadow-[var(--shadow-sm)] overflow-hidden">
        {isShortVideo ? (
          <div className="relative w-full h-[64svh] min-h-[420px] max-h-[560px] bg-[#0c0f17] overflow-hidden flex items-center justify-center">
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
                    className="absolute z-[2] bottom-3 left-3 h-8 px-3.5 rounded-full bg-white text-[#11131a] text-[11px] font-bold inline-flex items-center gap-1.5 shadow-sm"
                  >
                    <Icon name="playTriangle" size={10} />
                    <span>{article.videoDuration || "Play"}</span>
                  </button>
                )}
              </>
            )}
            <span
              style={{ backgroundColor: catMeta.accentColor }}
              className="absolute z-[2] top-0 left-0 px-2.5 py-1 rounded-br-[4px] text-[9.5px] font-bold uppercase text-white"
            >
              Short
            </span>
          </div>
        ) : (
          <div className="relative h-[240px] sm:h-[290px] bg-[#0c0f17]">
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
                  src={heroImage || article.coverImage}
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/15 pointer-events-none" />

                <div className="absolute inset-x-3 bottom-2.5 flex items-center justify-between gap-2">
                  {article.videoSrc ? (
                    <button
                      type="button"
                      onClick={() => {
                        state.setAutoPlayVideo(true);
                        state.setMediaMode("video");
                      }}
                      className="h-7 px-3 rounded-full bg-white text-[#11131a] text-[10.5px] font-bold inline-flex items-center gap-1.5 shadow-sm"
                    >
                      <Icon name="playTriangle" size={10} />
                      <span>{article.videoDuration || "Play"}</span>
                    </button>
                  ) : (
                    <span />
                  )}

                  <div className="flex items-center gap-1">
                    {previewThumbs.map((thumb, idx) => {
                      const active = (heroImage || article.coverImage) === thumb;
                      return (
                        <button
                          key={thumb}
                          type="button"
                          onClick={() => setHeroImage(thumb)}
                          aria-label={`Preview photo ${idx + 1}`}
                          className={`w-9 h-6 rounded-[4px] overflow-hidden p-0 transition ${
                            active ? "ring-2 ring-white opacity-100" : "opacity-75"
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
        )}

        <div className="p-3 space-y-2 border-t border-[var(--border-subtle)]">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <span
                  style={{ backgroundColor: catMeta.accentColor }}
                  className="h-5 px-2 rounded-[4px] text-[9.5px] font-bold uppercase tracking-wider text-white inline-flex items-center shrink-0"
                >
                  {catMeta.label}
                </span>
                <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#c81e32] dark:text-[#ff7a85] truncate">
                  {isShortVideo
                    ? `${article.contentType} · ${article.videoDuration || "Short"}`
                    : article.contentType}
                </span>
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

            <h1 className="text-[17.5px] font-bold tracking-[-0.02em] text-[var(--text-primary)] leading-snug line-clamp-2">
              {article.title}
            </h1>
            <p className="text-[12px] text-[var(--text-secondary)] leading-relaxed">
              {truncateWords(article.summary || article.subtitle, 18)}
            </p>
          </div>

          <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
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
                className="w-7 h-7 rounded-full object-cover border border-[var(--border-subtle)] shrink-0"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-1">
                  <strong className="text-[11.5px] font-bold text-[var(--text-primary)] group-hover/author:text-[#c81e32] truncate">
                    {article.authorName}
                  </strong>
                  {article.authorVerified && (
                    <Icon name="verified" size={12} className="text-[#0d7a3e] dark:text-[#34d399]" />
                  )}
                </div>
                <span className="block text-[10px] text-[var(--text-tertiary)] truncate">
                  {article.publishedAt} · {article.readTime} · {formatViewsCompact(article.viewsCount)}
                </span>
              </div>
            </button>

            <span className="px-2 py-0.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[10px] font-bold text-[var(--text-secondary)] shrink-0">
              {article.difficulty}
            </span>
          </div>
        </div>
      </article>

      <div className="!mt-0 rv-project-sticky-tabs-mobile w-full">
        <div className="rv-liquid-dock rounded-t-none rounded-b-[8px] !border-t-0 px-1.5 pt-1 pb-1.5 flex items-center gap-1 w-full">
          {tabOverflow.canScrollLeft && (
            <button
              type="button"
              onClick={() => tabOverflow.scrollBy("left")}
              aria-label="Scroll tabs left"
              className="w-6 h-6 rounded-full inline-flex items-center justify-center shrink-0 bg-[var(--bg-surface)] border border-[var(--border-strong)] text-[var(--text-primary)]"
            >
              <Icon name="chevron" size={13} className="rotate-180" />
            </button>
          )}
          <div
            ref={tabOverflow.scrollerRef}
            className="flex items-center gap-0.5 flex-1 min-w-0 overflow-x-auto no-scrollbar"
            role="tablist"
            aria-label="Insight sections"
          >
            {READ_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[tab.id] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative isolate h-7 px-2.5 rounded-full text-[11px] inline-flex items-center gap-1 shrink-0 whitespace-nowrap bg-transparent border-0 ${
                    active ? "text-white font-bold" : "text-[var(--text-secondary)] font-medium"
                  }`}
                >
                  {active && (
                    <m.span
                      layoutId="mobile-insight-read-tab-pill"
                      transition={RV_SPRING}
                      className="absolute inset-0 z-0 rounded-full bg-[#c81e32] shadow-[0_3px_10px_rgba(200,30,50,0.28)]"
                    />
                  )}
                  <Modern3DTabIcon
                    name={tab.icon}
                    active={active}
                    size={14}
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
              className="w-6 h-6 rounded-full inline-flex items-center justify-center shrink-0 bg-[var(--bg-surface)] border border-[var(--border-strong)] text-[var(--text-primary)]"
            >
              <Icon name="chevron" size={13} />
            </button>
          )}
        </div>
      </div>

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
            className="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left bg-transparent border-0"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-5.5 h-5.5 rounded-[4px] bg-[#c81e32]/12 text-[#c81e32] text-[10.5px] font-bold tabular grid place-items-center shrink-0">
                {article.sections.length}
              </span>
              <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--text-primary)] truncate">
                In This Briefing
              </span>
            </div>
            <Icon
              name="expand"
              size={16}
              className={`text-[var(--text-tertiary)] shrink-0 transition-transform duration-200 ${
                briefingNavOpen ? "rotate-180 text-[#c81e32]" : ""
              }`}
            />
          </button>

          <AnimatePresence initial={false}>
            {briefingNavOpen && (
              <m.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="overflow-hidden border-t border-[var(--border-subtle)]"
              >
                <nav className="px-3.5 py-2">
                  <div className="border-l-2 border-[var(--border-subtle)] pl-2.5 space-y-1">
                    {article.sections.map((sec, idx) => {
                      const isCurrent = activeSectionId === sec.id;
                      return (
                        <button
                          key={sec.id}
                          type="button"
                          onClick={() => {
                            setActiveSectionId(sec.id);
                            setActiveTab("overview");
                            window.setTimeout(() => state.scrollToSection(sec.id), 40);
                          }}
                          className="w-full py-1 text-left flex items-start gap-2 bg-transparent border-0"
                        >
                          <span
                            className={`text-[10px] font-bold tabular mt-0.5 shrink-0 ${
                              isCurrent ? "text-[#c81e32]" : "text-[var(--text-tertiary)]"
                            }`}
                          >
                            0{idx + 1}
                          </span>
                          <span
                            className={`text-[11.5px] leading-snug ${
                              isCurrent
                                ? "font-bold text-[#c81e32]"
                                : "font-medium text-[var(--text-secondary)]"
                            }`}
                          >
                            {sec.heading}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </nav>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      )}

      <div className="space-y-3">
        {showTakeaways && article.keyTakeaways.filter(Boolean).length > 0 && (
          <section className="bg-white dark:bg-[var(--bg-elevated)] rounded-[8px] border border-[var(--border-subtle)] p-3.5 shadow-[var(--shadow-xs)] space-y-2">
            <h2 className="text-[14px] font-bold text-[var(--text-primary)]">Key Takeaways</h2>
            <ul className="space-y-1.5">
              {article.keyTakeaways.filter(Boolean).map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-[12.5px] text-[var(--text-primary)] leading-relaxed"
                >
                  <span className="w-4.5 h-4.5 rounded-full bg-[#c81e32] text-white text-[9.5px] font-bold grid place-items-center shrink-0 mt-0.5 tabular">
                    {idx + 1}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {showBriefing && article.sections.length > 0 && (
          <section className="bg-white dark:bg-[var(--bg-elevated)] rounded-[8px] border border-[var(--border-subtle)] p-3.5 shadow-[var(--shadow-xs)] space-y-3.5">
            {article.sections.map((section) => (
              <div
                key={section.id}
                id={`insight-sec-${section.id}`}
                className="scroll-mt-20 space-y-1.5"
              >
                <h2 className="text-[16px] font-bold text-[var(--text-primary)] leading-snug">
                  {section.heading}
                </h2>
                {section.paragraphs.filter(Boolean).map((para, pIdx) => (
                  <p key={pIdx} className="text-[13px] text-[var(--text-secondary)] leading-[1.66]">
                    {para}
                  </p>
                ))}
                {section.stat && section.stat.value && (
                  <div className="p-2.5 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] flex items-center gap-2.5">
                    <span className="px-2.5 py-1 rounded-[4px] bg-[var(--accent-soft)] text-[14.5px] font-bold text-[#c81e32] tabular shrink-0">
                      {section.stat.value}
                    </span>
                    <span className="text-[12px] font-medium text-[var(--text-primary)]">
                      {section.stat.label}
                    </span>
                  </div>
                )}
                {section.pullQuote && (
                  <blockquote className="border-l-2 border-[#c81e32] pl-3 py-0.5">
                    <p className="text-[13.5px] font-bold text-[var(--text-primary)] leading-snug">
                      “{section.pullQuote}”
                    </p>
                  </blockquote>
                )}
              </div>
            ))}
          </section>
        )}

        {showEngage && (
          <div id="mobile-insight-engagement-hub" className="scroll-mt-20">
            <InsightEngagementHub
              articleId={article.id}
              articleTitle={article.title}
              authorName={article.authorName}
              authorRole={article.authorRole}
              authorAvatar={article.authorAvatar}
              onFeedbackToast={onShareFeedback}
              initialTab={engagementTab}
              compact
              layoutPrefix="mobile-insight-eng"
            />
          </div>
        )}

        {showImages && state.visualImages.length > 0 && (
          <section className="bg-white dark:bg-[var(--bg-elevated)] rounded-[8px] border border-[var(--border-subtle)] p-3.5 shadow-[var(--shadow-xs)] space-y-2.5">
            <h2 className="text-[14px] font-bold text-[var(--text-primary)]">Related Images</h2>
            <div className="grid grid-cols-2 gap-2.5">
              {state.visualImages.map((photo, idx) => (
                <button
                  key={`${photo.url}-${idx}`}
                  type="button"
                  onClick={() => state.setLightboxImage(photo)}
                  className="text-left rounded-[8px] overflow-hidden border border-[var(--border-subtle)] bg-[#f8fafc] dark:bg-white/[0.04]"
                >
                  <img
                    src={photo.url}
                    alt={photo.caption}
                    loading="lazy"
                    className="w-full aspect-[16/10] object-cover"
                  />
                  <p className="p-2 text-[10.5px] text-[var(--text-secondary)] line-clamp-2 leading-snug">
                    {photo.caption}
                  </p>
                </button>
              ))}
            </div>
          </section>
        )}

        {showRelated && state.relatedVideos.length > 0 && (
          <section className="space-y-2.5">
            <h2 className="text-[15px] font-bold text-[var(--text-primary)]">Related Videos</h2>
            <div className="space-y-2">
              {infiniteRelated.entries.map(({ renderKey, item: rel }) => {
                const relCat = getCategoryMeta(rel.category);
                const relShort = rel.videoFormat === "portrait";
                return (
                  <article
                    key={renderKey}
                    onClick={() => onOpenInsight(rel.slug, true)}
                    className="rounded-[8px] bg-white dark:bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-2.5 flex items-center gap-2.5 shadow-[var(--shadow-xs)]"
                  >
                    <InsightMediaFrame
                      src={rel.videoPoster || rel.coverImage}
                      alt={rel.title}
                      isShort={relShort}
                      compact
                      className="w-[104px] h-[62px] rounded-[4px] shrink-0 border border-[var(--border-subtle)]"
                    >
                      {rel.videoSrc && (
                        <span className="absolute z-[2] bottom-1 left-1 px-1.5 py-0.5 rounded-[2px] bg-black/80 text-white text-[8.5px] font-bold inline-flex items-center gap-0.5 tabular">
                          <Icon name="playTriangle" size={7} />
                          {rel.videoDuration || "Play"}
                        </span>
                      )}
                    </InsightMediaFrame>

                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span
                          style={{ color: relCat.accentColor }}
                          className="text-[9.5px] font-bold uppercase tracking-wider truncate"
                        >
                          {relCat.label}
                        </span>
                        {relShort ? (
                          <span className="px-1 py-0.5 rounded-[2px] bg-[#c81e32]/12 text-[#c81e32] text-[8px] font-bold uppercase leading-none shrink-0">
                            Short
                          </span>
                        ) : (
                          <span className="text-[9.5px] text-[var(--text-tertiary)] shrink-0">
                            · {rel.readTime}
                          </span>
                        )}
                      </div>
                      <h3 className="text-[13px] font-bold text-[var(--text-primary)] line-clamp-2 leading-snug">
                        {rel.title}
                      </h3>
                    </div>
                  </article>
                );
              })}
            </div>

            {infiniteRelated.loadingMore && <MobileCardGridSkeleton count={2} />}
            <div ref={infiniteRelated.sentinelRef} className="h-6 w-full" aria-hidden="true" />
          </section>
        )}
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
