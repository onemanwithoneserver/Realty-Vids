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
  type UploadStepsBaseProps,
} from "./data";

export function UploadStepsMobile({
  flow,
  fileInputRef,
  thumbInputRef,
  previewVideoRef,
  addingChannel,
  setAddingChannel,
  newChannelName,
  setNewChannelName,
  submitNewChannel,
  onConfigureProject,
  onConfigureInsights,
}: UploadStepsBaseProps) {
  const tabRefs = useRef<Record<number, HTMLButtonElement | null>>({});
  const tabOverflow = useHorizontalTabOverflow(`mobile-upload-tabs-${flow.activeStep}`);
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
  const qualityLabel =
    flow.video.width && flow.video.height
      ? `${flow.video.width}×${flow.video.height}`
      : "HD Ready";

  return (
    <m.div
      key="mobile-progressive"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: RV_EASE }}
      className="space-y-3.5"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={flow.resetUpload}
            aria-label="Back to video upload"
            className="w-8 h-8 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[var(--text-primary)] inline-flex items-center justify-center shrink-0 rv-pressable"
          >
            <Icon name="back" size={13} />
          </button>
          <h1 className="text-[16px] font-bold text-[var(--text-primary)] truncate">
            {flow.title.trim() || flow.video.name}
          </h1>
        </div>
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          aria-label="Replace video"
          className="h-8 px-3 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[11.5px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1 shrink-0 rv-pressable"
        >
          <RefreshGlyph size={12} />
          <span>Replace</span>
        </button>
      </div>

      <div className="rounded-[8px] bg-white/90 dark:bg-[#141724]/90 border border-[var(--border-subtle)] overflow-hidden shadow-xs">
        <div
          className={`relative w-full overflow-hidden bg-[#0d0e14] flex items-center justify-center ${
            isVertical ? "h-[220px] py-2.5" : "aspect-video"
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
            onLoadedMetadata={(e) => {
              const v = e.currentTarget;
              flow.handleVideoMetadata(v.duration, v.videoWidth, v.videoHeight, v);
            }}
            className={`object-cover ${
              isVertical
                ? "h-full w-auto aspect-[9/16] rounded-[8px] border border-white/15"
                : "w-full h-full"
            }`}
          />
          <button
            type="button"
            onClick={() => flow.setMutedPreview((m) => !m)}
            aria-label={flow.mutedPreview ? "Unmute" : "Mute"}
            className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-black/65 backdrop-blur-md border border-white/20 text-white grid place-items-center"
          >
            <Icon name={flow.mutedPreview ? "mute" : "volume"} size={13} />
          </button>
        </div>

        <div className="grid grid-cols-3 divide-x divide-[var(--border-subtle)] border-t border-[var(--border-subtle)] bg-[#f8fafc] dark:bg-white/[0.02]">
          <div className="px-3 py-2 min-w-0">
            <span className="block text-[9px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
              Length
            </span>
            <strong className="block text-[12px] font-bold text-[var(--text-primary)] tabular truncate">
              {formatDuration(flow.video.durationSec || flow.trimEnd)}
            </strong>
          </div>
          <div className="px-3 py-2 min-w-0">
            <span className="block text-[9px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
              Quality
            </span>
            <strong className="block text-[12px] font-bold text-[var(--text-primary)] tabular truncate">
              {qualityLabel}
            </strong>
          </div>
          <div className="px-3 py-2 min-w-0">
            <span className="block text-[9px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
              Size
            </span>
            <strong className="block text-[12px] font-bold text-[var(--text-primary)] tabular truncate">
              {formatFileSize(flow.video.sizeBytes)}
            </strong>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1.5 max-w-full">
        <AnimatePresence initial={false}>
          {tabOverflow.canScrollLeft && (
            <m.button
              key="mobile-upload-prev"
              type="button"
              initial={{ opacity: 0, scale: 0.75, width: 0 }}
              animate={{ opacity: 1, scale: 1, width: 28 }}
              exit={{ opacity: 0, scale: 0.75, width: 0 }}
              transition={{ duration: 0.16, ease: RV_EASE }}
              onClick={() => tabOverflow.scrollBy("left")}
              aria-label="Scroll steps left"
              className="h-7 rounded-full inline-flex items-center justify-center shrink-0 overflow-hidden bg-white dark:bg-[#141724] border border-[var(--border-strong)] text-[var(--text-primary)]"
            >
              <Icon name="chevron" size={13} className="rotate-180" />
            </m.button>
          )}
        </AnimatePresence>

        <div className="flex-1 min-w-0 p-1 rounded-full bg-[#f4f6f9] dark:bg-white/[0.05] border border-[var(--border-subtle)] overflow-hidden">
          <div
            ref={tabOverflow.scrollerRef}
            role="tablist"
            aria-label="Upload video steps"
            className="flex items-center gap-0.5 overflow-x-auto no-scrollbar scroll-smooth rounded-full"
          >
            {UPLOAD_STEPS.map((item) => {
              const active = item.step === flow.activeStep;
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
                  className={`relative isolate h-7.5 px-3 rounded-full text-[11.5px] inline-flex items-center gap-1.5 shrink-0 transition whitespace-nowrap bg-transparent border-0 ${
                    active
                      ? "text-white font-medium"
                      : "text-[var(--text-secondary)] font-medium"
                  }`}
                >
                  {active && (
                    <m.span
                      layoutId="mobile-upload-pill-tab"
                      transition={RV_SPRING}
                      className="absolute inset-0 z-0 rounded-full bg-[#c81e32]"
                    />
                  )}
                  <Modern3DTabIcon
                    name={item.icon3d}
                    active={active}
                    size={14}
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
              key="mobile-upload-next"
              type="button"
              initial={{ opacity: 0, scale: 0.75, width: 0 }}
              animate={{ opacity: 1, scale: 1, width: 28 }}
              exit={{ opacity: 0, scale: 0.75, width: 0 }}
              transition={{ duration: 0.16, ease: RV_EASE }}
              onClick={() => tabOverflow.scrollBy("right")}
              aria-label="Scroll steps right"
              className="h-7 rounded-full inline-flex items-center justify-center shrink-0 overflow-hidden bg-white dark:bg-[#141724] border border-[var(--border-strong)] text-[var(--text-primary)]"
            >
              <Icon name="chevron" size={13} />
            </m.button>
          )}
        </AnimatePresence>
      </div>

      <div className="rounded-[8px] bg-white/90 dark:bg-[#141724]/90 backdrop-blur-xl border border-[var(--border-subtle)] p-4">
        <AnimatePresence mode="wait">
          {flow.sectionLoading ? (
            <m.div
              key="mobile-upload-skeleton"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.14 }}
            >
              <UploadStepSkeleton compact />
            </m.div>
          ) : flow.activeStep === 1 ? (
            <m.div
              key="m-step-1"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: RV_EASE }}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 gap-2.5">
                {UPLOAD_FORMATS.map((fmt) => {
                  const active = flow.format === fmt.id;
                  return (
                    <button
                      key={fmt.id}
                      type="button"
                      onClick={() => flow.setFormat(fmt.id)}
                      className={`p-3.5 rounded-[8px] border text-left flex items-center gap-3 transition ${
                        active
                          ? "bg-[#c81e32]/[0.05] border-[#c81e32]"
                          : "bg-[#f4f6f9] dark:bg-white/[0.04] border-transparent"
                      }`}
                    >
                      <span
                        className={`w-9 h-9 rounded-[4px] grid place-items-center shrink-0 ${
                          active
                            ? "bg-[#c81e32] text-white"
                            : "bg-white dark:bg-white/[0.08] text-[var(--text-primary)]"
                        }`}
                      >
                        <Icon name={fmt.icon} size={17} />
                      </span>
                      <div className="min-w-0">
                        <strong
                          className={`block text-[13.5px] font-bold ${
                            active ? "text-[#c81e32]" : "text-[var(--text-primary)]"
                          }`}
                        >
                          {fmt.label}
                        </strong>
                        <span className="block text-[11px] text-[var(--text-tertiary)]">
                          {fmt.aspectLabel}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className={UPLOAD_LABEL_CLASS}>Duration Cut</span>
                  <span className="text-[11.5px] font-bold text-[#c81e32] tabular">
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
                  className="w-full h-1.5 rounded-full appearance-none accent-[#c81e32]"
                />
              </div>

              <div className="pt-3 border-t border-[var(--border-subtle)] flex justify-end">
                <button
                  type="button"
                  onClick={() => flow.advanceToStep(2)}
                  className="h-9.5 px-5 rounded-full bg-[#c81e32] text-white text-[12.5px] font-bold inline-flex items-center gap-1.5 rv-pressable"
                >
                  <span>Next</span>
                  <Icon name="arrow" size={14} />
                </button>
              </div>
            </m.div>
          ) : flow.activeStep === 2 ? (
            <m.div
              key="m-step-2"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: RV_EASE }}
              className="space-y-4"
            >
              <div>
                <label htmlFor="m-film-title" className={UPLOAD_LABEL_CLASS}>
                  Film Title
                </label>
                <input
                  id="m-film-title"
                  type="text"
                  value={flow.title}
                  onChange={(e) => flow.setTitle(e.target.value)}
                  placeholder="Enter property film title…"
                  className={UPLOAD_FIELD_CLASS}
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className={UPLOAD_LABEL_CLASS}>Thumbnail</span>
                  <div className="inline-flex p-0.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06]">
                    {(
                      [
                        { id: "video", label: "Frame" },
                        { id: "custom", label: "Upload" },
                      ] as const
                    ).map((mode) => (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => flow.setThumbnailMode(mode.id)}
                        className={`h-6.5 px-2.5 rounded-full text-[10.5px] font-bold ${
                          flow.thumbnailMode === mode.id
                            ? "bg-[#c81e32] text-white"
                            : "text-[var(--text-secondary)]"
                        }`}
                      >
                        {mode.label}
                      </button>
                    ))}
                  </div>
                </div>

                {flow.thumbnailMode === "video" ? (
                  flow.videoThumbnails.length > 0 ? (
                    <div className="grid grid-cols-4 gap-1.5">
                      {flow.videoThumbnails.map((thumb) => {
                        const selected = flow.capturedPoster === thumb.url;
                        return (
                          <button
                            key={thumb.time}
                            type="button"
                            onClick={() => flow.selectVideoThumbnail(thumb)}
                            className={`relative aspect-video rounded-[8px] overflow-hidden border-2 ${
                              selected ? "border-[#c81e32]" : "border-transparent"
                            }`}
                          >
                            <img src={thumb.url} alt="" className="w-full h-full object-cover" />
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="grid grid-cols-4 gap-1.5">
                      {[0, 1, 2, 3].map((i) => (
                        <div key={i} className="aspect-video rv-skeleton rounded-[8px]" />
                      ))}
                    </div>
                  )
                ) : flow.customThumbnail ? (
                  <div className="flex items-center justify-between gap-2 p-2 rounded-[8px] bg-[#f4f6f9] dark:bg-white/[0.04]">
                    <img
                      src={flow.customThumbnail}
                      alt="Cover"
                      className="w-16 aspect-video rounded-[8px] object-cover"
                    />
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => thumbInputRef.current?.click()}
                        className="h-7 px-3 rounded-full bg-white dark:bg-white/[0.08] text-[11px] font-bold"
                      >
                        Replace
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          flow.setCustomThumbnail("");
                          flow.setThumbnailMode("video");
                        }}
                        aria-label="Remove"
                        className="w-7 h-7 rounded-full bg-white dark:bg-white/[0.08] grid place-items-center text-[var(--text-secondary)]"
                      >
                        <Icon name="close" size={11} />
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => thumbInputRef.current?.click()}
                    className="w-full py-3 rounded-[8px] border border-dashed border-[var(--border-strong)] bg-[#f4f6f9]/70 dark:bg-white/[0.03] flex items-center justify-center gap-2 text-[12px] font-bold text-[var(--text-primary)]"
                  >
                    <span className="w-7 h-7 rounded-[4px] bg-[#7c3aed] text-white grid place-items-center">
                      <CloudUploadGlyph size={14} />
                    </span>
                    <span>Upload Cover Image</span>
                  </button>
                )}
              </div>

              <div>
                <label htmlFor="m-film-caption" className={UPLOAD_LABEL_CLASS}>
                  Highlights
                </label>
                <textarea
                  id="m-film-caption"
                  rows={3}
                  maxLength={280}
                  value={flow.caption}
                  onChange={(e) => flow.setCaption(e.target.value)}
                  placeholder="Carpet area, views, finishes…"
                  className="w-full p-3 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] border border-transparent focus:bg-white dark:focus:bg-[#141724] focus:border-[#c81e32] text-[12.5px] font-medium text-[var(--text-primary)] focus:outline-none resize-none"
                />
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {STUDIO_HASHTAGS.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => flow.appendHashtag(tag)}
                      className="h-6 px-2.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[10.5px] font-medium text-[var(--text-secondary)]"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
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
                          className={`h-8 px-3 text-[11.5px] font-bold ${
                            isCustom ? "rounded-l-full pr-2" : "rounded-full"
                          } ${
                            active
                              ? "bg-[#c81e32] text-white"
                              : "bg-[#f4f6f9] dark:bg-white/[0.06] text-[var(--text-secondary)]"
                          }`}
                        >
                          {ch}
                        </button>
                        {isCustom && (
                          <button
                            type="button"
                            onClick={() => flow.removeCustomChannel(ch)}
                            aria-label={`Remove ${ch}`}
                            className={`h-8 pr-2 pl-1 rounded-r-full grid place-items-center ${
                              active
                                ? "bg-[#ad1729] text-white"
                                : "bg-[#f4f6f9] dark:bg-white/[0.06] text-[var(--text-tertiary)]"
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
                      className="h-8 px-3 rounded-full border border-dashed border-[#c81e32]/45 text-[11px] font-bold text-[#c81e32] inline-flex items-center gap-1"
                    >
                      <Icon name="plus" size={12} />
                      <span>New</span>
                    </button>
                  ) : (
                    <div className="flex items-center gap-1 p-1 pl-2.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] border border-[#c81e32] w-full mt-1">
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
                          }
                        }}
                        placeholder="Channel name…"
                        className="flex-1 min-w-0 bg-transparent border-0 focus:outline-none text-[12px] font-medium text-[var(--text-primary)]"
                      />
                      <button
                        type="button"
                        onClick={submitNewChannel}
                        disabled={!newChannelName.trim()}
                        className="h-6 px-2.5 rounded-full bg-[#c81e32] text-white text-[11px] font-bold disabled:opacity-45"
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
                        className="w-6 h-6 rounded-full text-[var(--text-tertiary)] grid place-items-center"
                      >
                        <Icon name="close" size={12} />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-3 border-t border-[var(--border-subtle)]">
                <button
                  type="button"
                  onClick={() => flow.selectStep(1)}
                  className="h-9.5 px-4 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[12px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1"
                >
                  <Icon name="back" size={12} />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={() => flow.advanceToStep(3)}
                  className="h-9.5 px-5 rounded-full bg-[#c81e32] text-white text-[12.5px] font-bold inline-flex items-center gap-1.5 rv-pressable"
                >
                  <span>Next</span>
                  <Icon name="arrow" size={14} />
                </button>
              </div>
            </m.div>
          ) : flow.activeStep === 3 ? (
            <m.div
              key="m-step-3"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: RV_EASE }}
              className="space-y-4"
            >
              <ProjectLinkSection
                flow={flow}
                compact
                onConfigureProject={onConfigureProject}
                onConfigureInsights={onConfigureInsights}
              />

              <div className="flex items-center justify-between gap-2 pt-3 border-t border-[var(--border-subtle)]">
                <button
                  type="button"
                  onClick={() => flow.selectStep(2)}
                  className="h-9.5 px-4 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[12px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1"
                >
                  <Icon name="back" size={12} />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={() => flow.advanceToStep(4)}
                  className="h-9.5 px-5 rounded-full bg-[#c81e32] text-white text-[12.5px] font-bold inline-flex items-center gap-1.5 rv-pressable"
                >
                  <span>Next</span>
                  <Icon name="arrow" size={14} />
                </button>
              </div>
            </m.div>
          ) : (
            <m.div
              key="m-step-4"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: RV_EASE }}
              className="space-y-4"
            >
              <div className="space-y-2">
                {RELEASE_MODES.map((mode) => {
                  const active = flow.releaseMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => flow.setReleaseMode(mode.id)}
                      className={`w-full p-3 rounded-[8px] border text-left flex items-center justify-between gap-2 transition ${
                        active
                          ? "bg-[#c81e32]/[0.05] border-[#c81e32]"
                          : "bg-[#f4f6f9] dark:bg-white/[0.04] border-transparent"
                      }`}
                    >
                      <strong className="text-[12.5px] font-bold text-[var(--text-primary)]">
                        {mode.label}
                      </strong>
                      <span
                        className={`text-[10px] font-bold uppercase ${
                          active ? "text-[#c81e32]" : "text-[var(--text-tertiary)]"
                        }`}
                      >
                        {mode.badge}
                      </span>
                    </button>
                  );
                })}
              </div>

              {flow.releaseMode === "scheduled" && (
                <div className="space-y-2.5">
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

              <div className="space-y-2">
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

              <div className="flex items-center justify-between gap-2 pt-3 border-t border-[var(--border-subtle)]">
                <button
                  type="button"
                  onClick={() => flow.selectStep(3)}
                  className="h-9.5 px-4 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[12px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1 shrink-0"
                >
                  <Icon name="back" size={12} />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={() => flow.publishVideo(previewVideoRef.current)}
                  className="flex-1 h-10 px-4 rounded-full bg-[#c81e32] text-white text-[12.5px] font-bold inline-flex items-center justify-center gap-1.5 shadow-[0_6px_18px_rgba(200,30,50,0.24)] rv-pressable"
                >
                  <CloudUploadGlyph size={15} />
                  <span>
                    {flow.releaseMode === "scheduled" ? "Schedule & Upload" : "Publish Film"}
                  </span>
                </button>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </m.div>
  );
}
