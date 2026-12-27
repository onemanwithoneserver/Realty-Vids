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

export function DesktopProjectDetail({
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
  const [heroIsShort, setHeroIsShort] = useState(true);

  useEffect(() => {
    setInfoDialogOpen(false);
  }, [project.id]);

  return (
    <section className="rv-page !max-w-[1380px] !pt-2 lg:!pt-4 lg:!px-7 space-y-5">
      <header className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
          className="w-8.5 h-8.5 rounded-full bg-white dark:bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[#c81e32] text-[var(--text-primary)] grid place-items-center cursor-pointer transition rv-pressable shrink-0"
        >
          <Icon name="back" size={13} />
        </button>
      </header>

      <div
        className={
          heroIsShort
            ? "grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_355px] xl:grid-cols-[minmax(0,1fr)_370px] gap-5 items-start"
            : "block"
        }
      >
        <m.article
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: RV_EASE }}
          className="w-full bg-white/95 dark:bg-[var(--bg-elevated)]/95 backdrop-blur-md rounded-[8px] border border-[var(--border-subtle)] shadow-[0_14px_40px_rgba(15,23,42,0.07)] dark:shadow-[0_18px_48px_rgba(0,0,0,0.42)] overflow-hidden"
        >
          <div className="flex flex-col lg:flex-row items-stretch">
            <div
              className={`w-full shrink-0 transition-[width] duration-300 ease-out ${
                heroIsShort ? "lg:w-[200px] xl:w-[212px]" : "lg:w-[58%]"
              }`}
            >
              <ProjectHeroMediaStage ctrl={ctrl} onActiveShortChange={setHeroIsShort} />
            </div>

            <div className="flex-1 min-w-0 flex flex-col justify-between bg-white dark:bg-[var(--bg-elevated)] border-t lg:border-t-0 lg:border-l border-[var(--border-subtle)]">
              <div className={heroIsShort ? "p-4 xl:p-5 pb-3.5 space-y-3" : "p-5 xl:p-6 pb-4 space-y-4"}>
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#fef3c7]/80 dark:bg-[#f59e0b]/15 border border-[#f59e0b]/25 text-[#b45309] dark:text-[#fbbf24] text-[10px] font-bold inline-flex items-center gap-1.5 shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#d97706] dark:bg-[#fbbf24]" />
                    <span>{project.status}</span>
                  </span>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => toggle(project.id)}
                      title={isSaved ? "Saved" : "Save project"}
                      aria-label={isSaved ? "Remove saved project" : "Save project"}
                      className={`w-8 h-8 rounded-full grid place-items-center cursor-pointer transition rv-pressable ${
                        isSaved
                          ? "rv-save-fill text-white shadow-[var(--save-glow)]"
                          : "bg-[#f1f5f9] dark:bg-white/[0.08] hover:bg-[#eff6ff] dark:hover:bg-[#3b82f6]/15 hover:text-[#2563eb] dark:hover:text-[#60a5fa] text-[var(--text-primary)]"
                      }`}
                    >
                      <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onShareFeedback(`Copied link for "${project.title}"`)}
                      title="Share project"
                      aria-label="Share project"
                      className="w-8 h-8 rounded-full bg-[#f1f5f9] dark:bg-white/[0.08] hover:bg-[#e2e8f0] dark:hover:bg-white/[0.14] text-[var(--text-primary)] grid place-items-center cursor-pointer transition rv-pressable"
                    >
                      <Icon name="share" size={14} />
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.08em] text-[#c81e32] dark:text-[#ff7a85] truncate">
                    {project.builderName}
                  </span>
                  <h1
                    className={`font-bold tracking-[-0.025em] text-[var(--text-primary)] leading-[1.18] ${
                      heroIsShort ? "text-[20px] xl:text-[22px]" : "text-[22px] xl:text-[24px]"
                    }`}
                  >
                    {project.title}
                  </h1>
                  <div className="flex items-center gap-1.5 text-[12.5px] font-medium text-[var(--text-secondary)]">
                    <Icon name="pin" size={13} className="text-[#c81e32] shrink-0" />
                    <span>
                      {project.location}, {project.city}
                    </span>
                  </div>
                </div>

                <div
                  className={`pt-0.5 flex flex-wrap items-baseline gap-2.5 ${
                    heroIsShort ? "justify-start" : "justify-between"
                  }`}
                >
                  <strong
                    className={`font-extrabold tracking-[-0.02em] text-[#c81e32] dark:text-[#ff7a85] tabular leading-none ${
                      heroIsShort ? "text-[22px]" : "text-[24px]"
                    }`}
                  >
                    {project.price}
                  </strong>
                  <span className="text-[11.5px] font-medium text-[var(--text-tertiary)] tabular">
                    {project.pricePerSqFt}
                  </span>
                </div>

                {config.detailDisplay.showSummaryStrip && (
                  <div
                    className={`border-t border-[var(--border-subtle)] grid grid-cols-3 divide-x divide-[var(--border-subtle)] ${
                      heroIsShort ? "pt-3" : "pt-3.5"
                    }`}
                  >
                    <div className="pr-2.5">
                      <span className="block text-[9.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                        Area
                      </span>
                      <strong className="block mt-0.5 text-[12.5px] font-bold text-[var(--text-primary)] tabular truncate">
                        {project.area}
                      </strong>
                    </div>
                    <div className="px-2.5">
                      <span className="block text-[9.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                        Possession
                      </span>
                      <strong className="block mt-0.5 text-[12.5px] font-bold text-[#1e3a8a] dark:text-[#93c5fd] truncate">
                        {project.possession}
                      </strong>
                    </div>
                    <div className="pl-2.5">
                      <span className="block text-[9.5px] font-bold uppercase tracking-wider text-[#0d7a3e] dark:text-[#34d399]">
                        Yield
                      </span>
                      <strong className="block mt-0.5 text-[12.5px] font-bold text-[#0d7a3e] dark:text-[#34d399] truncate">
                        {project.investmentInsights.rentalYield}
                      </strong>
                    </div>
                  </div>
                )}
              </div>

              <div
                className={`${
                  heroIsShort ? "px-4 xl:px-5 h-[56px]" : "px-5 xl:px-6 h-[58px]"
                } shrink-0 border-t border-[var(--border-subtle)] bg-black/[0.015] dark:bg-white/[0.015] flex items-center justify-between gap-3`}
              >
                <button
                  type="button"
                  onClick={onEnquire}
                  className="h-9 px-4 rounded-full rv-accent-fill text-white text-[12.5px] font-bold inline-flex items-center justify-center gap-1.5 border-0 cursor-pointer transition rv-pressable shrink-0"
                >
                  <Icon name="mail" size={13} />
                  <span>{config.agent.enquiryCtaLabel}</span>
                </button>
                <ProjectInfoIconButton onOpen={() => setInfoDialogOpen(true)} />
              </div>
            </div>
          </div>
        </m.article>

        {heroIsShort && (
          <aside className="w-full">
            <AgentContactCard
              project={project}
              config={config}
              onFeedback={onShareFeedback}
              onEnquire={onEnquire}
            />
          </aside>
        )}
      </div>

      {heroIsShort ? (
        <div className="min-w-0">
          <ProjectVideosSection
            ctrl={ctrl}
            saved={saved}
            toggle={toggle}
            onVideo={onVideo}
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_355px] xl:grid-cols-[minmax(0,1fr)_370px] gap-5 items-end">
          <div className="min-w-0">
            <ProjectVideosSection
              ctrl={ctrl}
              saved={saved}
              toggle={toggle}
              onVideo={onVideo}
            />
          </div>

          <aside className="self-start lg:self-end w-full">
            <AgentContactCard
              project={project}
              config={config}
              onFeedback={onShareFeedback}
              onEnquire={onEnquire}
            />
          </aside>
        </div>
      )}

      <RelatedVideosInfiniteFeed
        ctrl={ctrl}
        saved={saved}
        toggle={toggle}
        onEnquire={onEnquire}
        onVideo={onVideo}
        onOpenProfile={onOpenProfile}
      />

      <ProjectInformationDialog
        open={infoDialogOpen}
        onClose={() => setInfoDialogOpen(false)}
        ctrl={ctrl}
        onVideo={onVideo}
        onFeedback={onShareFeedback}
        onEnquire={onEnquire}
      />

      {ctrl.lightboxImage &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            onClick={() => ctrl.setLightboxImage(null)}
            className="fixed inset-0 z-[170] bg-black/88 backdrop-blur-sm flex items-center justify-center p-5"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-[920px] w-full bg-[#11131a] rounded-[8px] overflow-hidden border border-white/15 shadow-2xl"
            >
              <img
                src={ctrl.lightboxImage.image}
                alt={ctrl.lightboxImage.title}
                className="w-full max-h-[75vh] object-contain bg-black"
              />
              <div className="px-4 py-3 text-white flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <strong className="block text-[14px] font-bold truncate">
                    {ctrl.lightboxImage.title}
                  </strong>
                  <span className="block text-[12px] text-white/75 truncate">
                    {ctrl.lightboxImage.caption}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => ctrl.setLightboxImage(null)}
                  className="h-8 px-3.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-[12px] font-bold cursor-pointer shrink-0 transition"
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
