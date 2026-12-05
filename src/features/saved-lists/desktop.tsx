import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { useViewport } from "../../lib/viewport";
import {
  Icon,
  RV_EASE,
  ShaderUploadButton,
} from "../../components/common";

function DropzoneFilmIcon({ size = 30 }: { size?: number }) {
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

const ATELIER_INPUT_CLASS =
  "w-full h-11 px-4 rounded-[4px] bg-[var(--bg-glass-tile)] border border-[var(--border-strong)] focus:border-[#c81e32] focus:shadow-[0_0_0_3px_rgba(200,30,50,0.14)] focus:outline-none text-[13px] font-semibold text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] transition-all";

const ATELIER_PRIMARY_CTA_CLASS =
  "h-11 px-6 rounded-full bg-gradient-to-r from-[#8f0d1e] via-[#c81e32] to-[#e11d48] text-white text-[13px] font-bold inline-flex items-center gap-2 cursor-pointer rv-pressable shadow-[0_10px_26px_rgba(200,30,50,0.3)] hover:shadow-[0_12px_32px_rgba(200,30,50,0.42)] transition-all";

function AtelierPresetSelect({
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
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const activePreset = ADDRESS_PRESETS.find((p) => p.id === value);

  return (
    <div ref={wrapRef} className="relative">
      <span className="block text-[10.5px] font-bold uppercase tracking-[0.14em] text-[var(--text-tertiary)] mb-2">
        Quick-Fill Verified Residence (Optional)
      </span>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full h-11 px-4 rounded-[4px] bg-[var(--bg-glass-tile)] flex items-center justify-between gap-2.5 text-left transition cursor-pointer ${
          open
            ? "border-[#c81e32] shadow-[0_0_0_3px_rgba(200,30,50,0.14)]"
            : "border border-[var(--border-strong)] hover:border-[#c81e32]/55"
        }`}
      >
        <span className="inline-flex items-center gap-2.5 min-w-0">
          <span className="w-6 h-6 rounded-[4px] bg-[#c81e32]/12 text-[#c81e32] grid place-items-center shrink-0">
            <Icon name="building" size={14} />
          </span>
          <span className="text-[13px] font-semibold text-[var(--text-primary)] truncate">
            {activePreset ? activePreset.label : "Custom Residence Address"}
          </span>
        </span>
        <Icon
          name="chevron"
          size={15}
          className={`text-[var(--text-tertiary)] shrink-0 transition-transform duration-200 ${
            open ? "-rotate-90 text-[var(--accent)]" : "rotate-90"
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <m.div
            role="listbox"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.16, ease: RV_EASE }}
            className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 p-1.5 rounded-[4px] bg-[var(--bg-glass-heavy)] backdrop-blur-2xl border border-[var(--border-strong)] shadow-[var(--shadow-xl)] max-h-[220px] overflow-y-auto space-y-0.5"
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
                  className={`w-full px-3 py-2 rounded-[4px] text-[12.5px] flex items-center justify-between gap-2 text-left transition cursor-pointer ${
                    active
                      ? "bg-[var(--accent-soft)] text-[var(--accent)] font-bold"
                      : "text-[var(--text-primary)] hover:bg-[var(--bg-chip-hover)] font-medium"
                  }`}
                >
                  <span className="truncate">{preset.label}</span>
                  {active && <Icon name="check" size={14} className="shrink-0" />}
                </button>
              );
            })}
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function AtelierSwitch({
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
      className={`w-full px-4 py-3.5 rounded-[4px] border flex items-center justify-between gap-4 text-left transition cursor-pointer ${
        checked
          ? "bg-gradient-to-r from-[#c81e32]/10 via-[#c81e32]/5 to-transparent border-[#c81e32]/40 shadow-[0_6px_18px_rgba(200,30,50,0.08)]"
          : "rv-glass-tile border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
      }`}
    >
      <div className="min-w-0">
        <strong className="block text-[13px] font-bold text-[var(--text-primary)]">{label}</strong>
        <span className="block text-[11.5px] text-[var(--text-secondary)] mt-0.5">{hint}</span>
      </div>
      <span
        className={`w-10 h-6 rounded-full p-0.5 transition-all shrink-0 flex items-center ${
          checked
            ? "bg-gradient-to-r from-[#8f0d1e] via-[#c81e32] to-[#e11d48] justify-end shadow-[0_3px_12px_rgba(200,30,50,0.34)]"
            : "bg-[var(--bg-chip-hover)] justify-start"
        }`}
      >
        <span className="w-5 h-5 rounded-full bg-white shadow-sm" />
      </span>
    </button>
  );
}

export function DesktopSavedLists({ onBack }: SavedListsProps) {
  const { onShareFeedback } = useViewport();
  const flow = useVideoUploadFlow(onShareFeedback);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const previewVideoRef = useRef<HTMLVideoElement>(null);
  const [dragging, setDragging] = useState(false);
  const [paused, setPaused] = useState(false);
  const [addingChannel, setAddingChannel] = useState(false);
  const [newChannelName, setNewChannelName] = useState("");

  const isVertical = flow.format === "short";
  const activeFormatMeta =
    UPLOAD_FORMATS.find((f) => f.id === flow.format) ?? UPLOAD_FORMATS[0];
  const activeReleaseMeta =
    RELEASE_MODES.find((r) => r.id === flow.releaseMode) ?? RELEASE_MODES[0];

  const togglePreviewPlay = () => {
    const vid = previewVideoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setPaused(false);
    } else {
      vid.pause();
      setPaused(true);
    }
  };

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
    <section className="rv-page">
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
            key="dropzone-stage"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: RV_EASE }}
            className="max-w-[920px] mx-auto pt-4 lg:pt-8 pb-16 space-y-8"
          >
            <header className="text-center space-y-2.5 max-w-[580px] mx-auto">
              <span className="inline-flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.22em] text-[var(--accent)]">
                <span className="w-5 h-px bg-[var(--accent)]/60" />
                Realty Vids Atelier
                <span className="w-5 h-px bg-[var(--accent)]/60" />
              </span>
              <h1 className="text-[34px] lg:text-[42px] font-extrabold tracking-[-0.03em] text-[var(--text-primary)] leading-[1.08]">
                Upload a Property Film
              </h1>
              <p className="text-[14px] text-[var(--text-secondary)] leading-relaxed">
                Drop a vertical reel or widescreen architectural walkthrough. Details, full property
                address, and release controls unfold step by step.
              </p>
            </header>

            <div
              role="button"
              tabIndex={0}
              aria-label="Drag and drop a video file or click to select from your device"
              onClick={() => fileInputRef.current?.click()}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
              onDragEnter={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={(e) => {
                e.preventDefault();
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                  setDragging(false);
                }
              }}
              onDrop={(e) => {
                e.preventDefault();
                setDragging(false);
                flow.handleVideoPick(e.dataTransfer.files?.[0]);
              }}
              className={`group relative overflow-hidden rounded-[4px] ios-card min-h-[420px] p-8 lg:p-12 flex flex-col items-center justify-center text-center transition-all duration-300 cursor-pointer ${
                dragging
                  ? "border-[#c81e32] shadow-[0_0_0_4px_rgba(200,30,50,0.16),var(--shadow-xl)] scale-[1.005]"
                  : "border-[var(--border-strong)] hover:border-[var(--accent-border)] hover:shadow-[var(--shadow-xl)]"
              }`}
            >
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 transition-opacity duration-500 bg-[radial-gradient(circle_at_50%_0%,rgba(200,30,50,0.16),transparent_62%)] ${
                  dragging ? "opacity-100" : "opacity-45 group-hover:opacity-80"
                }`}
              />

              <span
                aria-hidden="true"
                className={`pointer-events-none absolute top-4 left-4 w-5 h-5 border-t-2 border-l-2 rounded-tl-[2px] transition-colors ${
                  dragging
                    ? "border-[#c81e32]"
                    : "border-[var(--border-strong)] group-hover:border-[#c81e32]"
                }`}
              />
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute top-4 right-4 w-5 h-5 border-t-2 border-r-2 rounded-tr-[2px] transition-colors ${
                  dragging
                    ? "border-[#c81e32]"
                    : "border-[var(--border-strong)] group-hover:border-[#c81e32]"
                }`}
              />
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute bottom-4 left-4 w-5 h-5 border-b-2 border-l-2 rounded-bl-[2px] transition-colors ${
                  dragging
                    ? "border-[#c81e32]"
                    : "border-[var(--border-strong)] group-hover:border-[#c81e32]"
                }`}
              />
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute bottom-4 right-4 w-5 h-5 border-b-2 border-r-2 rounded-br-[2px] transition-colors ${
                  dragging
                    ? "border-[#c81e32]"
                    : "border-[var(--border-strong)] group-hover:border-[#c81e32]"
                }`}
              />

              <div className="relative z-10 flex flex-col items-center max-w-[460px]">
                <m.div
                  animate={dragging ? { y: -6, scale: 1.06 } : { y: 0, scale: 1 }}
                  transition={{ duration: 0.22, ease: RV_EASE }}
                  className={`w-20 h-20 rounded-full grid place-items-center mb-6 border transition-all duration-300 ${
                    dragging
                      ? "bg-gradient-to-br from-[#ff2e4c] via-[#c81e32] to-[#8f0d1e] text-white border-transparent shadow-[0_12px_32px_rgba(200,30,50,0.42)]"
                      : "rv-glass-tile border-[var(--border-strong)] text-[#c81e32] group-hover:border-[var(--accent-border)] shadow-[var(--shadow-md)]"
                  }`}
                >
                  <DropzoneFilmIcon size={30} />
                </m.div>

                <h2 className="text-[22px] font-extrabold tracking-[-0.02em] text-[var(--text-primary)]">
                  {dragging ? "Release to upload your film" : "Drag & drop your video here"}
                </h2>
                <p className="text-[13.5px] text-[var(--text-secondary)] mt-2 leading-relaxed">
                  Your video stays private until you complete the guided steps and publish.
                </p>

                <div className="mt-7">
                  <ShaderUploadButton asSpan label="Upload Video File" />
                </div>

                {flow.fileError && (
                  <p
                    role="alert"
                    className="mt-4 px-3.5 py-1.5 rounded-[4px] bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[12px] font-semibold text-[var(--accent)]"
                  >
                    {flow.fileError}
                  </p>
                )}

                <div className="mt-8 pt-6 border-t border-[var(--border-subtle)] w-full flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] font-semibold tracking-[0.06em] uppercase text-[var(--text-tertiary)]">
                  <span>MP4 · MOV · WebM</span>
                  <span aria-hidden="true">·</span>
                  <span>9:16 Short &amp; 16:9 Cinema</span>
                  <span aria-hidden="true">·</span>
                  <span>Up to 4K HDR</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-3 pt-1">
              {UPLOAD_STEPS.map((item) => (
                <div
                  key={item.code}
                  className="px-4 py-3 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-glass-tile)]/50 flex items-center gap-2.5 opacity-75"
                >
                  <span className="text-[10.5px] font-extrabold tracking-[0.14em] text-[var(--text-tertiary)] tabular">
                    {item.code}
                  </span>
                  <span className="text-[12px] font-semibold text-[var(--text-secondary)] truncate">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </m.div>
        ) : flow.publishState === "uploading" || flow.publishState === "blast" ? (
          <div key="flight-stage-wrap" className="max-w-[840px] mx-auto pt-10 pb-16">
            <UploadFlightStage
              phase={flow.publishState}
              progress={flow.uploadProgress}
              fileName={flow.video.name}
              fileSize={flow.video.sizeBytes}
              title={flow.title.trim()}
              onBrowseHome={onBack}
            />
          </div>
        ) : flow.publishState === "done" ? (
          <m.div
            key="published-stage"
            initial={{ opacity: 0, y: 14, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: RV_EASE }}
            className="max-w-[800px] mx-auto pt-8 pb-16"
          >
            <div className="ios-card p-8 lg:p-10 rounded-[4px] text-center space-y-6">
              <div className="w-14 h-14 rounded-full bg-[var(--emerald-soft)] text-[var(--emerald)] grid place-items-center mx-auto border border-[var(--emerald)]/25">
                <Icon name="check" size={26} />
              </div>

              <div className="space-y-1.5">
                <span className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[var(--emerald)]">
                  {activeReleaseMeta.label} · {flow.topic}
                </span>
                <h1 className="text-[28px] font-extrabold tracking-[-0.025em] text-[var(--text-primary)]">
                  {flow.title.trim() || flow.video.name}
                </h1>
                <p className="text-[13px] text-[var(--text-secondary)] max-w-[540px] mx-auto">
                  {flow.completeAddress}
                </p>
              </div>

              <div className="mx-auto max-w-[440px] rounded-[4px] overflow-hidden bg-[#090a0f] border border-[var(--border-strong)] shadow-[var(--shadow-lg)]">
                <video
                  src={flow.video.url}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className={`w-full object-cover ${
                    isVertical ? "aspect-[9/16] max-h-[360px]" : "aspect-video"
                  }`}
                />
              </div>

              <div className="flex items-center justify-center gap-3 pt-2">
                <ShaderUploadButton
                  label="View on Home Screen"
                  onClick={onBack}
                  size="md"
                  icon={<Icon name="home" size={16} />}
                />
                <button
                  type="button"
                  onClick={flow.resetUpload}
                  className="h-10 px-5 rounded-full rv-glass-pill text-[var(--text-primary)] text-[12.5px] font-bold inline-flex items-center gap-1.5 cursor-pointer rv-pressable"
                >
                  <Icon name="plus" size={15} />
                  <span>Upload Another</span>
                </button>
              </div>
            </div>
          </m.div>
        ) : (
          <m.div
            key="progressive-studio"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: RV_EASE }}
            className="max-w-[1160px] mx-auto pt-2 pb-16 space-y-6"
          >
            {/* Top Step Header */}
            <header className="ios-card px-6 py-5 rounded-[4px] space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="min-w-0">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
                    Realty Vids Atelier · Step {String(flow.activeStep).padStart(2, "0")} of 04
                  </span>
                  <h1 className="text-[21px] font-extrabold tracking-[-0.02em] text-[var(--text-primary)] truncate mt-0.5">
                    {flow.title.trim() || flow.video.name}
                  </h1>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="h-9 px-4 rounded-full rv-glass-pill text-[12px] font-bold text-[var(--text-primary)] hover:border-[var(--accent-border)] cursor-pointer transition"
                  >
                    Replace Video
                  </button>
                  <button
                    type="button"
                    onClick={flow.resetUpload}
                    aria-label="Discard uploaded video"
                    title="Start over"
                    className="w-9 h-9 rounded-full rv-glass-pill text-[var(--text-secondary)] hover:text-[var(--accent)] grid place-items-center cursor-pointer transition"
                  >
                    <Icon name="close" size={16} />
                  </button>
                </div>
              </div>

              <nav aria-label="Upload step progress" className="pt-2 pb-1">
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
                          className={`group flex flex-col items-center text-center gap-2 shrink-0 min-w-[104px] bg-transparent border-0 p-0 ${
                            unlocked ? "cursor-pointer" : "cursor-not-allowed"
                          }`}
                        >
                          <span
                            className={`w-10 h-10 rounded-full text-[13px] font-extrabold grid place-items-center tabular transition-all duration-200 ${
                              done
                                ? "bg-[#10b981] text-white shadow-[0_6px_16px_rgba(16,185,129,0.34)] ring-4 ring-[#10b981]/15 group-hover:scale-105"
                                : active
                                  ? "bg-[#c81e32] text-white shadow-[0_6px_18px_rgba(200,30,50,0.38)] ring-4 ring-[#c81e32]/20"
                                  : "bg-[#e2e8f0] dark:bg-white/10 text-[#64748b] dark:text-[#94a3b8] border border-[#cbd5e1] dark:border-white/15"
                            }`}
                          >
                            {done ? <Icon name="check" size={17} /> : item.code}
                          </span>
                          <div className="space-y-0.5">
                            <span
                              className={`block text-[9.5px] font-bold uppercase tracking-[0.14em] ${
                                done
                                  ? "text-[#0d7a3e] dark:text-[#34d399]"
                                  : active
                                    ? "text-[#c81e32] dark:text-[#ff7a85]"
                                    : "text-[var(--text-tertiary)]"
                              }`}
                            >
                              Step {idx + 1}
                            </span>
                            <span
                              className={`block text-[12.5px] font-bold whitespace-nowrap ${
                                done || active
                                  ? "text-[var(--text-primary)]"
                                  : "text-[var(--text-tertiary)]"
                              }`}
                            >
                              {item.label}
                            </span>
                          </div>
                        </button>

                        {idx < UPLOAD_STEPS.length - 1 && (
                          <div
                            aria-hidden="true"
                            className="flex-1 h-[2px] mt-5 mx-2 rounded-full bg-[#e2e8f0] dark:bg-white/10 overflow-hidden"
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
            </header>

            {/* Split Workspace: LEFT = Updated Info (Live Preview + Dossier), RIGHT = Working Info (Active Step) */}
            <div className="grid grid-cols-1 lg:grid-cols-[380px_minmax(0,1fr)] gap-6 items-start">
              {/* LEFT SIDE: Updated Info */}
              <aside aria-label="Updated film info" className="lg:sticky lg:top-6 space-y-4">
                <div className="ios-card p-3 rounded-[4px] space-y-3">
                  <div className="relative rounded-[4px] overflow-hidden bg-[#08090d] border border-white/10 shadow-[var(--shadow-lg)]">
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
                      className={`w-full object-cover cursor-pointer transition-all duration-300 ${
                        isVertical ? "aspect-[9/16] max-h-[420px]" : "aspect-video"
                      }`}
                    />

                    <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 pointer-events-none">
                      <span className="px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-[10px] font-bold tracking-wider uppercase text-white inline-flex items-center gap-1.5">
                        <Icon name={activeFormatMeta.icon} size={11} className="text-[#c81e32]" />
                        <span>{activeFormatMeta.aspectLabel}</span>
                      </span>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          flow.setMutedPreview((m) => !m);
                        }}
                        aria-label={flow.mutedPreview ? "Unmute preview" : "Mute preview"}
                        className="pointer-events-auto w-8 h-8 rounded-full bg-black/55 hover:bg-black/80 backdrop-blur-md border border-white/20 text-white grid place-items-center cursor-pointer transition"
                      >
                        <Icon name={flow.mutedPreview ? "mute" : "volume"} size={15} />
                      </button>
                    </div>

                    {paused && (
                      <button
                        type="button"
                        onClick={togglePreviewPlay}
                        aria-label="Play preview"
                        className="absolute inset-0 m-auto w-13 h-13 rounded-full bg-black/55 backdrop-blur-xl border border-white/30 text-white grid place-items-center cursor-pointer"
                      >
                        <Icon name="playTriangle" size={26} />
                      </button>
                    )}

                    <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3.5 pt-10 bg-gradient-to-t from-black/88 via-black/40 to-transparent">
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-white/75 truncate">
                        {flow.topic} · {flow.shortAddress}
                      </span>
                      <p className="text-[13.5px] font-bold text-white leading-snug line-clamp-2 mt-0.5">
                        {flow.title.trim() || flow.video.name}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 divide-x divide-[var(--border-subtle)] text-center pt-0.5">
                    <div className="px-2">
                      <span className="block text-[9.5px] font-bold uppercase tracking-[0.12em] text-[var(--text-tertiary)]">
                        Length
                      </span>
                      <strong className="block text-[12px] font-extrabold text-[var(--text-primary)] tabular mt-0.5">
                        {formatDuration(flow.video.durationSec || flow.trimEnd)}
                      </strong>
                    </div>
                    <div className="px-2">
                      <span className="block text-[9.5px] font-bold uppercase tracking-[0.12em] text-[var(--text-tertiary)]">
                        Quality
                      </span>
                      <strong className="block text-[12px] font-extrabold text-[var(--text-primary)] tabular mt-0.5">
                        {flow.video.width && flow.video.height
                          ? `${flow.video.width}×${flow.video.height}`
                          : "HD Ready"}
                      </strong>
                    </div>
                    <div className="px-2">
                      <span className="block text-[9.5px] font-bold uppercase tracking-[0.12em] text-[var(--text-tertiary)]">
                        Size
                      </span>
                      <strong className="block text-[12px] font-extrabold text-[var(--text-primary)] tabular mt-0.5">
                        {formatFileSize(flow.video.sizeBytes)}
                      </strong>
                    </div>
                  </div>
                </div>

                {/* Live Updated Info Dossier */}
                <div className="ios-card p-4 rounded-[4px] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--text-tertiary)]">
                      Updated Info
                    </span>
                    <span className="text-[10.5px] font-bold text-[var(--emerald)] tabular">
                      {flow.unlockedStep} / 4 Ready
                    </span>
                  </div>

                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={() => flow.selectStep(1)}
                      className={`w-full p-3 rounded-[4px] border text-left transition cursor-pointer ${
                        flow.activeStep === 1
                          ? "bg-[var(--accent-soft)] border-[var(--accent-border)]"
                          : "rv-glass-tile border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-tertiary)]">
                          01 · Format &amp; Cut
                        </span>
                        <span className="text-[10.5px] font-bold text-[var(--accent)]">
                          {flow.activeStep === 1 ? "Editing" : "Edit"}
                        </span>
                      </div>
                      <p className="text-[12.5px] font-bold text-[var(--text-primary)] mt-1">
                        {activeFormatMeta.label} ({activeFormatMeta.aspectLabel})
                      </p>
                      <p className="text-[11px] text-[var(--text-secondary)] mt-0.5 tabular">
                        Clip {formatDuration(flow.trimEnd)} · Cover at{" "}
                        {formatDuration(flow.coverTime)}
                      </p>
                    </button>

                    {flow.unlockedStep >= 2 && (
                      <m.button
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22, ease: RV_EASE }}
                        type="button"
                        onClick={() => flow.selectStep(2)}
                        className={`w-full p-3 rounded-[4px] border text-left transition cursor-pointer ${
                          flow.activeStep === 2
                            ? "bg-[var(--accent-soft)] border-[var(--accent-border)]"
                            : "rv-glass-tile border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-tertiary)]">
                            02 · Title &amp; Channel
                          </span>
                          <span className="text-[10.5px] font-bold text-[var(--accent)]">
                            {flow.activeStep === 2 ? "Editing" : "Edit"}
                          </span>
                        </div>
                        <p className="text-[12.5px] font-bold text-[var(--text-primary)] truncate mt-1">
                          {flow.title.trim() || "Untitled film"}
                        </p>
                        <p className="text-[11px] text-[var(--text-secondary)] truncate mt-0.5">
                          Channel: <strong className="text-[var(--text-primary)]">{flow.topic}</strong>
                        </p>
                      </m.button>
                    )}

                    {flow.unlockedStep >= 3 && (
                      <m.button
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22, ease: RV_EASE }}
                        type="button"
                        onClick={() => flow.selectStep(3)}
                        className={`w-full p-3 rounded-[4px] border text-left transition cursor-pointer ${
                          flow.activeStep === 3
                            ? "bg-[var(--accent-soft)] border-[var(--accent-border)]"
                            : "rv-glass-tile border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-tertiary)]">
                            03 · Complete Address
                          </span>
                          <span className="text-[10.5px] font-bold text-[var(--accent)]">
                            {flow.activeStep === 3 ? "Editing" : "Edit"}
                          </span>
                        </div>
                        <p className="text-[12px] font-semibold text-[var(--text-primary)] leading-snug mt-1">
                          {flow.completeAddress || "Add complete property address"}
                        </p>
                      </m.button>
                    )}

                    {flow.unlockedStep >= 4 && (
                      <m.button
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22, ease: RV_EASE }}
                        type="button"
                        onClick={() => flow.selectStep(4)}
                        className={`w-full p-3 rounded-[4px] border text-left transition cursor-pointer ${
                          flow.activeStep === 4
                            ? "bg-[var(--accent-soft)] border-[var(--accent-border)]"
                            : "rv-glass-tile border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-tertiary)]">
                            04 · Final Release
                          </span>
                          <span className="text-[10.5px] font-bold text-[var(--accent)]">
                            {flow.activeStep === 4 ? "Editing" : "Edit"}
                          </span>
                        </div>
                        <p className="text-[12.5px] font-bold text-[var(--text-primary)] mt-1">
                          {activeReleaseMeta.label}
                          {flow.releaseMode === "scheduled"
                            ? ` · ${flow.scheduleDate} ${flow.scheduleTime}`
                            : ""}
                        </p>
                        <p className="text-[11px] text-[var(--text-secondary)] mt-0.5">
                          {[
                            flow.allowEnquiries && "Buyer Enquiries",
                            flow.shareToCities && "City Discovery",
                            flow.enableHdr && "4K HDR",
                          ]
                            .filter(Boolean)
                            .join(" · ") || "Standard distribution"}
                        </p>
                      </m.button>
                    )}
                  </div>
                </div>
              </aside>

              {/* RIGHT SIDE: Active Working Info Workspace */}
              <div aria-label="Current step workspace" className="min-w-0">
                <AnimatePresence mode="wait">
                  {flow.activeStep === 1 && (
                    <m.div
                      key="work-step-1"
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{ duration: 0.24, ease: RV_EASE }}
                      className="ios-card p-7 rounded-[4px] space-y-6"
                    >
                      <div className="pb-4 border-b border-[var(--border-subtle)]">
                        <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[var(--accent)] tabular">
                          Working Step 01 · Format &amp; Cut
                        </span>
                        <h2 className="text-[24px] font-extrabold tracking-[-0.025em] text-[var(--text-primary)] mt-1">
                          Frame your property film
                        </h2>
                        <p className="text-[13px] text-[var(--text-secondary)] mt-1">
                          Confirm aspect ratio, trim duration, and select the opening cover frame.
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-3.5">
                        {UPLOAD_FORMATS.map((fmt) => {
                          const active = flow.format === fmt.id;
                          return (
                            <button
                              key={fmt.id}
                              type="button"
                              onClick={() => flow.setFormat(fmt.id)}
                              className={`p-4 rounded-[4px] border text-left transition-all cursor-pointer ${
                                active
                                  ? "bg-gradient-to-br from-[#c81e32]/14 via-[#c81e32]/6 to-transparent border-[#c81e32] shadow-[0_8px_24px_rgba(200,30,50,0.14)]"
                                  : "rv-glass-tile border-[var(--border-subtle)] hover:border-[#c81e32]/45"
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2 mb-2.5">
                                <span
                                  className={`w-9 h-9 rounded-[4px] grid place-items-center ${
                                    active
                                      ? "bg-gradient-to-br from-[#8f0d1e] via-[#c81e32] to-[#e11d48] text-white shadow-[0_4px_12px_rgba(200,30,50,0.3)]"
                                      : "bg-[var(--bg-chip)] text-[var(--text-primary)]"
                                  }`}
                                >
                                  <Icon name={fmt.icon} size={18} />
                                </span>
                                <span
                                  className={`text-[10.5px] font-bold uppercase tracking-wider ${
                                    active
                                      ? "text-[#c81e32] dark:text-[#ff7a85]"
                                      : "text-[var(--text-tertiary)]"
                                  }`}
                                >
                                  {fmt.aspectLabel}
                                </span>
                              </div>
                              <strong className="block text-[14.5px] font-extrabold text-[var(--text-primary)]">
                                {fmt.label}
                              </strong>
                              <span className="block text-[12px] text-[var(--text-secondary)] mt-0.5">
                                {fmt.hint}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="p-4 rounded-[4px] rv-glass-tile border border-[var(--border-strong)] space-y-3">
                          <div className="flex items-center justify-between text-[12px] font-bold">
                            <span className="text-[var(--text-secondary)]">Clip Length</span>
                            <span className="px-2 py-0.5 rounded-full bg-[#c81e32]/12 border border-[#c81e32]/25 text-[#c81e32] dark:text-[#ff7a85] text-[11px] tabular">
                              {formatDuration(flow.trimEnd)}
                            </span>
                          </div>
                          <input
                            type="range"
                            min={5}
                            max={flow.maxTrim}
                            value={Math.min(flow.trimEnd, flow.maxTrim)}
                            onChange={(e) => flow.setTrimEnd(Number(e.target.value))}
                            aria-label="Clip duration"
                            style={{
                              background: `linear-gradient(90deg, #c81e32 ${Math.round(
                                ((Math.min(flow.trimEnd, flow.maxTrim) - 5) /
                                  Math.max(1, flow.maxTrim - 5)) *
                                  100,
                              )}%, rgba(148,163,184,0.22) 0%)`,
                            }}
                            className="w-full h-1.5 rounded-full appearance-none accent-[#c81e32] cursor-pointer"
                          />
                        </div>

                        <div className="p-4 rounded-[4px] rv-glass-tile border border-[var(--border-strong)] space-y-3">
                          <div className="flex items-center justify-between text-[12px] font-bold">
                            <span className="text-[var(--text-secondary)]">Cover Frame</span>
                            <span className="px-2 py-0.5 rounded-full bg-[#c81e32]/12 border border-[#c81e32]/25 text-[#c81e32] dark:text-[#ff7a85] text-[11px] tabular">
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
                            style={{
                              background: `linear-gradient(90deg, #c81e32 ${Math.round(
                                (Math.min(flow.coverTime, flow.maxTrim) /
                                  Math.max(1, flow.maxTrim)) *
                                  100,
                              )}%, rgba(148,163,184,0.22) 0%)`,
                            }}
                            className="w-full h-1.5 rounded-full appearance-none accent-[#c81e32] cursor-pointer"
                          />
                        </div>
                      </div>

                      <div className="flex justify-end pt-3 border-t border-[var(--border-subtle)]">
                        <button
                          type="button"
                          onClick={() => flow.advanceToStep(2)}
                          className={ATELIER_PRIMARY_CTA_CLASS}
                        >
                          <span>Continue to Title &amp; Story</span>
                          <Icon name="arrow" size={15} />
                        </button>
                      </div>
                    </m.div>
                  )}

                  {flow.activeStep === 2 && (
                    <m.div
                      key="work-step-2"
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{ duration: 0.24, ease: RV_EASE }}
                      className="ios-card p-7 rounded-[4px] space-y-6"
                    >
                      <div className="pb-4 border-b border-[var(--border-subtle)]">
                        <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[var(--accent)] tabular">
                          Working Step 02 · Title &amp; Story
                        </span>
                        <h2 className="text-[24px] font-extrabold tracking-[-0.025em] text-[var(--text-primary)] mt-1">
                          Craft the editorial narrative
                        </h2>
                        <p className="text-[13px] text-[var(--text-secondary)] mt-1">
                          Title your film, highlight architectural notes, and choose or create an
                          Editorial Channel.
                        </p>
                      </div>

                      <div className="space-y-5">
                        <div>
                          <label
                            htmlFor="atelier-film-title"
                            className="block text-[10.5px] font-bold uppercase tracking-[0.14em] text-[var(--text-tertiary)] mb-2"
                          >
                            Film Title
                          </label>
                          <input
                            id="atelier-film-title"
                            type="text"
                            value={flow.title}
                            onChange={(e) => flow.setTitle(e.target.value)}
                            placeholder="e.g. Golden Hour Across the 42nd Floor Sky Deck"
                            className={`${ATELIER_INPUT_CLASS} text-[13.5px]`}
                          />
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <label
                              htmlFor="atelier-film-caption"
                              className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[var(--text-tertiary)]"
                            >
                              Description &amp; Highlights
                            </label>
                            <span className="text-[11px] font-semibold text-[var(--text-tertiary)] tabular">
                              {flow.caption.length} / 280
                            </span>
                          </div>
                          <textarea
                            id="atelier-film-caption"
                            rows={3}
                            maxLength={280}
                            value={flow.caption}
                            onChange={(e) => flow.setCaption(e.target.value)}
                            placeholder="Highlight architectural details, natural light, carpet area, or views…"
                            className="w-full p-4 rounded-[4px] bg-[var(--bg-glass-tile)] border border-[var(--border-strong)] focus:border-[#c81e32] focus:shadow-[0_0_0_3px_rgba(200,30,50,0.14)] focus:outline-none text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] resize-none leading-relaxed transition-all"
                          />
                          <div className="flex flex-wrap gap-1.5 mt-2.5">
                            {STUDIO_HASHTAGS.map((tag) => (
                              <button
                                key={tag}
                                type="button"
                                onClick={() => flow.appendHashtag(tag)}
                                className="h-7 px-2.5 rounded-full rv-glass-pill text-[11px] font-semibold text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] cursor-pointer transition"
                              >
                                {tag}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[var(--text-tertiary)]">
                              Editorial Channel
                            </span>
                            <span className="text-[11px] text-[var(--text-tertiary)]">
                              Select or create your own
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            {flow.channels.map((ch) => {
                              const active = flow.topic === ch;
                              const isCustom = flow.customChannels.includes(ch);
                              return (
                                <div key={ch} className="inline-flex items-center">
                                  <button
                                    type="button"
                                    onClick={() => flow.setTopic(ch)}
                                    className={`h-9 px-4 text-[12.5px] font-bold transition cursor-pointer inline-flex items-center gap-1.5 ${
                                      isCustom ? "rounded-l-full pr-2.5" : "rounded-full"
                                    } ${
                                      active
                                        ? "bg-gradient-to-r from-[#8f0d1e] via-[#c81e32] to-[#e11d48] text-white border-0 shadow-[0_6px_16px_rgba(200,30,50,0.28)]"
                                        : "rv-glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[#c81e32]/45"
                                    }`}
                                  >
                                    <span>{ch}</span>
                                  </button>
                                  {isCustom && (
                                    <button
                                      type="button"
                                      onClick={() => flow.removeCustomChannel(ch)}
                                      aria-label={`Remove custom channel ${ch}`}
                                      className={`h-9 pr-2.5 pl-1 rounded-r-full transition cursor-pointer grid place-items-center ${
                                        active
                                          ? "bg-[#e11d48] text-white/85 hover:text-white border-0"
                                          : "rv-glass-pill border-l-0 text-[var(--text-tertiary)] hover:text-[#c81e32]"
                                      }`}
                                    >
                                      <Icon name="close" size={12} />
                                    </button>
                                  )}
                                </div>
                              );
                            })}

                            {!addingChannel ? (
                              <button
                                type="button"
                                onClick={() => setAddingChannel(true)}
                                className="h-9 px-3.5 rounded-full border border-dashed border-[var(--accent-border)] text-[12px] font-bold text-[var(--accent)] hover:bg-[var(--accent-soft)] inline-flex items-center gap-1.5 cursor-pointer transition"
                              >
                                <Icon name="plus" size={14} />
                                <span>Create Channel</span>
                              </button>
                            ) : (
                              <div className="inline-flex items-center gap-1.5 p-1 pl-3 rounded-full rv-glass-tile border border-[var(--accent)] shadow-[0_0_0_3px_var(--accent-soft)]">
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
                                  placeholder="Channel name…"
                                  className="w-36 bg-transparent border-0 focus:outline-none text-[12.5px] font-semibold text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]"
                                />
                                <button
                                  type="button"
                                  onClick={submitNewChannel}
                                  disabled={!newChannelName.trim()}
                                  className="h-7 px-3 rounded-full rv-accent-fill text-white text-[11.5px] font-bold cursor-pointer disabled:opacity-45"
                                >
                                  Add
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setAddingChannel(false);
                                    setNewChannelName("");
                                  }}
                                  aria-label="Cancel new channel"
                                  className="w-7 h-7 rounded-full hover:bg-[var(--bg-chip)] text-[var(--text-tertiary)] grid place-items-center cursor-pointer"
                                >
                                  <Icon name="close" size={13} />
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-[var(--border-subtle)]">
                        <button
                          type="button"
                          onClick={() => flow.selectStep(1)}
                          className="h-10 px-4 rounded-full rv-glass-pill text-[12.5px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer transition"
                        >
                          <Icon name="back" size={13} />
                          <span>Back</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => flow.advanceToStep(3)}
                          className={ATELIER_PRIMARY_CTA_CLASS}
                        >
                          <span>Continue to Property &amp; Address</span>
                          <Icon name="arrow" size={15} />
                        </button>
                      </div>
                    </m.div>
                  )}

                  {flow.activeStep === 3 && (
                    <m.div
                      key="work-step-3"
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{ duration: 0.24, ease: RV_EASE }}
                      className="ios-card p-7 rounded-[4px] space-y-6"
                    >
                      <div className="pb-4 border-b border-[var(--border-subtle)]">
                        <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[var(--accent)] tabular">
                          Working Step 03 · Property &amp; Address
                        </span>
                        <h2 className="text-[24px] font-extrabold tracking-[-0.025em] text-[var(--text-primary)] mt-1">
                          Connect this film to a listing
                        </h2>
                        <p className="text-[13px] text-[var(--text-secondary)] mt-1">
                          Pick a saved residence to prefill, or customise every line of the
                          complete property address below.
                        </p>
                      </div>

                      <AtelierPresetSelect
                        value={flow.selectedPresetId}
                        onSelect={flow.applyAddressPreset}
                      />

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="sm:col-span-2">
                          <label
                            htmlFor="addr-building"
                            className="block text-[10.5px] font-bold uppercase tracking-[0.14em] text-[var(--text-tertiary)] mb-1.5"
                          >
                            Property / Building Name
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
                            className="block text-[10.5px] font-bold uppercase tracking-[0.14em] text-[var(--text-tertiary)] mb-1.5"
                          >
                            Street Address &amp; Landmark
                          </label>
                          <input
                            id="addr-street"
                            type="text"
                            value={flow.address.street}
                            onChange={(e) => flow.updateAddressField("street", e.target.value)}
                            placeholder="e.g. Dr. Annie Besant Road, Sea Face Frontage"
                            className={ATELIER_INPUT_CLASS}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="addr-locality"
                            className="block text-[10.5px] font-bold uppercase tracking-[0.14em] text-[var(--text-tertiary)] mb-1.5"
                          >
                            Locality / Micro-Market
                          </label>
                          <input
                            id="addr-locality"
                            type="text"
                            value={flow.address.locality}
                            onChange={(e) => flow.updateAddressField("locality", e.target.value)}
                            placeholder="e.g. Worli"
                            className={ATELIER_INPUT_CLASS}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="addr-city"
                            className="block text-[10.5px] font-bold uppercase tracking-[0.14em] text-[var(--text-tertiary)] mb-1.5"
                          >
                            City
                          </label>
                          <input
                            id="addr-city"
                            type="text"
                            value={flow.address.city}
                            onChange={(e) => flow.updateAddressField("city", e.target.value)}
                            placeholder="e.g. Mumbai"
                            className={ATELIER_INPUT_CLASS}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="addr-state"
                            className="block text-[10.5px] font-bold uppercase tracking-[0.14em] text-[var(--text-tertiary)] mb-1.5"
                          >
                            State / Region
                          </label>
                          <input
                            id="addr-state"
                            type="text"
                            value={flow.address.state}
                            onChange={(e) => flow.updateAddressField("state", e.target.value)}
                            placeholder="e.g. Maharashtra"
                            className={ATELIER_INPUT_CLASS}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="addr-pin"
                            className="block text-[10.5px] font-bold uppercase tracking-[0.14em] text-[var(--text-tertiary)] mb-1.5"
                          >
                            PIN / Postal Code
                          </label>
                          <input
                            id="addr-pin"
                            type="text"
                            value={flow.address.postalCode}
                            onChange={(e) => flow.updateAddressField("postalCode", e.target.value)}
                            placeholder="e.g. 400018"
                            className={`${ATELIER_INPUT_CLASS} tabular`}
                          />
                        </div>
                      </div>

                      <div className="p-4 rounded-[4px] border border-[#c81e32]/30 bg-gradient-to-r from-[#c81e32]/10 via-[#c81e32]/5 to-transparent flex items-start gap-3">
                        <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#8f0d1e] via-[#c81e32] to-[#e11d48] text-white grid place-items-center shrink-0 mt-0.5 shadow-[0_4px_12px_rgba(200,30,50,0.3)]">
                          <Icon name="pin" size={15} />
                        </span>
                        <div className="min-w-0">
                          <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#c81e32] dark:text-[#ff7a85]">
                            Complete Listing Address Preview
                          </span>
                          <p className="text-[13px] font-bold text-[var(--text-primary)] leading-snug mt-0.5">
                            {flow.completeAddress || "Enter property address details above"}
                          </p>
                        </div>
                      </div>

                      <AtelierSwitch
                        label="Display Verified Price Badge"
                        hint="Pin the RERA starting price cleanly on the video overlay"
                        checked={flow.showPricePill}
                        onToggle={() => flow.setShowPricePill((v) => !v)}
                      />

                      <div className="flex items-center justify-between pt-3 border-t border-[var(--border-subtle)]">
                        <button
                          type="button"
                          onClick={() => flow.selectStep(2)}
                          className="h-10 px-4 rounded-full rv-glass-pill text-[12.5px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer transition"
                        >
                          <Icon name="back" size={13} />
                          <span>Back</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => flow.advanceToStep(4)}
                          className={ATELIER_PRIMARY_CTA_CLASS}
                        >
                          <span>Continue to Final Release</span>
                          <Icon name="arrow" size={15} />
                        </button>
                      </div>
                    </m.div>
                  )}

                  {flow.activeStep === 4 && (
                    <m.div
                      key="work-step-4"
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{ duration: 0.24, ease: RV_EASE }}
                      className="ios-card p-7 rounded-[4px] space-y-6"
                    >
                      <div className="pb-4 border-b border-[var(--border-subtle)]">
                        <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[var(--accent)] tabular">
                          Working Step 04 · Final Preferences &amp; Release
                        </span>
                        <h2 className="text-[24px] font-extrabold tracking-[-0.025em] text-[var(--text-primary)] mt-1">
                          Audience, quality &amp; premiere
                        </h2>
                        <p className="text-[13px] text-[var(--text-secondary)] mt-1">
                          Choose who sees this property film and confirm your pre-release manifest.
                        </p>
                      </div>

                      <div className="space-y-3">
                        <span className="block text-[10.5px] font-bold uppercase tracking-[0.14em] text-[var(--text-tertiary)]">
                          Release Mode
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          {RELEASE_MODES.map((mode) => {
                            const active = flow.releaseMode === mode.id;
                            return (
                              <button
                                key={mode.id}
                                type="button"
                                onClick={() => flow.setReleaseMode(mode.id)}
                                className={`p-4 rounded-[4px] border text-left transition-all cursor-pointer ${
                                  active
                                    ? "bg-gradient-to-br from-[#c81e32]/14 via-[#c81e32]/6 to-transparent border-[#c81e32] shadow-[0_8px_24px_rgba(200,30,50,0.14)]"
                                    : "rv-glass-tile border-[var(--border-subtle)] hover:border-[#c81e32]/45"
                                }`}
                              >
                                <span
                                  className={`inline-block px-2 py-0.5 rounded-full text-[9.5px] font-bold uppercase tracking-wider mb-2 ${
                                    active
                                      ? "bg-gradient-to-r from-[#8f0d1e] to-[#e11d48] text-white"
                                      : "bg-[var(--bg-chip)] text-[var(--text-tertiary)]"
                                  }`}
                                >
                                  {mode.badge}
                                </span>
                                <strong className="block text-[13.5px] font-extrabold text-[var(--text-primary)]">
                                  {mode.label}
                                </strong>
                                <span className="block text-[11px] text-[var(--text-secondary)] mt-1 leading-snug">
                                  {mode.hint}
                                </span>
                              </button>
                            );
                          })}
                        </div>

                        {flow.releaseMode === "scheduled" && (
                          <div className="grid grid-cols-2 gap-3 p-4 rounded-[4px] rv-glass-tile border border-[var(--accent-border)]">
                            <div>
                              <label
                                htmlFor="release-date"
                                className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-tertiary)] mb-1.5"
                              >
                                Premiere Date
                              </label>
                              <input
                                id="release-date"
                                type="date"
                                value={flow.scheduleDate}
                                onChange={(e) => flow.setScheduleDate(e.target.value)}
                                className="w-full h-10 px-3 rounded-[4px] bg-[var(--bg-page)] border border-[var(--border-strong)] text-[12.5px] font-semibold text-[var(--text-primary)]"
                              />
                            </div>
                            <div>
                              <label
                                htmlFor="release-time"
                                className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-tertiary)] mb-1.5"
                              >
                                Premiere Time
                              </label>
                              <input
                                id="release-time"
                                type="time"
                                value={flow.scheduleTime}
                                onChange={(e) => flow.setScheduleTime(e.target.value)}
                                className="w-full h-10 px-3 rounded-[4px] bg-[var(--bg-page)] border border-[var(--border-strong)] text-[12.5px] font-semibold text-[var(--text-primary)]"
                              />
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="space-y-2.5">
                        <span className="block text-[10.5px] font-bold uppercase tracking-[0.14em] text-[var(--text-tertiary)]">
                          Distribution &amp; Playback Controls
                        </span>
                        <AtelierSwitch
                          label="Allow Direct Buyer Enquiries"
                          hint="Show instant enquiry CTA alongside the residence details"
                          checked={flow.allowEnquiries}
                          onToggle={() => flow.setAllowEnquiries((v) => !v)}
                        />
                        <AtelierSwitch
                          label="Feature in City Discovery"
                          hint={`Eligible for ${flow.shortAddress} curated feed and visual search`}
                          checked={flow.shareToCities}
                          onToggle={() => flow.setShareToCities((v) => !v)}
                        />
                        <AtelierSwitch
                          label="4K HDR Adaptive Streaming"
                          hint="Deliver lossless architectural color fidelity across devices"
                          checked={flow.enableHdr}
                          onToggle={() => flow.setEnableHdr((v) => !v)}
                        />
                        <AtelierSwitch
                          label="Hide Public View Counter"
                          hint="Keep engagement metrics visible only in your private studio"
                          checked={flow.hideCounts}
                          onToggle={() => flow.setHideCounts((v) => !v)}
                        />
                      </div>

                      <div className="p-4 rounded-[4px] border border-[var(--border-strong)] bg-[var(--bg-glass-tile)] space-y-2.5">
                        <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--text-tertiary)]">
                          Pre-Release Manifest
                        </span>
                        <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-[12px]">
                          <div>
                            <span className="text-[var(--text-tertiary)]">Film: </span>
                            <strong className="text-[var(--text-primary)]">
                              {flow.title.trim() || flow.video.name}
                            </strong>
                          </div>
                          <div>
                            <span className="text-[var(--text-tertiary)]">Channel: </span>
                            <strong className="text-[var(--text-primary)]">{flow.topic}</strong>
                          </div>
                          <div className="col-span-2">
                            <span className="text-[var(--text-tertiary)]">Address: </span>
                            <strong className="text-[var(--text-primary)]">
                              {flow.completeAddress}
                            </strong>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-[var(--border-subtle)]">
                        <button
                          type="button"
                          onClick={() => flow.selectStep(3)}
                          className="h-10 px-4 rounded-full rv-glass-pill text-[12.5px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer transition"
                        >
                          <Icon name="back" size={13} />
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
        )}
      </AnimatePresence>
    </section>
  );
}
