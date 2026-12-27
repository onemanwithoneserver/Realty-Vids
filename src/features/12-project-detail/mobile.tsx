import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { m, useReducedMotion } from "framer-motion";
import { Icon, RV_EASE } from "../../components/common";
import { useViewport } from "../../lib/viewport";
import { useProjectDetailController, type ProjectDetailProps } from "./data";
import {
  ProjectHeroMediaStage,
  ProjectInfoIconButton,
  ProjectInformationDialog,
} from "./info-dialog";
import { AgentContactCard, DocumentPreviewModal } from "./sections/data";
import { ProjectVideosSection, RelatedVideosInfiniteFeed } from "./video-feeds";

export function MobileProjectDetail({
  saved,
  toggle,
  onBack,
  onVideo,
  onEnquire,
  onOpenProfile,
}: ProjectDetailProps) {
  const { onShareFeedback } = useViewport();
  const reduceMotion = useReducedMotion();
  const ctrl = useProjectDetailController();
  const { project, config } = ctrl;
  const isSaved = saved.has(project.id);

  const [infoDialogOpen, setInfoDialogOpen] = useState(false);

  useEffect(() => {
    setInfoDialogOpen(false);
  }, [project.id]);

  return (
    <section className="rv-page-mobile !px-3 !pt-2 space-y-4 pb-24">
      <header className="flex items-center">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
          className="w-8 h-8 rounded-full bg-white dark:bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)] grid place-items-center shrink-0"
        >
          <Icon name="back" size={13} />
        </button>
      </header>

      <m.article
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, ease: RV_EASE }}
        className="bg-white/95 dark:bg-[var(--bg-elevated)]/95 backdrop-blur-md rounded-[8px] border border-[var(--border-subtle)] shadow-[var(--shadow-sm)] overflow-hidden"
      >
        <ProjectHeroMediaStage ctrl={ctrl} compact />

        <div>
          <div className="p-3.5 pb-3 space-y-3">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2 py-0.5 rounded-[4px] bg-[#fef3c7]/80 dark:bg-[#f59e0b]/15 backdrop-blur-md border border-[#f59e0b]/25 text-[#b45309] dark:text-[#fbbf24] text-[9.5px] font-bold inline-flex items-center gap-1 shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#d97706] dark:bg-[#fbbf24]" />
                  <span>{project.status}</span>
                </span>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => toggle(project.id)}
                    aria-label={isSaved ? "Remove saved project" : "Save project"}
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
                    onClick={() => onShareFeedback(`Copied link for "${project.title}"`)}
                    aria-label="Share project"
                    className="w-8 h-8 rounded-full bg-[#f1f5f9] dark:bg-white/[0.08] text-[var(--text-primary)] grid place-items-center"
                  >
                    <Icon name="share" size={14} />
                  </button>
                </div>
              </div>

              <span className="block text-[10px] font-bold uppercase tracking-wider text-[#c81e32] dark:text-[#ff7a85] truncate">
                {project.builderName}
              </span>
              <h1 className="text-[20px] font-bold tracking-[-0.02em] text-[var(--text-primary)] leading-snug">
                {project.title}
              </h1>
              <div className="flex items-center gap-1 text-[12px] text-[var(--text-secondary)]">
                <Icon name="pin" size={12} className="text-[#c81e32] shrink-0" />
                <span>
                  {project.location}, {project.city}
                </span>
              </div>
            </div>

            <div className="pt-0.5 flex flex-wrap items-baseline justify-between gap-2">
              <strong className="text-[21px] font-extrabold text-[#c81e32] dark:text-[#ff7a85] tabular leading-none">
                {project.price}
              </strong>
              <span className="text-[11px] text-[var(--text-tertiary)] tabular">
                {project.pricePerSqFt}
              </span>
            </div>

            {config.detailDisplay.showSummaryStrip && (
              <div className="pt-2.5 border-t border-[var(--border-subtle)] grid grid-cols-3 divide-x divide-[var(--border-subtle)] text-[11px]">
                <div className="pr-2">
                  <span className="block text-[9px] font-bold uppercase text-[var(--text-tertiary)]">
                    Area
                  </span>
                  <strong className="font-bold text-[var(--text-primary)] truncate block">
                    {project.area}
                  </strong>
                </div>
                <div className="px-2">
                  <span className="block text-[9px] font-bold uppercase text-[var(--text-tertiary)]">
                    Possession
                  </span>
                  <strong className="font-bold text-[#1e3a8a] dark:text-[#93c5fd] truncate block">
                    {project.possession}
                  </strong>
                </div>
                <div className="pl-2">
                  <span className="block text-[9px] font-bold uppercase text-[#0d7a3e] dark:text-[#34d399]">
                    Yield
                  </span>
                  <strong className="font-bold text-[#0d7a3e] dark:text-[#34d399] truncate block">
                    {project.investmentInsights.rentalYield}
                  </strong>
                </div>
              </div>
            )}
          </div>

          <div className="px-3.5 h-[52px] border-t border-[var(--border-subtle)] bg-black/[0.015] dark:bg-white/[0.015] flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onEnquire}
              className="h-9 px-4 rounded-full rv-accent-fill text-white text-[12px] font-bold inline-flex items-center justify-center gap-1.5 border-0 cursor-pointer rv-pressable shrink-0"
            >
              <Icon name="mail" size={13} />
              <span>{config.agent.enquiryCtaLabel}</span>
            </button>
            <ProjectInfoIconButton onOpen={() => setInfoDialogOpen(true)} compact />
          </div>
        </div>
      </m.article>

      <AgentContactCard
        project={project}
        config={config}
        onFeedback={onShareFeedback}
        onEnquire={onEnquire}
        compact
      />

      <ProjectVideosSection
        ctrl={ctrl}
        saved={saved}
        toggle={toggle}
        onVideo={onVideo}
        compact
      />

      <RelatedVideosInfiniteFeed
        ctrl={ctrl}
        saved={saved}
        toggle={toggle}
        onEnquire={onEnquire}
        onVideo={onVideo}
        onOpenProfile={onOpenProfile}
        compact
      />

      <ProjectInformationDialog
        open={infoDialogOpen}
        onClose={() => setInfoDialogOpen(false)}
        ctrl={ctrl}
        onVideo={onVideo}
        onFeedback={onShareFeedback}
        onEnquire={onEnquire}
        compact
      />

      {ctrl.lightboxImage &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            onClick={() => ctrl.setLightboxImage(null)}
            className="fixed inset-0 z-[170] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full bg-[#11131a] rounded-[8px] overflow-hidden border border-white/15"
            >
              <img
                src={ctrl.lightboxImage.image}
                alt={ctrl.lightboxImage.title}
                className="w-full max-h-[65vh] object-contain bg-black"
              />
              <div className="p-3.5 text-white flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <strong className="block text-[13.5px] font-bold truncate">
                    {ctrl.lightboxImage.title}
                  </strong>
                  <span className="block text-[11.5px] text-white/75 truncate">
                    {ctrl.lightboxImage.caption}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => ctrl.setLightboxImage(null)}
                  className="px-3 py-1.5 rounded-full bg-white/15 text-white text-[11.5px] font-bold shrink-0"
                >
                  Close
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}

      <DocumentPreviewModal ctrl={ctrl} onFeedback={onShareFeedback} />
    </section>
  );
}
