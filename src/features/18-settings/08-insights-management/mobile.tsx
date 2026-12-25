import { useEffect, useRef } from "react";
import { AnimatePresence, m } from "framer-motion";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import {
  Icon,
  Modern3DTabIcon,
  RV_EASE,
  RV_SPRING,
} from "../../../components/common";
import { useHorizontalTabOverflow } from "../../12-project-detail/data";
import {
  AdminPollsManagerPanel,
  CreateInsightPhaseBar,
  formatViewsCompact,
  getCategoryMeta,
  InsightCategoryDropdown,
  InsightEditorFields,
  InsightMediaFrame,
  InsightMediaUploadPhase,
  InsightSectionSkeleton,
  truncateWords,
  useInsightsManagementState,
  type SettingsInsightsManagementProps,
} from "./data";

function MobileGridIcon({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

function MobileListIcon({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="8" y1="6" x2="21" y2="6" />
      <line x1="8" y1="12" x2="21" y2="12" />
      <line x1="8" y1="18" x2="21" y2="18" />
      <circle cx="4" cy="6" r="1" fill="currentColor" />
      <circle cx="4" cy="12" r="1" fill="currentColor" />
      <circle cx="4" cy="18" r="1" fill="currentColor" />
    </svg>
  );
}

export function MobileSettingsInsightsManagement(props: SettingsInsightsManagementProps) {
  const s = useInsightsManagementState(props);
  const topAnchorRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const tabOverflow = useHorizontalTabOverflow(
    `${s.viewMode}-${s.isNew}-${s.editorTab}-${s.activeTabs.length}`,
  );
  const { updateOverflow } = tabOverflow;

  useEffect(() => {
    if (s.viewMode !== "editor") return;
    const activeEl = tabRefs.current[s.editorTab];
    activeEl?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    updateOverflow();
    const timer = window.setTimeout(updateOverflow, 340);
    return () => window.clearTimeout(timer);
  }, [s.viewMode, s.editorTab, updateOverflow]);

  useEffect(() => {
    if (!s.sectionLoading) return;
    topAnchorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [s.sectionLoading, s.editorTab]);

  const scrollToTop = () => {
    topAnchorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const activeCategoryMeta = getCategoryMeta(s.draft.category);

  return (
    <div ref={topAnchorRef} className="space-y-3">
      {s.isNew && s.viewMode !== "browse" && (
        <div className="pt-0.5">
          <CreateInsightPhaseBar
            mode={s.viewMode}
            compact
            onSelectPhase={(phase) => {
              if (phase === "pick-category") {
                s.setViewMode("pick-category");
              } else if (phase === "upload-media") {
                s.goToUploadMediaPhase();
              } else {
                s.goToInfoStepperPhase();
              }
            }}
          />
        </div>
      )}

      <AnimatePresence mode="wait">
        {s.viewMode === "pick-category" && (
          <m.div
            key="mobile-pick-category"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: RV_EASE }}
            className="space-y-3"
          >
            <h3 className="text-[15px] font-medium tracking-[-0.01em] text-[var(--text-primary)]">
              Select Insight Category
            </h3>

            <div role="listbox" aria-label="Insight categories" className="grid grid-cols-1 gap-2.5">
              {s.categoriesMeta.map((cat) => {
                const selected = s.pendingCategoryId === cat.id;
                return (
                  <div
                    key={cat.id}
                    role="option"
                    aria-selected={selected}
                    tabIndex={0}
                    onClick={() => s.setPendingCategoryId(cat.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        s.setPendingCategoryId(cat.id);
                      }
                    }}
                    className={`text-left px-4 py-3.5 rounded-[8px] border transition flex items-center gap-3 ${
                      selected
                        ? "bg-[#c81e32]/[0.04] border-[#c81e32] shadow-[0_6px_16px_rgba(200,30,50,0.08)]"
                        : "bg-white dark:bg-[#141724] border-[var(--border-subtle)] shadow-[0_2px_8px_rgba(15,23,42,0.04)]"
                    }`}
                  >
                    <Modern3DTabIcon
                      name={cat.icon}
                      active={selected}
                      size={26}
                      className="shrink-0"
                    />
                    <span
                      className={`text-[13.5px] font-medium leading-snug truncate ${
                        selected ? "text-[#c81e32]" : "text-[var(--text-primary)]"
                      }`}
                    >
                      {cat.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="pt-1 flex justify-end">
              <button
                type="button"
                disabled={!s.pendingCategoryId}
                onClick={s.confirmSelectedCategory}
                className="h-9 px-5 rounded-full bg-[#c81e32] disabled:bg-[#cbd5e1] dark:disabled:bg-white/10 text-white disabled:text-[var(--text-tertiary)] text-[12px] font-medium disabled:cursor-not-allowed transition rv-pressable"
              >
                Next
              </button>
            </div>
          </m.div>
        )}

        {s.viewMode === "upload-media" && (
          <m.div
            key="mobile-upload-media"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: RV_EASE }}
            className="space-y-3"
          >
            <InsightMediaUploadPhase s={s} compact />

            <div className="pt-1 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => s.setViewMode("pick-category")}
                className="h-8.5 px-4 rounded-full bg-[#f1f5f9] dark:bg-white/[0.06] border-0 text-[12px] font-medium text-[var(--text-primary)]"
              >
                Previous
              </button>

              <button
                type="button"
                onClick={s.goToInfoStepperPhase}
                className="h-8.5 px-5 rounded-full bg-[#c81e32] text-white text-[12px] font-medium rv-pressable inline-flex items-center gap-1"
              >
                <span>Next: Info</span>
                <Icon name="arrow" size={11} />
              </button>
            </div>
          </m.div>
        )}

        {s.viewMode === "editor" && (
          <m.div
            key="mob-insights-editor"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: RV_EASE }}
            className="space-y-3.5 pt-0.5 pb-3"
          >
            <header className="flex items-center gap-2 min-w-0">
              <Modern3DTabIcon
                name={activeCategoryMeta.icon}
                active
                size={20}
                className="shrink-0"
              />
              <div className="flex items-center gap-1.5 min-w-0">
                <h3 className="text-[14.5px] font-bold tracking-[-0.015em] text-[var(--text-primary)] truncate">
                  {s.draft.title.trim() ||
                    (s.isNew ? `New ${activeCategoryMeta.label}` : activeCategoryMeta.label)}
                </h3>
                <span className="px-1.5 py-0.5 rounded-[4px] bg-[#f1f5f9] dark:bg-white/[0.08] text-[9px] font-bold uppercase tracking-[0.06em] text-[var(--text-secondary)] shrink-0">
                  {activeCategoryMeta.label}
                </span>
              </div>
            </header>

            <div className="flex items-center gap-1.5">
              <AnimatePresence initial={false}>
                {tabOverflow.canScrollLeft && (
                  <m.button
                    key="mobile-insight-tab-prev"
                    type="button"
                    initial={{ opacity: 0, scale: 0.75, width: 0 }}
                    animate={{ opacity: 1, scale: 1, width: 26 }}
                    exit={{ opacity: 0, scale: 0.75, width: 0 }}
                    transition={{ duration: 0.16, ease: RV_EASE }}
                    onClick={() => tabOverflow.scrollBy("left")}
                    aria-label="Scroll sections left"
                    className="h-6.5 rounded-full inline-flex items-center justify-center shrink-0 overflow-hidden bg-white dark:bg-[#1b2030] border border-[var(--border-subtle)] text-[var(--text-primary)]"
                  >
                    <Icon name="chevron" size={12} className="rotate-180" />
                  </m.button>
                )}
              </AnimatePresence>

              <div
                ref={tabOverflow.scrollerRef}
                role="tablist"
                aria-label="Insight information steps"
                className="w-fit max-w-full min-w-0 inline-flex items-center gap-0.5 p-1 rounded-full bg-[#f1f5f9]/85 dark:bg-white/[0.05] border border-[var(--border-subtle)] overflow-x-auto no-scrollbar scroll-smooth"
              >
                {s.activeTabs.map((tab) => {
                  const active = s.editorTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      ref={(el) => {
                        tabRefs.current[tab.id] = el;
                      }}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => s.selectEditorTab(tab.id)}
                      className={`relative isolate h-7 px-2.5 rounded-full inline-flex items-center gap-1 text-[11px] whitespace-nowrap shrink-0 border-0 bg-transparent ${
                        active
                          ? "text-[#c81e32] dark:text-[#ff7a85] font-bold"
                          : "text-[var(--text-secondary)] font-medium"
                      }`}
                    >
                      {active && (
                        <m.span
                          layoutId="mobile-insights-mgmt-tab-pill"
                          transition={RV_SPRING}
                          className="absolute inset-0 z-0 rounded-full bg-white dark:bg-[#1b2133] border border-[var(--accent-border)] shadow-[0_2px_8px_rgba(200,30,50,0.1)]"
                        />
                      )}
                      <Modern3DTabIcon
                        name={tab.icon3d}
                        active={active}
                        size={14}
                        className="relative z-10 shrink-0"
                      />
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence initial={false}>
                {tabOverflow.canScrollRight && (
                  <m.button
                    key="mobile-insight-tab-next"
                    type="button"
                    initial={{ opacity: 0, scale: 0.75, width: 0 }}
                    animate={{ opacity: 1, scale: 1, width: 26 }}
                    exit={{ opacity: 0, scale: 0.75, width: 0 }}
                    transition={{ duration: 0.16, ease: RV_EASE }}
                    onClick={() => tabOverflow.scrollBy("right")}
                    aria-label="Scroll sections right"
                    className="h-6.5 rounded-full inline-flex items-center justify-center shrink-0 overflow-hidden bg-white dark:bg-[#1b2030] border border-[var(--border-subtle)] text-[var(--text-primary)]"
                  >
                    <Icon name="chevron" size={12} />
                  </m.button>
                )}
              </AnimatePresence>
            </div>

            <div className="space-y-3 pt-0.5">
              <AnimatePresence mode="wait">
                {s.sectionLoading ? (
                  <m.div
                    key={`mobile-skeleton-${s.editorTab}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.14 }}
                  >
                    <InsightSectionSkeleton compact />
                  </m.div>
                ) : (
                  <m.div
                    key={`mobile-tab-${s.editorTab}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18, ease: RV_EASE }}
                  >
                    <InsightEditorFields s={s} compact />
                  </m.div>
                )}
              </AnimatePresence>
            </div>

            <footer className="pt-2 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={s.goPrevTab}
                disabled={s.activeTabIndex === 0 && !s.isNew}
                className="h-8.5 px-4 rounded-full bg-[#f1f5f9] dark:bg-white/[0.06] border-0 text-[12px] font-medium text-[var(--text-primary)] disabled:opacity-35"
              >
                Previous
              </button>

              {s.activeTabIndex < s.activeTabs.length - 1 ? (
                <button
                  type="button"
                  onClick={s.goNextTab}
                  className="h-8.5 px-5 rounded-full bg-[#c81e32] text-white text-[12px] font-medium rv-pressable inline-flex items-center gap-1"
                >
                  <span>Next</span>
                  <Icon name="arrow" size={11} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => s.saveDraft("published")}
                  className="h-8.5 px-5 rounded-full bg-[#c81e32] text-white text-[12px] font-medium rv-pressable"
                >
                  {s.isNew ? "Publish Insight" : "Update Insight"}
                </button>
              )}
            </footer>
          </m.div>
        )}
      </AnimatePresence>

      {s.viewMode === "browse" && (
        <div className="space-y-3">
          <div className="inline-flex items-center p-1 rounded-full bg-[#f1f5f9]/90 dark:bg-white/[0.06] border border-[var(--border-subtle)] w-full">
            {(
              [
                { id: "all", label: "All Insights" },
                { id: "saved", label: `Saved (${s.savedCount})` },
                { id: "polls", label: `Polls (${s.adminPolls.length})` },
              ] as const
            ).map((tab) => {
              const active = s.browseScope === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    s.setBrowseScope(tab.id);
                    if (tab.id === "polls") s.setPollTargetId("global");
                  }}
                  className={`relative isolate flex-1 h-8 px-3 rounded-full text-[11.5px] font-medium border-0 transition ${
                    active ? "text-white" : "text-[var(--text-secondary)]"
                  }`}
                >
                  {active && (
                    <m.span
                      layoutId="mobile-settings-insights-scope"
                      transition={RV_SPRING}
                      className="absolute inset-0 z-0 rounded-full bg-[#c81e32]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {s.browseScope === "polls" ? (
            <AdminPollsManagerPanel
              compact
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
            />
          ) : (
            <>
              <div className="flex items-center gap-1.5">
                <div className="relative flex-1 min-w-0">
                  <Icon
                    name="search"
                    size={14}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] pointer-events-none"
                  />
                  <input
                    value={s.searchQuery}
                    onChange={(e) => s.setSearchQuery(e.target.value)}
                    placeholder="Search insights..."
                    aria-label="Search insights"
                    className="w-full h-9 pl-8.5 pr-7 rounded-full bg-white/90 dark:bg-[#141724] backdrop-blur-md border border-[var(--border-subtle)] text-[12px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[#c81e32]"
                  />
                  {s.searchQuery && (
                    <button
                      type="button"
                      onClick={() => s.setSearchQuery("")}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]"
                    >
                      <Icon name="close" size={12} />
                    </button>
                  )}
                </div>

                <InsightCategoryDropdown
                  value={s.categoryFilter}
                  onChange={s.setCategoryFilter}
                  compact
                />

                <div className="inline-flex items-center p-0.5 rounded-full bg-[#f1f5f9]/90 dark:bg-white/[0.06] border border-[var(--border-subtle)] shrink-0">
                  <button
                    type="button"
                    onClick={() => s.setLayoutMode("grid")}
                    aria-label="Grid view"
                    className={`h-7.5 w-7.5 rounded-full inline-flex items-center justify-center ${
                      s.layoutMode === "grid"
                        ? "rv-accent-fill text-white"
                        : "text-[var(--text-secondary)]"
                    }`}
                  >
                    <MobileGridIcon size={13} />
                  </button>
                  <button
                    type="button"
                    onClick={() => s.setLayoutMode("list")}
                    aria-label="List view"
                    className={`h-7.5 w-7.5 rounded-full inline-flex items-center justify-center ${
                      s.layoutMode === "list"
                        ? "rv-accent-fill text-white"
                        : "text-[var(--text-secondary)]"
                    }`}
                  >
                    <MobileListIcon size={13} />
                  </button>
                </div>
              </div>

              {s.filteredArticles.length === 0 ? (
                <div className="p-6 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.02] border border-dashed border-[var(--border-strong)] text-center space-y-2">
                  <strong className="block text-[13px] font-bold text-[var(--text-primary)]">
                    No insights found
                  </strong>
                  <button
                    type="button"
                    onClick={() => {
                      s.setSearchQuery("");
                      s.setCategoryFilter("all");
                    }}
                    className="h-8 px-3 rounded-full bg-white dark:bg-white/[0.06] border border-[var(--border-strong)] text-[11.5px] font-bold text-[var(--text-primary)]"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className={s.layoutMode === "grid" ? "grid grid-cols-1 gap-3" : "space-y-2.5"}>
                  {s.filteredArticles.map((article) => {
                    const catMeta = getCategoryMeta(article.category);
                    const isShort = article.videoFormat === "portrait";
                    const isList = s.layoutMode === "list";

                    return (
                      <article
                        key={article.id}
                        className={`group ios-card rounded-[8px] overflow-hidden ${
                          isList ? "flex items-stretch" : "flex flex-col justify-between"
                        }`}
                      >
                        <div
                          onClick={() => {
                            s.startEdit(article);
                            scrollToTop();
                          }}
                          className={`shrink-0 cursor-pointer ${
                            isList ? "w-[116px]" : ""
                          }`}
                        >
                          <InsightMediaFrame
                            src={article.videoPoster || article.coverImage}
                            alt={article.title}
                            isShort={isShort}
                            compact
                            className={isList ? "h-full" : "aspect-[16/10]"}
                          >
                            <div className="absolute inset-0 z-[1] bg-black/10 pointer-events-none" />

                            {!isList && (
                              <span
                                style={{ backgroundColor: catMeta.accentColor }}
                                className="absolute z-[2] top-0 left-0 h-5 px-2 rounded-br-[4px] text-[9px] font-bold tracking-[0.02em] text-white inline-flex items-center gap-1"
                              >
                                <span>{catMeta.label}</span>
                                {isShort && <span>· Short</span>}
                              </span>
                            )}

                            {article.videoSrc && (
                              <>
                                <span className="absolute z-[2] inset-0 grid place-items-center pointer-events-none">
                                  <span className="w-7.5 h-7.5 rounded-full bg-white/88 text-[#11131a] border border-white/40 backdrop-blur-md shadow-[0_4px_12px_rgba(0,0,0,0.22)] grid place-items-center">
                                    <PlayArrowRoundedIcon sx={{ fontSize: 16 }} />
                                  </span>
                                </span>

                                {!isList && article.videoDuration && (
                                  <span className="pointer-events-none absolute z-[2] bottom-1.5 right-1.5 px-1.5 py-0.5 rounded-[4px] bg-black/75 text-white text-[9.5px] font-bold tabular">
                                    {article.videoDuration}
                                  </span>
                                )}
                              </>
                            )}
                          </InsightMediaFrame>
                        </div>

                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div className="p-2.5 pb-2 space-y-1">
                            <div className="flex items-center justify-between gap-1.5 text-[10px] font-bold">
                              <span className="text-[#c81e32] truncate">
                                {article.contentType}
                              </span>
                              <span className="text-[var(--text-tertiary)] shrink-0 tabular">
                                {isList
                                  ? formatViewsCompact(article.viewsCount)
                                  : `${article.readTime} · ${formatViewsCompact(article.viewsCount)}`}
                              </span>
                            </div>

                            <strong className="block text-[13px] font-bold text-[var(--text-primary)] line-clamp-2 leading-snug">
                              {article.title}
                            </strong>

                            {!isList && (
                              <p className="text-[11px] text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                                {truncateWords(article.summary, 14)}
                              </p>
                            )}
                          </div>

                          <div className="flex items-center justify-between gap-2 px-2.5 pb-2.5 pt-2 border-t border-[var(--border-subtle)]">
                            <button
                              type="button"
                              onClick={() => s.handleDelete(article)}
                              aria-label="Delete insight"
                              className="w-6.5 h-6.5 rounded-full bg-transparent border border-[var(--border-subtle)] text-[#c81e32] grid place-items-center"
                            >
                              <svg
                                width="12"
                                height="12"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.1"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                              >
                                <polyline points="3 6 5 6 21 6" />
                                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                                <path d="M10 11v6" />
                                <path d="M14 11v6" />
                                <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                              </svg>
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                s.startEdit(article);
                                scrollToTop();
                              }}
                              className="h-6.5 px-2.5 rounded-full rv-accent-fill text-white text-[10.5px] font-bold inline-flex items-center justify-center gap-1 border-0"
                            >
                              <span>Edit</span>
                              <Icon name="arrow" size={11} />
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
