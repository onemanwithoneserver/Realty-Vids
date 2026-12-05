import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { useViewport } from "../../lib/viewport";
import {
  DetailHeader,
  Icon,
  RV_EASE,
  ShaderUploadButton,
} from "../../components/common";

function DropzoneFilmIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2.75" y="4.75" width="18.5" height="14.5" rx="3" stroke="currentColor" strokeWidth="1.75" />
      <path d="M7.25 4.75V19.25M16.75 4.75V19.25" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2.75 9.5H7.25M2.75 14.5H7.25M16.75 9.5H21.25M16.75 14.5H21.25" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10.4 9.6L14.8 12L10.4 14.4V9.6Z" fill="currentColor" />
    </svg>
  );
}
import {
  ADDRESS_PRESETS,
  formatDuration,
  formatFileSize,
  RELEASE_MODES,
  STUDIO_HASHTAGS,
  UPLOAD_FORMATS,
  UPLOAD_STEPS,
  useVideoUploadFlow,
  type SavedListsProps,
} from "./data";
import { UploadFlightStage } from "./UploadFlightStage";

const MOBILE_INPUT_CLASS =
  "w-full h-10 px-3 rounded-[4px] bg-[var(--bg-glass-tile)] border border-[var(--border-strong)] focus:border-[#c81e32] focus:shadow-[0_0_0_2px_rgba(200,30,50,0.14)] focus:outline-none text-[12.5px] font-semibold text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] transition-all";

const MOBILE_CTA_CLASS =
  "h-10 rounded-full bg-gradient-to-r from-[#8f0d1e] via-[#c81e32] to-[#e11d48] text-white text-[12.5px] font-bold inline-flex items-center justify-center gap-1.5 shadow-[0_8px_22px_rgba(200,30,50,0.28)]";

function MobilePresetSelect({
  value,
  onSelect,
}: {
  value: string;
  onSelect: (presetId: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("mousedown", onPointerDown);
    return () => window.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  const activePreset = ADDRESS_PRESETS.find((p) => p.id === value);

  return (
    <div ref={wrapRef} className="relative">
      <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-tertiary)] mb-1.5">
        Quick-Fill Residence (Optional)
      </span>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full h-10 px-3 rounded-[4px] rv-glass-tile flex items-center justify-between gap-2 text-left transition ${
          open ? "border-[var(--accent)]" : "border-[var(--border-strong)]"
        }`}
      >
        <span className="inline-flex items-center gap-2 min-w-0">
          <Icon name="building" size={14} className="text-[var(--accent)] shrink-0" />
          <span className="text-[12.5px] font-semibold text-[var(--text-primary)] truncate">
            {activePreset ? activePreset.label : "Custom Residence Address"}
          </span>
        </span>
        <Icon
          name="chevron"
          size={15}
          className={`text-[var(--text-tertiary)] shrink-0 transition-transform ${
            open ? "-rotate-90 text-[var(--accent)]" : "rotate-90"
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <m.div
            role="listbox"
            initial={{ opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.14, ease: RV_EASE }}
            className="absolute left-0 right-0 top-[calc(100%+5px)] z-30 p-1 rounded-[4px] bg-[var(--bg-glass-heavy)] backdrop-blur-2xl border border-[var(--border-strong)] shadow-[var(--shadow-xl)] max-h-[190px] overflow-y-auto space-y-0.5"
          >
            {ADDRESS_PRESETS.map((preset) => {
              const active = preset.id === value;
              return (
                <button
                  key={preset.id}
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => {
                    onSelect(preset.id);
                    setOpen(false);
                  }}
                  className={`w-full px-2.5 py-2 rounded-[4px] text-[12px] flex items-center justify-between gap-2 text-left ${
                    active
                      ? "bg-[var(--accent-soft)] text-[var(--accent)] font-bold"
                      : "text-[var(--text-primary)] font-medium"
                  }`}
                >
                  <span className="truncate">{preset.label}</span>
                  {active && <Icon name="check" size={13} className="shrink-0" />}
                </button>
              );
            })}
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MobileSwitch({
  label,
  hint,
  checked,
  onToggle,
}: {
  label: string;
  hint: string;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onToggle}
      className={`w-full px-3.5 py-3 rounded-[4px] border flex items-center justify-between gap-3 text-left transition ${
        checked
          ? "bg-gradient-to-r from-[#c81e32]/10 via-[#c81e32]/5 to-transparent border-[#c81e32]/40"
          : "rv-glass-tile border-[var(--border-subtle)]"
      }`}
    >
      <div className="min-w-0">
        <strong className="block text-[12.5px] font-bold text-[var(--text-primary)]">
          {label}
        </strong>
        <span className="block text-[11px] text-[var(--text-secondary)] truncate mt-0.5">
          {hint}
        </span>
      </div>
      <span
        className={`w-9 h-5 rounded-full p-0.5 transition-all shrink-0 flex items-center ${
          checked
            ? "bg-gradient-to-r from-[#8f0d1e] via-[#c81e32] to-[#e11d48] justify-end shadow-[0_3px_10px_rgba(200,30,50,0.3)]"
            : "bg-[var(--bg-chip-hover)] justify-start"
        }`}
      >
        <span className="w-4 h-4 rounded-full bg-white shadow-xs" />
      </span>
    </button>
  );
}

export function MobileSavedLists({ onBack }: SavedListsProps) {
  const { onShareFeedback } = useViewport();
  const flow = useVideoUploadFlow(onShareFeedback);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const previewVideoRef = useRef<HTMLVideoElement>(null);
  const [dragging, setDragging] = useState(false);
  const [addingChannel, setAddingChannel] = useState(false);
  const [newChannelName, setNewChannelName] = useState("");

  const isVertical = flow.format === "short";
  const activeFormatMeta =
    UPLOAD_FORMATS.find((f) => f.id === flow.format) ?? UPLOAD_FORMATS[0];
  const activeReleaseMeta =
    RELEASE_MODES.find((r) => r.id === flow.releaseMode) ?? RELEASE_MODES[0];

  const seekCoverFrame = (sec: number) => {
    flow.setCoverTime(sec);
    const vid = previewVideoRef.current;
    if (vid && Number.isFinite(sec)) {
      try {
        vid.currentTime = sec;
        window.setTimeout(() => flow.updateCapturedPoster(vid), 180);
      } catch {}
    }
  };

  const submitNewChannel = () => {
    if (flow.addCustomChannel(newChannelName)) {
      setNewChannelName("");
      setAddingChannel(false);
    }
  };

  return (
    <section className="rv-page-mobile !pb-[calc(var(--mobile-tabbar-h)+24px)]">
      <DetailHeader label="Upload Video" onBack={onBack} />

      <input
        ref={fileInputRef}
        type="file"
        accept="video/*"
        className="hidden"
        onChange={(e) => {
          flow.handleVideoPick(e.target.files?.[0]);
          e.target.value = "";
        }}
      />

      <AnimatePresence mode="wait">
        {!flow.video ? (
          <m.div
            key="mobile-dropzone"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: RV_EASE }}
            className="space-y-4 pt-2"
          >
            <div className="text-center space-y-1.5 px-2">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
                Realty Vids Atelier
              </span>
              <h1 className="text-[26px] font-extrabold tracking-[-0.025em] text-[var(--text-primary)] leading-tight">
                Upload a Property Film
              </h1>
              <p className="text-[12.5px] text-[var(--text-secondary)]">
                Drop or select your video. Publishing steps reveal one by one.
              </p>
            </div>

            <div
              role="button"
              tabIndex={0}
              aria-label="Drop or select a video file"
              onClick={() => fileInputRef.current?.click()}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragging(false);
                flow.handleVideoPick(e.dataTransfer.files?.[0]);
              }}
              className={`relative overflow-hidden rounded-[4px] ios-card min-h-[310px] p-6 flex flex-col items-center justify-center text-center transition ${
                dragging ? "border-[#c81e32] shadow-[0_0_0_3px_rgba(200,30,50,0.16)]" : ""
              }`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-[var(--border-strong)] rounded-tl-[2px]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-[var(--border-strong)] rounded-tr-[2px]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-[var(--border-strong)] rounded-bl-[2px]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-[var(--border-strong)] rounded-br-[2px]"
              />

              <div className="w-15 h-15 rounded-full grid place-items-center mb-4 border rv-glass-tile border-[var(--border-strong)] text-[#c81e32]">
                <DropzoneFilmIcon size={24} />
              </div>

              <h2 className="text-[17px] font-extrabold text-[var(--text-primary)]">
                Drag &amp; drop or browse video
              </h2>
              <p className="text-[12px] text-[var(--text-secondary)] mt-1">
                MP4, MOV or WebM · Short 9:16 or Long 16:9
              </p>

              <div className="mt-5">
                <ShaderUploadButton asSpan size="md" label="Upload Video File" />
              </div>

              {flow.fileError && (
                <p
                  role="alert"
                  className="mt-3 px-3 py-1 rounded-[4px] bg-[var(--accent-soft)] text-[11.5px] font-semibold text-[var(--accent)]"
                >
                  {flow.fileError}
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2">
              {UPLOAD_STEPS.map((item) => (
                <div
                  key={item.code}
                  className="px-3 py-2.5 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-glass-tile)]/50 flex items-center gap-2 opacity-75"
                >
                  <span className="text-[10px] font-extrabold text-[var(--text-tertiary)] tabular">
                    {item.code}
                  </span>
                  <span className="text-[11.5px] font-semibold text-[var(--text-secondary)] truncate">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </m.div>
        ) : flow.publishState === "uploading" || flow.publishState === "blast" ? (
          <div key="mobile-flight-wrap" className="pt-4">
            <UploadFlightStage
              phase={flow.publishState}
              progress={flow.uploadProgress}
              fileName={flow.video.name}
              fileSize={flow.video.sizeBytes}
              title={flow.title.trim()}
              onBrowseHome={onBack}
              compact
            />
          </div>
        ) : flow.publishState === "done" ? (
          <m.div
            key="mobile-done"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.26, ease: RV_EASE }}
            className="ios-card p-5 rounded-[4px] text-center space-y-4 mt-2"
          >
            <div className="w-12 h-12 rounded-full bg-[var(--emerald-soft)] text-[var(--emerald)] grid place-items-center mx-auto">
              <Icon name="check" size={22} />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--emerald)]">
                {activeReleaseMeta.label} · {flow.topic}
              </span>
              <h2 className="text-[20px] font-extrabold text-[var(--text-primary)] mt-0.5">
                {flow.title.trim() || flow.video.name}
              </h2>
              <p className="text-[12px] text-[var(--text-secondary)] mt-1">
                {flow.completeAddress}
              </p>
            </div>

            <div className="rounded-[4px] overflow-hidden bg-[#090a0f] border border-[var(--border-strong)]">
              <video
                src={flow.video.url}
                autoPlay
                loop
                muted
                playsInline
                className={`w-full object-cover ${
                  isVertical ? "aspect-[9/16] max-h-[260px]" : "aspect-video"
                }`}
              />
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <ShaderUploadButton
                size="md"
                fullWidth
                label="View on Home"
                onClick={onBack}
                icon={<Icon name="home" size={14} />}
              />
              <button
                type="button"
                onClick={flow.resetUpload}
                className="h-10 rounded-full rv-glass-pill text-[var(--text-primary)] text-[12px] font-bold"
              >
                Upload Another
              </button>
            </div>
          </m.div>
        ) : (
          <m.div
            key="mobile-progressive"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, ease: RV_EASE }}
            className="space-y-3.5"
          >
            {/* Mobile Step Header + Live Preview */}
            <div className="ios-card p-3 rounded-[4px] space-y-2.5">
              <nav aria-label="Upload step progress" className="px-1 pt-1 pb-0.5">
                <ol className="flex items-start justify-between">
                  {UPLOAD_STEPS.map((item, idx) => {
                    const unlocked = item.step <= flow.unlockedStep;
                    const active = item.step === flow.activeStep;
                    const done = item.step < flow.unlockedStep && !active;
                    const connectorCompleted = item.step < flow.unlockedStep;
                    return (
                      <li
                        key={item.code}
                        className={`flex items-start ${
                          idx < UPLOAD_STEPS.length - 1 ? "flex-1" : "shrink-0"
                        }`}
                      >
                        <button
                          type="button"
                          disabled={!unlocked}
                          onClick={() => flow.selectStep(item.step)}
                          className="flex flex-col items-center gap-1 shrink-0 bg-transparent border-0 p-0"
                        >
                          <span
                            className={`w-8 h-8 rounded-full text-[11px] font-extrabold grid place-items-center tabular transition-all ${
                              done
                                ? "bg-[#10b981] text-white shadow-[0_4px_12px_rgba(16,185,129,0.34)] ring-2 ring-[#10b981]/20"
                                : active
                                  ? "bg-[#c81e32] text-white shadow-[0_4px_14px_rgba(200,30,50,0.36)] ring-3 ring-[#c81e32]/20"
                                  : "bg-[#e2e8f0] dark:bg-white/10 text-[#64748b] dark:text-[#94a3b8] border border-[#cbd5e1] dark:border-white/15"
                            }`}
                          >
                            {done ? <Icon name="check" size={14} /> : item.code}
                          </span>
                          <span
                            className={`text-[9.5px] font-bold leading-none ${
                              done
                                ? "text-[#0d7a3e] dark:text-[#34d399]"
                                : active
                                  ? "text-[#c81e32] dark:text-[#ff7a85]"
                                  : "text-[var(--text-tertiary)]"
                            }`}
                          >
                            {item.label.split(" ")[0]}
                          </span>
                        </button>

                        {idx < UPLOAD_STEPS.length - 1 && (
                          <div
                            aria-hidden="true"
                            className="flex-1 h-[2px] mt-4 mx-1.5 rounded-full bg-[#e2e8f0] dark:bg-white/10 overflow-hidden"
                          >
                            <div
                              className={`h-full rounded-full transition-all duration-300 ${
                                connectorCompleted
                                  ? "w-full bg-[#10b981]"
                                  : active
                                    ? "w-1/2 bg-[#c81e32]/55"
                                    : "w-0"
                              }`}
                            />
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </nav>

              <div className="relative rounded-[4px] overflow-hidden bg-[#08090d]">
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
                  className={`w-full object-cover ${
                    isVertical ? "aspect-[9/16] max-h-[260px]" : "aspect-video"
                  }`}
                />
                <div className="absolute top-2 left-2 right-2 flex items-center justify-between gap-2">
                  <span className="px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-[9.5px] font-bold uppercase text-white">
                    {activeFormatMeta.aspectLabel} · {formatFileSize(flow.video.sizeBytes)}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => flow.setMutedPreview((m) => !m)}
                      aria-label={flow.mutedPreview ? "Unmute" : "Mute"}
                      className="w-7 h-7 rounded-full bg-black/60 text-white grid place-items-center"
                    >
                      <Icon name={flow.mutedPreview ? "mute" : "volume"} size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={flow.resetUpload}
                      aria-label="Remove video"
                      className="w-7 h-7 rounded-full bg-black/60 text-white grid place-items-center"
                    >
                      <Icon name="close" size={13} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {flow.activeStep === 1 && (
                <m.div
                  key="m-step-1"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: RV_EASE }}
                  className="ios-card p-4 rounded-[4px] space-y-3.5"
                >
                  <div>
                    <span className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
                      Step 01 · Format &amp; Cut
                    </span>
                    <h2 className="text-[16px] font-extrabold text-[var(--text-primary)]">
                      Frame your film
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
                          className={`p-3 rounded-[4px] border text-left transition ${
                            active
                              ? "bg-gradient-to-br from-[#c81e32]/14 via-[#c81e32]/6 to-transparent border-[#c81e32] shadow-[0_6px_18px_rgba(200,30,50,0.14)]"
                              : "rv-glass-tile border-[var(--border-subtle)]"
                          }`}
                        >
                          <Icon
                            name={fmt.icon}
                            size={16}
                            className={
                              active ? "text-[#c81e32] dark:text-[#ff7a85]" : "text-[var(--text-secondary)]"
                            }
                          />
                          <strong className="block text-[12.5px] font-bold text-[var(--text-primary)] mt-1.5">
                            {fmt.label}
                          </strong>
                          <span className="block text-[10px] text-[var(--text-tertiary)]">
                            {fmt.aspectLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="space-y-2.5">
                    <div className="p-3 rounded-[4px] rv-glass-tile border border-[var(--border-strong)] space-y-1.5">
                      <div className="flex justify-between text-[11px] font-bold">
                        <span className="text-[var(--text-secondary)]">Clip Length</span>
                        <span className="px-2 py-0.5 rounded-full bg-[#c81e32]/12 border border-[#c81e32]/25 text-[#c81e32] dark:text-[#ff7a85] tabular">
                          {formatDuration(flow.trimEnd)}
                        </span>
                      </div>
                      <input
                        type="range"
                        min={5}
                        max={flow.maxTrim}
                        value={Math.min(flow.trimEnd, flow.maxTrim)}
                        onChange={(e) => flow.setTrimEnd(Number(e.target.value))}
                        style={{
                          background: `linear-gradient(90deg, #c81e32 ${Math.round(
                            ((Math.min(flow.trimEnd, flow.maxTrim) - 5) /
                              Math.max(1, flow.maxTrim - 5)) *
                              100,
                          )}%, rgba(148,163,184,0.22) 0%)`,
                        }}
                        className="w-full h-1.5 rounded-full appearance-none accent-[#c81e32]"
                      />
                    </div>

                    <div className="p-3 rounded-[4px] rv-glass-tile border border-[var(--border-strong)] space-y-1.5">
                      <div className="flex justify-between text-[11px] font-bold">
                        <span className="text-[var(--text-secondary)]">Cover Frame</span>
                        <span className="px-2 py-0.5 rounded-full bg-[#c81e32]/12 border border-[#c81e32]/25 text-[#c81e32] dark:text-[#ff7a85] tabular">
                          {formatDuration(flow.coverTime)}
                        </span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={Math.max(1, flow.maxTrim)}
                        value={Math.min(flow.coverTime, flow.maxTrim)}
                        onChange={(e) => seekCoverFrame(Number(e.target.value))}
                        style={{
                          background: `linear-gradient(90deg, #c81e32 ${Math.round(
                            (Math.min(flow.coverTime, flow.maxTrim) / Math.max(1, flow.maxTrim)) *
                              100,
                          )}%, rgba(148,163,184,0.22) 0%)`,
                        }}
                        className="w-full h-1.5 rounded-full appearance-none accent-[#c81e32]"
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => flow.advanceToStep(2)}
                    className={`w-full ${MOBILE_CTA_CLASS}`}
                  >
                    <span>Continue to Title &amp; Story</span>
                    <Icon name="arrow" size={14} />
                  </button>
                </m.div>
              )}

              {flow.activeStep === 2 && (
                <m.div
                  key="m-step-2"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: RV_EASE }}
                  className="ios-card p-4 rounded-[4px] space-y-3.5"
                >
                  <div>
                    <span className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
                      Step 02 · Title &amp; Story
                    </span>
                    <h2 className="text-[16px] font-extrabold text-[var(--text-primary)]">
                      Add title &amp; channel
                    </h2>
                  </div>

                  <input
                    type="text"
                    value={flow.title}
                    onChange={(e) => flow.setTitle(e.target.value)}
                    placeholder="Film title…"
                    className={`${MOBILE_INPUT_CLASS} text-[13px]`}
                  />

                  <textarea
                    rows={3}
                    maxLength={280}
                    value={flow.caption}
                    onChange={(e) => flow.setCaption(e.target.value)}
                    placeholder="Highlight architectural details or views…"
                    className="w-full p-3 rounded-[4px] bg-[var(--bg-glass-tile)] border border-[var(--border-strong)] focus:border-[#c81e32] focus:shadow-[0_0_0_2px_rgba(200,30,50,0.14)] focus:outline-none text-[12.5px] text-[var(--text-primary)] resize-none transition-all"
                  />

                  <div className="flex flex-wrap gap-1.5">
                    {STUDIO_HASHTAGS.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => flow.appendHashtag(tag)}
                        className="h-6 px-2.5 rounded-full rv-glass-pill text-[10.5px] font-semibold text-[var(--text-secondary)]"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-2">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-tertiary)]">
                      Editorial Channel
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
                                  ? "bg-gradient-to-r from-[#8f0d1e] via-[#c81e32] to-[#e11d48] text-white"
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
                                    ? "bg-[#e11d48] text-white/85"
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
                          className="h-8 px-3 rounded-full border border-dashed border-[var(--accent-border)] text-[11px] font-bold text-[var(--accent)] inline-flex items-center gap-1"
                        >
                          <Icon name="plus" size={12} />
                          <span>Create Channel</span>
                        </button>
                      ) : (
                        <div className="flex items-center gap-1 p-1 pl-2.5 rounded-full rv-glass-tile border border-[var(--accent)] w-full mt-1">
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
                            placeholder="New channel name…"
                            className="flex-1 min-w-0 bg-transparent border-0 focus:outline-none text-[12px] font-semibold text-[var(--text-primary)]"
                          />
                          <button
                            type="button"
                            onClick={submitNewChannel}
                            disabled={!newChannelName.trim()}
                            className="h-6 px-2.5 rounded-full rv-accent-fill text-white text-[11px] font-bold disabled:opacity-45"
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

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => flow.selectStep(1)}
                      className="h-10 px-3.5 rounded-full rv-glass-pill text-[12px] font-bold text-[var(--text-secondary)] inline-flex items-center gap-1 shrink-0"
                    >
                      <Icon name="back" size={12} />
                      <span>Back</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => flow.advanceToStep(3)}
                      className={`flex-1 ${MOBILE_CTA_CLASS}`}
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
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: RV_EASE }}
                  className="ios-card p-4 rounded-[4px] space-y-3.5"
                >
                  <div>
                    <span className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
                      Step 03 · Property &amp; Address
                    </span>
                    <h2 className="text-[16px] font-extrabold text-[var(--text-primary)]">
                      Connect this film to a listing
                    </h2>
                  </div>

                  <MobilePresetSelect
                    value={flow.selectedPresetId}
                    onSelect={flow.applyAddressPreset}
                  />

                  <div className="space-y-2.5">
                    <input
                      type="text"
                      value={flow.address.building}
                      onChange={(e) => flow.updateAddressField("building", e.target.value)}
                      placeholder="Property / Building name"
                      className={MOBILE_INPUT_CLASS}
                    />
                    <input
                      type="text"
                      value={flow.address.street}
                      onChange={(e) => flow.updateAddressField("street", e.target.value)}
                      placeholder="Street address & landmark"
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

                  <div className="p-3 rounded-[4px] border border-[#c81e32]/30 bg-gradient-to-r from-[#c81e32]/10 via-[#c81e32]/5 to-transparent flex items-start gap-2.5">
                    <Icon name="pin" size={15} className="text-[#c81e32] shrink-0 mt-0.5" />
                    <p className="text-[11.5px] font-bold text-[var(--text-primary)] leading-snug">
                      {flow.completeAddress || "Enter property address above"}
                    </p>
                  </div>

                  <MobileSwitch
                    label="Display Verified Price Badge"
                    hint="Pin starting price cleanly on the film"
                    checked={flow.showPricePill}
                    onToggle={() => flow.setShowPricePill((v) => !v)}
                  />

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => flow.selectStep(2)}
                      className="h-10 px-3.5 rounded-full rv-glass-pill text-[12px] font-bold text-[var(--text-secondary)] inline-flex items-center gap-1 shrink-0"
                    >
                      <Icon name="back" size={12} />
                      <span>Back</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => flow.advanceToStep(4)}
                      className={`flex-1 ${MOBILE_CTA_CLASS}`}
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
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: RV_EASE }}
                  className="ios-card p-4 rounded-[4px] space-y-3.5"
                >
                  <div>
                    <span className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
                      Step 04 · Final Release
                    </span>
                    <h2 className="text-[16px] font-extrabold text-[var(--text-primary)]">
                      Audience &amp; premiere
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
                              ? "bg-gradient-to-br from-[#c81e32]/14 via-[#c81e32]/6 to-transparent border-[#c81e32]"
                              : "rv-glass-tile border-[var(--border-subtle)]"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <strong className="text-[12.5px] font-bold text-[var(--text-primary)]">
                              {mode.label}
                            </strong>
                            <span
                              className={`text-[9.5px] font-bold uppercase ${
                                active ? "text-[#c81e32] dark:text-[#ff7a85]" : "text-[var(--text-tertiary)]"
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
                    <div className="grid grid-cols-2 gap-2 p-2.5 rounded-[4px] rv-glass-tile border border-[var(--accent-border)]">
                      <input
                        type="date"
                        value={flow.scheduleDate}
                        onChange={(e) => flow.setScheduleDate(e.target.value)}
                        className="h-9 px-2 rounded-[4px] bg-[var(--bg-page)] border border-[var(--border-strong)] text-[11.5px] font-semibold text-[var(--text-primary)]"
                      />
                      <input
                        type="time"
                        value={flow.scheduleTime}
                        onChange={(e) => flow.setScheduleTime(e.target.value)}
                        className="h-9 px-2 rounded-[4px] bg-[var(--bg-page)] border border-[var(--border-strong)] text-[11.5px] font-semibold text-[var(--text-primary)]"
                      />
                    </div>
                  )}

                  <div className="space-y-2">
                    <MobileSwitch
                      label="Allow Direct Buyer Enquiries"
                      hint="Show enquiry button on film"
                      checked={flow.allowEnquiries}
                      onToggle={() => flow.setAllowEnquiries((v) => !v)}
                    />
                    <MobileSwitch
                      label="Feature in City Discovery"
                      hint={`Eligible for ${flow.shortAddress}`}
                      checked={flow.shareToCities}
                      onToggle={() => flow.setShareToCities((v) => !v)}
                    />
                    <MobileSwitch
                      label="4K HDR Adaptive Streaming"
                      hint="Lossless architectural color fidelity"
                      checked={flow.enableHdr}
                      onToggle={() => flow.setEnableHdr((v) => !v)}
                    />
                    <MobileSwitch
                      label="Hide Public View Counter"
                      hint="Keep counts private"
                      checked={flow.hideCounts}
                      onToggle={() => flow.setHideCounts((v) => !v)}
                    />
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => flow.selectStep(3)}
                      className="h-11 px-3.5 rounded-full rv-glass-pill text-[12px] font-bold text-[var(--text-secondary)] inline-flex items-center gap-1 shrink-0"
                    >
                      <Icon name="back" size={12} />
                      <span>Back</span>
                    </button>
                    <div className="flex-1 min-w-0">
                      <ShaderUploadButton
                        size="md"
                        fullWidth
                        label={
                          flow.releaseMode === "scheduled" ? "Schedule & Upload" : "Publish Film"
                        }
                        onClick={() => flow.publishVideo(previewVideoRef.current)}
                      />
                    </div>
                  </div>
                </m.div>
              )}
            </AnimatePresence>
          </m.div>
        )}
      </AnimatePresence>
    </section>
  );
}
