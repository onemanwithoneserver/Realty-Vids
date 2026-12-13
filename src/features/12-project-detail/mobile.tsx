import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { m } from "framer-motion";
import { Icon, Modern3DTabIcon, RV_SPRING } from "../../components/common";
import { useViewport } from "../../lib/viewport";
import {
  useHorizontalTabOverflow,
  useProjectDetailController,
  type ProjectDetailProps,
} from "./data";
import {
  AdminSeoPreviewBanner,
  AgentContactCard,
  DocumentPreviewModal,
  getTab3DIcon,
} from "./sections/data";
import { MobileProjectSectionRenderer } from "./sections/mobile";

export function MobileProjectDetail({
  saved,
  toggle,
  onBack,
  onVideo,
  onEnquire,
}: ProjectDetailProps) {
  const { onShareFeedback } = useViewport();
  const ctrl = useProjectDetailController();
  const { project, config } = ctrl;
  const isSaved = saved.has(project.id);
  const typeAccent =
    config.propertyTypes.find((t) => t.id === project.propertyType)?.accent ?? "#c81e32";
  const [heroImage, setHeroImage] = useState<string>(project.thumbnail);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const tabOverflow = useHorizontalTabOverflow(
    `${project.id}-${project.propertyType}-${ctrl.orderedTabs.length}-${ctrl.activeTab}`
  );
  const { updateOverflow } = tabOverflow;

  useEffect(() => {
    setHeroImage(project.thumbnail);
  }, [project.id, project.thumbnail]);

  useEffect(() => {
    const activeEl = tabRefs.current[ctrl.activeTab];
    activeEl?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    updateOverflow();
    const timer = window.setTimeout(updateOverflow, 360);
    return () => window.clearTimeout(timer);
  }, [ctrl.activeTab, updateOverflow]);

  const previewThumbs = [
    project.thumbnail,
    ...project.gallery.map((g) => g.image).filter((img) => img !== project.thumbnail),
  ].slice(0, 3);

  const handlePlayHero = () => {
    ctrl.setHeroPlaying(true);
  };

  return (
    <section className="rv-page-mobile !px-3 !pt-2 space-y-3 pb-24">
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

      <AdminSeoPreviewBanner config={config} project={project} />

      <article className="bg-white dark:bg-[var(--bg-elevated)] rounded-t-[8px] rounded-b-none shadow-[var(--shadow-sm)] overflow-hidden">
        <div className="relative aspect-[16/10] bg-[#0c0f17]">
          {ctrl.heroPlaying ? (
            <div className="relative w-full h-full">
              <video
                src={project.videoSrc}
                poster={project.thumbnail}
                autoPlay
                controls
                playsInline
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => ctrl.setHeroPlaying(false)}
                aria-label="Stop video"
                className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-black/75 text-white grid place-items-center"
              >
                <Icon name="close" size={13} />
              </button>
            </div>
          ) : (
            <>
              <img
                src={heroImage}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/15 pointer-events-none" />
              <span
                style={{ backgroundColor: typeAccent }}
                className="absolute top-0 left-0 px-3.5 py-1 rounded-br-[16px] text-white text-[10px] font-bold uppercase shadow-sm"
              >
                {project.propertyTypeLabel}
              </span>

              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={handlePlayHero}
                  className="h-7 px-3 rounded-full bg-white text-[#11131a] text-[10.5px] font-bold inline-flex items-center gap-1.5 shadow-sm"
                >
                  <Icon name="playTriangle" size={10} />
                  <span>{project.videoDuration}</span>
                </button>

                <div className="flex items-center gap-1">
                  {previewThumbs.map((thumb, idx) => {
                    const active = heroImage === thumb;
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

        <div className="p-3.5 space-y-2.5">
          <div className="space-y-1">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#c81e32] dark:text-[#ff7a85] truncate">
                  {project.builderName}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-[#fef3c7] dark:bg-[#f59e0b]/15 text-[#b45309] dark:text-[#fbbf24] text-[9.5px] font-bold inline-flex items-center gap-1 shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#d97706] dark:bg-[#fbbf24]" />
                  <span>{project.status}</span>
                </span>
              </div>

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

          <div className="pt-1 flex items-baseline gap-2">
            <strong className="text-[21px] font-bold text-[#c81e32] dark:text-[#ff7a85] tabular">
              {project.price}
            </strong>
            <span className="text-[11.5px] text-[var(--text-tertiary)] tabular">
              {project.pricePerSqFt}
            </span>
          </div>

          {config.detailDisplay.showSummaryStrip && (
            <div className="grid grid-cols-3 gap-1.5 text-[11px]">
              <div className="p-2 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04]">
                <span className="block text-[9.5px] font-bold uppercase text-[var(--text-tertiary)]">
                  Area
                </span>
                <strong className="font-bold text-[var(--text-primary)] truncate block">
                  {project.area}
                </strong>
              </div>
              <div className="p-2 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04]">
                <span className="block text-[9.5px] font-bold uppercase text-[var(--text-tertiary)]">
                  Possession
                </span>
                <strong className="font-bold text-[#1e3a8a] dark:text-[#93c5fd] truncate block">
                  {project.possession}
                </strong>
              </div>
              <div className="p-2 rounded-[4px] bg-[#ecfdf5]/70 dark:bg-[#10b981]/10">
                <span className="block text-[9.5px] font-bold uppercase text-[#0d7a3e] dark:text-[#34d399]">
                  Yield
                </span>
                <strong className="font-bold text-[#0d7a3e] dark:text-[#34d399] truncate block">
                  {project.investmentInsights.rentalYield}
                </strong>
              </div>
            </div>
          )}

          {config.media.showReraWatermark && (
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(project.reraNumber).catch(() => {});
                onShareFeedback(`Copied registration ID: ${project.reraNumber}`);
              }}
              className="w-full px-3 py-1.5 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] flex items-center justify-between gap-2 text-left"
            >
              <span className="text-[10.5px] font-medium text-[var(--text-tertiary)] shrink-0">
                Reg. / RERA ID
              </span>
              <strong className="text-[11px] font-bold text-[var(--text-primary)] tabular truncate">
                {project.reraNumber}
              </strong>
            </button>
          )}

          <div className="flex items-center">
            <button
              type="button"
              onClick={onEnquire}
              className="w-fit h-9 px-4 rounded-full bg-[#c81e32] text-white text-[12px] font-bold inline-flex items-center gap-1.5"
            >
              <Icon name="mail" size={12} />
              <span>{config.agent.enquiryCtaLabel}</span>
            </button>
          </div>
        </div>
      </article>

      <div className="!mt-0 rv-project-sticky-tabs-mobile w-full">
        <div className="rv-liquid-dock rounded-t-none rounded-b-[18px] !border-t-0 px-1.5 pt-1 pb-1.5 flex items-center gap-1 w-full">
          {tabOverflow.canScrollLeft && (
            <button
              type="button"
              onClick={() => tabOverflow.scrollBy("left")}
              aria-label="Scroll tabs left"
              className="w-6 h-6 rounded-full inline-flex items-center justify-center shrink-0 bg-[var(--bg-surface)] border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[#c81e32] hover:text-[#c81e32] transition cursor-pointer rv-pressable"
            >
              <Icon name="chevron" size={13} className="rotate-180" />
            </button>
          )}
          <div
            ref={tabOverflow.scrollerRef}
            className="flex items-center gap-0.5 flex-1 min-w-0 overflow-x-auto no-scrollbar"
            role="tablist"
            aria-label="Project detail tabs"
          >
            {ctrl.orderedTabs.map((tab) => {
              const active = ctrl.activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[tab.id] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => ctrl.selectTab(tab.id)}
                  className={`relative isolate h-7 px-2.5 rounded-full text-[11px] inline-flex items-center gap-1 shrink-0 whitespace-nowrap bg-transparent border-0 ${
                    active
                      ? "text-white font-bold"
                      : "text-[var(--text-secondary)] font-medium"
                  }`}
                >
                  {active && (
                    <m.span
                      layoutId="mobile-project-tab-pill"
                      transition={RV_SPRING}
                      className="absolute inset-0 z-0 rounded-full bg-[#c81e32] shadow-[0_3px_10px_rgba(200,30,50,0.28)]"
                    />
                  )}
                  <Modern3DTabIcon
                    name={getTab3DIcon(tab.id, project.propertyType)}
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
              className="w-6 h-6 rounded-full inline-flex items-center justify-center shrink-0 bg-[var(--bg-surface)] border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[#c81e32] hover:text-[#c81e32] transition cursor-pointer rv-pressable"
            >
              <Icon name="chevron" size={13} />
            </button>
          )}
        </div>
      </div>

      <AgentContactCard
        project={project}
        config={config}
        onFeedback={onShareFeedback}
        onEnquire={onEnquire}
        compact
      />

      <div className="space-y-4">
        {ctrl.visibleSections.map((section) => (
          <MobileProjectSectionRenderer
            key={section.id}
            section={section}
            ctrl={ctrl}
            onVideo={onVideo}
            onFeedback={onShareFeedback}
          />
        ))}
      </div>

      {ctrl.lightboxImage &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            onClick={() => ctrl.setLightboxImage(null)}
            className="fixed inset-0 z-[150] bg-black/90 flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full bg-[#11131a] rounded-[4px] overflow-hidden border border-white/15"
            >
              <img
                src={ctrl.lightboxImage.image}
                alt={ctrl.lightboxImage.title}
                className="w-full max-h-[65vh] object-contain bg-black"
              />
              <div className="p-3.5 text-white flex items-center justify-between gap-2">
                <div>
                  <strong className="block text-[13.5px] font-bold">
                    {ctrl.lightboxImage.title}
                  </strong>
                  <span className="text-[11.5px] text-white/75">{ctrl.lightboxImage.caption}</span>
                </div>
                <button
                  type="button"
                  onClick={() => ctrl.setLightboxImage(null)}
                  className="px-3 py-1.5 rounded-full bg-white/15 text-white text-[11.5px] font-bold"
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
