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
import type { UploadStepsBaseProps } from "./data";

const MOBILE_INPUT_CLASS =
  "w-full h-10 px-3 rounded-[4px] bg-[#f8fafc] dark:bg-[var(--bg-glass-tile)] border border-[var(--border-strong)] focus:border-[#c81e32] dark:focus:border-[var(--accent)] focus:shadow-[0_0_0_2px_rgba(200,30,50,0.12)] dark:focus:shadow-[0_0_0_2px_rgba(255,122,133,0.16)] focus:outline-none text-[12.5px] font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] transition-all";

const MOBILE_CTA_CLASS =
  "h-10 px-5 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white text-[12.5px] font-bold inline-flex items-center justify-center gap-1.5 shadow-[0_6px_18px_rgba(200,30,50,0.24)] cursor-pointer shrink-0";

const MOBILE_BACK_CLASS =
  "h-10 px-4 rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-strong)] text-[12px] font-bold text-[var(--text-secondary)] inline-flex items-center gap-1 shrink-0";

const MOBILE_STEP_SLIDE_VARIANTS = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir >= 0 ? 32 : -32,
    scale: 0.985,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir >= 0 ? -28 : 28,
    scale: 0.985,
  }),
};

function MobileStepSwitch({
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
      className={`w-full px-3 py-2.5 rounded-[4px] border flex items-center justify-between gap-2.5 text-left transition cursor-pointer ${
        checked
          ? "bg-[#fff5f6] dark:bg-[var(--accent-soft)] border-[#c81e32]/35 dark:border-[var(--accent-border)]"
          : "bg-[#f8fafc] dark:bg-[var(--bg-glass-tile)] border-[var(--border-subtle)]"
      }`}
    >
      <span className="inline-flex items-center gap-1.5 min-w-0">
        <strong className="text-[12px] font-bold text-[var(--text-primary)] truncate">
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
}: UploadStepsBaseProps) {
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
      <header className="bg-white dark:bg-[var(--bg-elevated)] rounded-[4px] border border-[var(--border-subtle)] shadow-[var(--shadow-sm)] overflow-hidden">
        <div className="px-3.5 py-3 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="px-1.5 py-0.5 rounded-[2px] bg-[#fff1f2] dark:bg-[var(--accent-soft)] text-[var(--accent)] text-[9px] font-bold uppercase tracking-[0.12em]">
                Studio
              </span>
              <span className="text-[10px] font-medium text-[var(--text-tertiary)] tabular">
                Step {String(flow.activeStep).padStart(2, "0")} / 04
              </span>
            </div>
            <h1 className="text-[15.5px] font-bold text-[var(--text-primary)] truncate mt-0.5">
              {flow.title.trim() || flow.video.name}
            </h1>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              aria-label="Replace video"
              className="h-8 px-3 rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-strong)] text-[11px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1"
            >
              <RefreshGlyph size={12} />
              <span>Replace</span>
            </button>
            <button
              type="button"
              onClick={flow.resetUpload}
              aria-label="Discard video"
              className="w-8 h-8 rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-strong)] text-[var(--text-secondary)] grid place-items-center"
            >
              <Icon name="close" size={14} />
            </button>
          </div>
        </div>

        <nav
          aria-label="Upload step progress"
          className="border-t border-[var(--border-subtle)] px-3.5 py-3 flex items-start justify-between"
        >
          {UPLOAD_STEPS.map((item, idx) => {
            const unlocked = item.step <= flow.unlockedStep;
            const active = item.step === flow.activeStep;
            const done = item.step < flow.unlockedStep && !active;
            const connectorFilled = item.step < flow.unlockedStep;
            return (
              <div
                key={item.code}
                className={`flex items-start ${
                  idx < UPLOAD_STEPS.length - 1 ? "flex-1" : "shrink-0"
                }`}
              >
                <div
                  onClick={() => {
                    if (unlocked) flow.selectStep(item.step);
                  }}
                  className={`flex flex-col items-center gap-1 text-center ${
                    unlocked ? "cursor-pointer" : "opacity-55 cursor-not-allowed"
                  }`}
                >
                  <div className="flex items-center gap-1">
                    <span
                      className={`w-6 h-6 rounded-full text-[10px] font-bold grid place-items-center tabular transition ${
                        done
                          ? "bg-[#0d7a3e] dark:bg-[#10b981] text-white dark:text-[#052e16]"
                          : active
                            ? "bg-[#c81e32] text-white"
                            : "bg-[#f8fafc] dark:bg-white/10 text-[var(--text-tertiary)] border border-[var(--border-strong)]"
                      }`}
                    >
                      {done ? <Icon name="check" size={11} /> : idx + 1}
                    </span>
                    <button
                      type="button"
                      disabled={!unlocked}
                      aria-label={`Edit ${item.label}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (unlocked) flow.selectStep(item.step);
                      }}
                      className={`w-5 h-5 rounded-full bg-white grid place-items-center shrink-0 border shadow-[0_1px_3px_rgba(15,23,42,0.08)] ${
                        active
                          ? "text-[#c81e32] border-[#c81e32]/30"
                          : unlocked
                            ? "text-[#475569] border-[#e2e8f0]"
                            : "text-[#94a3b8]/60 border-[#e2e8f0]/70"
                      }`}
                    >
                      <svg
                        width="9"
                        height="9"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M12 20h9" />
                        <path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4Z" />
                      </svg>
                    </button>
                  </div>
                  <span
                    className={`text-[10px] font-bold truncate max-w-[60px] ${
                      done
                        ? "text-[#0d7a3e] dark:text-[#34d399]"
                        : active
                          ? "text-[var(--accent)]"
                          : "text-[var(--text-tertiary)]"
                    }`}
                  >
                    {item.label.split(" ")[0]}
                  </span>
                </div>

                {idx < UPLOAD_STEPS.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="flex-1 h-[2px] mx-1 mt-3 rounded-full bg-[#e2e8f0] dark:bg-white/12 overflow-hidden"
                  >
                    <m.div
                      initial={false}
                      animate={{ scaleX: connectorFilled ? 1 : 0 }}
                      transition={{ duration: 0.25, ease: RV_EASE }}
                      className="h-full w-full origin-left bg-[#0d7a3e] dark:bg-[#10b981]"
                    />
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </header>

      <div className="bg-white dark:bg-[var(--bg-elevated)] rounded-[4px] border border-[var(--border-subtle)] shadow-[var(--shadow-sm)] overflow-hidden">
        <div
          className={`relative w-full overflow-hidden bg-[#0d0e14] flex items-center justify-center ${
            isVertical ? "h-[240px] py-2.5" : "aspect-video"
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
                ? "h-full w-auto aspect-[9/16] rounded-[4px] border border-white/15"
                : "w-full h-full"
            }`}
          />
          <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => flow.setMutedPreview((m) => !m)}
              aria-label={flow.mutedPreview ? "Unmute" : "Mute"}
              className="w-7 h-7 rounded-full bg-black/70 border border-white/20 text-white grid place-items-center"
            >
              <Icon name={flow.mutedPreview ? "mute" : "volume"} size={13} />
            </button>
          </div>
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

      <div className="overflow-hidden">
      <AnimatePresence mode="wait" custom={flow.stepDirection}>
        {flow.activeStep === 1 && (
          <m.div
            key="m-step-1"
            custom={flow.stepDirection}
            variants={MOBILE_STEP_SLIDE_VARIANTS}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.25, ease: RV_EASE }}
            className="bg-white dark:bg-[var(--bg-elevated)] rounded-[4px] border border-[var(--border-subtle)] shadow-[var(--shadow-sm)] p-4 space-y-4"
          >
            <div>
              <span className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
                Step 01 · Format &amp; Cut
              </span>
              <h2 className="text-[17.5px] font-bold text-[var(--text-primary)]">
                Frame your property film
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {UPLOAD_FORMATS.map((fmt) => {
                const active = flow.format === fmt.id;
                return (
                  <button
                    key={fmt.id}
                    type="button"
                    onClick={() => flow.setFormat(fmt.id)}
                    className={`p-3 rounded-[4px] border text-left transition flex flex-col justify-between gap-2.5 ${
                      active
                        ? "bg-[#fff5f6] dark:bg-[var(--accent-soft)] border-[#c81e32] dark:border-[var(--accent)]"
                        : "bg-[#f8fafc] dark:bg-[var(--bg-glass-tile)] border-[var(--border-subtle)]"
                    }`}
                  >
                    <div className="w-full flex items-center justify-between gap-2">
                      <m.span
                        animate={active ? { scale: 1.06 } : { scale: 1 }}
                        transition={{ duration: 0.2, ease: RV_EASE }}
                        className={`w-8 h-8 rounded-[4px] bg-white border shadow-[0_2px_8px_rgba(15,23,42,0.08)] grid place-items-center transition-colors ${
                          active
                            ? "text-[#c81e32] border-[#c81e32]/30"
                            : "text-[#111116] border-[#e2e8f0]"
                        }`}
                      >
                        <Icon name={fmt.icon} size={16} />
                      </m.span>
                      <span
                        className={`w-4 h-4 rounded-full grid place-items-center ${
                          active
                            ? "bg-[#c81e32] text-white"
                            : "border border-[var(--border-strong)] bg-white"
                        }`}
                      >
                        {active && <Icon name="check" size={10} />}
                      </span>
                    </div>
                    <div>
                      <strong className="block text-[12.5px] font-bold text-[var(--text-primary)]">
                        {fmt.label}
                      </strong>
                      <span
                        className={`block text-[9.5px] font-bold uppercase tracking-wider mt-0.5 ${
                          active ? "text-[var(--accent)]" : "text-[var(--text-tertiary)]"
                        }`}
                      >
                        {fmt.aspectLabel}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex justify-end pt-2 border-t border-[var(--border-subtle)]">
              <button
                type="button"
                onClick={() => flow.advanceToStep(2)}
                className={MOBILE_CTA_CLASS}
              >
                <span>Title &amp; Story</span>
                <Icon name="arrow" size={14} />
              </button>
            </div>
          </m.div>
        )}

        {flow.activeStep === 2 && (
          <m.div
            key="m-step-2"
            custom={flow.stepDirection}
            variants={MOBILE_STEP_SLIDE_VARIANTS}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.25, ease: RV_EASE }}
            className="bg-white dark:bg-[var(--bg-elevated)] rounded-[4px] border border-[var(--border-subtle)] shadow-[var(--shadow-sm)] p-4 space-y-4"
          >
            <div>
              <span className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
                Step 02 · Title &amp; Story
              </span>
              <h2 className="text-[17.5px] font-bold text-[var(--text-primary)]">
                Title, cover &amp; channel
              </h2>
            </div>

            <input
              type="text"
              value={flow.title}
              onChange={(e) => flow.setTitle(e.target.value)}
              placeholder="Film title…"
              className={MOBILE_INPUT_CLASS}
            />

            <div className="p-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.03] border border-[var(--border-subtle)] space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                  <span>Thumbnail</span>
                  <InfoTip text="Pick a video still or upload a custom cover image." />
                </span>
                <div className="inline-flex p-0.5 rounded-full bg-white dark:bg-black/30 border border-[var(--border-subtle)]">
                  <button
                    type="button"
                    onClick={() => flow.setThumbnailMode("video")}
                    className={`h-6 px-2.5 rounded-full text-[10.5px] font-bold ${
                      flow.thumbnailMode === "video"
                        ? "bg-[#c81e32] text-white"
                        : "text-[var(--text-secondary)]"
                    }`}
                  >
                    From Video
                  </button>
                  <button
                    type="button"
                    onClick={() => flow.setThumbnailMode("custom")}
                    className={`h-6 px-2.5 rounded-full text-[10.5px] font-bold ${
                      flow.thumbnailMode === "custom"
                        ? "bg-[#c81e32] text-white"
                        : "text-[var(--text-secondary)]"
                    }`}
                  >
                    Upload
                  </button>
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
                          className={`relative aspect-video rounded-[4px] overflow-hidden border-2 ${
                            selected
                              ? "border-[#c81e32] dark:border-[var(--accent)]"
                              : "border-transparent"
                          }`}
                        >
                          <img
                            src={thumb.url}
                            alt={`Frame ${formatDuration(thumb.time)}`}
                            className="w-full h-full object-cover"
                          />
                          <span className="absolute bottom-0.5 left-0.5 px-1 rounded-[2px] bg-black/75 text-[8.5px] font-bold text-white tabular">
                            {formatDuration(thumb.time)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="flex items-center justify-between text-[11px] text-[var(--text-secondary)]">
                    <span>Frame at {formatDuration(flow.coverTime)}</span>
                    <button
                      type="button"
                      onClick={() => flow.updateCapturedPoster(previewVideoRef.current)}
                      className="h-6 px-2.5 rounded-full bg-white dark:bg-white/10 border border-[var(--border-strong)] text-[10.5px] font-bold text-[var(--text-primary)]"
                    >
                      Capture
                    </button>
                  </div>
                )
              ) : flow.customThumbnail ? (
                <div className="flex items-center gap-2.5">
                  <img
                    src={flow.customThumbnail}
                    alt="Custom cover"
                    className="w-20 aspect-video rounded-[4px] object-cover border border-[#c81e32] dark:border-[var(--accent)]"
                  />
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => thumbInputRef.current?.click()}
                      className="h-7 px-3 rounded-full bg-white dark:bg-white/10 border border-[var(--border-strong)] text-[11px] font-bold text-[var(--text-primary)]"
                    >
                      Replace
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        flow.setCustomThumbnail("");
                        flow.setThumbnailMode("video");
                      }}
                      className="text-[11px] font-medium text-[var(--text-tertiary)]"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => thumbInputRef.current?.click()}
                  className="w-full py-2.5 px-3 rounded-[4px] border border-dashed border-[var(--border-strong)] bg-white dark:bg-white/[0.02] flex items-center justify-center gap-2 text-[11.5px] font-bold text-[var(--text-primary)]"
                >
                  <UploadImageGlyph size={15} />
                  <span>Upload Cover Image</span>
                </button>
              )}
            </div>

            <textarea
              rows={2}
              maxLength={280}
              value={flow.caption}
              onChange={(e) => flow.setCaption(e.target.value)}
              placeholder="Carpet area, views, finishes…"
              className="w-full p-3 rounded-[4px] bg-[#f8fafc] dark:bg-[var(--bg-glass-tile)] border border-[var(--border-strong)] focus:border-[#c81e32] dark:focus:border-[var(--accent)] focus:outline-none text-[12.5px] text-[var(--text-primary)] resize-none"
            />

            <div className="flex flex-wrap gap-1.5">
              {STUDIO_HASHTAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => flow.appendHashtag(tag)}
                  className="h-6 px-2.5 rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[10.5px] font-medium text-[var(--text-secondary)]"
                >
                  {tag}
                </button>
              ))}
            </div>

            <div className="space-y-1.5">
              <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-tertiary)]">
                Channel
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
                        className={`h-8 px-3 text-[11.5px] font-bold ${
                          isCustom ? "rounded-l-full pr-2" : "rounded-full"
                        } ${
                          active
                            ? "bg-[#c81e32] text-white"
                            : "bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[var(--text-secondary)]"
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
                              : "bg-[#f8fafc] dark:bg-white/[0.06] border border-l-0 border-[var(--border-subtle)] text-[var(--text-tertiary)]"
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
                    className="h-8 px-3 rounded-full border border-dashed border-[#c81e32]/45 dark:border-[var(--accent-border)] text-[11px] font-bold text-[var(--accent)] inline-flex items-center gap-1"
                  >
                    <Icon name="plus" size={12} />
                    <span>New</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-1 p-1 pl-2.5 rounded-full bg-white dark:bg-[var(--bg-glass-tile)] border border-[#c81e32] dark:border-[var(--accent)] w-full mt-1">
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

            <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--border-subtle)]">
              <button
                type="button"
                onClick={() => flow.selectStep(1)}
                className={MOBILE_BACK_CLASS}
              >
                <Icon name="back" size={12} />
                <span>Back</span>
              </button>
              <button
                type="button"
                onClick={() => flow.advanceToStep(3)}
                className={MOBILE_CTA_CLASS}
              >
                <span>Property &amp; Address</span>
                <Icon name="arrow" size={14} />
              </button>
            </div>
          </m.div>
        )}

        {flow.activeStep === 3 && (
          <m.div
            key="m-step-3"
            custom={flow.stepDirection}
            variants={MOBILE_STEP_SLIDE_VARIANTS}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.25, ease: RV_EASE }}
            className="bg-white dark:bg-[var(--bg-elevated)] rounded-[4px] border border-[var(--border-subtle)] shadow-[var(--shadow-sm)] p-4 space-y-4"
          >
            <div>
              <span className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
                Step 03 · Property &amp; Address
              </span>
              <h2 className="text-[17.5px] font-bold text-[var(--text-primary)]">
                Property location
              </h2>
            </div>

            <div className="space-y-2">
              <input
                type="text"
                value={flow.address.building}
                onChange={(e) => flow.updateAddressField("building", e.target.value)}
                placeholder="Residence / Property name"
                className={MOBILE_INPUT_CLASS}
              />
              <input
                type="text"
                value={flow.address.street}
                onChange={(e) => flow.updateAddressField("street", e.target.value)}
                placeholder="Street & landmark"
                className={MOBILE_INPUT_CLASS}
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={flow.address.locality}
                  onChange={(e) => flow.updateAddressField("locality", e.target.value)}
                  placeholder="Locality"
                  className={MOBILE_INPUT_CLASS}
                />
                <input
                  type="text"
                  value={flow.address.city}
                  onChange={(e) => flow.updateAddressField("city", e.target.value)}
                  placeholder="City"
                  className={MOBILE_INPUT_CLASS}
                />
                <input
                  type="text"
                  value={flow.address.state}
                  onChange={(e) => flow.updateAddressField("state", e.target.value)}
                  placeholder="State"
                  className={MOBILE_INPUT_CLASS}
                />
                <input
                  type="text"
                  value={flow.address.postalCode}
                  onChange={(e) => flow.updateAddressField("postalCode", e.target.value)}
                  placeholder="PIN code"
                  className={`${MOBILE_INPUT_CLASS} tabular`}
                />
              </div>
            </div>

            <MobileStepSwitch
              label="Show Verified Price Badge"
              tip="Pins RERA starting price pill on the film overlay."
              checked={flow.showPricePill}
              onToggle={() => flow.setShowPricePill((v) => !v)}
            />

            <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--border-subtle)]">
              <button
                type="button"
                onClick={() => flow.selectStep(2)}
                className={MOBILE_BACK_CLASS}
              >
                <Icon name="back" size={12} />
                <span>Back</span>
              </button>
              <button
                type="button"
                onClick={() => flow.advanceToStep(4)}
                className={MOBILE_CTA_CLASS}
              >
                <span>Final Release</span>
                <Icon name="arrow" size={14} />
              </button>
            </div>
          </m.div>
        )}

        {flow.activeStep === 4 && (
          <m.div
            key="m-step-4"
            custom={flow.stepDirection}
            variants={MOBILE_STEP_SLIDE_VARIANTS}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.25, ease: RV_EASE }}
            className="bg-white dark:bg-[var(--bg-elevated)] rounded-[4px] border border-[var(--border-subtle)] shadow-[var(--shadow-sm)] p-4 space-y-4"
          >
            <div>
              <span className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
                Step 04 · Final Release
              </span>
              <h2 className="text-[17.5px] font-bold text-[var(--text-primary)]">
                Visibility &amp; schedule
              </h2>
            </div>

            <div className="space-y-2">
              {RELEASE_MODES.map((mode) => {
                const active = flow.releaseMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => flow.setReleaseMode(mode.id)}
                    className={`w-full p-3 rounded-[4px] border text-left transition ${
                      active
                        ? "bg-[#fff5f6] dark:bg-[var(--accent-soft)] border-[#c81e32] dark:border-[var(--accent)]"
                        : "bg-[#f8fafc] dark:bg-[var(--bg-glass-tile)] border-[var(--border-subtle)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <strong className="text-[12.5px] font-bold text-[var(--text-primary)]">
                        {mode.label}
                      </strong>
                      <span
                        className={`text-[9.5px] font-bold uppercase ${
                          active ? "text-[var(--accent)]" : "text-[var(--text-tertiary)]"
                        }`}
                      >
                        {mode.badge}
                      </span>
                    </div>
                    <span className="block text-[11px] text-[var(--text-secondary)] mt-0.5">
                      {mode.hint}
                    </span>
                  </button>
                );
              })}
            </div>

            {flow.releaseMode === "scheduled" && (
              <div className="grid grid-cols-1 gap-2.5 p-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[#c81e32]/30 dark:border-[var(--accent-border)]">
                <div>
                  <span className="block text-[9.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-1">
                    Premiere Date
                  </span>
                  <ModernDatePicker value={flow.scheduleDate} onChange={flow.setScheduleDate} />
                </div>
                <div>
                  <span className="block text-[9.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-1">
                    Premiere Time
                  </span>
                  <ModernTimePicker value={flow.scheduleTime} onChange={flow.setScheduleTime} />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <MobileStepSwitch
                label="Buyer Enquiries"
                tip="Show enquiry button alongside residence details."
                checked={flow.allowEnquiries}
                onToggle={() => flow.setAllowEnquiries((v) => !v)}
              />
              <MobileStepSwitch
                label="City Discovery"
                tip={`Eligible for ${flow.shortAddress} feeds.`}
                checked={flow.shareToCities}
                onToggle={() => flow.setShareToCities((v) => !v)}
              />
              <MobileStepSwitch
                label="4K HDR Streaming"
                tip="Preserves architectural color fidelity."
                checked={flow.enableHdr}
                onToggle={() => flow.setEnableHdr((v) => !v)}
              />
              <MobileStepSwitch
                label="Hide View Count"
                tip="Keep view counts visible only in studio."
                checked={flow.hideCounts}
                onToggle={() => flow.setHideCounts((v) => !v)}
              />
            </div>

            <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--border-subtle)]">
              <button
                type="button"
                onClick={() => flow.selectStep(3)}
                className={MOBILE_BACK_CLASS}
              >
                <Icon name="back" size={12} />
                <span>Back</span>
              </button>
              <div className="flex-1 min-w-0">
                <ShaderUploadButton
                  size="md"
                  fullWidth
                  label={flow.releaseMode === "scheduled" ? "Schedule & Upload" : "Publish Film"}
                  onClick={() => flow.publishVideo(previewVideoRef.current)}
                />
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
      </div>
    </m.div>
  );
}
