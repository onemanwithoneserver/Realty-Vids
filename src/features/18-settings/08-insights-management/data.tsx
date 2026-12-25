import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m } from "framer-motion";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import PollRoundedIcon from "@mui/icons-material/PollRounded";
import {
  CloudUploadGlyph,
  Icon,
  Modern3DTabIcon,
  RV_EASE,
  type Tab3DIconId,
} from "../../../components/common";
import {
  formatViewsCompact,
  getCategoryMeta,
  InsightMediaFrame,
  truncateWords,
} from "../../06-insights/data";
import {
  ModernSelectDropdown,
  UploadedMediaPreview,
  useFloatingDropdown,
} from "../07-project-configuration/data";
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

export type InsightsManagerViewMode =
  | "browse"
  | "pick-category"
  | "upload-media"
  | "editor";

export type InsightsEditorTab =
  | "media"
  | "overview"
  | "takeaways"
  | "images"
  | "details"
  | "polls";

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

export interface InsightEditorTabItem {
  id: InsightsEditorTab;
  label: string;
  icon3d: Tab3DIconId;
}

export const NEW_INSIGHT_EDITOR_TABS: readonly InsightEditorTabItem[] = [
  { id: "overview", label: "Overview", icon3d: "industryUpdates" },
  { id: "takeaways", label: "Key Takeaways", icon3d: "expertAdvice" },
  { id: "images", label: "Images", icon3d: "localityInsights" },
  { id: "details", label: "Details", icon3d: "expertTalks" },
  { id: "polls", label: "Admin Polls", icon3d: "marketUpdates" },
] as const;

export const EDIT_INSIGHT_EDITOR_TABS: readonly InsightEditorTabItem[] = [
  { id: "media", label: "Video & Display", icon3d: "learn" },
  ...NEW_INSIGHT_EDITOR_TABS,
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

export function CreateInsightPhaseBar({
  mode,
  compact = false,
  onSelectPhase,
}: {
  mode: InsightsManagerViewMode;
  compact?: boolean;
  onSelectPhase: (phase: "pick-category" | "upload-media" | "editor") => void;
}) {
  const phases: {
    id: "pick-category" | "upload-media" | "editor";
    step: number;
    label: string;
    shortLabel: string;
  }[] = [
    { id: "pick-category", step: 1, label: "Insight Category", shortLabel: "Category" },
    { id: "upload-media", step: 2, label: "Video & Media", shortLabel: "Media" },
    { id: "editor", step: 3, label: "Insight Info", shortLabel: "Info" },
  ];

  const activeIdx = phases.findIndex((p) => p.id === mode);
  const safeIdx = activeIdx >= 0 ? activeIdx : 0;

  return (
    <div
      role="navigation"
      aria-label="Insight creation steps"
      className={`flex items-center justify-center ${compact ? "gap-1.5" : "gap-2.5"}`}
    >
      {phases.map((phase, idx) => {
        const isActive = idx === safeIdx;
        const isDone = idx < safeIdx;
        const canClick = idx <= safeIdx;

        return (
          <div key={phase.id} className="flex items-center gap-1.5 sm:gap-2.5 min-w-0">
            <button
              type="button"
              disabled={!canClick}
              onClick={() => {
                if (canClick) onSelectPhase(phase.id);
              }}
              className={`inline-flex items-center gap-1.5 rounded-full border transition whitespace-nowrap ${
                compact ? "h-7 px-2.5 text-[11px]" : "h-8 px-3 text-[12px]"
              } ${
                isActive
                  ? "bg-white dark:bg-[#1b2133] border-[var(--accent-border)] text-[#c81e32] dark:text-[#ff7a85] font-bold shadow-[0_2px_10px_rgba(200,30,50,0.1)]"
                  : isDone
                    ? "bg-[#f1f5f9] dark:bg-white/[0.06] border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[#c81e32]/45 font-medium cursor-pointer"
                    : "bg-transparent border-transparent text-[var(--text-tertiary)] font-medium cursor-default"
              }`}
            >
              <span
                className={`inline-flex items-center justify-center rounded-full shrink-0 text-[10px] font-bold ${
                  compact ? "w-4 h-4" : "w-4.5 h-4.5"
                } ${
                  isActive
                    ? "bg-[#c81e32] text-white"
                    : isDone
                      ? "bg-[#0f766e] text-white"
                      : "bg-[#e2e8f0] dark:bg-white/[0.1] text-[var(--text-tertiary)]"
                }`}
              >
                {isDone ? (
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ) : (
                  phase.step
                )}
              </span>
              <span>{compact ? phase.shortLabel : phase.label}</span>
            </button>

            {idx < phases.length - 1 && (
              <span
                aria-hidden="true"
                className={`h-[1.5px] rounded-full shrink-0 transition-colors ${
                  compact ? "w-4" : "w-8"
                } ${idx < safeIdx ? "bg-[#c81e32]" : "bg-[#e2e8f0] dark:bg-white/[0.1]"}`}
              />
            )}
          </div>
        );
      })}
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
            <strong
              className={`block font-bold text-[var(--text-primary)] ${
                compact ? "text-[13.5px]" : "text-[14.5px]"
              }`}
            >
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
  const [editorTab, setEditorTab] = useState<InsightsEditorTab>("overview");
  const [sectionLoading, setSectionLoading] = useState(false);
  const [draft, setDraft] = useState<InsightArticle>(() => createEmptyInsightDraft());
  const [isNew, setIsNew] = useState(true);
  const [videoDurationHint, setVideoDurationHint] = useState("");
  const [pollTargetId, setPollTargetId] = useState<string>("global");
  const [pollQuestion, setPollQuestion] = useState("");
  const [pollOptions, setPollOptions] = useState<string[]>(["", ""]);
  const [newTagInput, setNewTagInput] = useState("");
  const [previewOptions, setPreviewOptions] = useState({
    showTag: true,
    showDuration: true,
    showContentType: true,
    showReadTime: true,
    showSummary: true,
  });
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

  const activeTabs = useMemo(
    () => (isNew ? NEW_INSIGHT_EDITOR_TABS : EDIT_INSIGHT_EDITOR_TABS),
    [isNew],
  );

  const activeTabIndex = useMemo(() => {
    const idx = activeTabs.findIndex((t) => t.id === editorTab);
    return idx >= 0 ? idx : 0;
  }, [activeTabs, editorTab]);

  const startCreate = () => {
    setPendingCategoryId(null);
    setIsNew(true);
    setVideoDurationHint("");
    setNewTagInput("");
    setViewMode("pick-category");
  };

  const confirmSelectedCategory = () => {
    if (!pendingCategoryId) return;
    if (isNew && draft.category === pendingCategoryId && draft.id) {
      triggerSectionTransition(() => {
        setViewMode("upload-media");
      });
      return;
    }
    triggerSectionTransition(() => {
      const catMeta =
        INSIGHT_CATEGORIES_META.find((c) => c.id === pendingCategoryId) ??
        INSIGHT_CATEGORIES_META[0];
      const baseDraft = createEmptyInsightDraft();
      setDraft({
        ...baseDraft,
        category: catMeta.id,
        coverImage: "",
      });
      setPollTargetId(baseDraft.id);
      setIsNew(true);
      setEditorTab("overview");
      setViewMode("upload-media");
    });
  };

  const goToUploadMediaPhase = () => {
    triggerSectionTransition(() => {
      setViewMode("upload-media");
    });
  };

  const goToInfoStepperPhase = () => {
    triggerSectionTransition(() => {
      if (!NEW_INSIGHT_EDITOR_TABS.some((t) => t.id === editorTab)) {
        setEditorTab("overview");
      }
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
      setEditorTab("media");
      setVideoDurationHint(article.videoDuration ?? "");
      setNewTagInput("");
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
    const next = activeTabs[activeTabIndex + 1];
    if (next) {
      selectEditorTab(next.id);
    }
  };

  const goPrevTab = () => {
    if (activeTabIndex > 0) {
      const prev = activeTabs[activeTabIndex - 1];
      if (prev) selectEditorTab(prev.id);
    } else if (isNew) {
      goToUploadMediaPhase();
    }
  };

  const cancelFlow = () => {
    if (loadingTimerRef.current !== null) {
      window.clearTimeout(loadingTimerRef.current);
      loadingTimerRef.current = null;
    }
    setSectionLoading(false);
    setPendingCategoryId(null);
    setViewMode("browse");
  };

  const handleBackNavigation = () => {
    if (viewMode === "editor" && isNew) {
      goToUploadMediaPhase();
      return;
    }
    if (viewMode === "upload-media") {
      setViewMode("pick-category");
      return;
    }
    cancelFlow();
  };

  useEffect(() => {
    onBrowseModeChange?.(viewMode === "browse");
    return () => {
      onBrowseModeChange?.(false);
    };
  }, [onBrowseModeChange, viewMode]);

  useEffect(() => {
    if (!backHandlerRef) return;
    backHandlerRef.current = () => {
      if (viewMode === "editor") {
        if (isNew) {
          goToUploadMediaPhase();
        } else {
          cancelFlow();
        }
        return true;
      }
      if (viewMode === "upload-media") {
        setViewMode("pick-category");
        return true;
      }
      if (viewMode === "pick-category") {
        cancelFlow();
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
        !`${item.title} ${item.category} ${item.contentType} ${item.summary}`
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

  const togglePreviewOption = (key: keyof typeof previewOptions) => {
    setPreviewOptions((prev) => ({ ...prev, [key]: !prev[key] }));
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

  const removeGalleryItem = (index: number) => {
    setDraft((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((_, idx) => idx !== index),
    }));
  };

  const updateGalleryCaption = (index: number, caption: string) => {
    setDraft((prev) => ({
      ...prev,
      gallery: prev.gallery.map((item, idx) => (idx === index ? { ...item, caption } : item)),
    }));
  };

  const addTag = () => {
    const clean = newTagInput.trim();
    if (!clean) return;
    setDraft((prev) =>
      prev.tags.includes(clean) ? prev : { ...prev, tags: [...prev.tags, clean] },
    );
    setNewTagInput("");
  };

  const removeTag = (tag: string) => {
    setDraft((prev) => ({ ...prev, tags: prev.tags.filter((t) => t !== tag) }));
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
          const format: "landscape" | "portrait" | undefined =
            probe.videoWidth > 0 && probe.videoHeight > 0
              ? probe.videoHeight > probe.videoWidth
                ? "portrait"
                : "landscape"
              : undefined;
          setVideoDurationHint(label);
          setDraft((prev) =>
            prev.videoSrc === url
              ? { ...prev, videoDuration: label, videoFormat: format ?? prev.videoFormat }
              : prev,
          );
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
      if (isNew) {
        setViewMode("upload-media");
      } else {
        setEditorTab("media");
      }
      return;
    }
    const savedArticle = saveInsightArticle({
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
        ? `Published insight "${savedArticle.title}".`
        : `Updated insight "${savedArticle.title}".`,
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
    activeTabs,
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
    newTagInput,
    setNewTagInput,
    previewOptions,
    togglePreviewOption,
    handleCreateAdminPoll,
    handleDeleteAdminPoll,
    startCreate,
    confirmSelectedCategory,
    goToUploadMediaPhase,
    goToInfoStepperPhase,
    startEdit,
    selectEditorTab,
    goNextTab,
    goPrevTab,
    cancelFlow,
    handleBackNavigation,
    updateField,
    handleImageFile,
    removeGalleryItem,
    updateGalleryCaption,
    addTag,
    removeTag,
    handleVideoFile,
    handleVideoLoadedMetadata,
    handleVideoFirstFrame,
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

export type InsightsManagementController = ReturnType<typeof useInsightsManagementState>;

export function InsightMediaUploadPhase({
  s,
  compact = false,
  hideHeader = false,
}: {
  s: InsightsManagementController;
  compact?: boolean;
  hideHeader?: boolean;
}) {
  const [phaseTab, setPhaseTab] = useState<"video" | "details">("video");
  const [draggingVideo, setDraggingVideo] = useState(false);

  const { draft, previewOptions } = s;
  const catMeta = getCategoryMeta(draft.category);
  const hasVideo = Boolean(draft.videoSrc);
  const isShort = draft.videoFormat === "portrait";
  const previewSrc = draft.videoPoster || draft.coverImage || "";

  const inputCls = compact
    ? "w-full h-9 px-3 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.05] border border-transparent focus:bg-white dark:focus:bg-[#141724] focus:border-[#c81e32] text-[12.5px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none transition"
    : "w-full h-10 px-3.5 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.05] border border-transparent focus:bg-white dark:focus:bg-[#141724] focus:border-[#c81e32] text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none transition";
  const labelCls =
    "block text-[10.5px] font-medium uppercase tracking-[0.05em] text-[var(--text-tertiary)] mb-1";

  const customizeOptions: {
    key: keyof typeof previewOptions;
    label: string;
    active: boolean;
  }[] = [
    { key: "showTag", label: "Category", active: previewOptions.showTag },
    { key: "showDuration", label: "Duration", active: previewOptions.showDuration },
    { key: "showContentType", label: "Format", active: previewOptions.showContentType },
    { key: "showReadTime", label: "Read Time", active: previewOptions.showReadTime },
    { key: "showSummary", label: "Summary", active: previewOptions.showSummary },
  ];

  const livePreviewBlock = (
    <div className="space-y-3">
      <div className="group rounded-[8px] bg-white dark:bg-[#191d2d] overflow-hidden shadow-[0_8px_24px_rgba(15,23,42,0.08)] dark:shadow-[0_10px_28px_rgba(0,0,0,0.45)]">
        {previewSrc ? (
          <InsightMediaFrame
            src={previewSrc}
            alt={draft.title || catMeta.label}
            isShort={isShort}
            compact={compact}
            className="aspect-[16/10]"
          >
            <div className="absolute inset-0 z-[1] bg-black/10 group-hover:bg-black/45 transition-colors duration-300 pointer-events-none" />
            {previewOptions.showTag && (
              <span
                style={{ backgroundColor: catMeta.accentColor }}
                className="absolute z-[2] top-0 left-0 h-5.5 px-2.5 rounded-br-[4px] text-[9.5px] font-bold tracking-[0.02em] text-white inline-flex items-center gap-1"
              >
                <span>{catMeta.label}</span>
                {isShort && <span>· Short</span>}
              </span>
            )}
            <span className="absolute z-[2] inset-0 grid place-items-center pointer-events-none">
              <span className="w-8.5 h-8.5 rounded-full bg-white/88 text-[#11131a] group-hover:bg-[#c81e32] group-hover:text-white border border-white/40 backdrop-blur-md shadow-md grid place-items-center transition-all duration-200">
                <PlayArrowRoundedIcon sx={{ fontSize: 18 }} />
              </span>
            </span>
            {previewOptions.showDuration && (
              <span className="absolute z-[2] bottom-1.5 right-1.5 px-1.5 py-0.5 rounded-[4px] bg-black/80 text-white text-[9.5px] font-bold tabular">
                {draft.videoDuration || "02:30"}
              </span>
            )}
          </InsightMediaFrame>
        ) : (
          <div className="relative aspect-[16/10] bg-black overflow-hidden">
            <video
              key={draft.videoSrc}
              src={draft.videoSrc}
              muted
              playsInline
              preload="metadata"
              className="w-full h-full object-cover bg-black"
            />
            <div className="absolute inset-0 bg-black/15" />
            {previewOptions.showTag && (
              <span
                style={{ backgroundColor: catMeta.accentColor }}
                className="absolute top-0 left-0 h-5.5 px-2.5 rounded-br-[4px] text-[9.5px] font-bold tracking-[0.02em] text-white inline-flex items-center gap-1"
              >
                <span>{catMeta.label}</span>
                {isShort && <span>· Short</span>}
              </span>
            )}
            <span className="absolute inset-0 grid place-items-center pointer-events-none">
              <span className="w-8.5 h-8.5 rounded-full bg-white/88 text-[#11131a] backdrop-blur-md shadow-md grid place-items-center">
                <PlayArrowRoundedIcon sx={{ fontSize: 18 }} />
              </span>
            </span>
            {previewOptions.showDuration && (
              <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded-[4px] bg-black/80 text-white text-[9.5px] font-bold tabular">
                {draft.videoDuration || "02:30"}
              </span>
            )}
          </div>
        )}

        <div className="p-3 space-y-1">
          {(previewOptions.showContentType || previewOptions.showReadTime) && (
            <div className="flex items-center justify-between gap-2 text-[10px] font-bold">
              {previewOptions.showContentType ? (
                <span className="text-[#c81e32] truncate">{draft.contentType}</span>
              ) : (
                <span />
              )}
              {previewOptions.showReadTime && (
                <span className="text-[var(--text-tertiary)] shrink-0 tabular">
                  {draft.readTime || "5 min read"}
                </span>
              )}
            </div>
          )}

          <strong className="block text-[13px] font-bold text-[var(--text-primary)] line-clamp-2 leading-snug">
            {draft.title.trim() || `Untitled ${catMeta.label} Insight`}
          </strong>

          {previewOptions.showSummary && (
            <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed line-clamp-2">
              {draft.summary.trim()
                ? truncateWords(draft.summary, 14)
                : "Short editorial summary will appear here on the Insights feed."}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {customizeOptions.map((opt) => (
          <button
            key={opt.key}
            type="button"
            onClick={() => s.togglePreviewOption(opt.key)}
            className={`h-7 px-2.5 rounded-full text-[11px] font-medium cursor-pointer transition border-0 ${
              opt.active
                ? "bg-[#c81e32] text-white"
                : "bg-[#f1f5f9] dark:bg-white/[0.06] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            {opt.label}
          </button>
        ))}

        <button
          type="button"
          onClick={() =>
            s.updateField("videoFormat", isShort ? "landscape" : "portrait")
          }
          className={`h-7 px-2.5 rounded-full text-[11px] font-medium cursor-pointer transition border-0 ${
            isShort
              ? "bg-[#11131a] dark:bg-white text-white dark:text-[#11131a]"
              : "bg-[#f1f5f9] dark:bg-white/[0.06] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          }`}
        >
          {isShort ? "Short 9:16" : "Landscape 16:9"}
        </button>
      </div>
    </div>
  );

  return (
    <div className={compact ? "space-y-4" : "space-y-5"}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        {!hideHeader ? (
          <h3
            className={`${
              compact ? "text-[15px]" : "text-[16.5px]"
            } font-bold tracking-[-0.015em] text-[var(--text-primary)] truncate`}
          >
            Upload Video &amp; Display Details
          </h3>
        ) : (
          <span className="text-[12.5px] font-bold text-[var(--text-secondary)]">
            Media &amp; Feed Display
          </span>
        )}

        <div
          role="tablist"
          aria-label="Insight video and display tabs"
          className="inline-flex items-center gap-1 p-1 rounded-full bg-[#f1f5f9]/85 dark:bg-white/[0.05] border border-[var(--border-subtle)]"
        >
          {(
            [
              { id: "video", label: "Video" },
              { id: "details", label: "Details" },
            ] as const
          ).map((tab) => {
            const active = phaseTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setPhaseTab(tab.id)}
                className={`relative isolate ${
                  compact ? "h-7.5 px-3.5 text-[11px]" : "h-8 px-4 text-[12px]"
                } rounded-full whitespace-nowrap border-0 bg-transparent cursor-pointer transition-colors ${
                  active
                    ? "text-[#c81e32] dark:text-[#ff7a85] font-bold"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-medium"
                }`}
              >
                {active && (
                  <m.span
                    layoutId={
                      compact
                        ? "mobile-insight-phase2-toggle-pill"
                        : "desktop-insight-phase2-toggle-pill"
                    }
                    transition={{ type: "spring", stiffness: 460, damping: 34 }}
                    className="absolute inset-0 z-0 rounded-full bg-white dark:bg-[#1b2133] border border-[var(--accent-border)] shadow-[0_2px_10px_rgba(200,30,50,0.1)]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        className={
          hasVideo && !compact
            ? "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            : "space-y-5"
        }
      >
        <div className={hasVideo && !compact ? "lg:col-span-7" : ""}>
          <AnimatePresence mode="wait">
            {phaseTab === "video" ? (
              <m.div
                key="insight-phase2-video"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: RV_EASE }}
                className="space-y-3"
              >
                {hasVideo ? (
                  <div className="space-y-3">
                    <div
                      className={`rounded-[8px] overflow-hidden bg-black w-full ${
                        isShort ? "aspect-[9/16] max-h-[360px] mx-auto" : "aspect-[16/9]"
                      }`}
                    >
                      <video
                        ref={s.videoPreviewRef}
                        key={draft.videoSrc}
                        src={draft.videoSrc}
                        poster={draft.videoPoster || undefined}
                        controls
                        playsInline
                        onLoadedMetadata={(e) =>
                          s.handleVideoLoadedMetadata(
                            e.currentTarget.duration,
                            e.currentTarget.videoWidth,
                            e.currentTarget.videoHeight,
                          )
                        }
                        onLoadedData={s.handleVideoFirstFrame}
                        className="w-full h-full object-contain bg-black"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <label className="h-8 px-3 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] hover:bg-[#e2e8f0] dark:hover:bg-white/[0.12] text-[11.5px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer transition">
                          <CloudUploadGlyph size={13} />
                          <span>Thumbnail</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              s.handleImageFile(e.target.files?.[0], "videoPoster");
                              e.target.value = "";
                            }}
                          />
                        </label>

                        <label className="h-8 px-3 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] hover:bg-[#e2e8f0] dark:hover:bg-white/[0.12] text-[11.5px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer transition">
                          <CloudUploadGlyph size={13} />
                          <span>Replace</span>
                          <input
                            type="file"
                            accept="video/*"
                            className="hidden"
                            onChange={(e) => {
                              s.handleVideoFile(e.target.files?.[0]);
                              e.target.value = "";
                            }}
                          />
                        </label>

                        {draft.videoPoster && (
                          <button
                            type="button"
                            onClick={() => s.updateField("videoPoster", "")}
                            className="h-8 px-3 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[11.5px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer transition border-0"
                          >
                            Clear Thumbnail
                          </button>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          s.updateField("videoSrc", "");
                          s.updateField("videoPoster", "");
                          s.updateField("videoDuration", "");
                        }}
                        className="h-8 px-3 rounded-full bg-[#fef2f2] dark:bg-[#c81e32]/15 text-[11.5px] font-bold text-[#c81e32] cursor-pointer transition border-0"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ) : (
                  <label
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDraggingVideo(true);
                    }}
                    onDragLeave={() => setDraggingVideo(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setDraggingVideo(false);
                      s.handleVideoFile(e.dataTransfer.files?.[0]);
                    }}
                    className={`flex flex-col items-center justify-center text-center gap-2.5 rounded-[8px] cursor-pointer transition ${
                      compact ? "py-10 px-4" : "py-16 px-6"
                    } ${
                      draggingVideo
                        ? "bg-[#c81e32]/[0.06]"
                        : "bg-[#f4f6f9] dark:bg-white/[0.04] hover:bg-[#eef2f6] dark:hover:bg-white/[0.06]"
                    }`}
                  >
                    <span className="w-12 h-12 rounded-full bg-[#c81e32]/[0.1] text-[#c81e32] grid place-items-center">
                      <CloudUploadGlyph size={22} />
                    </span>
                    <strong className="block text-[13.5px] font-bold text-[var(--text-primary)]">
                      Drop your insight video here, or browse
                    </strong>
                    <span className="mt-1 h-8.5 px-5 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white text-[12px] font-bold inline-flex items-center gap-1.5 transition">
                      <CloudUploadGlyph size={13} />
                      <span>Choose Video</span>
                    </span>
                    <input
                      type="file"
                      accept="video/*"
                      className="hidden"
                      onChange={(e) => {
                        s.handleVideoFile(e.target.files?.[0]);
                        e.target.value = "";
                      }}
                    />
                  </label>
                )}
              </m.div>
            ) : (
              <m.div
                key="insight-phase2-details"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: RV_EASE }}
                className="space-y-3"
              >
                <div>
                  <label className={labelCls}>Headline *</label>
                  <input
                    value={draft.title}
                    onChange={(e) => s.updateField("title", e.target.value)}
                    placeholder="e.g. How to Audit RERA Carpet Area Before Signing"
                    className={inputCls}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className={labelCls}>Format</label>
                    <ModernSelectDropdown
                      value={draft.contentType}
                      options={s.contentTypes}
                      onChange={(val) =>
                        s.updateField("contentType", val as InsightContentType)
                      }
                      compact={compact}
                      ariaLabel="Insight format"
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Read Time</label>
                    <input
                      value={draft.readTime}
                      onChange={(e) => s.updateField("readTime", e.target.value)}
                      placeholder="6 min read"
                      className={inputCls}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelCls}>Short Summary</label>
                  <textarea
                    value={draft.summary}
                    onChange={(e) => s.updateField("summary", e.target.value)}
                    rows={3}
                    placeholder="Concise summary displayed on the Insights card..."
                    className="w-full p-3 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.05] border border-transparent focus:bg-white dark:focus:bg-[#141724] focus:border-[#c81e32] text-[12.5px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none resize-none transition"
                  />
                </div>
              </m.div>
            )}
          </AnimatePresence>
        </div>

        {hasVideo && (
          <div className={!compact ? "lg:col-span-5" : ""}>
            {livePreviewBlock}
          </div>
        )}
      </div>
    </div>
  );
}

export function InsightEditorFields({
  s,
  compact = false,
}: {
  s: InsightsManagementController;
  compact?: boolean;
}) {
  const { draft } = s;

  if (s.editorTab === "media") {
    return <InsightMediaUploadPhase s={s} compact={compact} hideHeader />;
  }

  if (s.editorTab === "overview") {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className={INSIGHT_LABEL_CLASS}>Editorial Sections</span>
          <button
            type="button"
            onClick={s.addSection}
            className="h-7.5 px-3 rounded-full bg-[#c81e32] text-white text-[11.5px] font-bold inline-flex items-center gap-1 cursor-pointer border-0"
          >
            <Icon name="plus" size={12} />
            <span>Add Section</span>
          </button>
        </div>

        <div className="space-y-3">
          {draft.sections.map((sec, idx) => (
            <div
              key={sec.id}
              className="p-3.5 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.03] border border-[var(--border-subtle)] space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#c81e32]">
                  Section 0{idx + 1}
                </span>
                {draft.sections.length > 1 && (
                  <button
                    type="button"
                    onClick={() => s.removeSection(sec.id)}
                    className="text-[11px] font-bold text-[#c81e32] cursor-pointer bg-transparent border-0 p-0"
                  >
                    Remove
                  </button>
                )}
              </div>

              <input
                value={sec.heading}
                onChange={(e) => s.updateSection(sec.id, { heading: e.target.value })}
                placeholder="Section heading..."
                className={INSIGHT_INPUT_CLASS}
              />

              <textarea
                value={sec.paragraphs.join("\n\n")}
                onChange={(e) =>
                  s.updateSection(sec.id, {
                    paragraphs: e.target.value.split(/\n{2,}/),
                  })
                }
                rows={4}
                placeholder="Write editorial briefing content..."
                className="w-full p-3 rounded-[4px] bg-white dark:bg-[#141724] border border-[var(--border-subtle)] focus:border-[#c81e32] text-[13px] text-[var(--text-primary)] leading-relaxed focus:outline-none resize-y transition"
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (s.editorTab === "takeaways") {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className={INSIGHT_LABEL_CLASS}>Key Takeaways</span>
          <button
            type="button"
            onClick={s.addTakeaway}
            className="h-7.5 px-3 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[11.5px] font-bold text-[#c81e32] inline-flex items-center gap-1 cursor-pointer border-0"
          >
            <Icon name="plus" size={12} />
            <span>Add Point</span>
          </button>
        </div>

        <div className="space-y-2">
          {draft.keyTakeaways.map((point, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#c81e32]/10 text-[#c81e32] text-[10.5px] font-bold grid place-items-center shrink-0 tabular">
                {idx + 1}
              </span>
              <input
                value={point}
                onChange={(e) => s.updateTakeaway(idx, e.target.value)}
                placeholder={`Key takeaway #${idx + 1}...`}
                className={INSIGHT_INPUT_CLASS}
              />
              {draft.keyTakeaways.length > 1 && (
                <button
                  type="button"
                  onClick={() => s.removeTakeaway(idx)}
                  aria-label="Remove takeaway"
                  className="w-9 h-9 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] text-[var(--text-tertiary)] hover:text-[#c81e32] grid place-items-center shrink-0 cursor-pointer border-0"
                >
                  <Icon name="close" size={13} />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (s.editorTab === "images") {
    return (
      <div className="space-y-5">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className={INSIGHT_LABEL_CLASS}>Cover Image</span>
            <label className="h-7.5 px-3 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] hover:bg-[#e2e8f0] dark:hover:bg-white/[0.12] text-[11.5px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer transition">
              <CloudUploadGlyph size={13} />
              <span>{draft.coverImage ? "Replace Cover" : "Upload Cover"}</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  s.handleImageFile(e.target.files?.[0], "cover");
                  e.target.value = "";
                }}
              />
            </label>
          </div>

          {draft.coverImage ? (
            <UploadedMediaPreview
              src={draft.coverImage}
              alt={draft.title || "Cover preview"}
              onRemove={() => s.updateField("coverImage", "")}
              className="w-full aspect-[16/8]"
            />
          ) : (
            <label className="w-full py-8 px-4 rounded-[8px] border border-dashed border-[var(--border-strong)] hover:border-[#c81e32] bg-[#f8fafc] dark:bg-white/[0.03] flex flex-col items-center justify-center gap-2 text-center cursor-pointer transition">
              <CloudUploadGlyph size={22} className="text-[#c81e32]" />
              <span className="text-[12.5px] font-bold text-[var(--text-primary)]">
                Upload Cover Image
              </span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  s.handleImageFile(e.target.files?.[0], "cover");
                  e.target.value = "";
                }}
              />
            </label>
          )}
        </div>

        <div className="pt-4 border-t border-[var(--border-subtle)] space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className={INSIGHT_LABEL_CLASS}>Visual Exhibits &amp; Gallery</span>
            <label className="h-7.5 px-3 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white text-[11.5px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition">
              <Icon name="plus" size={12} />
              <span>Add Image</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  s.handleImageFile(e.target.files?.[0], "gallery");
                  e.target.value = "";
                }}
              />
            </label>
          </div>

          {draft.gallery.length === 0 ? (
            <p className="text-[12px] text-[var(--text-tertiary)]">
              No exhibit images attached yet. Upload charts, site photos, or infographics shown in the Insight info dialog.
            </p>
          ) : (
            <div className={compact ? "grid grid-cols-1 gap-3" : "grid grid-cols-2 gap-3.5"}>
              {draft.gallery.map((item, idx) => (
                <div key={`${item.url}-${idx}`} className="space-y-1.5">
                  <UploadedMediaPreview
                    src={item.url}
                    alt={item.caption || `Exhibit ${idx + 1}`}
                    onRemove={() => s.removeGalleryItem(idx)}
                    className="w-full aspect-[16/10]"
                  />
                  <input
                    value={item.caption}
                    onChange={(e) => s.updateGalleryCaption(idx, e.target.value)}
                    placeholder="Caption..."
                    className={INSIGHT_INPUT_CLASS}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (s.editorTab === "details") {
    return (
      <div className="space-y-4">
        <div className={`grid ${compact ? "grid-cols-1 gap-3" : "grid-cols-2 gap-3.5"}`}>
          <div>
            <label className={INSIGHT_LABEL_CLASS}>Category</label>
            <ModernSelectDropdown
              value={draft.category}
              options={s.categoriesMeta.map((cat) => cat.id)}
              onChange={(next) => s.updateField("category", next as InsightCategoryId)}
              compact={compact}
              ariaLabel="Category"
            />
          </div>
          <div>
            <label className={INSIGHT_LABEL_CLASS}>Format</label>
            <ModernSelectDropdown
              value={draft.contentType}
              options={s.contentTypes}
              onChange={(next) => s.updateField("contentType", next as InsightContentType)}
              compact={compact}
              ariaLabel="Format"
            />
          </div>
          <div>
            <label className={INSIGHT_LABEL_CLASS}>Difficulty</label>
            <ModernSelectDropdown
              value={draft.difficulty}
              options={s.difficulties}
              onChange={(next) => s.updateField("difficulty", next as InsightDifficulty)}
              compact={compact}
              ariaLabel="Difficulty"
            />
          </div>
          <div>
            <label className={INSIGHT_LABEL_CLASS}>Read Time</label>
            <input
              value={draft.readTime}
              onChange={(e) => s.updateField("readTime", e.target.value)}
              placeholder="6 min read"
              className={INSIGHT_INPUT_CLASS}
            />
          </div>
          <div>
            <label className={INSIGHT_LABEL_CLASS}>Author Name</label>
            <input
              value={draft.authorName}
              onChange={(e) => s.updateField("authorName", e.target.value)}
              className={INSIGHT_INPUT_CLASS}
            />
          </div>
          <div>
            <label className={INSIGHT_LABEL_CLASS}>Author Role</label>
            <input
              value={draft.authorRole}
              onChange={(e) => s.updateField("authorRole", e.target.value)}
              placeholder="Real Estate Research Analyst"
              className={INSIGHT_INPUT_CLASS}
            />
          </div>
        </div>

        <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)]">
          <span className={INSIGHT_LABEL_CLASS}>Tags</span>
          <div className="flex items-center gap-2">
            <input
              value={s.newTagInput}
              onChange={(e) => s.setNewTagInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  s.addTag();
                }
              }}
              placeholder="Add topic tag (e.g. RERA, Carpet Area)..."
              className={INSIGHT_INPUT_CLASS}
            />
            <button
              type="button"
              onClick={s.addTag}
              className="h-10 px-4 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] hover:bg-[#e2e8f0] dark:hover:bg-white/[0.12] text-[12px] font-bold text-[var(--text-primary)] shrink-0 cursor-pointer border-0 transition"
            >
              Add
            </button>
          </div>
          {draft.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {draft.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 h-7 px-2.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[11.5px] font-medium text-[var(--text-primary)]"
                >
                  <span>#{tag}</span>
                  <button
                    type="button"
                    onClick={() => s.removeTag(tag)}
                    aria-label={`Remove ${tag}`}
                    className="text-[var(--text-tertiary)] hover:text-[#c81e32] bg-transparent border-0 p-0 cursor-pointer"
                  >
                    <Icon name="close" size={11} />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <AdminPollsManagerPanel
      compact={compact}
      articles={s.articles}
      adminPolls={s.adminPolls}
      pollTargetId={s.pollTargetId}
      onChangeTargetId={s.setPollTargetId}
      pollQuestion={s.pollQuestion}
      onChangeQuestion={s.setPollQuestion}
      pollOptions={s.pollOptions}
      onChangeOptions={s.setPollOptions}
      onPublish={s.handleCreateAdminPoll}
      onDelete={s.handleDeleteAdminPoll}
      editorArticle={{ id: draft.id, title: draft.title }}
    />
  );
}

export { formatViewsCompact, getCategoryMeta, InsightMediaFrame, truncateWords };
export type { InsightCategoryId, InsightContentType, InsightDifficulty };
