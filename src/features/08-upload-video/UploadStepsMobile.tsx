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

const MOBILE_INPUT_CLASS =
  "w-full h-10 px-3 rounded-[4px] bg-[#f8fafc] dark:bg-[var(--bg-glass-tile)] border border-[var(--border-strong)] focus:border-[#c81e32] dark:focus:border-[var(--accent)] focus:shadow-[0_0_0_2px_rgba(200,30,50,0.12)] dark:focus:shadow-[0_0_0_2px_rgba(255,122,133,0.16)] focus:outline-none text-[12.5px] font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] transition-all";

const MOBILE_CTA_CLASS =
  "h-10 px-5 rounded-full bg-[#c81e32] text-white text-[12.5px] font-bold inline-flex items-center justify-center gap-1.5 shadow-[0_6px_18px_rgba(200,30,50,0.26)] cursor-pointer shrink-0";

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
          ? "bg-[#fff5f6] dark:bg-[var(--accent-soft)] border-[#c81e32]/40 dark:border-[var(--accent-border)]"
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
  const keptPct = Math.max(8, Math.min(100, (flow.trimEnd / sourceLen) * 100));
  const coverPct = Math.max(2, Math.min(98, (flow.coverTime / sourceLen) * 100));

  return (
    <m.div
      key="mobile-progressive"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: RV_EASE }}
      className="space-y-3.5"
    >
      <div className="flex items-center justify-between gap-2 px-0.5">
        <div className="min-w-0">
          <span className="block text-[9.5px] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
            Step {String(flow.activeStep).padStart(2, "0")} of 04
          </span>
          <h1 className="text-[17px] font-bold text-[var(--text-primary)] truncate">
            {flow.title.trim() || flow.video.name}
          </h1>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            aria-label="Replace video"
            className="h-8 px-3 rounded-full bg-white dark:bg-[var(--bg-elevated)] border border-[var(--border-strong)] text-[11px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1"
          >
            <RefreshGlyph size={12} />
            <span>Replace</span>
          </button>
          <button
            type="button"
            onClick={flow.resetUpload}
            aria-label="Discard video"
            className="w-8 h-8 rounded-full bg-white dark:bg-[var(--bg-elevated)] border border-[var(--border-strong)] text-[var(--text-secondary)] grid place-items-center"
          >
            <Icon name="close" size={14} />
          </button>
        </div>
      </div>

      <nav aria-label="Upload step progress" className="grid grid-cols-4 gap-2">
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
              className={`pt-2 border-t-2 flex flex-col items-start gap-1 text-left ${
                done
                  ? "border-[#10b981] cursor-pointer"
                  : active
                    ? "border-[#c81e32] cursor-pointer"
                    : unlocked
                      ? "border-[var(--border-strong)] cursor-pointer"
                      : "border-[var(--border-subtle)] opacity-60 cursor-not-allowed"
              }`}
            >
              <div className="w-full flex items-center justify-between gap-1">
                <span
                  className={`text-[9px] font-bold uppercase tracking-wider ${
                    done
                      ? "text-[#0d7a3e] dark:text-[#34d399]"
                      : active
                        ? "text-[var(--accent)]"
                        : "text-[var(--text-tertiary)]"
                  }`}
                >
                  0{idx + 1}
                </span>
                <button
                  type="button"
                  disabled={!unlocked}
                  aria-label={`Edit ${item.label}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (unlocked) flow.selectStep(item.step);
                  }}
                  className={`w-5 h-5 rounded-full grid place-items-center shrink-0 transition ${
                    active
                      ? "bg-[#fff1f2] dark:bg-[var(--accent-soft)] text-[var(--accent)] border border-[#c81e32]/30 dark:border-[var(--accent-border)]"
                      : unlocked
                        ? "bg-white dark:bg-white/10 text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                        : "text-[var(--text-tertiary)]/60"
                  }`}
                >
                  <svg
                    width="10"
                    height="10"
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
              <span className="text-[10.5px] font-bold text-[var(--text-primary)] truncate w-full">
                {item.label.split(" ")[0]}
              </span>
            </div>
          );
        })}
      </nav>

      <div className="bg-white dark:bg-[var(--bg-elevated)] rounded-[4px] border border-[var(--border-subtle)] p-3 space-y-3">
        <div className="relative h-[196px] flex items-center justify-center rounded-[4px] overflow-hidden bg-[#14151c]">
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
                ? "h-[184px] w-auto aspect-[9/16] mx-auto"
                : "h-[184px] w-full max-w-[328px] aspect-video mx-auto"
            }`}
          />
          <div className="absolute top-2 left-2 right-2 flex items-center justify-between gap-2">
            <span className="px-2 py-0.5 rounded-full bg-black/65 text-[9.5px] font-bold uppercase text-white">
              {activeFormatMeta.aspectLabel} · {formatFileSize(flow.video.sizeBytes)}
            </span>
            <button
              type="button"
              onClick={() => flow.setMutedPreview((m) => !m)}
              aria-label={flow.mutedPreview ? "Unmute" : "Mute"}
              className="w-7 h-7 rounded-full bg-black/65 text-white grid place-items-center"
            >
              <Icon name={flow.mutedPreview ? "mute" : "volume"} size={13} />
            </button>
          </div>
        </div>

        <div className="space-y-1">
          <div className="relative h-1.5 rounded-full bg-[#e2e8f0] dark:bg-white/10">
            <div className="h-full rounded-full bg-[#c81e32]" style={{ width: `${keptPct}%` }} />
            <span
              aria-hidden="true"
              className="absolute -top-0.5 w-[2px] h-2.5 bg-[#111116] dark:bg-white -translate-x-1/2"
              style={{ left: `${coverPct}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[10px] font-medium text-[var(--text-tertiary)] tabular">
            <span>Clip · {formatDuration(flow.trimEnd)}</span>
            <span>Cover · {formatDuration(flow.coverTime)}</span>
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {flow.activeStep === 1 && (
          <m.div
            key="m-step-1"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: RV_EASE }}
            className="bg-white dark:bg-[var(--bg-elevated)] rounded-[4px] border border-[var(--border-subtle)] p-4 space-y-4"
          >
            <div>
              <span className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
                Format &amp; Cut
              </span>
              <h2 className="text-[17px] font-bold text-[var(--text-primary)]">
                Frame your property film
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {UPLOAD_FORMATS.map((fmt) => {
                const active = flow.format === fmt.id;
                return (
                  <button
                    key={fmt.id}
                    type="button"
                    onClick={() => flow.setFormat(fmt.id)}
                    className={`relative p-3 rounded-[4px] border text-left transition ${
                      active
                        ? "bg-[#fff5f6] dark:bg-[var(--accent-soft)] border-[#c81e32] dark:border-[var(--accent)]"
                        : "bg-[#f8fafc] dark:bg-[var(--bg-glass-tile)] border-[var(--border-subtle)]"
                    }`}
                  >
                    {active && (
                      <span className="absolute top-2.5 right-2.5 w-4 h-4 rounded-full bg-[#c81e32] text-white grid place-items-center">
                        <Icon name="check" size={10} />
                      </span>
                    )}
                    <Icon
                      name={fmt.icon}
                      size={16}
                      className={active ? "text-[var(--accent)]" : "text-[var(--text-secondary)]"}
                    />
                    <strong className="block text-[12.5px] font-bold text-[var(--text-primary)] mt-1.5">
                      {fmt.label}
                    </strong>
                    <span className="block text-[10px] font-medium text-[var(--text-tertiary)]">
                      {fmt.aspectLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="space-y-3">
              <div className="space-y-1.5">
                <div className="flex justify-between text-[11.5px] font-bold">
                  <span className="inline-flex items-center gap-1 text-[var(--text-primary)]">
                    <span>Clip length</span>
                    <InfoTip text="Trim from the end of your uploaded clip." />
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#fff1f2] dark:bg-[var(--accent-soft)] text-[var(--accent)] tabular">
                    {formatDuration(flow.trimEnd)}
                  </span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={flow.maxTrim}
                  value={Math.min(flow.trimEnd, flow.maxTrim)}
                  onChange={(e) => flow.setTrimEnd(Number(e.target.value))}
                  style={{ background: "rgba(148,163,184,0.22)" }}
                  className="w-full h-1.5 rounded-full appearance-none accent-[#c81e32] dark:accent-[#ff7a85]"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-[11.5px] font-bold">
                  <span className="inline-flex items-center gap-1 text-[var(--text-primary)]">
                    <span>Cover frame</span>
                    <InfoTip text="First still shown in feeds." />
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#fff1f2] dark:bg-[var(--accent-soft)] text-[var(--accent)] tabular">
                    {formatDuration(flow.coverTime)}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={Math.max(1, flow.maxTrim)}
                  value={Math.min(flow.coverTime, flow.maxTrim)}
                  onChange={(e) => seekCoverFrame(Number(e.target.value))}
                  style={{ background: "rgba(148,163,184,0.22)" }}
                  className="w-full h-1.5 rounded-full appearance-none accent-[#c81e32] dark:accent-[#ff7a85]"
                />
              </div>
            </div>

            <div className="flex justify-end pt-1">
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
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: RV_EASE }}
            className="bg-white dark:bg-[var(--bg-elevated)] rounded-[4px] border border-[var(--border-subtle)] p-4 space-y-4"
          >
            <div>
              <span className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
                Title &amp; Story
              </span>
              <h2 className="text-[17px] font-bold text-[var(--text-primary)]">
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

            <div className="p-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] space-y-2.5">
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
                            selected ? "border-[#c81e32]" : "border-transparent"
                          }`}
                        >
                          <img
                            src={thumb.url}
                            alt={`Frame ${formatDuration(thumb.time)}`}
                            className="w-full h-full object-cover"
                          />
                          <span className="absolute bottom-0.5 left-0.5 px-1 rounded-[2px] bg-black/70 text-[8.5px] font-bold text-white tabular">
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
                    className="w-20 aspect-video rounded-[4px] object-cover border border-[#c81e32]"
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
              className="w-full p-3 rounded-[4px] bg-[#f8fafc] dark:bg-[var(--bg-glass-tile)] border border-[var(--border-strong)] focus:border-[#c81e32] focus:outline-none text-[12.5px] text-[var(--text-primary)] resize-none"
            />

            <div className="flex flex-wrap gap-1.5">
              {STUDIO_HASHTAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => flow.appendHashtag(tag)}
                  className="h-6 px-2.5 rounded-full rv-glass-pill text-[10.5px] font-medium text-[var(--text-secondary)]"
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
                            : "rv-glass-pill text-[var(--text-secondary)]"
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
                              : "rv-glass-pill border-l-0 text-[var(--text-tertiary)]"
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
                  <div className="flex items-center gap-1 p-1 pl-2.5 rounded-full bg-white dark:bg-[var(--bg-glass-tile)] border border-[#c81e32] w-full mt-1">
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

            <div className="flex items-center justify-between gap-2 pt-1">
              <button
                type="button"
                onClick={() => flow.selectStep(1)}
                className="h-10 px-4 rounded-full rv-glass-pill text-[12px] font-bold text-[var(--text-secondary)] inline-flex items-center gap-1 shrink-0"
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
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: RV_EASE }}
            className="bg-white dark:bg-[var(--bg-elevated)] rounded-[4px] border border-[var(--border-subtle)] p-4 space-y-4"
          >
            <div>
              <span className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
                Property &amp; Address
              </span>
              <h2 className="text-[17px] font-bold text-[var(--text-primary)]">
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

            <div className="p-3 rounded-[4px] bg-[#f4f1ea] dark:bg-white/[0.05] flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-full bg-[#c81e32] text-white grid place-items-center shrink-0">
                <Icon name="pin" size={13} />
              </span>
              <p className="text-[11.5px] font-bold text-[var(--text-primary)] leading-snug">
                {flow.completeAddress || "Enter property address above"}
              </p>
            </div>

            <MobileStepSwitch
              label="Show Verified Price Badge"
              tip="Pins RERA starting price pill on the film overlay."
              checked={flow.showPricePill}
              onToggle={() => flow.setShowPricePill((v) => !v)}
            />

            <div className="flex items-center justify-between gap-2 pt-1">
              <button
                type="button"
                onClick={() => flow.selectStep(2)}
                className="h-10 px-4 rounded-full rv-glass-pill text-[12px] font-bold text-[var(--text-secondary)] inline-flex items-center gap-1 shrink-0"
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
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: RV_EASE }}
            className="bg-white dark:bg-[var(--bg-elevated)] rounded-[4px] border border-[var(--border-subtle)] p-4 space-y-4"
          >
            <div>
              <span className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
                Final Release
              </span>
              <h2 className="text-[17px] font-bold text-[var(--text-primary)]">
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
                    className={`relative w-full p-3 rounded-[4px] border text-left transition ${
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
              <div className="grid grid-cols-1 gap-2.5 p-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[#c81e32]/30">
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

            <div className="flex items-center justify-between gap-2 pt-1">
              <button
                type="button"
                onClick={() => flow.selectStep(3)}
                className="h-11 px-4 rounded-full rv-glass-pill text-[12px] font-bold text-[var(--text-secondary)] inline-flex items-center gap-1 shrink-0"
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
    </m.div>
  );
}
