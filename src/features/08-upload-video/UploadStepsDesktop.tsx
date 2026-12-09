import type { RefObject } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Icon, RV_EASE, ShaderUploadButton } from "../../components/common";
import {
  formatDuration,
  formatFileSize,
  RELEASE_MODES,
  STUDIO_HASHTAGS,
  UPLOAD_FORMATS,
  UPLOAD_STEPS,
  type useVideoUploadFlow,
} from "./data";
import {
  InfoTip,
  ModernDatePicker,
  ModernTimePicker,
  RefreshGlyph,
  UploadImageGlyph,
} from "./UploadPickers";

type UploadFlowState = ReturnType<typeof useVideoUploadFlow>;

const ATELIER_INPUT_CLASS =
  "w-full h-10 px-3.5 rounded-[4px] bg-[#f8fafc] dark:bg-[var(--bg-glass-tile)] border border-[var(--border-strong)] focus:border-[#c81e32] dark:focus:border-[var(--accent)] focus:shadow-[0_0_0_3px_rgba(200,30,50,0.12)] dark:focus:shadow-[0_0_0_3px_rgba(255,122,133,0.16)] focus:outline-none text-[13px] font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] transition-all";

const ATELIER_PRIMARY_CTA_CLASS =
  "min-h-[44px] py-2.5 px-5 rounded-full bg-[#c81e32] text-white text-[13px] font-bold inline-flex items-center justify-center gap-2 cursor-pointer rv-pressable shadow-[0_8px_22px_rgba(200,30,50,0.28)] hover:bg-[#ad1729] transition-all shrink-0";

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
      className={`w-full px-3.5 py-2.5 rounded-[4px] border flex items-center justify-between gap-3 text-left transition cursor-pointer ${checked
          ? "bg-[#fff5f6] dark:bg-[var(--accent-soft)] border-[#c81e32]/40 dark:border-[var(--accent-border)]"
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
        className={`w-9 h-5 rounded-full p-0.5 transition-all shrink-0 flex items-center ${checked ? "bg-[#c81e32] justify-end" : "bg-[#cbd5e1] dark:bg-white/20 justify-start"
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
  seekCoverFrame,
  addingChannel,
  setAddingChannel,
  newChannelName,
  setNewChannelName,
  submitNewChannel,
}: {
  flow: UploadFlowState;
  fileInputRef: RefObject<HTMLInputElement | null>;
  thumbInputRef: RefObject<HTMLInputElement | null>;
  previewVideoRef: RefObject<HTMLVideoElement | null>;
  paused: boolean;
  togglePreviewPlay: () => void;
  seekCoverFrame: (sec: number) => void;
  addingChannel: boolean;
  setAddingChannel: (v: boolean) => void;
  newChannelName: string;
  setNewChannelName: (v: string) => void;
  submitNewChannel: () => void;
}) {
  if (!flow.video) return null;

  const isVertical = flow.format === "short";
  const activeFormatMeta =
    UPLOAD_FORMATS.find((f) => f.id === flow.format) ?? UPLOAD_FORMATS[0];
  const sourceLen = Math.max(1, flow.video.durationSec || flow.maxTrim);

  return (
    <m.div
      key="progressive-studio"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.24, ease: RV_EASE }}
      className="w-full max-w-[1140px] mx-auto pt-1 pb-14 space-y-5"
    >
      <header className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0">
            <span className="block text-[10.5px] font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
              Realty Vids Atelier · Step {String(flow.activeStep).padStart(2, "0")} of 04
            </span>
            <h1 className="text-[24px] lg:text-[28px] font-bold tracking-[-0.025em] text-[var(--text-primary)] truncate mt-0.5">
              {flow.title.trim() || flow.video.name}
            </h1>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="h-9 px-4 rounded-full bg-white dark:bg-[var(--bg-elevated)] border border-[var(--border-strong)] text-[12px] font-bold text-[var(--text-primary)] hover:border-[#c81e32]/50 inline-flex items-center gap-1.5 cursor-pointer transition rv-pressable shadow-[var(--shadow-xs)]"
            >
              <RefreshGlyph size={13} />
              <span>Replace video</span>
            </button>
            <button
              type="button"
              onClick={flow.resetUpload}
              aria-label="Discard uploaded video"
              title="Discard video"
              className="w-9 h-9 rounded-full bg-white dark:bg-[var(--bg-elevated)] border border-[var(--border-strong)] text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] grid place-items-center cursor-pointer transition rv-pressable shadow-[var(--shadow-xs)]"
            >
              <Icon name="close" size={15} />
            </button>
          </div>
        </div>

        <nav aria-label="Upload step progress" className="w-full grid grid-cols-2 md:grid-cols-4 gap-4 pt-1">
          {UPLOAD_STEPS.map((item, idx) => {
            const unlocked = item.step <= flow.unlockedStep;
            const active = item.step === flow.activeStep;
            const done = item.step < flow.unlockedStep && !active;
            return (
              <div
                key={item.code}
                onClick={() => {
                  if (unlocked) flow.selectStep(item.step);
                }}
                className={`group pt-3 border-t-2 flex items-center justify-between gap-2 text-left transition ${done
                    ? "border-[#10b981] cursor-pointer"
                    : active
                      ? "border-[#c81e32] cursor-pointer"
                      : unlocked
                        ? "border-[var(--border-strong)] hover:border-[#c81e32]/50 cursor-pointer"
                        : "border-[var(--border-subtle)] cursor-not-allowed"
                  }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`w-6 h-6 rounded-full text-[11px] font-bold grid place-items-center tabular shrink-0 transition ${done
                        ? "bg-[#0d7a3e] dark:bg-[#10b981] text-white dark:text-[#052e16]"
                        : active
                          ? "bg-[#c81e32] text-white"
                          : "bg-white dark:bg-white/10 text-[var(--text-tertiary)] border border-[var(--border-strong)]"
                      }`}
                  >
                    {done ? <Icon name="check" size={13} /> : idx + 1}
                  </span>
                  <div className="min-w-0">
                    <span
                      className={`block text-[9.5px] font-bold uppercase tracking-[0.14em] ${done
                          ? "text-[#0d7a3e] dark:text-[#34d399]"
                          : active
                            ? "text-[var(--accent)]"
                            : "text-[var(--text-tertiary)]"
                        }`}
                    >
                      Step {idx + 1}
                      {active ? " · Now" : ""}
                    </span>
                    <span
                      className={`block text-[12.5px] font-bold truncate ${done || active
                          ? "text-[var(--text-primary)]"
                          : "text-[var(--text-tertiary)]"
                        }`}
                    >
                      {item.label}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  disabled={!unlocked}
                  aria-label={`Edit ${item.label}`}
                  title={unlocked ? `Edit ${item.label}` : `Complete previous steps to edit ${item.label}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (unlocked) flow.selectStep(item.step);
                  }}
                  className={`w-7 h-7 rounded-full grid place-items-center shrink-0 transition ${active
                      ? "bg-[#fff1f2] dark:bg-[var(--accent-soft)] text-[var(--accent)] border border-[#c81e32]/30 dark:border-[var(--accent-border)] cursor-pointer"
                      : unlocked
                        ? "bg-white dark:bg-white/10 text-[var(--text-secondary)] border border-[var(--border-subtle)] hover:border-[var(--accent-border)] hover:text-[var(--accent)] group-hover:border-[var(--accent-border)] group-hover:text-[var(--accent)] cursor-pointer"
                        : "bg-transparent text-[var(--text-tertiary)]/50 border border-[var(--border-subtle)] cursor-not-allowed"
                    }`}
                >
                  <svg
                    width="12"
                    height="12"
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
                </button>
              </div>
            );
          })}
        </nav>
      </header>

      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        <aside aria-label="Video preview" className="w-full min-w-0 md:sticky md:top-6">
          <div className="w-full bg-white dark:bg-[var(--bg-elevated)] rounded-[4px] border border-[var(--border-subtle)] shadow-[var(--shadow-sm)] p-4 lg:p-5 space-y-4">
            <div className="relative h-[236px] flex items-center justify-center rounded-[4px] overflow-hidden bg-[#14151c] border border-black/15">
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
                className={`object-cover cursor-pointer transition-all duration-300 ${isVertical
                    ? "h-[220px] w-auto aspect-[9/16] mx-auto"
                    : "h-[220px] w-full max-w-[392px] aspect-video mx-auto"
                  }`}
              />

              <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                <span className="px-2.5 py-1 rounded-full bg-black/65 border border-white/15 text-[10px] font-bold tracking-wider uppercase text-white">
                  {activeFormatMeta.aspectLabel}
                </span>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    flow.setMutedPreview((m) => !m);
                  }}
                  aria-label={flow.mutedPreview ? "Unmute preview" : "Mute preview"}
                  className="pointer-events-auto w-8 h-8 rounded-full bg-black/65 hover:bg-black/85 border border-white/20 text-white grid place-items-center cursor-pointer transition"
                >
                  <Icon name={flow.mutedPreview ? "mute" : "volume"} size={14} />
                </button>
              </div>

              {paused && (
                <button
                  type="button"
                  onClick={togglePreviewPlay}
                  aria-label="Play preview"
                  className="absolute inset-0 m-auto w-12 h-12 rounded-full bg-black/65 border border-white/30 text-white grid place-items-center cursor-pointer"
                >
                  <Icon name="playTriangle" size={24} />
                </button>
              )}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 px-3.5 py-2.5 bg-black/55 flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-white/90 truncate">
                  {flow.topic} · {flow.shortAddress}
                </span>
                {flow.thumbnailMode === "custom" && flow.customThumbnail && (
                  <span className="px-2 py-0.5 rounded-[2px] bg-[#c81e32] text-white text-[9.5px] font-bold uppercase tracking-wider shrink-0">
                    Custom Cover
                  </span>
                )}
              </div>
            </div>

            <div className="pt-3 border-t border-[var(--border-subtle)] grid grid-cols-3 gap-3">
              <div className="min-w-0">
                <span className="block text-[9.5px] font-bold uppercase tracking-[0.12em] text-[var(--text-tertiary)]">
                  Length
                </span>
                <strong className="block text-[14px] font-bold text-[var(--text-primary)] tabular mt-0.5 truncate">
                  {formatDuration(flow.video.durationSec || flow.trimEnd)}
                </strong>
              </div>
              <div className="min-w-0">
                <span className="block text-[9.5px] font-bold uppercase tracking-[0.12em] text-[var(--text-tertiary)]">
                  Quality
                </span>
                <strong className="block text-[14px] font-bold text-[var(--text-primary)] tabular mt-0.5 truncate">
                  {flow.video.width && flow.video.height
                    ? `${flow.video.width}×${flow.video.height}`
                    : "HD Ready"}
                </strong>
              </div>
              <div className="min-w-0">
                <span className="block text-[9.5px] font-bold uppercase tracking-[0.12em] text-[var(--text-tertiary)]">
                  Size
                </span>
                <strong className="block text-[14px] font-bold text-[var(--text-primary)] tabular mt-0.5 truncate">
                  {formatFileSize(flow.video.sizeBytes)}
                </strong>
              </div>
            </div>
          </div>
        </aside>

        <div aria-label="Current step workspace" className="w-full min-w-0">
          <AnimatePresence mode="wait">
            {flow.activeStep === 1 && (
              <m.div
                key="work-step-1"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.22, ease: RV_EASE }}
                className="bg-white dark:bg-[var(--bg-elevated)] rounded-[4px] border border-[var(--border-subtle)] shadow-[var(--shadow-sm)] p-4  space-y-2"
              >
                <div>
                  <h2 className="text-[24px] font-bold tracking-[-0.025em] text-[var(--text-primary)] mt-1">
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
                        className={`relative min-w-0 p-4 rounded-[4px] border text-left transition-all cursor-pointer ${active
                            ? "bg-[#fff5f6] dark:bg-[var(--accent-soft)] border-[#c81e32] dark:border-[var(--accent)]"
                            : "bg-white dark:bg-[var(--bg-glass-tile)] border-[var(--border-subtle)] hover:border-[var(--accent-border)]"
                          }`}
                      >
                        {active && (
                          <span className="absolute top-3 right-3 w-5 h-5 rounded-full bg-[#c81e32] text-white grid place-items-center">
                            <Icon name="check" size={12} />
                          </span>
                        )}
                        <span
                          className={`w-8 h-8 rounded-[4px] grid place-items-center mb-3 ${active
                              ? "bg-white dark:bg-white/10 text-[var(--accent)] border border-[#c81e32]/20 dark:border-[var(--accent-border)]"
                              : "bg-[#f8fafc] dark:bg-white/5 text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                            }`}
                        >
                          <Icon name={fmt.icon} size={16} />
                        </span>
                        <strong className="block text-[14.5px] font-bold text-[var(--text-primary)]">
                          {fmt.label}
                        </strong>
                        <span
                          className={`block text-[10px] font-bold uppercase tracking-wider mt-0.5 ${active ? "text-[var(--accent)]" : "text-[var(--text-tertiary)]"
                            }`}
                        >
                          {fmt.aspectLabel}
                        </span>
                        <span className="block text-[11.5px] text-[var(--text-secondary)] mt-1 leading-snug">
                          {fmt.hint}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-4 pt-1">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[var(--text-primary)]">
                        <span>Clip length</span>
                        <InfoTip text={`Trim from the end. Source runs ${formatDuration(sourceLen)}.`} />
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#fff1f2] dark:bg-[var(--accent-soft)] text-[var(--accent)] text-[11.5px] font-bold tabular">
                        {formatDuration(flow.trimEnd)}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={5}
                      max={flow.maxTrim}
                      value={Math.min(flow.trimEnd, flow.maxTrim)}
                      onChange={(e) => flow.setTrimEnd(Number(e.target.value))}
                      aria-label="Clip length"
                      style={{ background: "rgba(148,163,184,0.22)" }}
                      className="w-full h-1.5 rounded-full appearance-none accent-[#c81e32] dark:accent-[#ff7a85] cursor-pointer"
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[var(--text-primary)]">
                        <span>Cover frame</span>
                        <InfoTip text="First still shown in feeds. You can upload a custom image in Step 2." />
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#fff1f2] dark:bg-[var(--accent-soft)] text-[var(--accent)] text-[11.5px] font-bold tabular">
                        {formatDuration(flow.coverTime)}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={Math.max(1, flow.maxTrim)}
                      value={Math.min(flow.coverTime, flow.maxTrim)}
                      onChange={(e) => seekCoverFrame(Number(e.target.value))}
                      aria-label="Cover frame timestamp"
                      style={{ background: "rgba(148,163,184,0.22)" }}
                      className="w-full h-1.5 rounded-full appearance-none accent-[#c81e32] dark:accent-[#ff7a85] cursor-pointer"
                    />
                  </div>
                </div>

                <div className="p-3.5 rounded-[4px] bg-[#f4f1ea] dark:bg-white/[0.05] grid grid-cols-3 gap-3">
                  <div className="min-w-0">
                    <span className="block text-[9.5px] font-bold uppercase tracking-[0.12em] text-[var(--text-tertiary)]">
                      Format
                    </span>
                    <strong className="block text-[12.5px] font-bold text-[var(--text-primary)] mt-0.5 truncate">
                      {activeFormatMeta.label}
                    </strong>
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[9.5px] font-bold uppercase tracking-[0.12em] text-[var(--text-tertiary)]">
                      Clip
                    </span>
                    <strong className="block text-[12.5px] font-bold text-[var(--text-primary)] tabular mt-0.5 truncate">
                      {formatDuration(flow.trimEnd)}
                    </strong>
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[9.5px] font-bold uppercase tracking-[0.12em] text-[var(--text-tertiary)]">
                      Cover
                    </span>
                    <strong className="block text-[12.5px] font-bold text-[var(--text-primary)] tabular mt-0.5 truncate">
                      {formatDuration(flow.coverTime)}
                    </strong>
                  </div>
                </div>

                <div className="flex justify-end pt-2 border-t border-[var(--border-subtle)]">
                  <button
                    type="button"
                    onClick={() => flow.advanceToStep(2)}
                    className={ATELIER_PRIMARY_CTA_CLASS}
                  >
                    <span>Title &amp; Story</span>
                    <Icon name="arrow" size={15} />
                  </button>
                </div>
              </m.div>
            )}

            {flow.activeStep === 2 && (
              <m.div
                key="work-step-2"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.22, ease: RV_EASE }}
                className="bg-white dark:bg-[var(--bg-elevated)] rounded-[4px] border border-[var(--border-subtle)] shadow-[var(--shadow-sm)] p-4  space-y-2"
              >
                <div>
                  <h2 className="text-[24px] font-bold tracking-[-0.025em] text-[var(--text-primary)] mt-1">
                    Title, cover &amp; channel
                  </h2>
                </div>

                <div className="space-y-4">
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
                      className={ATELIER_INPUT_CLASS}
                    />
                  </div>

                  <div className="p-3.5 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] space-y-3">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[var(--text-tertiary)]">
                        <span>Thumbnail Cover</span>
                        <InfoTip text="Pick a frame captured from your video or upload a custom cover image." />
                      </span>
                      <div className="inline-flex p-0.5 rounded-full bg-white dark:bg-black/30 border border-[var(--border-subtle)]">
                        <button
                          type="button"
                          onClick={() => flow.setThumbnailMode("video")}
                          className={`h-7 px-3 rounded-full text-[11px] font-bold transition cursor-pointer ${flow.thumbnailMode === "video"
                              ? "bg-[#c81e32] text-white"
                              : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                            }`}
                        >
                          From Video
                        </button>
                        <button
                          type="button"
                          onClick={() => flow.setThumbnailMode("custom")}
                          className={`h-7 px-3 rounded-full text-[11px] font-bold transition cursor-pointer ${flow.thumbnailMode === "custom"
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
                        <div className="grid grid-cols-4 gap-2">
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
                                    } catch { }
                                  }
                                }}
                                className={`group relative aspect-video rounded-[4px] overflow-hidden border-2 transition cursor-pointer ${selected
                                    ? "border-[#c81e32] ring-2 ring-[#c81e32]/25"
                                    : "border-transparent hover:border-[#c81e32]/45"
                                  }`}
                              >
                                <img
                                  src={thumb.url}
                                  alt={`Frame at ${formatDuration(thumb.time)}`}
                                  className="w-full h-full object-cover"
                                />
                                <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded-[2px] bg-black/70 text-[9.5px] font-bold text-white tabular">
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
                            className="h-7 px-3 rounded-full bg-white dark:bg-white/10 border border-[var(--border-strong)] text-[11px] font-bold text-[var(--text-primary)] hover:border-[#c81e32] cursor-pointer"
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
                              className="w-28 aspect-video rounded-[4px] object-cover border border-[#c81e32]"
                            />
                            <div className="flex-1 min-w-0 space-y-1.5">
                              <span className="block text-[12px] font-bold text-[var(--text-primary)]">
                                Custom cover selected
                              </span>
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => thumbInputRef.current?.click()}
                                  className="h-7 px-3 rounded-full bg-white dark:bg-white/10 border border-[var(--border-strong)] text-[11px] font-bold text-[var(--text-primary)] hover:border-[#c81e32] cursor-pointer"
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
                            className="w-full py-3.5 px-4 rounded-[4px] border border-dashed border-[var(--border-strong)] hover:border-[var(--accent-border)] bg-white dark:bg-white/[0.02] flex items-center justify-center gap-2.5 text-[12.5px] font-bold text-[var(--text-primary)] hover:text-[var(--accent)] transition cursor-pointer"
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
                          className="h-6 px-2.5 rounded-full rv-glass-pill text-[11px] font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] cursor-pointer transition"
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
                              className={`h-8 px-3.5 text-[12px] font-bold transition cursor-pointer inline-flex items-center ${isCustom ? "rounded-l-full pr-2" : "rounded-full"
                                } ${active
                                  ? "bg-[#c81e32] text-white"
                                  : "rv-glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                                }`}
                            >
                              {ch}
                            </button>
                            {isCustom && (
                              <button
                                type="button"
                                onClick={() => flow.removeCustomChannel(ch)}
                                aria-label={`Remove ${ch}`}
                                className={`h-8 pr-2.5 pl-1 rounded-r-full transition cursor-pointer grid place-items-center ${active
                                    ? "bg-[#ad1729] text-white"
                                    : "rv-glass-pill border-l-0 text-[var(--text-tertiary)] hover:text-[var(--accent)]"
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

                <div className="flex items-center justify-between gap-3 pt-2 border-t border-[var(--border-subtle)]">
                  <button
                    type="button"
                    onClick={() => flow.selectStep(1)}
                    className="h-11 px-5 rounded-full rv-glass-pill text-[12.5px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer shrink-0 transition"
                  >
                    <Icon name="back" size={12} />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => flow.advanceToStep(3)}
                    className={ATELIER_PRIMARY_CTA_CLASS}
                  >
                    <span>Property &amp; Address</span>
                    <Icon name="arrow" size={15} />
                  </button>
                </div>
              </m.div>
            )}

            {flow.activeStep === 3 && (
              <m.div
                key="work-step-3"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.22, ease: RV_EASE }}
                className="bg-white dark:bg-[var(--bg-elevated)] rounded-[4px] border border-[var(--border-subtle)] shadow-[var(--shadow-sm)] p-4  space-y-2"
              >
                <div>
                  <h2 className="text-[24px] font-bold tracking-[-0.025em] text-[var(--text-primary)] mt-1">
                    Property location
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="addr-building"
                      className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--text-tertiary)] mb-1"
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
                      className={ATELIER_INPUT_CLASS}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="addr-street"
                      className="block text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--text-tertiary)] mb-1"
                    >
                      Street &amp; Landmark
                    </label>
                    <input
                      id="addr-street"
                      type="text"
                      value={flow.address.street}
                      onChange={(e) => flow.updateAddressField("street", e.target.value)}
                      placeholder="Dr. Annie Besant Road"
                      className={ATELIER_INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="addr-locality"
                      className="block text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--text-tertiary)] mb-1"
                    >
                      Locality
                    </label>
                    <input
                      id="addr-locality"
                      type="text"
                      value={flow.address.locality}
                      onChange={(e) => flow.updateAddressField("locality", e.target.value)}
                      placeholder="Worli"
                      className={ATELIER_INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="addr-city"
                      className="block text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--text-tertiary)] mb-1"
                    >
                      City
                    </label>
                    <input
                      id="addr-city"
                      type="text"
                      value={flow.address.city}
                      onChange={(e) => flow.updateAddressField("city", e.target.value)}
                      placeholder="Mumbai"
                      className={ATELIER_INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="addr-state"
                      className="block text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--text-tertiary)] mb-1"
                    >
                      State
                    </label>
                    <input
                      id="addr-state"
                      type="text"
                      value={flow.address.state}
                      onChange={(e) => flow.updateAddressField("state", e.target.value)}
                      placeholder="Maharashtra"
                      className={ATELIER_INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="addr-pin"
                      className="block text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--text-tertiary)] mb-1"
                    >
                      PIN Code
                    </label>
                    <input
                      id="addr-pin"
                      type="text"
                      value={flow.address.postalCode}
                      onChange={(e) => flow.updateAddressField("postalCode", e.target.value)}
                      placeholder="400018"
                      className={`${ATELIER_INPUT_CLASS} tabular`}
                    />
                  </div>
                </div>

                <div className="p-3.5 rounded-[4px] bg-[#f4f1ea] dark:bg-white/[0.05] flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#c81e32] text-white grid place-items-center shrink-0">
                    <Icon name="pin" size={14} />
                  </span>
                  <p className="text-[12.5px] font-bold text-[var(--text-primary)] leading-snug min-w-0">
                    {flow.completeAddress || "Enter property address above"}
                  </p>
                </div>

                <StepSwitchRow
                  label="Show Verified Price Badge"
                  tip="Pins the RERA starting price pill on the film overlay."
                  checked={flow.showPricePill}
                  onToggle={() => flow.setShowPricePill((v) => !v)}
                />

                <div className="flex items-center justify-between gap-3 pt-2 border-t border-[var(--border-subtle)]">
                  <button
                    type="button"
                    onClick={() => flow.selectStep(2)}
                    className="h-11 px-5 rounded-full rv-glass-pill text-[12.5px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer shrink-0 transition"
                  >
                    <Icon name="back" size={12} />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => flow.advanceToStep(4)}
                    className={ATELIER_PRIMARY_CTA_CLASS}
                  >
                    <span>Final Release</span>
                    <Icon name="arrow" size={15} />
                  </button>
                </div>
              </m.div>
            )}

            {flow.activeStep === 4 && (
              <m.div
                key="work-step-4"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.22, ease: RV_EASE }}
                className="bg-white dark:bg-[var(--bg-elevated)] rounded-[4px] border border-[var(--border-subtle)] shadow-[var(--shadow-sm)] p-4  space-y-2"
              >
                <div>
                  <h2 className="text-[24px] font-bold tracking-[-0.025em] text-[var(--text-primary)] mt-1">
                    Visibility &amp; schedule
                  </h2>
                </div>

                <div className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {RELEASE_MODES.map((mode) => {
                      const active = flow.releaseMode === mode.id;
                      return (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => flow.setReleaseMode(mode.id)}
                          className={`relative p-3.5 rounded-[4px] border text-left transition-all cursor-pointer ${active
                              ? "bg-[#fff5f6] dark:bg-[var(--accent-soft)] border-[#c81e32] dark:border-[var(--accent)]"
                              : "bg-white dark:bg-[var(--bg-glass-tile)] border-[var(--border-subtle)] hover:border-[var(--accent-border)]"
                            }`}
                        >
                          {active && (
                            <span className="absolute top-2.5 right-2.5 w-4 h-4 rounded-full bg-[#c81e32] text-white grid place-items-center">
                              <Icon name="check" size={10} />
                            </span>
                          )}
                          <span
                            className={`inline-block text-[9.5px] font-bold uppercase tracking-wider mb-1.5 ${active ? "text-[var(--accent)]" : "text-[var(--text-tertiary)]"
                              }`}
                          >
                            {mode.badge}
                          </span>
                          <strong className="block text-[13px] font-bold text-[var(--text-primary)]">
                            {mode.label}
                          </strong>
                          <span className="block text-[11px] text-[var(--text-secondary)] mt-0.5 leading-snug">
                            {mode.hint}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {flow.releaseMode === "scheduled" && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[#c81e32]/30">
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

                <div className="p-3.5 rounded-[4px] bg-[#f4f1ea] dark:bg-white/[0.05] grid grid-cols-2 gap-x-5 gap-y-1.5 text-[12px]">
                  <div className="truncate">
                    <span className="text-[var(--text-tertiary)]">Film: </span>
                    <strong className="text-[var(--text-primary)]">
                      {flow.title.trim() || flow.video.name}
                    </strong>
                  </div>
                  <div className="truncate">
                    <span className="text-[var(--text-tertiary)]">Channel: </span>
                    <strong className="text-[var(--text-primary)]">{flow.topic}</strong>
                  </div>
                  <div className="col-span-2 truncate">
                    <span className="text-[var(--text-tertiary)]">Location: </span>
                    <strong className="text-[var(--text-primary)]">
                      {flow.completeAddress || "Not specified"}
                    </strong>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 pt-2 border-t border-[var(--border-subtle)]">
                  <button
                    type="button"
                    onClick={() => flow.selectStep(3)}
                    className="h-11 px-5 rounded-full rv-glass-pill text-[12.5px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer shrink-0 transition"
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
