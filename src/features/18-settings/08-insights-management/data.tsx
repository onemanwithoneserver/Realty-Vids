import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m } from "framer-motion";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import PollRoundedIcon from "@mui/icons-material/PollRounded";
import { Icon, Modern3DTabIcon, RV_EASE, type Tab3DIconId } from "../../../components/common";
import { ModernSelectDropdown, useFloatingDropdown } from "../07-project-configuration/data";
import {
  createInsightPoll,
  deleteInsightPoll,
  useInsightsEngagementStore,
  type InsightPoll,
} from "../../../lib/insights-engagement-store";
import {
  createEmptyInsightDraft,
  deleteInsightArticle,
  INSIGHT_CATEGORIES_META,
  INSIGHT_CONTENT_TYPES,
  INSIGHT_DIFFICULTIES,
  saveInsightArticle,
  slugifyInsight,
  useInsightsStore,
  type InsightArticle,
  type InsightCategoryId,
  type InsightContentType,
  type InsightDifficulty,
  type InsightSection,
} from "../../../lib/insights-store";
import { GALLERY_POOL } from "../../../lib/assets";

export type InsightsManagerViewMode = "browse" | "pick-category" | "editor";
export type InsightsEditorTab = "article" | "media" | "sections" | "polls";

export interface SettingsInsightsManagementProps {
  onFeedback: (msg: string) => void;
  onPreviewInsight?: (slug: string) => void;
  saved?: Set<string>;
  onToggleSave?: (id: string) => void;
  backHandlerRef?: MutableRefObject<(() => boolean) | null>;
  headerAddRef?: MutableRefObject<(() => void) | null>;
  onBrowseModeChange?: (isBrowse: boolean) => void;
}

export const INSIGHT_INPUT_CLASS =
  "w-full h-10 px-3.5 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] border border-transparent focus:bg-white dark:focus:bg-[#141724] focus:border-[#c81e32] text-[13px] font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none transition";

export const INSIGHT_LABEL_CLASS =
  "block text-[10.5px] font-bold uppercase tracking-[0.06em] text-[var(--text-tertiary)] mb-1.5";

export const EDITOR_TABS: readonly {
  id: InsightsEditorTab;
  label: string;
  icon3d: Tab3DIconId;
}[] = [
  { id: "article", label: "Article Details", icon3d: "industryUpdates" },
  { id: "media", label: "Media & Video", icon3d: "learn" },
  { id: "sections", label: "Sections & Takeaways", icon3d: "expertAdvice" },
  { id: "polls", label: "Admin Polls", icon3d: "marketUpdates" },
] as const;

export const COVER_PRESETS = GALLERY_POOL.slice(0, 6);

export function InsightCategoryDropdown({
  value,
  onChange,
  compact = false,
}: {
  value: "all" | InsightCategoryId;
  onChange: (next: "all" | InsightCategoryId) => void;
  compact?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const menuWidth = compact ? 210 : 238;
  const menuStyle = useFloatingDropdown(open, setOpen, buttonRef, menuRef, "right", menuWidth);

  const options: {
    id: "all" | InsightCategoryId;
    label: string;
    icon3d: Tab3DIconId;
    tagline?: string;
  }[] = [
    { id: "all", label: "All Categories", icon3d: "settingsInsights" },
    ...INSIGHT_CATEGORIES_META.map((cat) => ({
      id: cat.id,
      label: cat.label,
      icon3d: cat.icon,
      tagline: cat.tagline,
    })),
  ];

  const selected = options.find((opt) => opt.id === value) ?? options[0];

  const menuContent = (
    <AnimatePresence>
      {open && menuStyle && (
        <m.div
          ref={menuRef}
          role="listbox"
          aria-label="Insight categories"
          initial={{ opacity: 0, y: menuStyle.placement === "top" ? -6 : 6, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: menuStyle.placement === "top" ? -4 : 4, scale: 0.97 }}
          transition={{ duration: 0.16, ease: RV_EASE }}
          style={{
            position: "fixed",
            top: menuStyle.top,
            bottom: menuStyle.bottom,
            left: menuStyle.left,
            width: menuStyle.width,
          }}
          className="z-[240] rounded-[8px] bg-white dark:bg-[#141724] border border-[var(--border-strong)] shadow-[0_18px_40px_rgba(15,23,42,0.16)] dark:shadow-[0_18px_40px_rgba(0,0,0,0.6)] p-1.5 max-h-[340px] overflow-y-auto"
        >
          {options.map((opt) => {
            const active = opt.id === value;
            return (
              <button
                key={opt.id}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  onChange(opt.id);
                  setOpen(false);
                }}
                className={`w-full px-2.5 py-2 rounded-[4px] flex items-center justify-between gap-2.5 text-left transition cursor-pointer border-0 ${
                  active
                    ? "bg-[#c81e32]/10 text-[#c81e32] font-bold"
                    : "bg-transparent text-[var(--text-primary)] hover:bg-[#f1f5f9] dark:hover:bg-white/[0.06] font-medium"
                }`}
              >
                <span className="inline-flex items-center gap-2.5 min-w-0">
                  <span className="w-7 h-7 rounded-[4px] bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] inline-flex items-center justify-center shrink-0">
                    <Modern3DTabIcon name={opt.icon3d} active={active} size={16} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[12.5px] leading-tight truncate">
                      {opt.label}
                    </span>
                    {opt.tagline && (
                      <span className="block text-[10px] font-medium text-[var(--text-tertiary)] mt-0.5 truncate">
                        {opt.tagline}
                      </span>
                    )}
                  </span>
                </span>
                {active && (
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="shrink-0 text-[#c81e32]"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </button>
            );
          })}
        </m.div>
      )}
    </AnimatePresence>
  );

  return (
    <div className={`relative shrink-0 ${open ? "z-[240]" : ""}`}>
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Filter by category"
        onClick={() => setOpen((prev) => !prev)}
        className={`${
          compact
            ? "h-9 px-2.5 text-[11.5px] min-w-[126px]"
            : "h-9.5 px-3 text-[12.5px] min-w-[168px]"
        } rounded-[4px] bg-white dark:bg-[#141724] border inline-flex items-center justify-between gap-2 cursor-pointer transition rv-pressable ${
          open
            ? "border-[#c81e32] shadow-[0_0_0_3px_rgba(200,30,50,0.12)]"
            : value !== "all"
              ? "border-[#c81e32]/60 text-[var(--text-primary)]"
              : "border-[var(--border-strong)] hover:border-[#c81e32]/70 text-[var(--text-primary)]"
        }`}
      >
        <span className="inline-flex items-center gap-2 min-w-0">
          <span className="w-5.5 h-5.5 rounded-[4px] bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] inline-flex items-center justify-center shrink-0">
            <Modern3DTabIcon name={selected.icon3d} active size={14} />
          </span>
          <span className="font-bold truncate">{selected.label}</span>
        </span>
        <span
          className={`inline-flex items-center shrink-0 transition-transform duration-200 ${
            open ? "rotate-180 text-[#c81e32]" : "text-[var(--text-tertiary)]"
          }`}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </span>
      </button>

      {typeof document !== "undefined" ? createPortal(menuContent, document.body) : menuContent}
    </div>
  );
}

export function AdminPollsManagerPanel({
  articles,
  adminPolls,
  pollTargetId,
  onChangeTargetId,
  pollQuestion,
  onChangeQuestion,
  pollOptions,
  onChangeOptions,
  onPublish,
  onDelete,
  editorArticle,
  compact = false,
}: {
  articles: readonly InsightArticle[];
  adminPolls: readonly InsightPoll[];
  pollTargetId: string;
  onChangeTargetId: (nextId: string) => void;
  pollQuestion: string;
  onChangeQuestion: (nextQ: string) => void;
  pollOptions: string[];
  onChangeOptions: (nextOpts: string[]) => void;
  onPublish: (targetOverride?: string) => void;
  onDelete: (pollId: string) => void;
  editorArticle?: { id: string; title: string };
  compact?: boolean;
}) {
  const globalLabel = "All Insights (Right Sidebar)";
  const targetChoices = useMemo(() => {
    const entries: { id: string; label: string }[] = [{ id: "global", label: globalLabel }];
    const seenLabels = new Set<string>([globalLabel]);
    for (const item of articles) {
      const base = item.title || item.id;
      const uniqueLabel = seenLabels.has(base) ? `${base} (${item.id})` : base;
      seenLabels.add(uniqueLabel);
      entries.push({ id: item.id, label: uniqueLabel });
    }
    return entries;
  }, [articles]);

  const activeChoiceLabel =
    targetChoices.find((entry) => entry.id === pollTargetId)?.label ?? globalLabel;

  const visiblePolls = useMemo(() => {
    if (!editorArticle) return adminPolls;
    return adminPolls.filter(
      (poll) => poll.articleId === editorArticle.id || poll.articleId === "global",
    );
  }, [adminPolls, editorArticle]);

  const resolveTargetName = (articleId: string) => {
    if (articleId === "global") return "All Insights";
    if (editorArticle && articleId === editorArticle.id) {
      return editorArticle.title.trim() || "This Insight";
    }
    return articles.find((item) => item.id === articleId)?.title ?? "Specific Insight";
  };

  return (
    <div className={compact ? "space-y-4" : "space-y-5"}>
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--border-subtle)]">
        <div className="flex items-center gap-2 min-w-0">
          <PollRoundedIcon sx={{ fontSize: compact ? 17 : 19 }} className="text-[#c81e32] shrink-0" />
          <div className="min-w-0">
            <strong className={`block font-bold text-[var(--text-primary)] ${compact ? "text-[13.5px]" : "text-[14.5px]"}`}>
              Create Admin Poll
            </strong>
            <span className="block text-[11px] text-[var(--text-tertiary)]">
              Admin polls display on the right side of Insights
            </span>
          </div>
        </div>
        <span className="px-2.5 py-0.5 rounded-full bg-[#c81e32]/10 text-[#c81e32] text-[10.5px] font-bold tabular shrink-0">
          {visiblePolls.length} Active
        </span>
      </div>

      <div className="space-y-3">
        {editorArticle ? (
          <div>
            <span className={INSIGHT_LABEL_CLASS}>Poll Placement Target</span>
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: editorArticle.id, label: "This Insight" },
                  { id: "global", label: "All Insights (Global)" },
                ] as const
              ).map((choice) => {
                const selected = pollTargetId === choice.id;
                return (
                  <button
                    key={choice.id}
                    type="button"
                    onClick={() => onChangeTargetId(choice.id)}
                    className={`h-8.5 px-3.5 rounded-full border text-[12px] font-bold cursor-pointer transition rv-pressable ${
                      selected
                        ? "bg-[#c81e32] border-[#c81e32] text-white"
                        : "bg-[#f4f6f9] dark:bg-white/[0.06] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {choice.label}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div>
            <label className={INSIGHT_LABEL_CLASS}>Target Insight</label>
            <ModernSelectDropdown
              value={activeChoiceLabel}
              options={targetChoices.map((entry) => entry.label)}
              onChange={(nextLabel) => {
                const matched = targetChoices.find((entry) => entry.label === nextLabel);
                if (matched) onChangeTargetId(matched.id);
              }}
              ariaLabel="Target Insight for Admin Poll"
            />
          </div>
        )}

        <div>
          <label className={INSIGHT_LABEL_CLASS}>Poll Question *</label>
          <input
            value={pollQuestion}
            onChange={(e) => onChangeQuestion(e.target.value)}
            placeholder="e.g. Which RERA disclosure should buyers check first?"
            className={INSIGHT_INPUT_CLASS}
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className={INSIGHT_LABEL_CLASS}>Answer Options ({pollOptions.length}/4)</span>
            {pollOptions.length < 4 && (
              <button
                type="button"
                onClick={() => onChangeOptions([...pollOptions, ""])}
                className="h-7 px-2.5 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] text-[11px] font-bold text-[#c81e32] inline-flex items-center gap-1 cursor-pointer"
              >
                <Icon name="plus" size={11} />
                <span>Add Option</span>
              </button>
            )}
          </div>

          <div className="space-y-2">
            {pollOptions.map((opt, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <input
                  value={opt}
                  onChange={(e) =>
                    onChangeOptions(
                      pollOptions.map((item, oIdx) => (oIdx === idx ? e.target.value : item)),
                    )
                  }
                  placeholder={`Option ${idx + 1}...`}
                  className={INSIGHT_INPUT_CLASS}
                />
                {pollOptions.length > 2 && (
                  <button
                    type="button"
                    onClick={() =>
                      onChangeOptions(pollOptions.filter((_, oIdx) => oIdx !== idx))
                    }
                    aria-label="Remove poll option"
                    className="w-9 h-9 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] text-[var(--text-tertiary)] hover:text-[#c81e32] grid place-items-center shrink-0 cursor-pointer"
                  >
                    <Icon name="close" size={13} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end pt-1">
          <button
            type="button"
            onClick={() => onPublish()}
            className="h-9 px-5 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white text-[12px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition rv-pressable shadow-[0_6px_16px_rgba(200,30,50,0.2)]"
          >
            <Icon name="plus" size={12} />
            <span>Publish Admin Poll</span>
          </button>
        </div>
      </div>

      <div className="pt-4 border-t border-[var(--border-subtle)] space-y-2.5">
        <span className={INSIGHT_LABEL_CLASS}>Published Admin Polls (Right Sidebar)</span>
        {visiblePolls.length === 0 ? (
          <p className="text-[12.5px] text-[var(--text-secondary)] py-2">
            No admin polls published yet. Create one above to feature it on the Insights right sidebar.
          </p>
        ) : (
          <div className="divide-y divide-[var(--border-subtle)]">
            {visiblePolls.map((poll) => {
              const totalVotes = poll.options.reduce((sum, opt) => sum + opt.votes, 0);
              return (
                <div key={poll.id} className="py-3 first:pt-1 last:pb-1 space-y-2">
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="px-2 py-0.5 rounded-[4px] bg-[#0d7a3e]/10 text-[#0d7a3e] dark:text-[#34d399] text-[10px] font-bold">
                          {resolveTargetName(poll.articleId)}
                        </span>
                        <span className="text-[11px] text-[var(--text-tertiary)] tabular">
                          {totalVotes} votes
                        </span>
                      </div>
                      <strong className="block text-[13px] font-bold text-[var(--text-primary)] leading-snug">
                        {poll.question}
                      </strong>
                    </div>

                    <button
                      type="button"
                      onClick={() => onDelete(poll.id)}
                      aria-label="Delete admin poll"
                      className="h-7.5 px-2.5 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] hover:bg-[#fef2f2] dark:hover:bg-[#c81e32]/15 text-[#c81e32] text-[11px] font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer transition"
                    >
                      <DeleteOutlineRoundedIcon sx={{ fontSize: 14 }} />
                      {!compact && <span>Delete</span>}
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {poll.options.map((opt) => (
                      <span
                        key={opt.id}
                        className="px-2.5 py-1 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.05] text-[11.5px] font-medium text-[var(--text-secondary)] tabular"
                      >
                        {opt.label} ({opt.votes})
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export function InsightSectionSkeleton({ compact = false }: { compact?: boolean }) {
  return (
    <div className="space-y-4 py-1 animate-pulse">
      <div className={`grid ${compact ? "grid-cols-1 gap-3" : "grid-cols-2 gap-3.5"}`}>
        <div className="space-y-2">
          <div className="h-3 w-20 rounded-[4px] bg-[#e2e8f0] dark:bg-white/[0.08]" />
          <div className="h-10 rounded-[4px] bg-[#eef2f6] dark:bg-white/[0.05]" />
        </div>
        <div className="space-y-2">
          <div className="h-3 w-24 rounded-[4px] bg-[#e2e8f0] dark:bg-white/[0.08]" />
          <div className="h-10 rounded-[4px] bg-[#eef2f6] dark:bg-white/[0.05]" />
        </div>
      </div>
      <div className="space-y-2">
        <div className="h-3 w-28 rounded-[4px] bg-[#e2e8f0] dark:bg-white/[0.08]" />
        <div className="h-24 rounded-[8px] bg-[#eef2f6] dark:bg-white/[0.05]" />
      </div>
    </div>
  );
}

export function useInsightsManagementState({
  onFeedback,
  saved,
  onToggleSave,
  backHandlerRef,
  headerAddRef,
  onBrowseModeChange,
}: SettingsInsightsManagementProps) {
  const articles = useInsightsStore();
  const engagementStore = useInsightsEngagementStore();
  const [viewMode, setViewMode] = useState<InsightsManagerViewMode>("browse");
  const [pendingCategoryId, setPendingCategoryId] = useState<InsightCategoryId | null>(null);
  const [layoutMode, setLayoutMode] = useState<"grid" | "list">("grid");
  const [browseScope, setBrowseScope] = useState<"all" | "saved" | "polls">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<"all" | InsightCategoryId>("all");
  const [editorTab, setEditorTab] = useState<InsightsEditorTab>("article");
  const [sectionLoading, setSectionLoading] = useState(false);
  const [draft, setDraft] = useState<InsightArticle>(() => createEmptyInsightDraft());
  const [isNew, setIsNew] = useState(true);
  const [videoDurationHint, setVideoDurationHint] = useState("");
  const [pollTargetId, setPollTargetId] = useState<string>("global");
  const [pollQuestion, setPollQuestion] = useState("");
  const [pollOptions, setPollOptions] = useState<string[]>(["", ""]);
  const videoPreviewRef = useRef<HTMLVideoElement | null>(null);
  const loadingTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (loadingTimerRef.current !== null) {
        window.clearTimeout(loadingTimerRef.current);
      }
    };
  }, []);

  const triggerSectionTransition = (action: () => void) => {
    if (loadingTimerRef.current !== null) {
      window.clearTimeout(loadingTimerRef.current);
    }
    action();
    setSectionLoading(true);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    loadingTimerRef.current = window.setTimeout(() => {
      setSectionLoading(false);
      loadingTimerRef.current = null;
    }, 220);
  };

  const activeTabIndex = useMemo(() => {
    const idx = EDITOR_TABS.findIndex((t) => t.id === editorTab);
    return idx >= 0 ? idx : 0;
  }, [editorTab]);

  const startCreate = () => {
    setPendingCategoryId(null);
    setIsNew(true);
    setVideoDurationHint("");
    setViewMode("pick-category");
  };

  const confirmSelectedCategory = () => {
    if (!pendingCategoryId) return;
    triggerSectionTransition(() => {
      const catMeta =
        INSIGHT_CATEGORIES_META.find((c) => c.id === pendingCategoryId) ??
        INSIGHT_CATEGORIES_META[0];
      const baseDraft = createEmptyInsightDraft();
      setDraft({
        ...baseDraft,
        category: catMeta.id,
      });
      setPollTargetId(baseDraft.id);
      setIsNew(true);
      setEditorTab("article");
      setViewMode("editor");
    });
  };

  const startEdit = (article: InsightArticle) => {
    triggerSectionTransition(() => {
      setDraft({
        ...article,
        tags: [...article.tags],
        keyTakeaways: article.keyTakeaways.length > 0 ? [...article.keyTakeaways] : [""],
        gallery: article.gallery.map((g) => ({ ...g })),
        sections:
          article.sections.length > 0
            ? article.sections.map((s) => ({
                ...s,
                paragraphs: [...s.paragraphs],
                stat: s.stat ? { ...s.stat } : undefined,
              }))
            : [{ id: `sec-${Date.now()}`, heading: "Overview", paragraphs: [""] }],
      });
      setIsNew(false);
      setPollTargetId(article.id);
      setEditorTab("article");
      setVideoDurationHint(article.videoDuration ?? "");
      setViewMode("editor");
    });
  };

  const selectEditorTab = (tabId: InsightsEditorTab) => {
    if (tabId === editorTab) return;
    triggerSectionTransition(() => {
      setEditorTab(tabId);
    });
  };

  const goNextTab = () => {
    const next = EDITOR_TABS[activeTabIndex + 1];
    if (next) {
      selectEditorTab(next.id);
    }
  };

  const goPrevTab = () => {
    const prev = EDITOR_TABS[activeTabIndex - 1];
    if (prev) {
      selectEditorTab(prev.id);
    }
  };

  const backToBrowse = () => {
    setViewMode("browse");
  };

  const handleBackNavigation = () => {
    if (viewMode === "editor" && isNew) {
      setViewMode("pick-category");
      return;
    }
    setViewMode("browse");
  };

  useEffect(() => {
    onBrowseModeChange?.(viewMode === "browse");
  }, [onBrowseModeChange, viewMode]);

  useEffect(() => {
    if (!backHandlerRef) return;
    backHandlerRef.current = () => {
      if (viewMode === "editor") {
        if (isNew) {
          setViewMode("pick-category");
        } else {
          setViewMode("browse");
        }
        return true;
      }
      if (viewMode === "pick-category") {
        setViewMode("browse");
        return true;
      }
      return false;
    };
    return () => {
      backHandlerRef.current = null;
    };
  }, [backHandlerRef, isNew, viewMode]);

  useEffect(() => {
    if (!headerAddRef) return;
    headerAddRef.current = startCreate;
    return () => {
      headerAddRef.current = null;
    };
  }, [headerAddRef]);

  const savedCount = useMemo(
    () => (saved ? articles.filter((item) => saved.has(item.id)).length : 0),
    [articles, saved],
  );

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((item) => {
      if (browseScope === "saved" && !(saved && saved.has(item.id))) return false;
      if (categoryFilter !== "all" && item.category !== categoryFilter) return false;
      if (
        q &&
        !`${item.title} ${item.category} ${item.contentType} ${item.authorName}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [articles, browseScope, categoryFilter, saved, searchQuery]);

  const updateField = <K extends keyof InsightArticle>(key: K, value: InsightArticle[K]) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
  };

  const handleImageFile = (
    file: File | undefined,
    target: "cover" | "videoPoster" | "gallery",
  ) => {
    if (!file || !file.type.startsWith("image/")) {
      onFeedback("Please pick a valid image file (PNG, JPG, or WebP).");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const url = typeof reader.result === "string" ? reader.result : "";
      if (!url) return;
      if (target === "cover") {
        setDraft((prev) => ({ ...prev, coverImage: url }));
        onFeedback("Cover image updated.");
      } else if (target === "videoPoster") {
        setDraft((prev) => ({ ...prev, videoPoster: url }));
        onFeedback("Custom video thumbnail updated.");
      } else {
        setDraft((prev) => ({
          ...prev,
          gallery: [
            ...prev.gallery,
            { url, caption: file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ") },
          ],
        }));
        onFeedback("Added visual exhibit image.");
      }
    };
    reader.readAsDataURL(file);
  };

  const extractFrameDataUrl = (el: HTMLVideoElement): string | null => {
    if (el.videoWidth <= 0 || el.videoHeight <= 0) return null;
    try {
      const canvas = document.createElement("canvas");
      const scale = Math.min(1, 720 / Math.max(el.videoWidth, el.videoHeight));
      canvas.width = Math.max(2, Math.round(el.videoWidth * scale));
      canvas.height = Math.max(2, Math.round(el.videoHeight * scale));
      const ctx = canvas.getContext("2d");
      if (!ctx) return null;
      ctx.drawImage(el, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL("image/jpeg", 0.86);
      return dataUrl.length > 128 ? dataUrl : null;
    } catch {
      return null;
    }
  };

  const handleVideoFile = (file: File | undefined) => {
    if (!file || !file.type.startsWith("video/")) {
      onFeedback("Please choose an MP4, MOV, or WebM video file.");
      return;
    }
    const url = URL.createObjectURL(file);
    const cleanName = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
    setDraft((prev) => ({
      ...prev,
      videoSrc: url,
      videoTitle: prev.videoTitle || cleanName,
      videoPoster: "",
    }));

    if (typeof document !== "undefined") {
      const probe = document.createElement("video");
      probe.preload = "auto";
      probe.muted = true;
      probe.playsInline = true;
      probe.src = url;

      let captured = false;
      const finishCapture = () => {
        if (captured) return;
        const frame = extractFrameDataUrl(probe);
        if (frame) {
          captured = true;
          setDraft((prev) =>
            prev.videoSrc === url && !prev.videoPoster
              ? { ...prev, videoPoster: frame }
              : prev,
          );
          probe.src = "";
        }
      };

      probe.onloadedmetadata = () => {
        if (Number.isFinite(probe.duration) && probe.duration > 0) {
          const mins = Math.floor(probe.duration / 60);
          const secs = Math.floor(probe.duration % 60);
          const label = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
          setVideoDurationHint(label);
          setDraft((prev) => (prev.videoSrc === url ? { ...prev, videoDuration: label } : prev));
          const seekTarget = Math.min(1.0, Math.max(0.1, probe.duration * 0.2));
          try {
            probe.currentTime = seekTarget;
          } catch {
            finishCapture();
          }
        }
      };

      probe.onseeked = finishCapture;
      probe.onloadeddata = () => {
        window.setTimeout(() => {
          if (!captured) finishCapture();
        }, 120);
      };
    }

    onFeedback("Video uploaded — thumbnail image generated.");
  };

  const handleVideoLoadedMetadata = (durationSec: number, width = 0, height = 0) => {
    if (!Number.isFinite(durationSec) || durationSec <= 0) return;
    const mins = Math.floor(durationSec / 60);
    const secs = Math.floor(durationSec % 60);
    const label = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    const format: "landscape" | "portrait" | undefined =
      width > 0 && height > 0 ? (height > width ? "portrait" : "landscape") : undefined;
    setVideoDurationHint(label);
    setDraft((prev) => ({
      ...prev,
      videoDuration: label,
      videoFormat: format ?? prev.videoFormat,
    }));
  };

  const handleVideoFirstFrame = () => {
    const el = videoPreviewRef.current;
    if (!el || draft.videoPoster) return;
    const frame = extractFrameDataUrl(el);
    if (frame) {
      setDraft((prev) => (prev.videoPoster ? prev : { ...prev, videoPoster: frame }));
    }
  };

  const captureVideoPosterFrame = () => {
    const el = videoPreviewRef.current;
    if (!el || el.videoWidth <= 0 || el.videoHeight <= 0) {
      onFeedback("Play or seek the video first to capture a thumbnail frame.");
      return;
    }
    const frame = extractFrameDataUrl(el);
    if (frame) {
      setDraft((prev) => ({ ...prev, videoPoster: frame }));
      onFeedback("Captured video frame as thumbnail.");
    } else {
      onFeedback("Could not capture frame from this video source.");
    }
  };

  const updateTakeaway = (index: number, value: string) => {
    setDraft((prev) => ({
      ...prev,
      keyTakeaways: prev.keyTakeaways.map((t, idx) => (idx === index ? value : t)),
    }));
  };

  const addTakeaway = () => {
    setDraft((prev) => ({ ...prev, keyTakeaways: [...prev.keyTakeaways, ""] }));
  };

  const removeTakeaway = (index: number) => {
    setDraft((prev) => ({
      ...prev,
      keyTakeaways: prev.keyTakeaways.filter((_, idx) => idx !== index),
    }));
  };

  const updateSection = (id: string, patch: Partial<InsightSection>) => {
    setDraft((prev) => ({
      ...prev,
      sections: prev.sections.map((sec) => (sec.id === id ? { ...sec, ...patch } : sec)),
    }));
  };

  const addSection = () => {
    setDraft((prev) => ({
      ...prev,
      sections: [
        ...prev.sections,
        { id: `sec-${Date.now()}`, heading: "New Section", paragraphs: [""] },
      ],
    }));
  };

  const removeSection = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      sections: prev.sections.filter((sec) => sec.id !== id),
    }));
  };

  const saveDraft = (publishStatus: "published" | "draft" = "published") => {
    const cleanTitle = draft.title.trim();
    if (!cleanTitle) {
      onFeedback("Please enter an insight headline before saving.");
      setEditorTab("article");
      return;
    }
    const saved = saveInsightArticle({
      ...draft,
      coverImage: draft.coverImage || draft.videoPoster || COVER_PRESETS[0],
      title: cleanTitle,
      slug: draft.slug.trim() || slugifyInsight(cleanTitle),
      subtitle: draft.subtitle.trim() || cleanTitle,
      summary: draft.summary.trim() || draft.subtitle.trim() || cleanTitle,
      status: publishStatus,
      keyTakeaways: draft.keyTakeaways.map((t) => t.trim()).filter(Boolean),
      sections: draft.sections
        .map((sec) => ({
          ...sec,
          heading: sec.heading.trim() || "Analysis",
          paragraphs: sec.paragraphs.map((p) => p.trim()).filter(Boolean),
        }))
        .filter((sec) => sec.paragraphs.length > 0 || sec.heading),
    });
    onFeedback(
      isNew
        ? `Published insight "${saved.title}".`
        : `Updated insight "${saved.title}".`,
    );
    setViewMode("browse");
  };

  const handleDelete = (article: InsightArticle) => {
    deleteInsightArticle(article.id);
    onFeedback(`Deleted "${article.title}".`);
  };

  const adminPolls = useMemo(
    () =>
      engagementStore.polls.filter(
        (poll) => (poll.source ?? (poll.id === "poll-global-1" ? "admin" : "user")) === "admin",
      ),
    [engagementStore.polls],
  );

  const handleCreateAdminPoll = (targetOverride?: string) => {
    const resolvedTarget = targetOverride ?? pollTargetId;
    const created = createInsightPoll(
      resolvedTarget,
      pollQuestion,
      pollOptions,
      "admin",
      "Insights Admin",
    );
    if (!created) {
      onFeedback("Enter a poll question and at least two answer options.");
      return;
    }
    setPollQuestion("");
    setPollOptions(["", ""]);
    onFeedback("Admin poll published to Insights right sidebar.");
  };

  const handleDeleteAdminPoll = (pollId: string) => {
    deleteInsightPoll(pollId);
    onFeedback("Admin poll removed.");
  };

  return {
    articles,
    filteredArticles,
    browseScope,
    setBrowseScope,
    savedCount,
    saved,
    onToggleSave,
    viewMode,
    setViewMode,
    pendingCategoryId,
    setPendingCategoryId,
    layoutMode,
    setLayoutMode,
    searchQuery,
    setSearchQuery,
    categoryFilter,
    setCategoryFilter,
    editorTab,
    activeTabIndex,
    sectionLoading,
    draft,
    isNew,
    videoDurationHint,
    videoPreviewRef,
    adminPolls,
    pollTargetId,
    setPollTargetId,
    pollQuestion,
    setPollQuestion,
    pollOptions,
    setPollOptions,
    handleCreateAdminPoll,
    handleDeleteAdminPoll,
    startCreate,
    confirmSelectedCategory,
    startEdit,
    selectEditorTab,
    goNextTab,
    goPrevTab,
    backToBrowse,
    handleBackNavigation,
    updateField,
    handleImageFile,
    handleVideoFile,
    handleVideoLoadedMetadata,
    handleVideoFirstFrame,
    captureVideoPosterFrame,
    updateTakeaway,
    addTakeaway,
    removeTakeaway,
    updateSection,
    addSection,
    removeSection,
    saveDraft,
    handleDelete,
    categoriesMeta: INSIGHT_CATEGORIES_META,
    contentTypes: INSIGHT_CONTENT_TYPES,
    difficulties: INSIGHT_DIFFICULTIES,
  };
}

export type { InsightCategoryId, InsightContentType, InsightDifficulty };
