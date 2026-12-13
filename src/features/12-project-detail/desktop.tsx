import { useEffect, useState } from "react";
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
import { DesktopProjectSectionRenderer } from "./sections/desktop";

export function DesktopProjectDetail({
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
  const heroLayout = config.detailDisplay.heroLayout;
  const typeAccent =
    config.propertyTypes.find((t) => t.id === project.propertyType)?.accent ?? "#c81e32";
  const [heroImage, setHeroImage] = useState<string>(project.thumbnail);
  const tabOverflow = useHorizontalTabOverflow(
    `${project.id}-${project.propertyType}-${ctrl.orderedTabs.length}-${ctrl.activeTab}`
  );

  useEffect(() => {
    setHeroImage(project.thumbnail);
  }, [project.id, project.thumbnail]);

  const previewThumbs = [
    project.thumbnail,
    ...project.gallery.map((g) => g.image).filter((img) => img !== project.thumbnail),
  ].slice(0, 3);

  const handlePlayHero = () => {
    ctrl.setHeroPlaying(true);
  };

  return (
    <section className="rv-page !max-w-[1460px] !pt-2 lg:!pt-3 lg:!px-7 space-y-3">
      <header className="flex items-center">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
          className="w-8 h-8 rounded-full bg-white dark:bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[#c81e32] text-[var(--text-primary)] grid place-items-center cursor-pointer transition rv-pressable shrink-0"
        >
          <Icon name="back" size={13} />
        </button>
      </header>

      <AdminSeoPreviewBanner config={config} project={project} />

      <article className="bg-white dark:bg-[var(--bg-elevated)] rounded-t-[8px] rounded-bl-none rounded-br-[8px] shadow-[var(--shadow-sm)] overflow-hidden">
        <div
          className={
            heroLayout === "split-video"
              ? "grid grid-cols-1 lg:grid-cols-12"
              : heroLayout === "cinema-banner"
                ? "flex flex-col"
                : "grid grid-cols-1 lg:grid-cols-12 items-stretch"
          }
        >
          <div
            className={`group/stage relative bg-[#0c0f17] overflow-hidden ${
              heroLayout === "split-video"
                ? "lg:col-span-7 h-[240px] sm:h-[300px] lg:h-auto lg:min-h-[330px]"
                : heroLayout === "cinema-banner"
                  ? "w-full h-[300px]"
                  : "lg:col-span-5 h-[220px] lg:h-auto lg:min-h-[260px]"
            }`}
          >
            {ctrl.heroPlaying ? (
              <div className="relative lg:absolute lg:inset-0 w-full h-full">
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
                  className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-black/75 text-white grid place-items-center cursor-pointer"
                >
                  <Icon name="close" size={14} />
                </button>
              </div>
            ) : (
              <>
                <img
                  src={heroImage}
                  alt={project.title}
                  className="lg:absolute lg:inset-0 w-full h-full object-cover group-hover/stage:scale-[1.02] transition duration-700"
                />
                <div className="absolute inset-0 bg-black/15 pointer-events-none" />

                <span
                  style={{ backgroundColor: typeAccent }}
                  className="absolute top-0 left-0 px-4 py-1.5 rounded-br-[18px] text-white text-[11px] font-bold tracking-wide uppercase shadow-sm"
                >
                  {project.propertyTypeLabel}
                </span>

                <div className="absolute inset-x-3.5 bottom-3.5 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={handlePlayHero}
                    className="h-8 px-3 rounded-full bg-white text-[#11131a] hover:bg-[#c81e32] hover:text-white text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition shadow-sm"
                  >
                    <Icon name="playTriangle" size={10} />
                    <span>{project.videoDuration}</span>
                  </button>

                  <div className="hidden sm:flex items-center gap-1.5">
                    {previewThumbs.map((thumb, idx) => {
                      const active = heroImage === thumb;
                      return (
                        <button
                          key={thumb}
                          type="button"
                          onClick={() => setHeroImage(thumb)}
                          aria-label={`Preview photo ${idx + 1}`}
                          className={`w-11 h-7 rounded-[4px] overflow-hidden transition cursor-pointer p-0 ${
                            active
                              ? "ring-2 ring-white opacity-100 scale-105"
                              : "opacity-75 hover:opacity-100"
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

          <div
            className={`${
              heroLayout === "split-video"
                ? "lg:col-span-5"
                : heroLayout === "cinema-banner"
                  ? "w-full"
                  : "lg:col-span-7"
            } p-4 xl:p-5 flex flex-col justify-center gap-3`}
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#c81e32] dark:text-[#ff7a85] truncate">
                    {project.builderName}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#fef3c7] dark:bg-[#f59e0b]/15 text-[#b45309] dark:text-[#fbbf24] text-[10.5px] font-bold inline-flex items-center gap-1.5 shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#d97706] dark:bg-[#fbbf24]" />
                    <span>{project.status}</span>
                  </span>
                </div>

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
                <h1 className="text-[22px] xl:text-[25px] font-bold tracking-[-0.025em] text-[var(--text-primary)] leading-[1.18]">
                  {project.title}
                </h1>
                <div className="flex items-center gap-1.5 text-[12px] font-medium text-[var(--text-secondary)]">
                  <Icon name="pin" size={12} className="text-[#c81e32] shrink-0" />
                  <span>
                    {project.location}, {project.city}
                  </span>
                </div>
              </div>

              <div className="pt-1 flex items-baseline gap-2.5">
                <strong className="text-[24px] font-bold tracking-[-0.02em] text-[#c81e32] dark:text-[#ff7a85] tabular leading-none">
                  {project.price}
                </strong>
                <span className="text-[11.5px] font-medium text-[var(--text-tertiary)] tabular">
                  {project.pricePerSqFt}
                </span>
              </div>

              {config.detailDisplay.showSummaryStrip && (
                <div className="grid grid-cols-3 gap-2">
                  <div className="p-2.5 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04]">
                    <span className="block text-[9.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                      Area
                    </span>
                    <strong className="block mt-0.5 text-[12px] font-bold text-[var(--text-primary)] tabular truncate">
                      {project.area}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04]">
                    <span className="block text-[9.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                      Possession
                    </span>
                    <strong className="block mt-0.5 text-[12px] font-bold text-[#1e3a8a] dark:text-[#93c5fd] truncate">
                      {project.possession}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-[4px] bg-[#ecfdf5]/70 dark:bg-[#10b981]/10">
                    <span className="block text-[9.5px] font-bold uppercase tracking-wider text-[#0d7a3e] dark:text-[#34d399]">
                      Yield
                    </span>
                    <strong className="block mt-0.5 text-[12px] font-bold text-[#0d7a3e] dark:text-[#34d399] truncate">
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
                  className="w-full px-3 py-1.5 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] hover:bg-[#f1f5f9] dark:hover:bg-white/[0.07] flex items-center justify-between gap-2 text-left cursor-pointer transition"
                >
                  <span className="text-[11px] font-medium text-[var(--text-tertiary)] shrink-0">
                    Reg. / RERA ID
                  </span>
                  <strong className="text-[11px] font-bold text-[var(--text-primary)] tabular truncate">
                    {project.reraNumber}
                  </strong>
                </button>
              )}
            </div>

            <div className="flex items-center">
              <button
                type="button"
                onClick={onEnquire}
                className="w-fit h-9 px-4 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white text-[12.5px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition rv-pressable"
              >
                <Icon name="mail" size={13} />
                <span>{config.agent.enquiryCtaLabel}</span>
              </button>
            </div>
          </div>
        </div>
      </article>

      <div
        className={
          config.detailDisplay.showStickyEnquiry
            ? "!mt-0 grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_340px] gap-6 items-start"
            : "!mt-0 grid grid-cols-1 gap-6 items-start"
        }
      >
        <div className="min-w-0 space-y-5">
          <div className="rv-project-sticky-tabs w-fit max-w-full">
            <div className="rv-liquid-dock rounded-t-none rounded-b-[20px] !border-t-0 px-2 pt-1 pb-1.5 inline-flex items-center gap-1 max-w-full">
              {tabOverflow.canScrollLeft && (
                <button
                  type="button"
                  onClick={() => tabOverflow.scrollBy("left")}
                  aria-label="Scroll tabs left"
                  className="w-7 h-7 rounded-full inline-flex items-center justify-center shrink-0 bg-[var(--bg-surface)] border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[#c81e32] hover:text-[#c81e32] transition cursor-pointer rv-pressable"
                >
                  <Icon name="chevron" size={14} className="rotate-180" />
                </button>
              )}
              <div
                ref={tabOverflow.scrollerRef}
                className="flex items-center gap-0.5 min-w-0 overflow-x-auto no-scrollbar"
                role="tablist"
                aria-label="Project detail tabs"
              >
                {ctrl.orderedTabs.map((tab) => {
                  const active = ctrl.activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => ctrl.selectTab(tab.id)}
                      className={`relative isolate h-8 px-2.5 rounded-full text-[11.5px] inline-flex items-center gap-1.5 shrink-0 cursor-pointer transition whitespace-nowrap bg-transparent border-0 ${
                        active
                          ? "text-white font-bold"
                          : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-medium"
                      }`}
                    >
                      {active && (
                        <m.span
                          layoutId="project-detail-tab-pill"
                          transition={RV_SPRING}
                          className="absolute inset-0 z-0 rounded-full bg-[#c81e32] shadow-[0_4px_12px_rgba(200,30,50,0.28)]"
                        />
                      )}
                      <Modern3DTabIcon
                        name={getTab3DIcon(tab.id, project.propertyType)}
                        active={active}
                        size={15}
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
                  className="w-7 h-7 rounded-full inline-flex items-center justify-center shrink-0 bg-[var(--bg-surface)] border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[#c81e32] hover:text-[#c81e32] transition cursor-pointer rv-pressable"
                >
                  <Icon name="chevron" size={14} />
                </button>
              )}
            </div>
          </div>

          {ctrl.visibleSections.length === 0 ? (
            <div className="bg-white dark:bg-[var(--bg-elevated)] rounded-[4px] border border-[var(--border-subtle)] p-8 text-center space-y-2">
              <strong className="text-[14px] font-bold text-[var(--text-primary)]">
                No sections visible in this tab for {project.propertyTypeLabel} ({ctrl.role} view).
              </strong>
              <p className="text-[12.5px] text-[var(--text-secondary)]">
                Adjust section visibility or property-type mapping in Settings → Project Configuration.
              </p>
            </div>
          ) : (
            ctrl.visibleSections.map((section) => (
              <DesktopProjectSectionRenderer
                key={section.id}
                section={section}
                ctrl={ctrl}
                onVideo={onVideo}
                onFeedback={onShareFeedback}
              />
            ))
          )}
        </div>

        {config.detailDisplay.showStickyEnquiry && (
          <aside className="xl:mt-3 xl:sticky xl:top-[calc(var(--preview-bar-h)+10px)] space-y-4">
            <AgentContactCard
              project={project}
              config={config}
              onFeedback={onShareFeedback}
              onEnquire={onEnquire}
            />
          </aside>
        )}
      </div>

      {ctrl.lightboxImage &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            onClick={() => ctrl.setLightboxImage(null)}
            className="fixed inset-0 z-[150] bg-black/88 flex items-center justify-center p-5"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-[920px] w-full bg-[#11131a] rounded-[4px] overflow-hidden border border-white/15"
            >
              <div className="relative aspect-[16/10] bg-black">
                <img
                  src={ctrl.lightboxImage.image}
                  alt={ctrl.lightboxImage.title}
                  className="w-full h-full object-contain"
                />
                <button
                  type="button"
                  onClick={() => ctrl.setLightboxImage(null)}
                  aria-label="Close lightbox"
                  className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/75 text-white grid place-items-center cursor-pointer"
                >
                  <Icon name="close" size={16} />
                </button>
              </div>
              <div className="p-4 text-white">
                <strong className="block text-[15px] font-bold">{ctrl.lightboxImage.title}</strong>
                <p className="text-[12.5px] text-white/75 mt-0.5">{ctrl.lightboxImage.caption}</p>
              </div>
            </div>
          </div>,
          document.body,
        )}

      <DocumentPreviewModal ctrl={ctrl} onFeedback={onShareFeedback} />
    </section>
  );
}
