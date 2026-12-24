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

export function DesktopSettingsInsightsManagement(props: SettingsInsightsManagementProps) {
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
    <div ref={topAnchorRef} className="space-y-4">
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

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          {s.viewMode !== "browse" && (
            <button
              type="button"
              onClick={s.handleBackNavigation}
              aria-label="Back"
              className="w-8.5 h-8.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] hover:bg-[#e2e8f0] dark:hover:bg-white/[0.12] text-[var(--text-primary)] inline-flex items-center justify-center cursor-pointer transition rv-pressable shrink-0"
            >
              <Icon name="back" size={14} />
            </button>
          )}
          <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
            Insights Management
          </h2>
        </div>

        {s.viewMode === "browse" && (
          <div className="flex items-center gap-2.5 flex-wrap">
            <div className="inline-flex items-center p-1 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] border border-[var(--border-subtle)]">
              {(
                [
                  { id: "all", label: "All Insights" },
                  { id: "saved", label: `Saved (${s.savedCount})` },
                  { id: "polls", label: `Admin Polls (${s.adminPolls.length})` },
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
                    className={`relative isolate h-8 px-3.5 rounded-full text-[12px] font-medium border-0 transition cursor-pointer ${
                      active
                        ? "text-white"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {active && (
                      <m.span
                        layoutId="desktop-settings-insights-scope"
                        transition={RV_SPRING}
                        className="absolute inset-0 z-0 rounded-full bg-[#c81e32]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={s.startCreate}
              className="h-9 px-4 rounded-full text-[12.5px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition rv-pressable bg-[#c81e32] hover:bg-[#ad1729] text-white shadow-[0_6px_18px_rgba(200,30,50,0.24)]"
            >
              <Icon name="plus" size={14} />
              <span>Add Insight</span>
            </button>
          </div>
        )}
      </div>

      <AnimatePresence mode="wait">
        {s.viewMode === "pick-category" && (
          <m.div
            key="pick-category"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: RV_EASE }}
            className="space-y-4 pt-1"
          >
            <h3 className="text-[16px] font-medium tracking-[-0.01em] text-[var(--text-primary)]">
              Select Insight Category
            </h3>

            <div
              role="listbox"
              aria-label="Insight categories"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5"
            >
              {s.categoriesMeta.map((cat) => {
                const selected = s.pendingCategoryId === cat.id;
                return (
                  <m.div
                    key={cat.id}
                    role="option"
                    aria-selected={selected}
                    tabIndex={0}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.99 }}
                    transition={RV_SPRING}
                    onClick={() => s.setPendingCategoryId(cat.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        s.setPendingCategoryId(cat.id);
                      }
                    }}
                    className={`group text-left p-5 rounded-[8px] border transition-all duration-200 cursor-pointer flex items-center gap-3.5 focus:outline-none ${
                      selected
                        ? "bg-[#c81e32]/[0.04] border-[#c81e32] shadow-[0_8px_22px_rgba(200,30,50,0.1)]"
                        : "bg-white dark:bg-[#141724] border-[var(--border-subtle)] hover:border-[var(--border-strong)] shadow-[0_2px_10px_rgba(15,23,42,0.04)] hover:shadow-[0_10px_24px_rgba(15,23,42,0.08)]"
                    }`}
                  >
                    <Modern3DTabIcon
                      name={cat.icon}
                      active={selected}
                      size={30}
                      className="shrink-0 transition-transform duration-200 group-hover:scale-110"
                    />
                    <span
                      className={`block text-[14.5px] font-medium transition truncate ${
                        selected
                          ? "text-[#c81e32]"
                          : "text-[var(--text-primary)] group-hover:text-[#c81e32]"
                      }`}
                    >
                      {cat.label}
                    </span>
                  </m.div>
                );
              })}
            </div>

            <div className="pt-2 flex items-center justify-end">
              <button
                type="button"
                disabled={!s.pendingCategoryId}
                onClick={s.confirmSelectedCategory}
                className="h-9 px-5 rounded-full bg-[#c81e32] hover:bg-[#ad1729] disabled:bg-[#cbd5e1] dark:disabled:bg-white/10 text-white disabled:text-[var(--text-tertiary)] text-[12.5px] font-medium cursor-pointer disabled:cursor-not-allowed transition rv-pressable shadow-[0_6px_16px_rgba(200,30,50,0.22)] disabled:shadow-none"
              >
                Next
              </button>
            </div>
          </m.div>
        )}

        {s.viewMode === "editor" && (
          <m.div
            key="insights-editor"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: RV_EASE }}
            className="max-w-[840px] mx-auto space-y-4 pt-0"
          >
            <h3 className="text-center text-[16px] font-medium tracking-[-0.01em] text-[var(--text-primary)] truncate">
              {s.isNew
                ? `New ${s.draft.category} Insight`
                : s.draft.title || "Edit Insight"}
            </h3>

            <div className="flex items-center justify-center gap-2 max-w-full">
              <AnimatePresence initial={false}>
                {tabOverflow.canScrollLeft && (
                  <m.button
                    key="desktop-insight-tab-prev"
                    type="button"
                    initial={{ opacity: 0, scale: 0.75, width: 0 }}
                    animate={{ opacity: 1, scale: 1, width: 32 }}
                    exit={{ opacity: 0, scale: 0.75, width: 0 }}
                    transition={{ duration: 0.18, ease: RV_EASE }}
                    onClick={() => tabOverflow.scrollBy("left")}
                    aria-label="Scroll sections left"
                    className="h-8 rounded-full inline-flex items-center justify-center shrink-0 overflow-hidden bg-white dark:bg-[#141724] border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[#c81e32] hover:text-[#c81e32] shadow-sm cursor-pointer transition-colors"
                  >
                    <Icon name="chevron" size={14} className="rotate-180" />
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
                        className={`relative isolate h-8 px-3 rounded-full text-[12px] inline-flex items-center gap-1.5 shrink-0 cursor-pointer transition whitespace-nowrap bg-transparent border-0 ${
                          active
                            ? "text-white font-medium"
                            : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-medium"
                        }`}
                      >
                        {active && (
                          <m.span
                            layoutId="desktop-insights-mgmt-tab-pill"
                            transition={RV_SPRING}
                            className="absolute inset-0 z-0 rounded-full bg-[#c81e32] shadow-[0_3px_10px_rgba(200,30,50,0.24)]"
                          />
                        )}
                        <Modern3DTabIcon
                          name={tab.icon3d}
                          active={active}
                          size={15}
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
                    key="desktop-insight-tab-next"
                    type="button"
                    initial={{ opacity: 0, scale: 0.75, width: 0 }}
                    animate={{ opacity: 1, scale: 1, width: 32 }}
                    exit={{ opacity: 0, scale: 0.75, width: 0 }}
                    transition={{ duration: 0.18, ease: RV_EASE }}
                    onClick={() => tabOverflow.scrollBy("right")}
                    aria-label="Scroll sections right"
                    className="h-8 rounded-full inline-flex items-center justify-center shrink-0 overflow-hidden bg-white dark:bg-[#141724] border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[#c81e32] hover:text-[#c81e32] shadow-sm cursor-pointer transition-colors"
                  >
                    <Icon name="chevron" size={14} />
                  </m.button>
                )}
              </AnimatePresence>
            </div>

            <div>
              <AnimatePresence mode="wait">
                {s.sectionLoading ? (
                  <m.div
                    key={`skeleton-${s.editorTab}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.14 }}
                  >
                    <InsightSectionSkeleton />
                  </m.div>
                ) : s.editorTab === "article" ? (
                  <m.div
                    key="tab-article"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: RV_EASE }}
                    className="space-y-4"
                  >
                    <div>
                      <label className={INSIGHT_LABEL_CLASS}>Headline *</label>
                      <input
                        value={s.draft.title}
                        onChange={(e) => s.updateField("title", e.target.value)}
                        placeholder="e.g. How to Audit RERA Carpet Area Before Signing"
                        className={INSIGHT_INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label className={INSIGHT_LABEL_CLASS}>Reading Short Summary</label>
                      <textarea
                        value={s.draft.summary}
                        onChange={(e) => s.updateField("summary", e.target.value)}
                        rows={4}
                        placeholder="Short editorial paragraph shown beside the top video..."
                        className="w-full p-3.5 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] border border-transparent focus:bg-white dark:focus:bg-[#141724] focus:border-[#c81e32] text-[13px] font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none resize-none transition"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className={INSIGHT_LABEL_CLASS}>Category</label>
                        <ModernSelectDropdown
                          value={s.draft.category}
                          options={s.categoriesMeta.map((cat) => cat.id)}
                          onChange={(next) =>
                            s.updateField("category", next as InsightCategoryId)
                          }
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
                          ariaLabel="Format"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className={INSIGHT_LABEL_CLASS}>Author</label>
                        <input
                          value={s.draft.authorName}
                          onChange={(e) => s.updateField("authorName", e.target.value)}
                          className={INSIGHT_INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label className={INSIGHT_LABEL_CLASS}>Read Time</label>
                        <input
                          value={s.draft.readTime}
                          onChange={(e) => s.updateField("readTime", e.target.value)}
                          placeholder="6 min read"
                          className={INSIGHT_INPUT_CLASS}
                        />
                      </div>
                    </div>
                  </m.div>
                ) : s.editorTab === "media" ? (
                  <m.div
                    key="tab-media"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: RV_EASE }}
                    className="space-y-5"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className={INSIGHT_LABEL_CLASS}>Cover Image</span>
                        {s.draft.coverImage && (
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => coverInputRef.current?.click()}
                              className="h-8 px-3 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] border border-[var(--border-subtle)] hover:border-[#c81e32] text-[12px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer transition"
                            >
                              <CloudUploadGlyph size={14} />
                              <span>Replace Cover</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => s.updateField("coverImage", "")}
                              className="h-8 px-2.5 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] text-[12px] font-bold text-[#c81e32] cursor-pointer"
                            >
                              Remove
                            </button>
                          </div>
                        )}
                      </div>

                      {s.draft.coverImage ? (
                        <div className="relative aspect-[16/8] rounded-[8px] overflow-hidden border border-[var(--border-subtle)] bg-black">
                          <img
                            src={s.draft.coverImage}
                            alt="Cover preview"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => coverInputRef.current?.click()}
                          className="w-full py-7 px-4 rounded-[8px] border border-dashed border-[var(--border-strong)] hover:border-[#c81e32] bg-[#f8fafc] dark:bg-white/[0.03] flex flex-col items-center justify-center gap-2 text-center cursor-pointer transition"
                        >
                          <CloudUploadGlyph size={22} className="text-[#c81e32]" />
                          <span className="text-[13px] font-bold text-[var(--text-primary)]">
                            Upload Cover Image
                          </span>
                        </button>
                      )}
                    </div>

                    <div className="pt-4 border-t border-[var(--border-subtle)] space-y-3">
                      <span className={INSIGHT_LABEL_CLASS}>
                        Video &amp; Custom Thumbnail
                      </span>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
                        <div className="flex flex-col space-y-2">
                          <span className="block text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                            Video
                          </span>
                          {s.draft.videoSrc ? (
                            <>
                              <div
                                className={`rounded-[8px] overflow-hidden bg-black border border-[var(--border-subtle)] ${
                                  s.draft.videoFormat === "portrait"
                                    ? "aspect-[9/16] max-h-[380px] mx-auto"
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
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => videoInputRef.current?.click()}
                                  className="flex-1 h-8.5 px-3 rounded-[4px] bg-[#c81e32] hover:bg-[#ad1729] text-white text-[12px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition"
                                >
                                  <CloudUploadGlyph size={14} />
                                  <span>Replace Video</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    s.updateField("videoSrc", "");
                                    s.updateField("videoPoster", "");
                                    s.updateField("videoDuration", "");
                                  }}
                                  className="h-8.5 px-3 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] text-[12px] font-bold text-[#c81e32] cursor-pointer"
                                >
                                  Remove
                                </button>
                              </div>
                            </>
                          ) : (
                            <button
                              type="button"
                              onClick={() => videoInputRef.current?.click()}
                              className="flex-1 min-h-[164px] py-6 px-4 rounded-[8px] border border-dashed border-[var(--border-strong)] hover:border-[#c81e32] bg-[#f8fafc] dark:bg-white/[0.03] flex flex-col items-center justify-center gap-2 text-center cursor-pointer transition"
                            >
                              <CloudUploadGlyph size={22} className="text-[#c81e32]" />
                              <span className="text-[13px] font-bold text-[var(--text-primary)]">
                                Upload Video
                              </span>
                            </button>
                          )}
                        </div>

                        <div className="flex flex-col space-y-2">
                          <span className="block text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                            Video Image / Custom Thumbnail
                          </span>
                          {s.draft.videoPoster ? (
                            <>
                              <div className="relative aspect-video rounded-[8px] overflow-hidden border border-[var(--border-subtle)] bg-black">
                                <img
                                  src={s.draft.videoPoster}
                                  alt="Video thumbnail"
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => posterInputRef.current?.click()}
                                  className="flex-1 h-8.5 px-3 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] border border-[var(--border-subtle)] hover:border-[#c81e32] text-[12px] font-bold text-[var(--text-primary)] inline-flex items-center justify-center gap-1.5 cursor-pointer transition"
                                >
                                  <Icon name="plus" size={12} />
                                  <span>Add Custom Image</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => s.updateField("videoPoster", "")}
                                  className="h-8.5 px-3 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] text-[12px] font-bold text-[#c81e32] cursor-pointer"
                                >
                                  Remove
                                </button>
                              </div>
                            </>
                          ) : (
                            <button
                              type="button"
                              onClick={() => posterInputRef.current?.click()}
                              className="flex-1 min-h-[164px] py-6 px-4 rounded-[8px] border border-dashed border-[var(--border-strong)] hover:border-[#c81e32] bg-[#f8fafc] dark:bg-white/[0.03] flex flex-col items-center justify-center gap-2 text-center cursor-pointer transition"
                            >
                              <CloudUploadGlyph size={22} className="text-[#c81e32]" />
                              <span className="text-[13px] font-bold text-[var(--text-primary)]">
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
                    key="tab-sections"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: RV_EASE }}
                    className="space-y-5"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className={INSIGHT_LABEL_CLASS}>Key Takeaways</span>
                        <button
                          type="button"
                          onClick={s.addTakeaway}
                          className="h-7.5 px-3 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] text-[11.5px] font-bold text-[var(--accent)] inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Icon name="plus" size={12} />
                          <span>Add</span>
                        </button>
                      </div>
                      <div className="space-y-2">
                        {s.draft.keyTakeaways.map((point, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <input
                              value={point}
                              onChange={(e) => s.updateTakeaway(idx, e.target.value)}
                              placeholder={`Key takeaway #${idx + 1}...`}
                              className={INSIGHT_INPUT_CLASS}
                            />
                            {s.draft.keyTakeaways.length > 1 && (
                              <button
                                type="button"
                                onClick={() => s.removeTakeaway(idx)}
                                aria-label="Remove takeaway"
                                className="w-9 h-9 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] text-[var(--text-tertiary)] hover:text-[#c81e32] grid place-items-center shrink-0 cursor-pointer"
                              >
                                <Icon name="close" size={13} />
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[var(--border-subtle)] space-y-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className={INSIGHT_LABEL_CLASS}>Article Sections</span>
                        <button
                          type="button"
                          onClick={s.addSection}
                          className="h-7.5 px-3 rounded-[4px] bg-[#c81e32] text-white text-[11.5px] font-bold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Icon name="plus" size={12} />
                          <span>Add Section</span>
                        </button>
                      </div>

                      {s.draft.sections.map((sec, idx) => (
                        <div
                          key={sec.id}
                          className="p-4 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.03] border border-[var(--border-subtle)] space-y-3"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent)]">
                              Section 0{idx + 1}
                            </span>
                            {s.draft.sections.length > 1 && (
                              <button
                                type="button"
                                onClick={() => s.removeSection(sec.id)}
                                className="text-[11px] font-bold text-[#c81e32] cursor-pointer"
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
                            placeholder="Write editorial content..."
                            className="w-full p-3 rounded-[4px] bg-white dark:bg-[#141724] border border-[var(--border-subtle)] focus:border-[#c81e32] text-[13px] text-[var(--text-primary)] leading-relaxed focus:outline-none resize-y transition"
                          />
                        </div>
                      ))}
                    </div>
                  </m.div>
                ) : (
                  <m.div
                    key="tab-polls"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: RV_EASE }}
                  >
                    <AdminPollsManagerPanel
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

            <div className="pt-2.5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={s.goPrevTab}
                disabled={s.activeTabIndex === 0}
                className="h-9 px-4 rounded-full bg-white dark:bg-[#141724] border border-[var(--border-strong)] text-[12.5px] font-medium text-[var(--text-primary)] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed transition"
              >
                Previous
              </button>

              {s.activeTabIndex < EDITOR_TABS.length - 1 ? (
                <button
                  type="button"
                  onClick={s.goNextTab}
                  className="h-9 px-5 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white text-[12.5px] font-medium cursor-pointer transition rv-pressable shadow-[0_6px_16px_rgba(200,30,50,0.22)]"
                >
                  Next
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => s.saveDraft("published")}
                  className="h-9 px-5 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white text-[12.5px] font-medium cursor-pointer transition rv-pressable shadow-[0_6px_16px_rgba(200,30,50,0.22)]"
                >
                  {s.isNew ? "Publish Insight" : "Update Insight"}
                </button>
              )}
            </div>
          </m.div>
        )}
      </AnimatePresence>

      {s.viewMode === "browse" && (
        s.browseScope === "polls" ? (
          <AdminPollsManagerPanel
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
        <div className="space-y-4">
          <div className="flex items-center gap-2">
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
                className="w-full h-9.5 pl-9 pr-8 rounded-[4px] bg-white dark:bg-[#141724] border border-[var(--border-strong)] text-[12.5px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[#c81e32] transition"
              />
              {s.searchQuery && (
                <button
                  type="button"
                  onClick={() => s.setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <Icon name="close" size={13} />
                </button>
              )}
            </div>

            <InsightCategoryDropdown
              value={s.categoryFilter}
              onChange={s.setCategoryFilter}
            />
          </div>

          {s.filteredArticles.length === 0 ? (
            <div className="p-10 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.02] border border-dashed border-[var(--border-strong)] text-center space-y-2.5">
              <strong className="block text-[14px] font-bold text-[var(--text-primary)]">
                No insights match your filters
              </strong>
              <div className="flex items-center justify-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    s.setSearchQuery("");
                    s.setCategoryFilter("all");
                  }}
                  className="h-8.5 px-3.5 rounded-[4px] bg-white dark:bg-white/[0.06] border border-[var(--border-strong)] text-[12px] font-bold text-[var(--text-primary)] cursor-pointer"
                >
                  Reset Filters
                </button>
                <button
                  type="button"
                  onClick={() => {
                    s.startCreate();
                    scrollToTop();
                  }}
                  className="h-8.5 px-3.5 rounded-[4px] bg-[#c81e32] text-white text-[12px] font-bold cursor-pointer"
                >
                  + Add Insight
                </button>
              </div>
            </div>
          ) : (
            <GlassReveal className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch rv-stagger">
              {s.filteredArticles.map((article) => {
                const catMeta =
                  s.categoriesMeta.find((c) => c.id === article.category) ??
                  s.categoriesMeta[0];
                const isShort = article.videoFormat === "portrait";

                return (
                  <m.article
                    key={article.id}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2, ease: RV_EASE }}
                    className="group h-full flex flex-col justify-between rounded-[8px] bg-white dark:bg-[#141724] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] shadow-[0_2px_12px_rgba(15,23,42,0.05)] hover:shadow-[0_14px_32px_rgba(15,23,42,0.1)] dark:shadow-[0_4px_16px_rgba(0,0,0,0.28)] transition-all duration-250 overflow-hidden"
                  >
                    <InsightMediaFrame
                      src={article.videoPoster || article.coverImage}
                      alt={article.title}
                      isShort={isShort}
                      className="shrink-0 aspect-[16/9]"
                    >
                      <span
                        style={{ backgroundColor: catMeta.accentColor }}
                        className="absolute z-[2] top-0 left-0 h-6 px-2.5 rounded-br-[4px] text-[10px] font-bold tracking-[0.02em] text-white inline-flex items-center gap-1 shadow-[0_2px_8px_rgba(15,23,42,0.2)]"
                      >
                        <span>{catMeta.label}</span>
                        {isShort && <span>· Short</span>}
                      </span>
                      {article.videoSrc && (
                        <span className="absolute z-[2] bottom-2 left-2 h-6 pl-1.5 pr-2 rounded-full bg-black/75 backdrop-blur-md border border-white/25 text-white text-[10px] font-bold inline-flex items-center gap-1 tabular">
                          <span className="w-3.5 h-3.5 rounded-full bg-[#c81e32] grid place-items-center">
                            <Icon name="playTriangle" size={8} />
                          </span>
                          <span>{article.videoDuration || "Video"}</span>
                        </span>
                      )}
                    </InsightMediaFrame>

                    <div className="p-4 flex-1 min-w-0 flex flex-col justify-between gap-3.5">
                      <div className="space-y-1.5">
                        <h3 className="text-[15.5px] font-bold tracking-[-0.015em] text-[var(--text-primary)] leading-snug line-clamp-2">
                          {article.title}
                        </h3>
                        <p className="text-[12px] text-[var(--text-secondary)] flex items-center gap-1.5 truncate">
                          <span className="font-medium text-[#c81e32] shrink-0">
                            {article.contentType}
                          </span>
                          <span className="text-[var(--text-tertiary)] shrink-0">·</span>
                          <span className="truncate">{article.authorName}</span>
                        </p>
                        <p className="text-[11.5px] text-[var(--text-tertiary)] tabular truncate">
                          {article.publishedAt} · {article.readTime}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2.5">
                        <button
                          type="button"
                          onClick={() => s.handleDelete(article)}
                          aria-label="Delete insight"
                          className="h-8.5 px-3.5 rounded-[4px] bg-white dark:bg-white/[0.04] hover:bg-[#fef2f2] dark:hover:bg-[#c81e32]/15 border border-[var(--border-strong)] hover:border-[#c81e32]/50 text-[#c81e32] text-[12px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition rv-pressable"
                        >
                          <svg
                            width="13"
                            height="13"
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
                          className="h-8.5 px-4 rounded-[4px] bg-[#c81e32] hover:bg-[#ad1729] text-white text-[12px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition rv-pressable shadow-[0_3px_10px_rgba(200,30,50,0.2)]"
                        >
                          <svg
                            width="13"
                            height="13"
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
                  </m.article>
                );
              })}
            </GlassReveal>
          )}
        </div>
        )
      )}
    </div>
  );
}
