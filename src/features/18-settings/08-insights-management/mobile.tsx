import { useEffect, useRef } from "react";
import { AnimatePresence, m } from "framer-motion";
import {
  CloudUploadGlyph,
  GlassReveal,
  Icon,
  Modern3DTabIcon,
  RV_EASE,
  RV_SPRING,
} from "../../../components/common";
import type {
  InsightCategoryId,
  InsightContentType,
} from "../../../lib/insights-store";
import { useHorizontalTabOverflow } from "../../12-project-detail/data";
import { InsightMediaFrame } from "../../06-insights/data";
import { ModernSelectDropdown } from "../07-project-configuration/data";
import {
  AdminPollsManagerPanel,
  EDITOR_TABS,
  INSIGHT_INPUT_CLASS,
  INSIGHT_LABEL_CLASS,
  InsightCategoryDropdown,
  InsightSectionSkeleton,
  useInsightsManagementState,
  type SettingsInsightsManagementProps,
} from "./data";

export function MobileSettingsInsightsManagement(props: SettingsInsightsManagementProps) {
  const s = useInsightsManagementState(props);
  const topAnchorRef = useRef<HTMLDivElement | null>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const posterInputRef = useRef<HTMLInputElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const tabOverflow = useHorizontalTabOverflow(`${s.viewMode}-${s.editorTab}-${EDITOR_TABS.length}`);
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

  return (
    <div ref={topAnchorRef} className="space-y-3">
      <input
        ref={coverInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          s.handleImageFile(e.target.files?.[0], "cover");
          e.target.value = "";
        }}
      />
      <input
        ref={videoInputRef}
        type="file"
        accept="video/*"
        className="hidden"
        onChange={(e) => {
          s.handleVideoFile(e.target.files?.[0]);
          e.target.value = "";
        }}
      />
      <input
        ref={posterInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          s.handleImageFile(e.target.files?.[0], "videoPoster");
          e.target.value = "";
        }}
      />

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

        {s.viewMode === "editor" && (
          <m.div
            key="mob-insights-editor"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: RV_EASE }}
            className="space-y-3 pt-0 pb-3"
          >
            <h3 className="text-center text-[15px] font-medium tracking-[-0.01em] text-[var(--text-primary)] truncate">
              {s.isNew
                ? `New ${s.draft.category} Insight`
                : s.draft.title || "Edit Insight"}
            </h3>

            <div className="flex items-center justify-center gap-1.5 max-w-full">
              <AnimatePresence initial={false}>
                {tabOverflow.canScrollLeft && (
                  <m.button
                    key="mobile-insight-tab-prev"
                    type="button"
                    initial={{ opacity: 0, scale: 0.75, width: 0 }}
                    animate={{ opacity: 1, scale: 1, width: 28 }}
                    exit={{ opacity: 0, scale: 0.75, width: 0 }}
                    transition={{ duration: 0.16, ease: RV_EASE }}
                    onClick={() => tabOverflow.scrollBy("left")}
                    aria-label="Scroll sections left"
                    className="h-7 rounded-full inline-flex items-center justify-center shrink-0 overflow-hidden bg-white dark:bg-[#141724] border border-[var(--border-strong)] text-[var(--text-primary)] shadow-sm"
                  >
                    <Icon name="chevron" size={12} className="rotate-180" />
                  </m.button>
                )}
              </AnimatePresence>

              <div className="w-fit max-w-full min-w-0 p-1 rounded-full bg-[#f4f6f9] dark:bg-white/[0.05] border border-[var(--border-subtle)] overflow-hidden">
                <div
                  ref={tabOverflow.scrollerRef}
                  role="tablist"
                  aria-label="Insight editor sections"
                  className="flex items-center gap-0.5 overflow-x-auto no-scrollbar scroll-smooth rounded-full"
                >
                  {EDITOR_TABS.map((tab) => {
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
                        className={`relative isolate h-7.5 px-2.5 rounded-full text-[11px] inline-flex items-center gap-1 shrink-0 whitespace-nowrap bg-transparent border-0 ${
                          active
                            ? "text-white font-medium"
                            : "text-[var(--text-secondary)] font-medium"
                        }`}
                      >
                        {active && (
                          <m.span
                            layoutId="mobile-insights-mgmt-tab-pill"
                            transition={RV_SPRING}
                            className="absolute inset-0 z-0 rounded-full bg-[#c81e32]"
                          />
                        )}
                        <Modern3DTabIcon
                          name={tab.icon3d}
                          active={active}
                          size={14}
                          className="relative z-10"
                        />
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <AnimatePresence initial={false}>
                {tabOverflow.canScrollRight && (
                  <m.button
                    key="mobile-insight-tab-next"
                    type="button"
                    initial={{ opacity: 0, scale: 0.75, width: 0 }}
                    animate={{ opacity: 1, scale: 1, width: 28 }}
                    exit={{ opacity: 0, scale: 0.75, width: 0 }}
                    transition={{ duration: 0.16, ease: RV_EASE }}
                    onClick={() => tabOverflow.scrollBy("right")}
                    aria-label="Scroll sections right"
                    className="h-7 rounded-full inline-flex items-center justify-center shrink-0 overflow-hidden bg-white dark:bg-[#141724] border border-[var(--border-strong)] text-[var(--text-primary)] shadow-sm"
                  >
                    <Icon name="chevron" size={12} />
                  </m.button>
                )}
              </AnimatePresence>
            </div>

            <div>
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
                ) : s.editorTab === "article" ? (
                  <m.div
                    key="mobile-tab-article"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18, ease: RV_EASE }}
                    className="space-y-3"
                  >
                    <div>
                      <label className={INSIGHT_LABEL_CLASS}>Headline *</label>
                      <input
                        value={s.draft.title}
                        onChange={(e) => s.updateField("title", e.target.value)}
                        placeholder="Enter insight headline..."
                        className={INSIGHT_INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={INSIGHT_LABEL_CLASS}>Reading Short Summary</label>
                      <textarea
                        value={s.draft.summary}
                        onChange={(e) => s.updateField("summary", e.target.value)}
                        rows={4}
                        placeholder="Short editorial paragraph..."
                        className="w-full p-3 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] text-[12.5px] text-[var(--text-primary)] resize-none focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-1 gap-2.5">
                      <div>
                        <label className={INSIGHT_LABEL_CLASS}>Category</label>
                        <ModernSelectDropdown
                          value={s.draft.category}
                          options={s.categoriesMeta.map((cat) => cat.id)}
                          onChange={(next) =>
                            s.updateField("category", next as InsightCategoryId)
                          }
                          compact
                          ariaLabel="Category"
                        />
                      </div>
                      <div>
                        <label className={INSIGHT_LABEL_CLASS}>Format</label>
                        <ModernSelectDropdown
                          value={s.draft.contentType}
                          options={s.contentTypes}
                          onChange={(next) =>
                            s.updateField("contentType", next as InsightContentType)
                          }
                          compact
                          ariaLabel="Format"
                        />
                      </div>
                    </div>
                  </m.div>
                ) : s.editorTab === "media" ? (
                  <m.div
                    key="mobile-tab-media"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18, ease: RV_EASE }}
                    className="space-y-4"
                  >
                    <div className="space-y-2">
                      <span className={INSIGHT_LABEL_CLASS}>Cover Image</span>
                      {s.draft.coverImage ? (
                        <>
                          <div className="aspect-[16/9] rounded-[8px] overflow-hidden bg-black border border-[var(--border-subtle)]">
                            <img
                              src={s.draft.coverImage}
                              alt="Cover"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={() => coverInputRef.current?.click()}
                              className="h-9 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[12px] font-bold text-[var(--text-primary)] inline-flex items-center justify-center gap-1.5"
                            >
                              <CloudUploadGlyph size={14} />
                              <span>Replace</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => s.updateField("coverImage", "")}
                              className="h-9 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[12px] font-bold text-[#c81e32]"
                            >
                              Remove
                            </button>
                          </div>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => coverInputRef.current?.click()}
                          className="w-full py-6 px-3 rounded-[8px] border border-dashed border-[var(--border-strong)] bg-[#f8fafc] dark:bg-white/[0.03] flex flex-col items-center justify-center gap-1.5 text-center"
                        >
                          <CloudUploadGlyph size={20} className="text-[#c81e32]" />
                          <span className="text-[12.5px] font-bold text-[var(--text-primary)]">
                            Upload Cover Image
                          </span>
                        </button>
                      )}
                    </div>

                    <div className="space-y-2.5 pt-3 border-t border-[var(--border-subtle)]">
                      <span className={INSIGHT_LABEL_CLASS}>Video &amp; Custom Thumbnail</span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-2">
                          <span className="block text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                            Video
                          </span>
                          {s.draft.videoSrc ? (
                            <>
                              <div
                                className={`rounded-[8px] overflow-hidden bg-black border border-[var(--border-subtle)] ${
                                  s.draft.videoFormat === "portrait"
                                    ? "aspect-[9/16] max-h-[320px] mx-auto"
                                    : "aspect-video"
                                }`}
                              >
                                <video
                                  ref={s.videoPreviewRef}
                                  src={s.draft.videoSrc}
                                  poster={s.draft.videoPoster || undefined}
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
                                  className="w-full h-full object-contain"
                                />
                              </div>
                              <div className="grid grid-cols-2 gap-2">
                                <button
                                  type="button"
                                  onClick={() => videoInputRef.current?.click()}
                                  className="h-8.5 rounded-[4px] bg-[#c81e32] text-white text-[11.5px] font-bold"
                                >
                                  Replace Video
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    s.updateField("videoSrc", "");
                                    s.updateField("videoPoster", "");
                                    s.updateField("videoDuration", "");
                                  }}
                                  className="h-8.5 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[11.5px] font-bold text-[#c81e32]"
                                >
                                  Remove
                                </button>
                              </div>
                            </>
                          ) : (
                            <button
                              type="button"
                              onClick={() => videoInputRef.current?.click()}
                              className="w-full py-6 px-3 rounded-[8px] border border-dashed border-[var(--border-strong)] bg-[#f8fafc] dark:bg-white/[0.03] flex flex-col items-center justify-center gap-1.5 text-center"
                            >
                              <CloudUploadGlyph size={20} className="text-[#c81e32]" />
                              <span className="text-[12.5px] font-bold text-[var(--text-primary)]">
                                Upload Video
                              </span>
                            </button>
                          )}
                        </div>

                        <div className="space-y-2">
                          <span className="block text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                            Video Image / Custom Thumbnail
                          </span>
                          {s.draft.videoPoster ? (
                            <>
                              <div className="aspect-video rounded-[8px] overflow-hidden bg-black border border-[var(--border-subtle)]">
                                <img
                                  src={s.draft.videoPoster}
                                  alt="Video thumbnail"
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="grid grid-cols-2 gap-2">
                                <button
                                  type="button"
                                  onClick={() => posterInputRef.current?.click()}
                                  className="h-8.5 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[11.5px] font-bold text-[var(--text-primary)] inline-flex items-center justify-center gap-1"
                                >
                                  <Icon name="plus" size={11} />
                                  <span>Add Custom Image</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => s.updateField("videoPoster", "")}
                                  className="h-8.5 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[11.5px] font-bold text-[#c81e32]"
                                >
                                  Remove
                                </button>
                              </div>
                            </>
                          ) : (
                            <button
                              type="button"
                              onClick={() => posterInputRef.current?.click()}
                              className="w-full py-6 px-3 rounded-[8px] border border-dashed border-[var(--border-strong)] bg-[#f8fafc] dark:bg-white/[0.03] flex flex-col items-center justify-center gap-1.5 text-center"
                            >
                              <CloudUploadGlyph size={20} className="text-[#c81e32]" />
                              <span className="text-[12.5px] font-bold text-[var(--text-primary)]">
                                Add Custom Image
                              </span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </m.div>
                ) : s.editorTab === "sections" ? (
                  <m.div
                    key="mobile-tab-sections"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18, ease: RV_EASE }}
                    className="space-y-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className={INSIGHT_LABEL_CLASS}>Key Takeaways</span>
                        <button
                          type="button"
                          onClick={s.addTakeaway}
                          className="text-[11px] font-bold text-[var(--accent)]"
                        >
                          + Add Point
                        </button>
                      </div>
                      {s.draft.keyTakeaways.map((pt, idx) => (
                        <input
                          key={idx}
                          value={pt}
                          onChange={(e) => s.updateTakeaway(idx, e.target.value)}
                          placeholder={`Takeaway #${idx + 1}...`}
                          className={INSIGHT_INPUT_CLASS}
                        />
                      ))}
                    </div>

                    <div className="space-y-3 pt-3 border-t border-[var(--border-subtle)]">
                      <div className="flex items-center justify-between">
                        <span className={INSIGHT_LABEL_CLASS}>Article Sections</span>
                        <button
                          type="button"
                          onClick={s.addSection}
                          className="text-[11px] font-bold text-[var(--accent)]"
                        >
                          + Add Section
                        </button>
                      </div>
                      {s.draft.sections.map((sec) => (
                        <div
                          key={sec.id}
                          className="p-3 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] space-y-2"
                        >
                          <input
                            value={sec.heading}
                            onChange={(e) => s.updateSection(sec.id, { heading: e.target.value })}
                            placeholder="Heading..."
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
                            placeholder="Section content..."
                            className="w-full p-2.5 rounded-[4px] bg-white dark:bg-[#141724] border border-[var(--border-subtle)] text-[12.5px] text-[var(--text-primary)] resize-y focus:outline-none"
                          />
                        </div>
                      ))}
                    </div>
                  </m.div>
                ) : (
                  <m.div
                    key="mobile-tab-polls"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18, ease: RV_EASE }}
                  >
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
                      editorArticle={{ id: s.draft.id, title: s.draft.title }}
                    />
                  </m.div>
                )}
              </AnimatePresence>
            </div>

            <div className="pt-2.5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={s.goPrevTab}
                disabled={s.activeTabIndex === 0}
                className="h-8.5 px-4 rounded-full bg-white dark:bg-[#141724] border border-[var(--border-strong)] text-[12px] font-medium text-[var(--text-primary)] disabled:opacity-35"
              >
                Previous
              </button>

              {s.activeTabIndex < EDITOR_TABS.length - 1 ? (
                <button
                  type="button"
                  onClick={s.goNextTab}
                  className="h-8.5 px-5 rounded-full bg-[#c81e32] text-white text-[12px] font-medium rv-pressable"
                >
                  Next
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
            </div>
          </m.div>
        )}
      </AnimatePresence>

      {s.viewMode === "browse" && (
        <div className="space-y-3">
          <div className="inline-flex items-center p-1 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] border border-[var(--border-subtle)] w-full">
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
                className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] pointer-events-none"
              />
              <input
                value={s.searchQuery}
                onChange={(e) => s.setSearchQuery(e.target.value)}
                placeholder="Search insights..."
                aria-label="Search insights"
                className="w-full h-9 pl-8 pr-7 rounded-[4px] bg-white dark:bg-[#141724] border border-[var(--border-strong)] text-[12px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[#c81e32]"
              />
              {s.searchQuery && (
                <button
                  type="button"
                  onClick={() => s.setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]"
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
                className="h-8 px-3 rounded-[4px] bg-white dark:bg-white/[0.06] border border-[var(--border-strong)] text-[11.5px] font-bold text-[var(--text-primary)]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <GlassReveal className="grid grid-cols-1 gap-3.5 rv-stagger">
              {s.filteredArticles.map((article) => {
                const catMeta =
                  s.categoriesMeta.find((c) => c.id === article.category) ??
                  s.categoriesMeta[0];
                const isShort = article.videoFormat === "portrait";

                return (
                  <article
                    key={article.id}
                    className="rounded-[8px] bg-white dark:bg-[#141724] border border-[var(--border-subtle)] overflow-hidden shadow-[0_3px_14px_rgba(15,23,42,0.06)] dark:shadow-[0_4px_14px_rgba(0,0,0,0.28)]"
                  >
                    <InsightMediaFrame
                      src={article.videoPoster || article.coverImage}
                      alt={article.title}
                      isShort={isShort}
                      className="shrink-0 aspect-[16/9]"
                    >
                      <span
                        style={{ backgroundColor: catMeta.accentColor }}
                        className="absolute z-[2] top-0 left-0 h-5.5 px-2.5 rounded-br-[4px] text-[9.5px] font-bold tracking-[0.02em] text-white inline-flex items-center gap-1 shadow-[0_2px_6px_rgba(15,23,42,0.18)]"
                      >
                        <span>{catMeta.label}</span>
                        {isShort && <span>· Short</span>}
                      </span>
                      {article.videoSrc && (
                        <span className="absolute z-[2] bottom-1.5 left-1.5 h-6 pl-1.5 pr-2 rounded-full bg-black/75 backdrop-blur-md border border-white/25 text-white text-[9.5px] font-bold inline-flex items-center gap-1 tabular">
                          <Icon name="playTriangle" size={8} />
                          <span>{article.videoDuration || "Video"}</span>
                        </span>
                      )}
                    </InsightMediaFrame>

                    <div className="p-3.5 flex-1 min-w-0 flex flex-col justify-between gap-2.5">
                      <div className="space-y-1">
                        <strong className="block text-[14px] font-bold tracking-[-0.01em] text-[var(--text-primary)] leading-snug line-clamp-2">
                          {article.title}
                        </strong>
                        <p className="text-[11px] text-[var(--text-tertiary)] truncate">
                          {article.contentType} · {article.publishedAt} · {article.readTime}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-[var(--border-subtle)]">
                        <button
                          type="button"
                          onClick={() => s.handleDelete(article)}
                          aria-label="Delete insight"
                          className="h-8 px-3 rounded-[4px] bg-white dark:bg-white/[0.04] border border-[var(--border-strong)] text-[#c81e32] text-[11.5px] font-bold inline-flex items-center justify-center gap-1"
                        >
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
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
                          <span>Delete</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            s.startEdit(article);
                            scrollToTop();
                          }}
                          className="h-8 px-4 rounded-[4px] bg-[#c81e32] text-white text-[11.5px] font-bold inline-flex items-center justify-center gap-1.5"
                        >
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M12 20h9" />
                            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                          </svg>
                          <span>Edit</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </GlassReveal>
          )}
          </>
          )}
        </div>
      )}
    </div>
  );
}
