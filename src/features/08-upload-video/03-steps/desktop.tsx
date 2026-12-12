import { AnimatePresence, m } from "framer-motion";
import { Icon, RV_EASE, ShaderUploadButton } from "../../../components/common";
import {
  formatDuration,
  formatFileSize,
  RELEASE_MODES,
  STUDIO_HASHTAGS,
  UPLOAD_FORMATS,
  UPLOAD_STEPS,
} from "../data";
import {
  InfoTip,
  ModernDatePicker,
  ModernTimePicker,
  RefreshGlyph,
  UploadImageGlyph,
} from "../02-pickers";
import type { UploadStepsDesktopProps } from "./data";

const STUDIO_INPUT_CLASS =
  "w-full h-10 px-3.5 rounded-[4px] bg-[#f8fafc] dark:bg-[var(--bg-glass-tile)] border border-[var(--border-strong)] focus:border-[#c81e32] dark:focus:border-[var(--accent)] focus:shadow-[0_0_0_3px_rgba(200,30,50,0.12)] dark:focus:shadow-[0_0_0_3px_rgba(255,122,133,0.16)] focus:outline-none text-[13px] font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] transition-all";

const STUDIO_PRIMARY_CTA_CLASS =
  "h-10 px-5 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white text-[13px] font-bold inline-flex items-center justify-center gap-2 cursor-pointer rv-pressable shadow-[0_8px_20px_rgba(200,30,50,0.24)] transition-all shrink-0";

const STUDIO_BACK_BTN_CLASS =
  "h-10 px-4 rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-strong)] text-[12.5px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--text-tertiary)] inline-flex items-center gap-1.5 cursor-pointer shrink-0 transition";

const STEP_SLIDE_VARIANTS = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir >= 0 ? 44 : -44,
    scale: 0.985,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir >= 0 ? -36 : 36,
    scale: 0.985,
  }),
};

function EditPencilSvg({ size = 12 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4Z" />
    </svg>
  );
}

function StepSwitchRow({
  label,
  tip,
  checked,
  onToggle,
}: {
  label: string;
  tip?: string;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      role="switch"
      tabIndex={0}
      aria-checked={checked}
      onClick={onToggle}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onToggle();
        }
      }}
      className={`w-full px-3.5 py-3 rounded-[4px] border flex items-center justify-between gap-3 text-left transition cursor-pointer ${
        checked
          ? "bg-[#fff5f6] dark:bg-[var(--accent-soft)] border-[#c81e32]/35 dark:border-[var(--accent-border)]"
          : "bg-[#f8fafc] dark:bg-[var(--bg-glass-tile)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
      }`}
    >
      <span className="inline-flex items-center gap-1.5 min-w-0">
        <strong className="text-[12.5px] font-bold text-[var(--text-primary)] truncate">
          {label}
        </strong>
        {tip && <InfoTip text={tip} />}
      </span>
      <span
        className={`w-9 h-5 rounded-full p-0.5 transition-all shrink-0 flex items-center ${
          checked ? "bg-[#c81e32] justify-end" : "bg-[#cbd5e1] dark:bg-white/20 justify-start"
        }`}
      >
        <span className="w-4 h-4 rounded-full bg-white shadow-xs" />
      </span>
    </div>
  );
}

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
}: UploadStepsDesktopProps) {
  if (!flow.video) return null;

  const isVertical = flow.format === "short";
  const activeFormatMeta =
    UPLOAD_FORMATS.find((f) => f.id === flow.format) ?? UPLOAD_FORMATS[0];
  const qualityLabel =
    flow.video.width && flow.video.height
      ? `${flow.video.width}×${flow.video.height}`
      : "HD Ready";
  const displayTitle = flow.title.trim() || flow.video.name;

  return (
    <m.div
      key="progressive-studio"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.24, ease: RV_EASE }}
      className="w-full max-w-[1160px] mx-auto pt-1 pb-14 space-y-5"
    >
      <header className="bg-white dark:bg-[var(--bg-elevated)] rounded-[4px] border border-[var(--border-subtle)] shadow-[var(--shadow-sm)] overflow-hidden">
        <div className="px-5 lg:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0 space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-[2px] bg-[#fff1f2] dark:bg-[var(--accent-soft)] text-[var(--accent)] text-[10px] font-bold uppercase tracking-[0.14em]">
                Upload Studio
              </span>
              <span className="text-[11px] font-medium text-[var(--text-tertiary)] tabular">
                Step {String(flow.activeStep).padStart(2, "0")} of 04
              </span>
            </div>
            <h1 className="text-[19px] lg:text-[21px] font-bold tracking-[-0.02em] text-[var(--text-primary)] truncate">
              {displayTitle}
            </h1>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="h-9 px-4 rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-strong)] text-[12px] font-bold text-[var(--text-primary)] hover:border-[var(--accent-border)] hover:text-[var(--accent)] inline-flex items-center gap-1.5 cursor-pointer transition rv-pressable"
            >
              <RefreshGlyph size={13} />
              <span>Replace video</span>
            </button>
            <button
              type="button"
              onClick={flow.resetUpload}
              aria-label="Discard uploaded video"
              title="Discard video"
              className="w-9 h-9 rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-strong)] text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] grid place-items-center cursor-pointer transition rv-pressable"
            >
              <Icon name="close" size={15} />
            </button>
          </div>
        </div>

        <nav
          aria-label="Upload step progress"
          className="border-t border-[var(--border-subtle)] px-5 lg:px-6 py-3.5 flex flex-col md:flex-row md:items-center gap-2.5 md:gap-0"
        >
          {UPLOAD_STEPS.map((item, idx) => {
            const unlocked = item.step <= flow.unlockedStep;
            const active = item.step === flow.activeStep;
            const done = item.step < flow.unlockedStep && !active;
            const connectorFilled = item.step < flow.unlockedStep;
            return (
              <div
                key={item.code}
                className={`flex items-center min-w-0 ${
                  idx < UPLOAD_STEPS.length - 1 ? "md:flex-1" : "shrink-0"
                }`}
              >
                <div
                  onClick={() => {
                    if (unlocked) flow.selectStep(item.step);
                  }}
                  className={`group relative isolate px-3 py-2 rounded-[4px] border flex items-center justify-between md:justify-start gap-2.5 text-left transition w-full md:w-auto shrink-0 ${
                    active
                      ? "border-[#c81e32]/40 dark:border-[var(--accent-border)] cursor-pointer"
                      : done
                        ? "bg-[#f0fdf4] dark:bg-[#10b981]/10 border-[#0d7a3e]/25 dark:border-[#10b981]/30 hover:border-[#0d7a3e]/45 cursor-pointer"
                        : unlocked
                          ? "bg-[#f8fafc] dark:bg-white/[0.04] border-[var(--border-strong)] hover:border-[var(--accent-border)] cursor-pointer"
                          : "bg-[#f8fafc]/60 dark:bg-white/[0.02] border-[var(--border-subtle)] cursor-not-allowed"
                  }`}
                >
                  {active && (
                    <m.span
                      layoutId="desktop-upload-step-active"
                      transition={{ duration: 0.28, ease: RV_EASE }}
                      className="absolute inset-0 z-0 rounded-[3px] bg-[#fff5f6] dark:bg-[var(--accent-soft)] pointer-events-none"
                    />
                  )}

                  <m.span
                    key={done ? `done-${item.step}` : `num-${item.step}`}
                    initial={{ scale: 0.78 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.22, ease: RV_EASE }}
                    className={`relative z-10 w-6 h-6 rounded-full text-[11px] font-bold grid place-items-center tabular shrink-0 transition ${
                      done
                        ? "bg-[#0d7a3e] dark:bg-[#10b981] text-white dark:text-[#052e16]"
                        : active
                          ? "bg-[#c81e32] text-white"
                          : "bg-white dark:bg-white/10 text-[var(--text-tertiary)] border border-[var(--border-strong)]"
                    }`}
                  >
                    {done ? <Icon name="check" size={12} /> : idx + 1}
                  </m.span>

                  <div className="relative z-10 min-w-0">
                    <span
                      className={`block text-[9px] font-bold uppercase tracking-[0.14em] leading-tight ${
                        done
                          ? "text-[#0d7a3e] dark:text-[#34d399]"
                          : active
                            ? "text-[var(--accent)]"
                            : "text-[var(--text-tertiary)]"
                      }`}
                    >
                      Step {idx + 1}
                      {active ? " · Active" : ""}
                    </span>
                    <span
                      className={`block text-[12px] font-bold truncate leading-tight mt-0.5 ${
                        done || active
                          ? "text-[var(--text-primary)]"
                          : "text-[var(--text-tertiary)]"
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>

                  <button
                    type="button"
                    disabled={!unlocked}
                    aria-label={`Edit ${item.label}`}
                    title={
                      unlocked
                        ? `Edit ${item.label}`
                        : `Complete previous steps to edit ${item.label}`
                    }
                    onClick={(e) => {
                      e.stopPropagation();
                      if (unlocked) flow.selectStep(item.step);
                    }}
                    className={`relative z-10 w-6 h-6 rounded-full bg-white grid place-items-center shrink-0 transition border shadow-[0_1px_4px_rgba(15,23,42,0.08)] ${
                      active
                        ? "text-[#c81e32] border-[#c81e32]/30 cursor-pointer"
                        : unlocked
                          ? "text-[#475569] border-[#e2e8f0] hover:border-[#c81e32]/40 hover:text-[#c81e32] group-hover:border-[#c81e32]/35 group-hover:text-[#c81e32] cursor-pointer"
                          : "text-[#94a3b8]/60 border-[#e2e8f0]/70 cursor-not-allowed opacity-70"
                    }`}
                  >
                    <EditPencilSvg size={10} />
                  </button>
                </div>

                {idx < UPLOAD_STEPS.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden md:block flex-1 min-w-[16px] h-[2px] mx-2 rounded-full bg-[#e2e8f0] dark:bg-white/12 overflow-hidden"
                  >
                    <m.div
                      initial={false}
                      animate={{ scaleX: connectorFilled ? 1 : 0 }}
                      transition={{ duration: 0.28, ease: RV_EASE }}
                      className="h-full w-full origin-left bg-[#0d7a3e] dark:bg-[#10b981]"
                    />
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </header>

      <div className="w-full grid grid-cols-1 lg:grid-cols-[430px_minmax(0,1fr)] gap-6 items-start">
        <aside aria-label="Video preview" className="w-full min-w-0 lg:sticky lg:top-6">
          <div className="w-full bg-white dark:bg-[var(--bg-elevated)] rounded-[4px] border border-[var(--border-subtle)] shadow-[var(--shadow-sm)] overflow-hidden">
            <div
              className={`relative w-full overflow-hidden bg-[#0d0e14] flex items-center justify-center ${
                isVertical ? "h-[332px] py-3" : "aspect-video"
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
                    ? "h-full w-auto aspect-[9/16] rounded-[4px] border border-white/15"
                    : "w-full h-full"
                }`}
              />

              <div className="absolute top-3 left-3 right-3 flex items-center justify-end gap-2 pointer-events-none">
                <div className="pointer-events-auto flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={togglePreviewPlay}
                    aria-label={paused ? "Play preview" : "Pause preview"}
                    className="w-8 h-8 rounded-full bg-black/70 hover:bg-black/90 border border-white/20 text-white grid place-items-center cursor-pointer transition"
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
                    className="w-8 h-8 rounded-full bg-black/70 hover:bg-black/90 border border-white/20 text-white grid place-items-center cursor-pointer transition"
                  >
                    <Icon name={flow.mutedPreview ? "mute" : "volume"} size={14} />
                  </button>
                </div>
              </div>

              {paused && (
                <button
                  type="button"
                  onClick={togglePreviewPlay}
                  aria-label="Play preview"
                  className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-black/70 border border-white/30 text-white grid place-items-center cursor-pointer transition hover:scale-105"
                >
                  <Icon name="playTriangle" size={22} />
                </button>
              )}
            </div>

            <div className="grid grid-cols-3 divide-x divide-[var(--border-subtle)] border-t border-[var(--border-subtle)] bg-[#f8fafc] dark:bg-white/[0.02]">
              <div className="px-4 py-3 min-w-0">
                <span className="block text-[9.5px] font-bold uppercase tracking-[0.12em] text-[var(--text-tertiary)]">
                  Length
                </span>
                <strong className="block text-[13.5px] font-bold text-[var(--text-primary)] tabular mt-0.5 truncate">
                  {formatDuration(flow.video.durationSec || flow.trimEnd)}
                </strong>
              </div>
              <div className="px-4 py-3 min-w-0">
                <span className="block text-[9.5px] font-bold uppercase tracking-[0.12em] text-[var(--text-tertiary)]">
                  Quality
                </span>
                <strong className="block text-[13.5px] font-bold text-[var(--text-primary)] tabular mt-0.5 truncate">
                  {qualityLabel}
                </strong>
              </div>
              <div className="px-4 py-3 min-w-0">
                <span className="block text-[9.5px] font-bold uppercase tracking-[0.12em] text-[var(--text-tertiary)]">
                  Size
                </span>
                <strong className="block text-[13.5px] font-bold text-[var(--text-primary)] tabular mt-0.5 truncate">
                  {formatFileSize(flow.video.sizeBytes)}
                </strong>
              </div>
            </div>

            <div className="p-4 border-t border-[var(--border-subtle)] space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-[11.5px]">
                <span className="font-medium text-[var(--text-tertiary)]">Format</span>
                <span className="font-bold text-[var(--text-primary)]">
                  {activeFormatMeta.label} · {formatDuration(flow.trimEnd)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 text-[11.5px]">
                <span className="font-medium text-[var(--text-tertiary)]">Cover</span>
                <span className="font-bold text-[var(--text-primary)] tabular">
                  {flow.thumbnailMode === "custom" && flow.customThumbnail
                    ? "Custom image"
                    : `Frame ${formatDuration(flow.coverTime)}`}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 text-[11.5px]">
                <span className="font-medium text-[var(--text-tertiary)]">Channel</span>
                <span className="px-2 py-0.5 rounded-full bg-[#fff1f2] dark:bg-[var(--accent-soft)] text-[var(--accent)] text-[10.5px] font-bold">
                  {flow.topic}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 text-[11.5px]">
                <span className="font-medium text-[var(--text-tertiary)] shrink-0">Location</span>
                <span className="font-bold text-[var(--text-primary)] truncate text-right">
                  {flow.completeAddress || "Not specified yet"}
                </span>
              </div>
            </div>
          </div>
        </aside>

        <div aria-label="Current step workspace" className="w-full min-w-0 overflow-hidden">
          <AnimatePresence mode="wait" custom={flow.stepDirection}>
            {flow.activeStep === 1 && (
              <m.div
                key="work-step-1"
                custom={flow.stepDirection}
                variants={STEP_SLIDE_VARIANTS}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.28, ease: RV_EASE }}
                className="bg-white dark:bg-[var(--bg-elevated)] rounded-[4px] border border-[var(--border-subtle)] shadow-[var(--shadow-sm)] p-6 lg:p-7 space-y-6"
              >
                <div className="space-y-1">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
                    Step 01 · Format &amp; Cut
                  </span>
                  <h2 className="text-[22px] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                    Frame your property film
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {UPLOAD_FORMATS.map((fmt) => {
                    const active = flow.format === fmt.id;
                    return (
                      <button
                        key={fmt.id}
                        type="button"
                        onClick={() => flow.setFormat(fmt.id)}
                        className={`p-4 rounded-[4px] border text-left transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                          active
                            ? "bg-[#fff5f6] dark:bg-[var(--accent-soft)] border-[#c81e32] dark:border-[var(--accent)]"
                            : "bg-[#f8fafc] dark:bg-[var(--bg-glass-tile)] border-[var(--border-subtle)] hover:border-[var(--accent-border)]"
                        }`}
                      >
                        <div className="w-full flex items-center justify-between gap-2">
                          <m.span
                            animate={active ? { scale: 1.06 } : { scale: 1 }}
                            transition={{ duration: 0.2, ease: RV_EASE }}
                            className={`w-10 h-10 rounded-[4px] bg-white border shadow-[0_3px_10px_rgba(15,23,42,0.08)] grid place-items-center transition-colors ${
                              active
                                ? "text-[#c81e32] border-[#c81e32]/30"
                                : "text-[#111116] border-[#e2e8f0]"
                            }`}
                          >
                            <Icon name={fmt.icon} size={18} />
                          </m.span>
                          <span
                            className={`w-5 h-5 rounded-full grid place-items-center transition ${
                              active
                                ? "bg-[#c81e32] text-white"
                                : "border border-[var(--border-strong)] bg-white"
                            }`}
                          >
                            {active && <Icon name="check" size={11} />}
                          </span>
                        </div>

                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <strong className="text-[14.5px] font-bold text-[var(--text-primary)]">
                              {fmt.label}
                            </strong>
                            <span
                              className={`text-[9.5px] font-bold uppercase tracking-wider ${
                                active ? "text-[var(--accent)]" : "text-[var(--text-tertiary)]"
                              }`}
                            >
                              {fmt.aspectLabel}
                            </span>
                          </div>
                          <span className="block text-[11.5px] text-[var(--text-secondary)] mt-1 leading-snug">
                            {fmt.hint}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between gap-3 pt-4 border-t border-[var(--border-subtle)]">
                  <span className="text-[11.5px] font-medium text-[var(--text-tertiary)]">
                    Next: Add title, cover &amp; channel
                  </span>
                  <button
                    type="button"
                    onClick={() => flow.advanceToStep(2)}
                    className={STUDIO_PRIMARY_CTA_CLASS}
                  >
                    <span>Title &amp; Story</span>
                    <Icon name="arrow" size={14} />
                  </button>
                </div>
              </m.div>
            )}

            {flow.activeStep === 2 && (
              <m.div
                key="work-step-2"
                custom={flow.stepDirection}
                variants={STEP_SLIDE_VARIANTS}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.28, ease: RV_EASE }}
                className="bg-white dark:bg-[var(--bg-elevated)] rounded-[4px] border border-[var(--border-subtle)] shadow-[var(--shadow-sm)] p-6 lg:p-7 space-y-6"
              >
                <div className="space-y-1">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
                    Step 02 · Title &amp; Story
                  </span>
                  <h2 className="text-[22px] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                    Title, cover &amp; channel
                  </h2>
                </div>

                <div className="space-y-5">
                  <div>
                    <label
                      htmlFor="atelier-film-title"
                      className="block text-[10.5px] font-bold uppercase tracking-[0.12em] text-[var(--text-tertiary)] mb-1.5"
                    >
                      Film Title
                    </label>
                    <input
                      id="atelier-film-title"
                      type="text"
                      value={flow.title}
                      onChange={(e) => flow.setTitle(e.target.value)}
                      placeholder="e.g. Golden Hour Across the 42nd Floor Sky Deck"
                      className={STUDIO_INPUT_CLASS}
                    />
                  </div>

                  <div className="p-4 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.03] border border-[var(--border-subtle)] space-y-3">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[var(--text-tertiary)]">
                        <span>Thumbnail Cover</span>
                        <InfoTip text="Pick a frame captured from your video or upload a custom cover image." />
                      </span>
                      <div className="inline-flex p-0.5 rounded-full bg-white dark:bg-black/30 border border-[var(--border-subtle)]">
                        <button
                          type="button"
                          onClick={() => flow.setThumbnailMode("video")}
                          className={`h-7 px-3 rounded-full text-[11px] font-bold transition cursor-pointer ${
                            flow.thumbnailMode === "video"
                              ? "bg-[#c81e32] text-white"
                              : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                          }`}
                        >
                          From Video
                        </button>
                        <button
                          type="button"
                          onClick={() => flow.setThumbnailMode("custom")}
                          className={`h-7 px-3 rounded-full text-[11px] font-bold transition cursor-pointer ${
                            flow.thumbnailMode === "custom"
                              ? "bg-[#c81e32] text-white"
                              : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                          }`}
                        >
                          Upload Image
                        </button>
                      </div>
                    </div>

                    {flow.thumbnailMode === "video" ? (
                      flow.videoThumbnails.length > 0 ? (
                        <div className="grid grid-cols-4 gap-2.5">
                          {flow.videoThumbnails.map((thumb) => {
                            const selected =
                              flow.thumbnailMode === "video" &&
                              flow.capturedPoster === thumb.url;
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
                                className={`group relative aspect-video rounded-[4px] overflow-hidden border-2 transition cursor-pointer ${
                                  selected
                                    ? "border-[#c81e32] dark:border-[var(--accent)] ring-2 ring-[#c81e32]/25 dark:ring-[var(--accent-soft)]"
                                    : "border-transparent hover:border-[var(--accent-border)]"
                                }`}
                              >
                                <img
                                  src={thumb.url}
                                  alt={`Frame at ${formatDuration(thumb.time)}`}
                                  className="w-full h-full object-cover"
                                />
                                <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded-[2px] bg-black/75 text-[9.5px] font-bold text-white tabular">
                                  {formatDuration(thumb.time)}
                                </span>
                                {selected && (
                                  <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#c81e32] text-white grid place-items-center">
                                    <Icon name="check" size={10} />
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="flex items-center justify-between gap-3 py-1">
                          <span className="text-[12px] text-[var(--text-secondary)]">
                            Using frame at{" "}
                            <strong className="text-[var(--text-primary)] tabular">
                              {formatDuration(flow.coverTime)}
                            </strong>
                          </span>
                          <button
                            type="button"
                            onClick={() => flow.updateCapturedPoster(previewVideoRef.current)}
                            className="h-7 px-3 rounded-full bg-white dark:bg-white/10 border border-[var(--border-strong)] text-[11px] font-bold text-[var(--text-primary)] hover:border-[var(--accent-border)] cursor-pointer"
                          >
                            Capture Frame
                          </button>
                        </div>
                      )
                    ) : (
                      <div className="flex items-center gap-3">
                        {flow.customThumbnail ? (
                          <>
                            <img
                              src={flow.customThumbnail}
                              alt="Custom cover preview"
                              className="w-28 aspect-video rounded-[4px] object-cover border border-[#c81e32] dark:border-[var(--accent)]"
                            />
                            <div className="flex-1 min-w-0 space-y-1.5">
                              <span className="block text-[12px] font-bold text-[var(--text-primary)]">
                                Custom cover selected
                              </span>
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => thumbInputRef.current?.click()}
                                  className="h-7 px-3 rounded-full bg-white dark:bg-white/10 border border-[var(--border-strong)] text-[11px] font-bold text-[var(--text-primary)] hover:border-[var(--accent-border)] cursor-pointer"
                                >
                                  Replace
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    flow.setCustomThumbnail("");
                                    flow.setThumbnailMode("video");
                                  }}
                                  className="h-7 px-2.5 rounded-full text-[11px] font-medium text-[var(--text-tertiary)] hover:text-[var(--accent)] cursor-pointer"
                                >
                                  Remove
                                </button>
                              </div>
                            </div>
                          </>
                        ) : (
                          <button
                            type="button"
                            onClick={() => thumbInputRef.current?.click()}
                            className="w-full py-4 px-4 rounded-[4px] border border-dashed border-[var(--border-strong)] hover:border-[var(--accent-border)] bg-white dark:bg-white/[0.02] flex items-center justify-center gap-2.5 text-[12.5px] font-bold text-[var(--text-primary)] hover:text-[var(--accent)] transition cursor-pointer"
                          >
                            <UploadImageGlyph size={17} />
                            <span>Upload Custom Image (JPG, PNG, WebP)</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label
                        htmlFor="atelier-film-caption"
                        className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[var(--text-tertiary)]"
                      >
                        Highlights
                      </label>
                      <span className="text-[11px] font-medium text-[var(--text-tertiary)] tabular">
                        {flow.caption.length} / 280
                      </span>
                    </div>
                    <textarea
                      id="atelier-film-caption"
                      rows={2}
                      maxLength={280}
                      value={flow.caption}
                      onChange={(e) => flow.setCaption(e.target.value)}
                      placeholder="Carpet area, views, finishes…"
                      className="w-full p-3 rounded-[4px] bg-[#f8fafc] dark:bg-[var(--bg-glass-tile)] border border-[var(--border-strong)] focus:border-[#c81e32] dark:focus:border-[var(--accent)] focus:shadow-[0_0_0_3px_rgba(200,30,50,0.12)] dark:focus:shadow-[0_0_0_3px_rgba(255,122,133,0.16)] focus:outline-none text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] resize-none leading-relaxed transition-all"
                    />
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {STUDIO_HASHTAGS.map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => flow.appendHashtag(tag)}
                          className="h-6 px-2.5 rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[11px] font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] cursor-pointer transition"
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[var(--text-tertiary)]">
                      <span>Channel</span>
                      <InfoTip text="Organizes your film into a curated category feed." />
                    </span>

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
                                  : "bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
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
                                    : "bg-[#f8fafc] dark:bg-white/[0.06] border border-l-0 border-[var(--border-subtle)] text-[var(--text-tertiary)] hover:text-[var(--accent)]"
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
                          className="h-8 px-3 rounded-full border border-dashed border-[#c81e32]/45 dark:border-[var(--accent-border)] text-[11.5px] font-bold text-[var(--accent)] hover:bg-[#fff5f6] dark:hover:bg-[var(--accent-soft)] inline-flex items-center gap-1 cursor-pointer transition"
                        >
                          <Icon name="plus" size={13} />
                          <span>New</span>
                        </button>
                      ) : (
                        <div className="inline-flex items-center gap-1 p-0.5 pl-3 rounded-full bg-white dark:bg-[var(--bg-glass-tile)] border border-[#c81e32] dark:border-[var(--accent)]">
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
                </div>

                <div className="flex items-center justify-between gap-3 pt-4 border-t border-[var(--border-subtle)]">
                  <button
                    type="button"
                    onClick={() => flow.selectStep(1)}
                    className={STUDIO_BACK_BTN_CLASS}
                  >
                    <Icon name="back" size={12} />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => flow.advanceToStep(3)}
                    className={STUDIO_PRIMARY_CTA_CLASS}
                  >
                    <span>Property &amp; Address</span>
                    <Icon name="arrow" size={14} />
                  </button>
                </div>
              </m.div>
            )}

            {flow.activeStep === 3 && (
              <m.div
                key="work-step-3"
                custom={flow.stepDirection}
                variants={STEP_SLIDE_VARIANTS}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.28, ease: RV_EASE }}
                className="bg-white dark:bg-[var(--bg-elevated)] rounded-[4px] border border-[var(--border-subtle)] shadow-[var(--shadow-sm)] p-6 lg:p-7 space-y-6"
              >
                <div className="space-y-1">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
                    Step 03 · Property &amp; Address
                  </span>
                  <h2 className="text-[22px] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                    Property location
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="addr-building"
                      className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[var(--text-tertiary)] mb-1.5"
                    >
                      <span>Residence / Property Name</span>
                      <InfoTip text="Enter custom building, villa, or project name." />
                    </label>
                    <input
                      id="addr-building"
                      type="text"
                      value={flow.address.building}
                      onChange={(e) => flow.updateAddressField("building", e.target.value)}
                      placeholder="e.g. Aurelia Residences, Tower B"
                      className={STUDIO_INPUT_CLASS}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="addr-street"
                      className="block text-[10.5px] font-bold uppercase tracking-[0.12em] text-[var(--text-tertiary)] mb-1.5"
                    >
                      Street &amp; Landmark
                    </label>
                    <input
                      id="addr-street"
                      type="text"
                      value={flow.address.street}
                      onChange={(e) => flow.updateAddressField("street", e.target.value)}
                      placeholder="Dr. Annie Besant Road"
                      className={STUDIO_INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="addr-locality"
                      className="block text-[10.5px] font-bold uppercase tracking-[0.12em] text-[var(--text-tertiary)] mb-1.5"
                    >
                      Locality
                    </label>
                    <input
                      id="addr-locality"
                      type="text"
                      value={flow.address.locality}
                      onChange={(e) => flow.updateAddressField("locality", e.target.value)}
                      placeholder="Worli"
                      className={STUDIO_INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="addr-city"
                      className="block text-[10.5px] font-bold uppercase tracking-[0.12em] text-[var(--text-tertiary)] mb-1.5"
                    >
                      City
                    </label>
                    <input
                      id="addr-city"
                      type="text"
                      value={flow.address.city}
                      onChange={(e) => flow.updateAddressField("city", e.target.value)}
                      placeholder="Mumbai"
                      className={STUDIO_INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="addr-state"
                      className="block text-[10.5px] font-bold uppercase tracking-[0.12em] text-[var(--text-tertiary)] mb-1.5"
                    >
                      State
                    </label>
                    <input
                      id="addr-state"
                      type="text"
                      value={flow.address.state}
                      onChange={(e) => flow.updateAddressField("state", e.target.value)}
                      placeholder="Maharashtra"
                      className={STUDIO_INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="addr-pin"
                      className="block text-[10.5px] font-bold uppercase tracking-[0.12em] text-[var(--text-tertiary)] mb-1.5"
                    >
                      PIN Code
                    </label>
                    <input
                      id="addr-pin"
                      type="text"
                      value={flow.address.postalCode}
                      onChange={(e) => flow.updateAddressField("postalCode", e.target.value)}
                      placeholder="400018"
                      className={`${STUDIO_INPUT_CLASS} tabular`}
                    />
                  </div>
                </div>

                <StepSwitchRow
                  label="Show Verified Price Badge"
                  tip="Pins the RERA starting price pill on the film overlay."
                  checked={flow.showPricePill}
                  onToggle={() => flow.setShowPricePill((v) => !v)}
                />

                <div className="flex items-center justify-between gap-3 pt-4 border-t border-[var(--border-subtle)]">
                  <button
                    type="button"
                    onClick={() => flow.selectStep(2)}
                    className={STUDIO_BACK_BTN_CLASS}
                  >
                    <Icon name="back" size={12} />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => flow.advanceToStep(4)}
                    className={STUDIO_PRIMARY_CTA_CLASS}
                  >
                    <span>Final Release</span>
                    <Icon name="arrow" size={14} />
                  </button>
                </div>
              </m.div>
            )}

            {flow.activeStep === 4 && (
              <m.div
                key="work-step-4"
                custom={flow.stepDirection}
                variants={STEP_SLIDE_VARIANTS}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.28, ease: RV_EASE }}
                className="bg-white dark:bg-[var(--bg-elevated)] rounded-[4px] border border-[var(--border-subtle)] shadow-[var(--shadow-sm)] p-6 lg:p-7 space-y-6"
              >
                <div className="space-y-1">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
                    Step 04 · Final Release
                  </span>
                  <h2 className="text-[22px] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                    Visibility &amp; schedule
                  </h2>
                </div>

                <div className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {RELEASE_MODES.map((mode) => {
                      const active = flow.releaseMode === mode.id;
                      return (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => flow.setReleaseMode(mode.id)}
                          className={`p-3.5 rounded-[4px] border text-left transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                            active
                              ? "bg-[#fff5f6] dark:bg-[var(--accent-soft)] border-[#c81e32] dark:border-[var(--accent)]"
                              : "bg-[#f8fafc] dark:bg-[var(--bg-glass-tile)] border-[var(--border-subtle)] hover:border-[var(--accent-border)]"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`text-[9.5px] font-bold uppercase tracking-wider ${
                                active ? "text-[var(--accent)]" : "text-[var(--text-tertiary)]"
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
                          <div>
                            <strong className="block text-[13px] font-bold text-[var(--text-primary)]">
                              {mode.label}
                            </strong>
                            <span className="block text-[11px] text-[var(--text-secondary)] mt-0.5 leading-snug">
                              {mode.hint}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {flow.releaseMode === "scheduled" && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[#c81e32]/30 dark:border-[var(--accent-border)]">
                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--text-tertiary)] mb-1.5">
                          Premiere Date
                        </span>
                        <ModernDatePicker
                          value={flow.scheduleDate}
                          onChange={flow.setScheduleDate}
                        />
                      </div>
                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--text-tertiary)] mb-1.5">
                          Premiere Time
                        </span>
                        <ModernTimePicker
                          value={flow.scheduleTime}
                          onChange={flow.setScheduleTime}
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <StepSwitchRow
                    label="Buyer Enquiries"
                    tip="Adds an instant enquiry button alongside residence details."
                    checked={flow.allowEnquiries}
                    onToggle={() => flow.setAllowEnquiries((v) => !v)}
                  />
                  <StepSwitchRow
                    label="City Discovery"
                    tip={`Eligible for ${flow.shortAddress} feeds & visual search.`}
                    checked={flow.shareToCities}
                    onToggle={() => flow.setShareToCities((v) => !v)}
                  />
                  <StepSwitchRow
                    label="4K HDR Streaming"
                    tip="Preserves high-bitrate color fidelity across devices."
                    checked={flow.enableHdr}
                    onToggle={() => flow.setEnableHdr((v) => !v)}
                  />
                  <StepSwitchRow
                    label="Hide View Count"
                    tip="Keeps view counters private to your studio."
                    checked={flow.hideCounts}
                    onToggle={() => flow.setHideCounts((v) => !v)}
                  />
                </div>

                <div className="flex items-center justify-between gap-3 pt-4 border-t border-[var(--border-subtle)]">
                  <button
                    type="button"
                    onClick={() => flow.selectStep(3)}
                    className={STUDIO_BACK_BTN_CLASS}
                  >
                    <Icon name="back" size={12} />
                    <span>Back</span>
                  </button>
                  <ShaderUploadButton
                    label={
                      flow.releaseMode === "scheduled"
                        ? "Schedule & Upload Film"
                        : "Publish Film"
                    }
                    onClick={() => flow.publishVideo(previewVideoRef.current)}
                  />
                </div>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </m.div>
  );
}
