import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import {
  CloudUploadGlyph,
  GlassReveal,
  Icon,
  Modern3DTabIcon,
  RV_EASE,
  RV_SPRING,
} from "../../../components/common";
import type { OpportunityCategoryId, OpportunityDeal } from "../../../lib/opportunities-store";
import { useHorizontalTabOverflow } from "../../12-project-detail/data";
import { InsightMediaFrame } from "../../06-insights/data";
import {
  getOpportunityBulletPoints,
  OpportunityDetailDialog,
} from "../../04-opportunities/data";
import { ModernSelectDropdown } from "../07-project-configuration/data";
import {
  OPP_EDITOR_TABS,
  OPP_INPUT_CLASS,
  OPP_LABEL_CLASS,
  OPP_PROPERTY_TYPES,
  OpportunityCategoryDropdown,
  OpportunitySectionSkeleton,
  useOpportunitiesManagementState,
  type SettingsOpportunitiesManagementProps,
} from "./data";

export function MobileSettingsOpportunitiesManagement(
  props: SettingsOpportunitiesManagementProps,
) {
  const s = useOpportunitiesManagementState(props);
  const [previewDeal, setPreviewDeal] = useState<OpportunityDeal | null>(null);
  const topAnchorRef = useRef<HTMLDivElement | null>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const thumbInputRef = useRef<HTMLInputElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const tabOverflow = useHorizontalTabOverflow(
    `${s.viewMode}-${s.editorTab}-${OPP_EDITOR_TABS.length}`,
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

  return (
    <div ref={topAnchorRef} className="space-y-3">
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
        ref={thumbInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          s.handleImageFile(e.target.files?.[0]);
          e.target.value = "";
        }}
      />

      <AnimatePresence mode="wait">
        {s.viewMode === "pick-category" && (
          <m.div
            key="mobile-pick-opp-category"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: RV_EASE }}
            className="space-y-3"
          >
            <h3 className="text-[15px] font-medium text-[var(--text-primary)]">
              Select Opportunity Category
            </h3>

            <div className="grid grid-cols-1 gap-2.5">
              {s.categoriesMeta.map((cat) => {
                const selected = s.pendingCategoryId === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => s.setPendingCategoryId(cat.id)}
                    className={`w-full p-3.5 rounded-[8px] border text-left flex items-center gap-3 transition ${
                      selected
                        ? "bg-[#c81e32]/[0.05] border-[#c81e32]"
                        : "bg-white dark:bg-[#141724] border-[var(--border-subtle)]"
                    }`}
                  >
                    <Modern3DTabIcon name={cat.icon} active={selected} size={24} />
                    <span
                      className={`text-[14px] font-medium truncate ${
                        selected ? "text-[#c81e32]" : "text-[var(--text-primary)]"
                      }`}
                    >
                      {cat.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                disabled={!s.pendingCategoryId}
                onClick={s.confirmSelectedCategory}
                className="h-9 px-5 rounded-full bg-[#c81e32] disabled:bg-[#cbd5e1] text-white text-[12.5px] font-medium cursor-pointer"
              >
                Next
              </button>
            </div>
          </m.div>
        )}

        {s.viewMode === "editor" && (
          <m.div
            key="mobile-opp-editor"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: RV_EASE }}
            className="space-y-3.5"
          >
            <h3 className="text-center text-[15px] font-medium text-[var(--text-primary)] truncate">
              {s.isNew
                ? `New ${s.draft.category} Opportunity`
                : s.draft.title || "Edit Opportunity"}
            </h3>

            <div className="flex items-center gap-1.5 max-w-full">
              {tabOverflow.canScrollLeft && (
                <button
                  type="button"
                  onClick={() => tabOverflow.scrollBy("left")}
                  aria-label="Scroll sections left"
                  className="w-7 h-7 rounded-full inline-flex items-center justify-center shrink-0 bg-white dark:bg-[#141724] border border-[var(--border-strong)] text-[var(--text-primary)]"
                >
                  <Icon name="chevron" size={13} className="rotate-180" />
                </button>
              )}

              <div className="flex-1 min-w-0 p-1 rounded-full bg-[#f4f6f9] dark:bg-white/[0.05] border border-[var(--border-subtle)] overflow-hidden">
                <div
                  ref={tabOverflow.scrollerRef}
                  role="tablist"
                  className="flex items-center gap-0.5 overflow-x-auto no-scrollbar scroll-smooth"
                >
                  {OPP_EDITOR_TABS.map((tab) => {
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
                        className={`relative isolate h-7.5 px-2.5 rounded-full text-[11.5px] inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap bg-transparent border-0 font-medium ${
                          active ? "text-white" : "text-[var(--text-secondary)]"
                        }`}
                      >
                        {active && (
                          <m.span
                            layoutId="mobile-opp-mgmt-tab-pill"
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

              {tabOverflow.canScrollRight && (
                <button
                  type="button"
                  onClick={() => tabOverflow.scrollBy("right")}
                  aria-label="Scroll sections right"
                  className="w-7 h-7 rounded-full inline-flex items-center justify-center shrink-0 bg-white dark:bg-[#141724] border border-[var(--border-strong)] text-[var(--text-primary)]"
                >
                  <Icon name="chevron" size={13} />
                </button>
              )}
            </div>

            <AnimatePresence mode="wait">
              {s.sectionLoading ? (
                <m.div
                  key={`mobile-opp-skel-${s.editorTab}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.14 }}
                >
                  <OpportunitySectionSkeleton />
                </m.div>
              ) : s.editorTab === "details" ? (
                <m.div
                  key="mobile-opp-details"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: RV_EASE }}
                  className="space-y-3"
                >
                  <div>
                    <label className={OPP_LABEL_CLASS}>Opportunity Title *</label>
                    <input
                      value={s.draft.title}
                      onChange={(e) => s.updateField("title", e.target.value)}
                      placeholder="e.g. Parkside Residences · 3 BHK"
                      className={OPP_INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={OPP_LABEL_CLASS}>Location &amp; Area</label>
                    <input
                      value={s.draft.location}
                      onChange={(e) => s.updateField("location", e.target.value)}
                      placeholder="Lower Parel · 1,740 sq ft"
                      className={OPP_INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={OPP_LABEL_CLASS}>RERA / OC Reference</label>
                    <input
                      value={s.draft.reraId}
                      onChange={(e) => s.updateField("reraId", e.target.value)}
                      placeholder="P51900048210 · OC Received"
                      className={OPP_INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={OPP_LABEL_CLASS}>Category</label>
                    <ModernSelectDropdown
                      value={s.draft.category}
                      options={s.categoriesMeta.map((c) => c.id)}
                      onChange={(next) =>
                        s.updateField("category", next as OpportunityCategoryId)
                      }
                      ariaLabel="Opportunity category"
                    />
                  </div>
                  <div>
                    <label className={OPP_LABEL_CLASS}>Property Segment</label>
                    <ModernSelectDropdown
                      value={s.draft.propertyType}
                      options={OPP_PROPERTY_TYPES}
                      onChange={(next) => s.updateField("propertyType", next)}
                      ariaLabel="Property segment"
                    />
                  </div>
                  <div className="pt-2 border-t border-[var(--border-subtle)] space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className={OPP_LABEL_CLASS}>Verification Advisory Points</span>
                      <button
                        type="button"
                        onClick={s.addAdvisoryPoint}
                        className="h-7 px-2.5 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] text-[11px] font-bold text-[var(--accent)] inline-flex items-center gap-1"
                      >
                        <Icon name="plus" size={11} />
                        <span>Add Point</span>
                      </button>
                    </div>
                    <div className="space-y-2">
                      {s.advisoryPoints.map((point, idx) => (
                        <div key={idx} className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#c81e32] shrink-0" />
                          <input
                            value={point}
                            onChange={(e) => s.updateAdvisoryPoint(idx, e.target.value)}
                            placeholder={`Advisory point #${idx + 1}...`}
                            className={OPP_INPUT_CLASS}
                          />
                          {s.advisoryPoints.length > 1 && (
                            <button
                              type="button"
                              onClick={() => s.removeAdvisoryPoint(idx)}
                              aria-label="Remove advisory point"
                              className="w-9 h-9 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] text-[var(--text-tertiary)] grid place-items-center shrink-0"
                            >
                              <Icon name="close" size={12} />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </m.div>
              ) : s.editorTab === "metrics" ? (
                <m.div
                  key="mobile-opp-metrics"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: RV_EASE }}
                  className="space-y-3"
                >
                  <div>
                    <label className={OPP_LABEL_CLASS}>Offer Value *</label>
                    <input
                      value={s.draft.offerValue}
                      onChange={(e) => s.updateField("offerValue", e.target.value)}
                      placeholder="₹5.95 Cr"
                      className={OPP_INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={OPP_LABEL_CLASS}>Benchmark Comp</label>
                    <input
                      value={s.draft.benchmarkValue}
                      onChange={(e) => s.updateField("benchmarkValue", e.target.value)}
                      placeholder="₹6.75 Cr"
                      className={OPP_INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={OPP_LABEL_CLASS}>Verified Edge</label>
                    <input
                      value={s.draft.savingsOrEdge}
                      onChange={(e) => s.updateField("savingsOrEdge", e.target.value)}
                      placeholder="₹80L Equity Cushion"
                      className={OPP_INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={OPP_LABEL_CLASS}>Est. ROI / Yield</label>
                    <input
                      value={s.draft.roiPotential}
                      onChange={(e) => s.updateField("roiPotential", e.target.value)}
                      placeholder="14.2% ROI"
                      className={OPP_INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={OPP_LABEL_CLASS}>Growth Indicator</label>
                    <input
                      value={s.draft.growthIndicator}
                      onChange={(e) => s.updateField("growthIndicator", e.target.value)}
                      placeholder="+16.8% Growth"
                      className={OPP_INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={OPP_LABEL_CLASS}>Demand Signal</label>
                    <input
                      value={s.draft.demandSignal}
                      onChange={(e) => s.updateField("demandSignal", e.target.value)}
                      placeholder="3.4x Demand"
                      className={OPP_INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={OPP_LABEL_CLASS}>Verification Desk</label>
                    <input
                      value={s.draft.developerOrDesk}
                      onChange={(e) => s.updateField("developerOrDesk", e.target.value)}
                      placeholder="Realty Vids Verification Desk"
                      className={OPP_INPUT_CLASS}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => s.updateField("highYield", !s.draft.highYield)}
                    className={`w-full h-10 px-3.5 rounded-[4px] border text-[12.5px] font-bold flex items-center justify-between ${
                      s.draft.highYield
                        ? "bg-[#0d7a3e]/10 border-[#0d7a3e]/40 text-[#0d7a3e]"
                        : "bg-[#f4f6f9] dark:bg-white/[0.06] border-transparent text-[var(--text-secondary)]"
                    }`}
                  >
                    <span>High Yield Pick</span>
                    <span>{s.draft.highYield ? "Active" : "Standard"}</span>
                  </button>

                  <div className="pt-2 border-t border-[var(--border-subtle)] space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className={OPP_LABEL_CLASS}>Deal Highlights</span>
                      <button
                        type="button"
                        onClick={s.addHighlight}
                        className="h-7 px-2.5 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] text-[11px] font-bold text-[var(--accent)] inline-flex items-center gap-1"
                      >
                        <Icon name="plus" size={11} />
                        <span>Add</span>
                      </button>
                    </div>
                    <div className="space-y-2">
                      {s.draft.highlights.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-1.5">
                          <input
                            value={item}
                            onChange={(e) => s.updateHighlight(idx, e.target.value)}
                            placeholder={`Highlight #${idx + 1}...`}
                            className={OPP_INPUT_CLASS}
                          />
                          {s.draft.highlights.length > 1 && (
                            <button
                              type="button"
                              onClick={() => s.removeHighlight(idx)}
                              aria-label="Remove highlight"
                              className="w-9 h-9 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] text-[var(--text-tertiary)] grid place-items-center shrink-0"
                            >
                              <Icon name="close" size={12} />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </m.div>
              ) : (
                <m.div
                  key="mobile-opp-media"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: RV_EASE }}
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <span className="block text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                      Opportunity Video (Full or Short)
                    </span>
                    {s.draft.videoSrc ? (
                      <>
                        <div
                          className={`rounded-[8px] overflow-hidden bg-black border border-[var(--border-subtle)] ${
                            s.draft.videoFormat === "portrait"
                              ? "aspect-[9/16] max-h-[300px] mx-auto"
                              : "aspect-video"
                          }`}
                        >
                          <video
                            ref={s.videoPreviewRef}
                            src={s.draft.videoSrc}
                            poster={s.draft.image || undefined}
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
                            className="h-8.5 px-3 rounded-[4px] bg-[#c81e32] text-white text-[12px] font-bold inline-flex items-center justify-center gap-1.5"
                          >
                            <CloudUploadGlyph size={13} />
                            <span>Replace Video</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              s.updateField("videoSrc", "");
                              s.updateField("image", "");
                              s.updateField("duration", "");
                            }}
                            className="h-8.5 px-3 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] text-[12px] font-bold text-[#c81e32]"
                          >
                            Remove
                          </button>
                        </div>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => videoInputRef.current?.click()}
                        className="w-full py-6 px-4 rounded-[8px] border border-dashed border-[var(--border-strong)] bg-[#f8fafc] dark:bg-white/[0.03] flex flex-col items-center justify-center gap-2 text-center"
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
                    {s.draft.image ? (
                      <>
                        <div className="relative aspect-video rounded-[8px] overflow-hidden border border-[var(--border-subtle)] bg-black">
                          <img
                            src={s.draft.image}
                            alt="Opportunity thumbnail"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => thumbInputRef.current?.click()}
                            className="h-8.5 px-3 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[12px] font-bold text-[var(--text-primary)] inline-flex items-center justify-center gap-1"
                          >
                            <Icon name="plus" size={12} />
                            <span>Add Custom Image</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => s.updateField("image", "")}
                            className="h-8.5 px-3 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] text-[12px] font-bold text-[#c81e32]"
                          >
                            Remove
                          </button>
                        </div>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => thumbInputRef.current?.click()}
                        className="w-full py-6 px-4 rounded-[8px] border border-dashed border-[var(--border-strong)] bg-[#f8fafc] dark:bg-white/[0.03] flex flex-col items-center justify-center gap-2 text-center"
                      >
                        <CloudUploadGlyph size={20} className="text-[#c81e32]" />
                        <span className="text-[12.5px] font-bold text-[var(--text-primary)]">
                          Add Custom Image
                        </span>
                      </button>
                    )}
                  </div>
                </m.div>
              )}
            </AnimatePresence>

            <div className="pt-2.5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={s.goPrevTab}
                disabled={s.activeTabIndex === 0}
                className="h-8.5 px-4 rounded-full bg-white dark:bg-[#141724] border border-[var(--border-strong)] text-[12px] font-medium text-[var(--text-primary)] disabled:opacity-35"
              >
                Previous
              </button>

              {s.activeTabIndex < OPP_EDITOR_TABS.length - 1 ? (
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
                  onClick={s.saveDraft}
                  className="h-8.5 px-5 rounded-full bg-[#c81e32] text-white text-[12px] font-medium rv-pressable"
                >
                  {s.isNew ? "Publish Opportunity" : "Update Opportunity"}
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
                { id: "all", label: "All Opportunities" },
                { id: "saved", label: `Saved (${s.savedCount})` },
              ] as const
            ).map((tab) => {
              const active = s.browseScope === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => s.setBrowseScope(tab.id)}
                  className={`relative isolate flex-1 h-8 px-3 rounded-full text-[11.5px] font-medium border-0 transition ${
                    active ? "text-white" : "text-[var(--text-secondary)]"
                  }`}
                >
                  {active && (
                    <m.span
                      layoutId="mobile-settings-opp-scope"
                      transition={RV_SPRING}
                      className="absolute inset-0 z-0 rounded-full bg-[#c81e32]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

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
                placeholder="Search opportunities..."
                aria-label="Search opportunities"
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

            <OpportunityCategoryDropdown
              value={s.categoryFilter}
              onChange={s.setCategoryFilter}
              compact
            />
          </div>

          {s.filteredDeals.length === 0 ? (
            <div className="p-6 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.02] border border-dashed border-[var(--border-strong)] text-center space-y-2">
              <strong className="block text-[13px] font-bold text-[var(--text-primary)]">
                No opportunities found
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
              {s.filteredDeals.map((deal) => {
                const catMeta =
                  s.categoriesMeta.find((c) => c.id === deal.category) ??
                  s.categoriesMeta[0];
                const isShort = deal.videoFormat === "portrait";

                return (
                  <article
                    key={deal.id}
                    className="rounded-[8px] bg-white dark:bg-[#141724] border border-[var(--border-subtle)] overflow-hidden shadow-[0_3px_14px_rgba(15,23,42,0.06)] dark:shadow-[0_4px_14px_rgba(0,0,0,0.28)]"
                  >
                    <InsightMediaFrame
                      src={deal.image}
                      alt={deal.title}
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
                      {deal.videoSrc && (
                        <span className="absolute z-[2] bottom-1.5 left-1.5 h-6 pl-1.5 pr-2 rounded-full bg-black/75 backdrop-blur-md border border-white/25 text-white text-[9.5px] font-bold inline-flex items-center gap-1 tabular">
                          <Icon name="playTriangle" size={8} />
                          <span>{deal.duration || "Video"}</span>
                        </span>
                      )}
                    </InsightMediaFrame>

                    <div className="p-3.5 flex-1 min-w-0 flex flex-col justify-between gap-2.5">
                      <div className="space-y-2">
                        <div className="space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] truncate">
                              {deal.location}
                            </span>
                            <span className="text-[10.5px] font-bold text-[#0d7a3e] dark:text-[#34d399] tabular shrink-0">
                              {deal.roiPotential}
                            </span>
                          </div>
                          <strong className="block text-[14px] font-bold tracking-[-0.01em] text-[var(--text-primary)] leading-snug line-clamp-2">
                            {deal.title}
                          </strong>
                          <div className="flex items-baseline gap-2 flex-wrap">
                            <span className="text-[15px] font-bold text-[#c81e32] tabular">
                              {deal.offerValue}
                            </span>
                            <span className="text-[11px] text-[var(--text-tertiary)] line-through tabular">
                              {deal.benchmarkValue}
                            </span>
                            <span className="px-2 py-0.5 rounded-[4px] bg-[#0d7a3e]/10 text-[#0d7a3e] dark:text-[#34d399] text-[10px] font-bold">
                              {deal.savingsOrEdge}
                            </span>
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <ul className="space-y-1">
                            {getOpportunityBulletPoints(deal, 3).map((point) => (
                              <li
                                key={point}
                                className="flex items-start gap-2 text-[11.5px] text-[var(--text-secondary)] leading-snug"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-[#c81e32] shrink-0 mt-[5px]" />
                                <span className="truncate">{point}</span>
                              </li>
                            ))}
                          </ul>

                          <button
                            type="button"
                            onClick={() => setPreviewDeal(deal)}
                            className="inline-flex items-center gap-0.5 text-[11.5px] font-bold text-[#c81e32] bg-transparent border-0 p-0 cursor-pointer"
                          >
                            <span>More</span>
                            <Icon name="expand" size={14} />
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-[var(--border-subtle)]">
                        <button
                          type="button"
                          onClick={() => s.handleDelete(deal)}
                          aria-label="Delete opportunity"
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
                            s.startEdit(deal);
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
        </div>
      )}

      <OpportunityDetailDialog
        deal={previewDeal}
        isSaved={previewDeal ? Boolean(props.saved?.has(previewDeal.id)) : false}
        onToggleSave={() => {
          if (previewDeal) props.onToggleSave?.(previewDeal.id);
        }}
        onClose={() => setPreviewDeal(null)}
        primaryLabel="Edit Opportunity"
        onPlay={() => {
          if (!previewDeal) return;
          const target = previewDeal;
          setPreviewDeal(null);
          s.startEdit(target);
          scrollToTop();
        }}
      />
    </div>
  );
}
