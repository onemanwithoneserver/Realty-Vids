import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import {
  Icon,
  Modern3DTabIcon,
  RV_EASE,
  RV_SPRING,
  useHorizontalScrollArrows,
  type Tab3DIconId,
} from "../../../components/common";
import { useInsightsEngagementStore } from "../../../lib/insights-engagement-store";
import type { InsightArticle, InsightGalleryItem } from "../../../lib/insights-store";
import { formatViewsCompact, getCategoryMeta, type InsightAuthorRef } from "../data";
import { InsightEngagementHub, type EngagementPanelTab } from "../engagement";

export function InsightInfoIconButton({
  onOpen,
  compact = false,
}: {
  onOpen: () => void;
  compact?: boolean;
}) {
  return (
    <div className="relative group/info shrink-0">
      <button
        type="button"
        onClick={onOpen}
        title="Insight Information"
        aria-label="Insight Information"
        className={`${
          compact ? "w-8.5 h-8.5" : "w-9 h-9"
        } rounded-full bg-transparent hover:bg-[#eff6ff] dark:hover:bg-[#2563eb]/15 border-0 grid place-items-center cursor-pointer transition rv-pressable`}
      >
        <Modern3DTabIcon name="projectInfo" active size={compact ? 21 : 23} />
      </button>
      <span className="pointer-events-none absolute bottom-full right-0 mb-1.5 px-2.5 py-1 rounded-[4px] bg-[#11131a] text-white text-[10.5px] font-bold whitespace-nowrap opacity-0 group-hover/info:opacity-100 transition-opacity shadow-md">
        Insight Info
      </span>
    </div>
  );
}

type InsightInfoTabId = "overview" | "takeaways" | "images" | "details";

interface InsightDialogTab {
  id: InsightInfoTabId;
  label: string;
  icon: Tab3DIconId;
}

export function InsightInformationDialog({
  open,
  onClose,
  article,
  visualImages,
  onSelectImage,
  onOpenAuthor,
  initialTab = "overview",
  compact = false,
}: {
  open: boolean;
  onClose: () => void;
  article: InsightArticle;
  visualImages: readonly InsightGalleryItem[];
  onSelectImage: (photo: { url: string; caption: string }) => void;
  onOpenAuthor?: (author: InsightAuthorRef) => void;
  initialTab?: InsightInfoTabId;
  compact?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const contentScrollRef = useRef<HTMLDivElement | null>(null);
  const topTabRail = useHorizontalScrollArrows(0.55, 140, open ? article.id : null);

  const takeaways = useMemo(
    () => article.keyTakeaways.filter(Boolean),
    [article.keyTakeaways],
  );

  const tabs = useMemo<InsightDialogTab[]>(() => {
    const list: InsightDialogTab[] = [
      { id: "overview", label: "Overview", icon: "industryUpdates" },
    ];
    if (takeaways.length > 0) {
      list.push({ id: "takeaways", label: "Key Takeaways", icon: "expertAdvice" });
    }
    if (visualImages.length > 0) {
      list.push({ id: "images", label: "Images", icon: "localityInsights" });
    }
    list.push({ id: "details", label: "Author & Details", icon: "expertTalks" });
    return list;
  }, [takeaways.length, visualImages.length]);

  const [activeTab, setActiveTab] = useState<InsightInfoTabId>(initialTab);

  useEffect(() => {
    if (!open) return;
    if (tabs.some((t) => t.id === initialTab)) {
      setActiveTab(initialTab);
    } else {
      setActiveTab(tabs[0]?.id ?? "overview");
    }
  }, [initialTab, open, tabs]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose, open]);

  useEffect(() => {
    if (!open) return;
    contentScrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    const rail = topTabRail.railRef.current;
    if (rail) {
      const selected = rail.querySelector<HTMLElement>('[aria-selected="true"]');
      if (selected) topTabRail.centerElement(selected);
    }
  }, [activeTab, open, topTabRail]);

  const scrollToBriefingSection = (secId: string) => {
    const el = document.getElementById(`insight-dialog-sec-${secId}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (typeof document === "undefined") return null;

  const catMeta = getCategoryMeta(article.category);

  return createPortal(
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${article.title} information`}
          className="fixed inset-0 z-[150] flex items-end sm:items-center justify-center sm:p-4 lg:p-6"
        >
          <m.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/50 backdrop-blur-md"
          />

          <m.div
            initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.24, ease: RV_EASE }}
            onClick={(e) => e.stopPropagation()}
            className={`relative z-10 w-full ${
              compact
                ? "max-w-[430px] h-auto max-h-[88dvh] rounded-t-[8px] rounded-b-none"
                : "max-w-[960px] h-auto max-h-[86vh] sm:rounded-[8px]"
            } bg-white/98 dark:bg-[#141724]/98 backdrop-blur-xl border border-[var(--border-subtle)] shadow-[0_28px_72px_rgba(15,23,42,0.32)] dark:shadow-[0_32px_80px_rgba(0,0,0,0.68)] flex flex-col overflow-hidden`}
          >
            <header className="px-5 sm:px-6 py-4 flex items-start justify-between gap-3 shrink-0">
              <h2 className="text-[16px] sm:text-[18px] font-bold tracking-[-0.02em] text-[var(--text-primary)] leading-snug">
                {article.title}
              </h2>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close insight information"
                className="w-8.5 h-8.5 rounded-full hover:bg-[#f1f5f9] dark:hover:bg-white/[0.1] text-[var(--text-secondary)] hover:text-[var(--text-primary)] grid place-items-center border-0 bg-transparent cursor-pointer transition shrink-0"
              >
                <Icon name="close" size={16} />
              </button>
            </header>

            <div className="px-4 sm:px-6 pb-3 border-b border-[var(--border-subtle)] flex items-center gap-2 shrink-0">
              {topTabRail.canScrollLeft && (
                <button
                  type="button"
                  onClick={() => topTabRail.scrollByStep(-1)}
                  aria-label="Scroll sections left"
                  className="w-7 h-7 rounded-full bg-white dark:bg-[#1b2030] border border-[var(--border-subtle)] hover:border-[#c81e32]/50 text-[var(--text-primary)] hover:text-[#c81e32] grid place-items-center shrink-0 cursor-pointer transition"
                >
                  <ChevronLeftRoundedIcon sx={{ fontSize: 16 }} />
                </button>
              )}

              <div
                ref={topTabRail.railRef}
                role="tablist"
                aria-label="Insight information sections"
                className="w-fit max-w-full min-w-0 inline-flex items-center gap-1 p-1 rounded-full bg-[#f1f5f9]/85 dark:bg-white/[0.05] border border-[var(--border-subtle)] overflow-x-auto no-scrollbar scroll-smooth"
              >
                {tabs.map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative isolate h-8 px-3 rounded-full inline-flex items-center gap-1.5 text-[11.5px] whitespace-nowrap shrink-0 border-0 bg-transparent cursor-pointer transition-colors ${
                        active
                          ? "text-[#c81e32] dark:text-[#ff7a85] font-bold"
                          : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-medium"
                      }`}
                    >
                      {active && (
                        <m.span
                          layoutId={compact ? "mobile-insight-info-tab" : "desktop-insight-info-tab"}
                          transition={RV_SPRING}
                          className="absolute inset-0 z-0 rounded-full bg-white dark:bg-[#1b2133] border border-[var(--accent-border)] shadow-[0_2px_10px_rgba(200,30,50,0.1)]"
                        />
                      )}
                      <Modern3DTabIcon
                        name={tab.icon}
                        active={active}
                        size={15}
                        className="relative z-10 shrink-0"
                      />
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {topTabRail.canScrollRight && (
                <button
                  type="button"
                  onClick={() => topTabRail.scrollByStep(1)}
                  aria-label="Scroll sections right"
                  className="w-7 h-7 rounded-full bg-white dark:bg-[#1b2030] border border-[var(--border-subtle)] hover:border-[#c81e32]/50 text-[var(--text-primary)] hover:text-[#c81e32] grid place-items-center shrink-0 cursor-pointer transition"
                >
                  <ChevronRightRoundedIcon sx={{ fontSize: 16 }} />
                </button>
              )}
            </div>

            <div
              ref={contentScrollRef}
              className="flex-1 min-h-0 overflow-y-auto px-5 sm:px-7 py-5 bg-white dark:bg-[#141724]"
            >
              <AnimatePresence mode="wait">
                <m.div
                  key={activeTab}
                  initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.16, ease: RV_EASE }}
                  className="space-y-5"
                >
                  {activeTab === "overview" && (
                    <div className="space-y-5">
                      {(article.summary || article.subtitle) && (
                        <p className="border-l-[3px] border-[#c81e32] pl-3.5 text-[13.5px] leading-[1.7] text-[var(--text-primary)] font-medium">
                          {article.summary || article.subtitle}
                        </p>
                      )}

                      {article.sections.length > 1 && (
                        <div className="flex flex-wrap items-center gap-1.5">
                          {article.sections.map((sec, idx) => (
                            <button
                              key={sec.id}
                              type="button"
                              onClick={() => scrollToBriefingSection(sec.id)}
                              className="h-7 px-2.5 rounded-full bg-[#f1f5f9] dark:bg-white/[0.06] hover:bg-[#fff1f2] dark:hover:bg-[#c81e32]/15 text-[11px] font-bold text-[var(--text-secondary)] hover:text-[#c81e32] border-0 cursor-pointer transition inline-flex items-center gap-1.5"
                            >
                              <span className="text-[#c81e32] tabular">0{idx + 1}</span>
                              <span className="truncate max-w-[200px]">{sec.heading}</span>
                            </button>
                          ))}
                        </div>
                      )}

                      {article.sections.length > 0 && (
                        <div className="space-y-5 divide-y divide-[var(--border-subtle)] [&>*+*]:pt-5">
                          {article.sections.map((sec) => (
                            <div
                              key={sec.id}
                              id={`insight-dialog-sec-${sec.id}`}
                              className="space-y-2.5"
                            >
                              <h3 className="text-[16px] font-bold tracking-[-0.015em] text-[var(--text-primary)] leading-snug">
                                {sec.heading}
                              </h3>

                              <div className="space-y-2">
                                {sec.paragraphs.filter(Boolean).map((para, pIdx) => (
                                  <p
                                    key={pIdx}
                                    className="text-[13.5px] leading-[1.7] text-[var(--text-secondary)]"
                                  >
                                    {para}
                                  </p>
                                ))}
                              </div>

                              {sec.stat && sec.stat.value && (
                                <div className="p-3 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] flex items-center gap-3">
                                  <span className="px-2.5 py-1 rounded-[4px] bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[15px] font-bold text-[#c81e32] tabular shrink-0">
                                    {sec.stat.value}
                                  </span>
                                  <p className="text-[12.5px] font-medium text-[var(--text-primary)] leading-snug">
                                    {sec.stat.label}
                                  </p>
                                </div>
                              )}

                              {sec.pullQuote && (
                                <blockquote className="border-l-[3px] border-[#c81e32] pl-3.5 py-0.5">
                                  <p className="text-[14px] font-bold text-[var(--text-primary)] leading-snug">
                                    “{sec.pullQuote}”
                                  </p>
                                </blockquote>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {activeTab === "takeaways" && (
                    <ul className="space-y-2.5">
                      {takeaways.map((point, idx) => (
                        <li
                          key={idx}
                          className="p-3.5 rounded-[8px] border border-[var(--border-subtle)] bg-[#f8fafc]/75 dark:bg-white/[0.03] flex items-start gap-3 text-[13.5px] text-[var(--text-primary)] leading-relaxed"
                        >
                          <span className="w-5.5 h-5.5 rounded-full bg-[#c81e32] text-white text-[10.5px] font-bold grid place-items-center shrink-0 mt-0.5 tabular">
                            {idx + 1}
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {activeTab === "images" && (
                    <div
                      className={`grid ${
                        compact ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"
                      } gap-4`}
                    >
                      {visualImages.map((photo, idx) => (
                        <button
                          key={`${photo.url}-${idx}`}
                          type="button"
                          onClick={() => onSelectImage(photo)}
                          className="group rounded-[8px] overflow-hidden border border-[var(--border-subtle)] hover:border-[#c81e32]/45 text-left cursor-pointer transition p-0 bg-transparent"
                        >
                          <div className="aspect-[16/10] bg-black overflow-hidden">
                            <img
                              src={photo.url}
                              alt={photo.caption}
                              loading="lazy"
                              className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-500"
                            />
                          </div>
                          {photo.caption && (
                            <p className="p-3 text-[12px] text-[var(--text-secondary)] leading-snug">
                              {photo.caption}
                            </p>
                          )}
                        </button>
                      ))}
                    </div>
                  )}

                  {activeTab === "details" && (
                    <div className="space-y-4">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenAuthor?.({
                            name: article.authorName,
                            role: article.authorRole,
                            avatar: article.authorAvatar,
                          });
                        }}
                        className="w-full p-4 rounded-[8px] border border-[var(--border-subtle)] hover:border-[#c81e32]/45 bg-[#f8fafc]/75 dark:bg-white/[0.03] flex items-center justify-between gap-3 text-left cursor-pointer transition"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={article.authorAvatar}
                            alt={article.authorName}
                            className="w-11 h-11 rounded-full object-cover border border-[var(--border-subtle)] shrink-0"
                          />
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <strong className="text-[14px] font-bold text-[var(--text-primary)] truncate">
                                {article.authorName}
                              </strong>
                              {article.authorVerified && (
                                <Icon
                                  name="verified"
                                  size={13}
                                  className="text-[#0d7a3e] dark:text-[#34d399] shrink-0"
                                />
                              )}
                            </div>
                            <span className="block text-[12px] text-[var(--text-secondary)] truncate">
                              {article.authorRole}
                            </span>
                          </div>
                        </div>
                        <span className="text-[11.5px] font-bold text-[#c81e32] inline-flex items-center gap-1 shrink-0">
                          <span>Profile</span>
                          <Icon name="arrow" size={12} />
                        </span>
                      </button>

                      <div
                        className={`grid ${
                          compact ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-4"
                        } gap-3`}
                      >
                        <div className="p-3 rounded-[8px] border border-[var(--border-subtle)] bg-[#f8fafc]/75 dark:bg-white/[0.03]">
                          <span className="block text-[9.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                            Category
                          </span>
                          <strong
                            style={{ color: catMeta.accentColor }}
                            className="block mt-0.5 text-[12.5px] font-bold truncate"
                          >
                            {catMeta.label}
                          </strong>
                        </div>
                        <div className="p-3 rounded-[8px] border border-[var(--border-subtle)] bg-[#f8fafc]/75 dark:bg-white/[0.03]">
                          <span className="block text-[9.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                            Published
                          </span>
                          <strong className="block mt-0.5 text-[12.5px] font-bold text-[var(--text-primary)] truncate">
                            {article.publishedAt}
                          </strong>
                        </div>
                        <div className="p-3 rounded-[8px] border border-[var(--border-subtle)] bg-[#f8fafc]/75 dark:bg-white/[0.03]">
                          <span className="block text-[9.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                            Read Time
                          </span>
                          <strong className="block mt-0.5 text-[12.5px] font-bold text-[#1e3a8a] dark:text-[#93c5fd] truncate">
                            {article.readTime}
                          </strong>
                        </div>
                        <div className="p-3 rounded-[8px] border border-[var(--border-subtle)] bg-[#f8fafc]/75 dark:bg-white/[0.03]">
                          <span className="block text-[9.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                            Views · Level
                          </span>
                          <strong className="block mt-0.5 text-[12.5px] font-bold text-[#0d7a3e] dark:text-[#34d399] tabular truncate">
                            {formatViewsCompact(article.viewsCount)} · {article.difficulty}
                          </strong>
                        </div>
                      </div>

                      {article.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {article.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2.5 py-1 rounded-full bg-[#f1f5f9] dark:bg-white/[0.06] text-[11px] font-medium text-[var(--text-secondary)]"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </m.div>
              </AnimatePresence>
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

export function InsightCollapsibleComments({
  id,
  article,
  expanded,
  onToggle,
  initialTab = "comments",
  onFeedbackToast,
  compact = false,
  layoutPrefix,
}: {
  id: string;
  article: InsightArticle;
  expanded: boolean;
  onToggle: () => void;
  initialTab?: EngagementPanelTab;
  onFeedbackToast: (msg: string) => void;
  compact?: boolean;
  layoutPrefix: string;
}) {
  const reduceMotion = useReducedMotion();
  const store = useInsightsEngagementStore();

  const articleComments = useMemo(
    () =>
      store.messages.filter(
        (msg) => msg.articleId === article.id || msg.articleId === "global",
      ),
    [article.id, store.messages],
  );

  const previewComment = articleComments[0] ?? null;

  return (
    <section
      id={id}
      className="scroll-mt-24 bg-white dark:bg-[var(--bg-elevated)] rounded-[8px] border border-[var(--border-subtle)] shadow-[var(--shadow-xs)] overflow-hidden"
    >
      <button
        type="button"
        aria-expanded={expanded}
        onClick={onToggle}
        className={`w-full ${
          compact ? "px-3.5 py-3" : "px-4 py-3.5"
        } flex items-center justify-between gap-3 text-left bg-transparent border-0 cursor-pointer hover:bg-[#f8fafc] dark:hover:bg-white/[0.03] transition`}
      >
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex items-center gap-2">
            <Modern3DTabIcon
              name="settingsComments"
              active
              size={compact ? 18 : 20}
              className="shrink-0"
            />
            <strong
              className={`${
                compact ? "text-[13.5px]" : "text-[14.5px]"
              } font-bold text-[var(--text-primary)]`}
            >
              Comments
            </strong>
            <span className="h-5 px-2 rounded-full bg-[#f1f5f9] dark:bg-white/[0.08] text-[11px] font-bold text-[var(--text-secondary)] inline-flex items-center tabular">
              {articleComments.length}
            </span>
          </div>

          {!expanded && (
            <div className="flex items-center gap-2 min-w-0">
              {previewComment ? (
                <>
                  <img
                    src={previewComment.authorAvatar}
                    alt={previewComment.authorName}
                    className="w-5.5 h-5.5 rounded-full object-cover border border-[var(--border-subtle)] shrink-0"
                  />
                  <span className="text-[12px] text-[var(--text-secondary)] truncate">
                    <strong className="font-bold text-[var(--text-primary)] mr-1">
                      {previewComment.authorName}
                    </strong>
                    {previewComment.text ||
                      previewComment.transcript ||
                      "Voice comment"}
                  </span>
                </>
              ) : (
                <span className="text-[12px] text-[var(--text-secondary)] truncate">
                  Tap to add a comment or voice note...
                </span>
              )}
            </div>
          )}
        </div>

        <span className="w-7.5 h-7.5 rounded-full bg-[#f1f5f9] dark:bg-white/[0.06] text-[var(--text-secondary)] grid place-items-center shrink-0">
          <Icon
            name="expand"
            size={15}
            className={`transition-transform duration-200 ${
              expanded ? "rotate-180 text-[#c81e32]" : ""
            }`}
          />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <m.div
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: RV_EASE }}
            className="overflow-hidden border-t border-[var(--border-subtle)]"
          >
            <div className={compact ? "p-3.5" : "p-4 sm:p-5"}>
              <InsightEngagementHub
                embedded
                articleId={article.id}
                articleTitle={article.title}
                authorName={article.authorName}
                authorRole={article.authorRole}
                authorAvatar={article.authorAvatar}
                onFeedbackToast={onFeedbackToast}
                initialTab={initialTab}
                compact={compact}
                layoutPrefix={layoutPrefix}
              />
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </section>
  );
}
