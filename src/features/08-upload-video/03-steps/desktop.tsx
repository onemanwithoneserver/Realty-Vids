import { useEffect, useRef } from "react";
import { AnimatePresence, m } from "framer-motion";
import {
  CloudUploadGlyph,
  Icon,
  Modern3DTabIcon,
  RV_EASE,
  RV_SPRING,
} from "../../../components/common";
import { useHorizontalTabOverflow } from "../../12-project-detail/data";
import {
  formatDuration,
  formatFileSize,
  PROJECT_VIDEO_PLACEMENTS,
  RELEASE_MODES,
  STUDIO_HASHTAGS,
  UPLOAD_FORMATS,
  UPLOAD_STEPS,
} from "../data";
import {
  ModernDatePicker,
  ModernTimePicker,
  RefreshGlyph,
} from "../02-pickers";
import {
  ProjectLinkSection,
  UPLOAD_FIELD_CLASS,
  UPLOAD_LABEL_CLASS,
  UploadStepSkeleton,
  UploadSwitchRow,
  type UploadStepsDesktopProps,
} from "./data";

export function UploadStepsDesktop({
  flow,
  fileInputRef,
  thumbInputRef,
  previewVideoRef,
  paused,
  togglePreviewPlay,
  addingChannel,
  setAddingChannel,
  newChannelName,
  setNewChannelName,
  submitNewChannel,
  onConfigureProject,
  onConfigureInsights,
}: UploadStepsDesktopProps) {
  const tabRefs = useRef<Record<number, HTMLButtonElement | null>>({});
  const tabOverflow = useHorizontalTabOverflow(`desktop-upload-tabs-${flow.activeStep}`);
  const { updateOverflow } = tabOverflow;

  useEffect(() => {
    const activeEl = tabRefs.current[flow.activeStep];
    activeEl?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    updateOverflow();
    const timer = window.setTimeout(updateOverflow, 320);
    return () => window.clearTimeout(timer);
  }, [flow.activeStep, updateOverflow]);

  if (!flow.video) return null;

  const isVertical = flow.format === "short";
  const activeFormatMeta =
    UPLOAD_FORMATS.find((f) => f.id === flow.format) ?? UPLOAD_FORMATS[0];
  const qualityLabel =
    flow.video.width && flow.video.height
      ? `${flow.video.width}×${flow.video.height}`
      : "HD Ready";
  const displayTitle = flow.title.trim() || flow.video.name;
  const placementMeta =
    PROJECT_VIDEO_PLACEMENTS.find((p) => p.id === flow.linkedPlacement) ??
    PROJECT_VIDEO_PLACEMENTS[1];

  return (
    <m.div
      key="progressive-studio"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.24, ease: RV_EASE }}
      className="w-full max-w-[1080px] mx-auto pt-1 pb-14 space-y-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={flow.resetUpload}
            aria-label="Back to video upload"
            className="w-8.5 h-8.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] hover:bg-[#e2e8f0] dark:hover:bg-white/[0.12] text-[var(--text-primary)] inline-flex items-center justify-center cursor-pointer transition rv-pressable shrink-0"
          >
            <Icon name="back" size={14} />
          </button>
          <h1 className="text-[19px] font-bold tracking-[-0.02em] text-[var(--text-primary)] truncate">
            {displayTitle}
          </h1>
        </div>

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="h-9 px-3.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] hover:bg-[#e2e8f0] dark:hover:bg-white/[0.12] text-[12px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer transition rv-pressable shrink-0"
        >
          <RefreshGlyph size={13} />
          <span>Replace Video</span>
        </button>
      </div>

      <div className="flex items-center justify-center gap-2 max-w-full">
        <AnimatePresence initial={false}>
          {tabOverflow.canScrollLeft && (
            <m.button
              key="upload-tab-prev"
              type="button"
              initial={{ opacity: 0, scale: 0.75, width: 0 }}
              animate={{ opacity: 1, scale: 1, width: 32 }}
              exit={{ opacity: 0, scale: 0.75, width: 0 }}
              transition={{ duration: 0.18, ease: RV_EASE }}
              onClick={() => tabOverflow.scrollBy("left")}
              aria-label="Scroll steps left"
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
            aria-label="Upload video steps"
            className="flex items-center gap-0.5 overflow-x-auto no-scrollbar scroll-smooth rounded-full"
          >
            {UPLOAD_STEPS.map((item) => {
              const active = item.step === flow.activeStep;
              const unlocked = item.step <= flow.unlockedStep;
              return (
                <button
                  key={item.code}
                  ref={(el) => {
                    tabRefs.current[item.step] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => flow.advanceToStep(item.step)}
                  className={`relative isolate h-8 px-3.5 rounded-full text-[12px] inline-flex items-center gap-1.5 shrink-0 cursor-pointer transition whitespace-nowrap bg-transparent border-0 ${
                    active
                      ? "text-white font-medium"
                      : unlocked
                        ? "text-[var(--text-primary)] hover:text-[#c81e32] font-medium"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-medium"
                  }`}
                >
                  {active && (
                    <m.span
                      layoutId="desktop-upload-pill-tab"
                      transition={RV_SPRING}
                      className="absolute inset-0 z-0 rounded-full bg-[#c81e32] shadow-[0_3px_10px_rgba(200,30,50,0.24)]"
                    />
                  )}
                  <Modern3DTabIcon
                    name={item.icon3d}
                    active={active}
                    size={15}
                    className="relative z-10"
                  />
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence initial={false}>
          {tabOverflow.canScrollRight && (
            <m.button
              key="upload-tab-next"
              type="button"
              initial={{ opacity: 0, scale: 0.75, width: 0 }}
              animate={{ opacity: 1, scale: 1, width: 32 }}
              exit={{ opacity: 0, scale: 0.75, width: 0 }}
              transition={{ duration: 0.18, ease: RV_EASE }}
              onClick={() => tabOverflow.scrollBy("right")}
              aria-label="Scroll steps right"
              className="h-8 rounded-full inline-flex items-center justify-center shrink-0 overflow-hidden bg-white dark:bg-[#141724] border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[#c81e32] hover:text-[#c81e32] shadow-sm cursor-pointer transition-colors"
            >
              <Icon name="chevron" size={14} />
            </m.button>
          )}
        </AnimatePresence>
      </div>

      <div className="w-full grid grid-cols-1 lg:grid-cols-[370px_minmax(0,1fr)] gap-6 items-start">
        <aside aria-label="Video preview" className="w-full min-w-0 lg:sticky lg:top-6">
          <div className="w-full rounded-[8px] bg-white/90 dark:bg-[#141724]/90 backdrop-blur-xl border border-[var(--border-subtle)] shadow-[0_6px_24px_rgba(15,23,42,0.06)] overflow-hidden">
            <div
              className={`relative w-full overflow-hidden bg-[#0d0e14] flex items-center justify-center ${
                isVertical ? "h-[310px] py-3" : "aspect-video"
              }`}
            >
              <video
                ref={previewVideoRef}
                key={flow.video.url}
                src={flow.video.url}
                autoPlay
                loop
                muted={flow.mutedPreview}
                playsInline
                onClick={togglePreviewPlay}
                onLoadedMetadata={(e) => {
                  const v = e.currentTarget;
                  flow.handleVideoMetadata(v.duration, v.videoWidth, v.videoHeight, v);
                }}
                className={`object-cover cursor-pointer transition-all duration-300 ${
                  isVertical
                    ? "h-full w-auto aspect-[9/16] rounded-[8px] border border-white/15"
                    : "w-full h-full"
                }`}
              />

              <div className="absolute top-3 right-3 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={togglePreviewPlay}
                  aria-label={paused ? "Play preview" : "Pause preview"}
                  className="w-8 h-8 rounded-full bg-black/65 hover:bg-black/85 backdrop-blur-md border border-white/20 text-white grid place-items-center cursor-pointer transition"
                >
                  <Icon name={paused ? "playTriangle" : "pause"} size={13} />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    flow.setMutedPreview((m) => !m);
                  }}
                  aria-label={flow.mutedPreview ? "Unmute preview" : "Mute preview"}
                  className="w-8 h-8 rounded-full bg-black/65 hover:bg-black/85 backdrop-blur-md border border-white/20 text-white grid place-items-center cursor-pointer transition"
                >
                  <Icon name={flow.mutedPreview ? "mute" : "volume"} size={14} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 divide-x divide-[var(--border-subtle)] border-t border-[var(--border-subtle)] bg-[#f8fafc]/80 dark:bg-white/[0.02]">
              <div className="px-3.5 py-2.5 min-w-0">
                <span className="block text-[9.5px] font-bold uppercase tracking-[0.1em] text-[var(--text-tertiary)]">
                  Length
                </span>
                <strong className="block text-[13px] font-bold text-[var(--text-primary)] tabular mt-0.5 truncate">
                  {formatDuration(flow.video.durationSec || flow.trimEnd)}
                </strong>
              </div>
              <div className="px-3.5 py-2.5 min-w-0">
                <span className="block text-[9.5px] font-bold uppercase tracking-[0.1em] text-[var(--text-tertiary)]">
                  Quality
                </span>
                <strong className="block text-[13px] font-bold text-[var(--text-primary)] tabular mt-0.5 truncate">
                  {qualityLabel}
                </strong>
              </div>
              <div className="px-3.5 py-2.5 min-w-0">
                <span className="block text-[9.5px] font-bold uppercase tracking-[0.1em] text-[var(--text-tertiary)]">
                  Size
                </span>
                <strong className="block text-[13px] font-bold text-[var(--text-primary)] tabular mt-0.5 truncate">
                  {formatFileSize(flow.video.sizeBytes)}
                </strong>
              </div>
            </div>

            <div className="p-4 border-t border-[var(--border-subtle)] space-y-2.5 text-[11.5px]">
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium text-[var(--text-tertiary)]">Format</span>
                <span className="font-bold text-[var(--text-primary)]">
                  {activeFormatMeta.label} · {formatDuration(flow.trimEnd)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium text-[var(--text-tertiary)]">Channel</span>
                <span className="px-2 py-0.5 rounded-full bg-[#c81e32]/10 text-[#c81e32] dark:text-[#ff7a85] text-[10.5px] font-bold">
                  {flow.topic}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="font-medium text-[var(--text-tertiary)] shrink-0">Project Link</span>
                <span className="font-bold text-[var(--text-primary)] truncate text-right">
                  {flow.linkMode === "project" && flow.linkedProject
                    ? `${flow.linkedProject.title} · ${placementMeta.label}`
                    : flow.linkMode === "standalone"
                      ? "Standalone Video"
                      : "Not linked yet"}
                </span>
              </div>
            </div>
          </div>
        </aside>

        <div
          aria-label="Current step workspace"
          className="w-full min-w-0 rounded-[8px] bg-white/90 dark:bg-[#141724]/90 backdrop-blur-xl border border-[var(--border-subtle)] shadow-[0_6px_24px_rgba(15,23,42,0.06)] p-6"
        >
          <AnimatePresence mode="wait">
            {flow.sectionLoading ? (
              <m.div
                key="desktop-upload-skeleton"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.14 }}
              >
                <UploadStepSkeleton />
              </m.div>
            ) : flow.activeStep === 1 ? (
              <m.div
                key="work-step-1"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: RV_EASE }}
                className="space-y-6"
              >
                <h2 className="text-[17px] font-bold tracking-[-0.015em] text-[var(--text-primary)]">
                  Format &amp; Cut
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {UPLOAD_FORMATS.map((fmt) => {
                    const active = flow.format === fmt.id;
                    return (
                      <m.button
                        key={fmt.id}
                        type="button"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.99 }}
                        transition={RV_SPRING}
                        onClick={() => flow.setFormat(fmt.id)}
                        className={`p-4 rounded-[8px] border text-left transition-all cursor-pointer flex items-center gap-3.5 ${
                          active
                            ? "bg-[#c81e32]/[0.04] border-[#c81e32] shadow-[0_8px_20px_rgba(200,30,50,0.1)]"
                            : "bg-[#f4f6f9] dark:bg-white/[0.04] border-transparent hover:border-[var(--border-strong)]"
                        }`}
                      >
                        <span
                          className={`w-10 h-10 rounded-[4px] grid place-items-center shrink-0 transition-colors ${
                            active
                              ? "bg-[#c81e32] text-white"
                              : "bg-white dark:bg-white/[0.08] text-[var(--text-primary)] border border-[var(--border-subtle)]"
                          }`}
                        >
                          <Icon name={fmt.icon} size={18} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <strong
                            className={`block text-[14px] font-bold truncate ${
                              active ? "text-[#c81e32]" : "text-[var(--text-primary)]"
                            }`}
                          >
                            {fmt.label}
                          </strong>
                          <span className="block text-[11.5px] font-medium text-[var(--text-tertiary)]">
                            {fmt.aspectLabel}
                          </span>
                        </div>
                      </m.button>
                    );
                  })}
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className={UPLOAD_LABEL_CLASS}>Duration Cut</span>
                    <span className="text-[12px] font-bold text-[#c81e32] tabular">
                      {formatDuration(flow.trimEnd)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={flow.maxTrim}
                    value={flow.trimEnd}
                    onChange={(e) => flow.setTrimEnd(Number(e.target.value))}
                    aria-label="Trim duration"
                    style={{ background: "rgba(148,163,184,0.25)" }}
                    className="w-full h-1.5 rounded-full appearance-none accent-[#c81e32] cursor-pointer"
                  />
                </div>

                <div className="flex items-center justify-end pt-4 border-t border-[var(--border-subtle)]">
                  <button
                    type="button"
                    onClick={() => flow.advanceToStep(2)}
                    className="h-9.5 px-5 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white text-[12.5px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition rv-pressable shadow-[0_6px_16px_rgba(200,30,50,0.22)]"
                  >
                    <span>Next</span>
                    <Icon name="arrow" size={14} />
                  </button>
                </div>
              </m.div>
            ) : flow.activeStep === 2 ? (
              <m.div
                key="work-step-2"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: RV_EASE }}
                className="space-y-5"
              >
                <h2 className="text-[17px] font-bold tracking-[-0.015em] text-[var(--text-primary)]">
                  Title &amp; Story
                </h2>

                <div>
                  <label htmlFor="atelier-film-title" className={UPLOAD_LABEL_CLASS}>
                    Film Title
                  </label>
                  <input
                    id="atelier-film-title"
                    type="text"
                    value={flow.title}
                    onChange={(e) => flow.setTitle(e.target.value)}
                    placeholder="e.g. Golden Hour Across the 42nd Floor Sky Deck"
                    className={UPLOAD_FIELD_CLASS}
                  />
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className={UPLOAD_LABEL_CLASS}>Thumbnail Cover</span>
                    <div className="inline-flex p-0.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] border border-[var(--border-subtle)]">
                      {(
                        [
                          { id: "video", label: "From Video" },
                          { id: "custom", label: "Upload Image" },
                        ] as const
                      ).map((mode) => {
                        const active = flow.thumbnailMode === mode.id;
                        return (
                          <button
                            key={mode.id}
                            type="button"
                            onClick={() => flow.setThumbnailMode(mode.id)}
                            className={`h-7 px-3 rounded-full text-[11px] font-bold transition cursor-pointer ${
                              active
                                ? "bg-[#c81e32] text-white"
                                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                            }`}
                          >
                            {mode.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {flow.thumbnailMode === "video" ? (
                    flow.videoThumbnails.length > 0 ? (
                      <div className="grid grid-cols-4 gap-2.5">
                        {flow.videoThumbnails.map((thumb) => {
                          const selected = flow.capturedPoster === thumb.url;
                          return (
                            <button
                              key={thumb.time}
                              type="button"
                              onClick={() => {
                                flow.selectVideoThumbnail(thumb);
                                if (previewVideoRef.current) {
                                  try {
                                    previewVideoRef.current.currentTime = thumb.time;
                                  } catch {}
                                }
                              }}
                              className={`relative aspect-video rounded-[8px] overflow-hidden border-2 transition cursor-pointer ${
                                selected
                                  ? "border-[#c81e32] ring-2 ring-[#c81e32]/20"
                                  : "border-transparent hover:border-[var(--border-strong)]"
                              }`}
                            >
                              <img
                                src={thumb.url}
                                alt={`Frame at ${formatDuration(thumb.time)}`}
                                className="w-full h-full object-cover"
                              />
                              <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/70 text-[9.5px] font-bold text-white tabular">
                                {formatDuration(thumb.time)}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="grid grid-cols-4 gap-2.5">
                        {[0, 1, 2, 3].map((i) => (
                          <div key={i} className="aspect-video rv-skeleton rounded-[8px]" />
                        ))}
                      </div>
                    )
                  ) : flow.customThumbnail ? (
                    <div className="flex items-center gap-3 p-2.5 rounded-[8px] bg-[#f4f6f9] dark:bg-white/[0.04]">
                      <img
                        src={flow.customThumbnail}
                        alt="Custom thumbnail"
                        className="w-24 aspect-video rounded-[8px] object-cover shrink-0"
                      />
                      <div className="flex items-center gap-2 ml-auto">
                        <button
                          type="button"
                          onClick={() => thumbInputRef.current?.click()}
                          className="h-8 px-3 rounded-full bg-white dark:bg-white/[0.08] text-[11.5px] font-bold text-[var(--text-primary)] cursor-pointer"
                        >
                          Replace
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            flow.setCustomThumbnail("");
                            flow.setThumbnailMode("video");
                          }}
                          aria-label="Remove thumbnail"
                          className="w-8 h-8 rounded-full bg-white dark:bg-white/[0.08] text-[var(--text-secondary)] hover:text-[#c81e32] grid place-items-center cursor-pointer"
                        >
                          <Icon name="close" size={12} />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => thumbInputRef.current?.click()}
                      className="w-full py-4 px-4 rounded-[8px] border border-dashed border-[var(--border-strong)] hover:border-[#c81e32] bg-[#f4f6f9]/70 dark:bg-white/[0.03] flex items-center justify-center gap-2.5 text-[12.5px] font-bold text-[var(--text-primary)] cursor-pointer transition"
                    >
                      <span className="w-8 h-8 rounded-[4px] bg-[#7c3aed] text-white grid place-items-center">
                        <CloudUploadGlyph size={16} />
                      </span>
                      <span>Upload Cover Image</span>
                    </button>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label
                      htmlFor="atelier-film-caption"
                      className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[var(--text-tertiary)]"
                    >
                      Highlights
                    </label>
                    <span className="text-[11px] font-medium text-[var(--text-tertiary)] tabular">
                      {flow.caption.length} / 280
                    </span>
                  </div>
                  <textarea
                    id="atelier-film-caption"
                    rows={3}
                    maxLength={280}
                    value={flow.caption}
                    onChange={(e) => flow.setCaption(e.target.value)}
                    placeholder="Carpet area, views, finishes…"
                    className="w-full p-3.5 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] border border-transparent focus:bg-white dark:focus:bg-[#141724] focus:border-[#c81e32] text-[13px] font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none resize-none leading-relaxed transition"
                  />
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {STUDIO_HASHTAGS.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => flow.appendHashtag(tag)}
                        className="h-6.5 px-2.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] hover:bg-[#c81e32]/10 text-[11px] font-medium text-[var(--text-secondary)] hover:text-[#c81e32] cursor-pointer transition"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <span className={UPLOAD_LABEL_CLASS}>Channel</span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {flow.channels.map((ch) => {
                      const active = flow.topic === ch;
                      const isCustom = flow.customChannels.includes(ch);
                      return (
                        <div key={ch} className="inline-flex items-center">
                          <button
                            type="button"
                            onClick={() => flow.setTopic(ch)}
                            className={`h-8 px-3.5 text-[12px] font-bold transition cursor-pointer inline-flex items-center ${
                              isCustom ? "rounded-l-full pr-2" : "rounded-full"
                            } ${
                              active
                                ? "bg-[#c81e32] text-white"
                                : "bg-[#f4f6f9] dark:bg-white/[0.06] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                            }`}
                          >
                            {ch}
                          </button>
                          {isCustom && (
                            <button
                              type="button"
                              onClick={() => flow.removeCustomChannel(ch)}
                              aria-label={`Remove ${ch}`}
                              className={`h-8 pr-2.5 pl-1 rounded-r-full transition cursor-pointer grid place-items-center ${
                                active
                                  ? "bg-[#ad1729] text-white"
                                  : "bg-[#f4f6f9] dark:bg-white/[0.06] text-[var(--text-tertiary)] hover:text-[#c81e32]"
                              }`}
                            >
                              <Icon name="close" size={11} />
                            </button>
                          )}
                        </div>
                      );
                    })}

                    {!addingChannel ? (
                      <button
                        type="button"
                        onClick={() => setAddingChannel(true)}
                        className="h-8 px-3 rounded-full border border-dashed border-[#c81e32]/45 text-[11.5px] font-bold text-[#c81e32] hover:bg-[#c81e32]/[0.05] inline-flex items-center gap-1 cursor-pointer transition"
                      >
                        <Icon name="plus" size={13} />
                        <span>New</span>
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-1 p-0.5 pl-3 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] border border-[#c81e32]">
                        <input
                          type="text"
                          autoFocus
                          maxLength={28}
                          value={newChannelName}
                          onChange={(e) => setNewChannelName(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              submitNewChannel();
                            } else if (e.key === "Escape") {
                              setAddingChannel(false);
                              setNewChannelName("");
                            }
                          }}
                          placeholder="Channel…"
                          className="w-28 bg-transparent border-0 focus:outline-none text-[12px] font-medium text-[var(--text-primary)]"
                        />
                        <button
                          type="button"
                          onClick={submitNewChannel}
                          disabled={!newChannelName.trim()}
                          className="h-7 px-2.5 rounded-full bg-[#c81e32] text-white text-[11px] font-bold cursor-pointer disabled:opacity-45"
                        >
                          Add
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setAddingChannel(false);
                            setNewChannelName("");
                          }}
                          aria-label="Cancel"
                          className="w-6 h-6 rounded-full text-[var(--text-tertiary)] grid place-items-center cursor-pointer"
                        >
                          <Icon name="close" size={12} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 pt-4 border-t border-[var(--border-subtle)]">
                  <button
                    type="button"
                    onClick={() => flow.selectStep(1)}
                    className="h-9.5 px-4 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[12.5px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer transition rv-pressable"
                  >
                    <Icon name="back" size={12} />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => flow.advanceToStep(3)}
                    className="h-9.5 px-5 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white text-[12.5px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition rv-pressable shadow-[0_6px_16px_rgba(200,30,50,0.22)]"
                  >
                    <span>Next</span>
                    <Icon name="arrow" size={14} />
                  </button>
                </div>
              </m.div>
            ) : flow.activeStep === 3 ? (
              <m.div
                key="work-step-3"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: RV_EASE }}
                className="space-y-5"
              >
                <ProjectLinkSection
                  flow={flow}
                  onConfigureProject={onConfigureProject}
                  onConfigureInsights={onConfigureInsights}
                />

                <div className="flex items-center justify-between gap-3 pt-4 border-t border-[var(--border-subtle)]">
                  <button
                    type="button"
                    onClick={() => flow.selectStep(2)}
                    className="h-9.5 px-4 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[12.5px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer transition rv-pressable"
                  >
                    <Icon name="back" size={12} />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => flow.advanceToStep(4)}
                    className="h-9.5 px-5 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white text-[12.5px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition rv-pressable shadow-[0_6px_16px_rgba(200,30,50,0.22)]"
                  >
                    <span>Next</span>
                    <Icon name="arrow" size={14} />
                  </button>
                </div>
              </m.div>
            ) : (
              <m.div
                key="work-step-4"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: RV_EASE }}
                className="space-y-5"
              >
                <h2 className="text-[17px] font-bold tracking-[-0.015em] text-[var(--text-primary)]">
                  Final Release
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {RELEASE_MODES.map((mode) => {
                    const active = flow.releaseMode === mode.id;
                    return (
                      <m.button
                        key={mode.id}
                        type="button"
                        whileTap={{ scale: 0.99 }}
                        onClick={() => flow.setReleaseMode(mode.id)}
                        className={`p-3.5 rounded-[8px] border text-left transition cursor-pointer flex flex-col justify-between gap-2 ${
                          active
                            ? "bg-[#c81e32]/[0.05] border-[#c81e32]"
                            : "bg-[#f4f6f9] dark:bg-white/[0.04] border-transparent hover:border-[var(--border-strong)]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-[9.5px] font-bold uppercase tracking-wider ${
                              active ? "text-[#c81e32]" : "text-[var(--text-tertiary)]"
                            }`}
                          >
                            {mode.badge}
                          </span>
                          <span
                            className={`w-4 h-4 rounded-full grid place-items-center ${
                              active
                                ? "bg-[#c81e32] text-white"
                                : "border border-[var(--border-strong)] bg-white dark:bg-transparent"
                            }`}
                          >
                            {active && <Icon name="check" size={10} />}
                          </span>
                        </div>
                        <strong className="block text-[13px] font-bold text-[var(--text-primary)]">
                          {mode.label}
                        </strong>
                      </m.button>
                    );
                  })}
                </div>

                {flow.releaseMode === "scheduled" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <span className={UPLOAD_LABEL_CLASS}>Premiere Date</span>
                      <ModernDatePicker value={flow.scheduleDate} onChange={flow.setScheduleDate} />
                    </div>
                    <div>
                      <span className={UPLOAD_LABEL_CLASS}>Premiere Time</span>
                      <ModernTimePicker value={flow.scheduleTime} onChange={flow.setScheduleTime} />
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <UploadSwitchRow
                    label="Buyer Enquiries"
                    checked={flow.allowEnquiries}
                    onToggle={() => flow.setAllowEnquiries((v) => !v)}
                  />
                  <UploadSwitchRow
                    label="City Discovery"
                    checked={flow.shareToCities}
                    onToggle={() => flow.setShareToCities((v) => !v)}
                  />
                  <UploadSwitchRow
                    label="4K HDR Streaming"
                    checked={flow.enableHdr}
                    onToggle={() => flow.setEnableHdr((v) => !v)}
                  />
                  <UploadSwitchRow
                    label="Hide View Count"
                    checked={flow.hideCounts}
                    onToggle={() => flow.setHideCounts((v) => !v)}
                  />
                </div>

                <div className="flex items-center justify-between gap-3 pt-4 border-t border-[var(--border-subtle)]">
                  <button
                    type="button"
                    onClick={() => flow.selectStep(3)}
                    className="h-9.5 px-4 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[12.5px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer transition rv-pressable"
                  >
                    <Icon name="back" size={12} />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => flow.publishVideo(previewVideoRef.current)}
                    className="h-10 px-6 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white text-[13px] font-bold inline-flex items-center gap-2 cursor-pointer transition rv-pressable shadow-[0_8px_22px_rgba(200,30,50,0.28)]"
                  >
                    <CloudUploadGlyph size={16} />
                    <span>
                      {flow.releaseMode === "scheduled"
                        ? "Schedule & Upload Film"
                        : "Publish Film"}
                    </span>
                  </button>
                </div>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </m.div>
  );
}
