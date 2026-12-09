import { useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { useViewport } from "../../lib/viewport";
import {
  Icon,
  RV_EASE,
  ShaderUploadButton,
} from "../../components/common";
import {
  RELEASE_MODES,
  UPLOAD_STEPS,
  useVideoUploadFlow,
  type SavedListsProps,
} from "./data";
import { DropzoneFilmIcon } from "./UploadPickers";
import { UploadFlightStage } from "./UploadFlightStage";
import { UploadStepsDesktop } from "./UploadStepsDesktop";

export function DesktopSavedLists({ onBack }: SavedListsProps) {
  const { onShareFeedback } = useViewport();
  const flow = useVideoUploadFlow(onShareFeedback);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const thumbInputRef = useRef<HTMLInputElement>(null);
  const previewVideoRef = useRef<HTMLVideoElement>(null);
  const [dragging, setDragging] = useState(false);
  const [paused, setPaused] = useState(false);
  const [addingChannel, setAddingChannel] = useState(false);
  const [newChannelName, setNewChannelName] = useState("");

  const isVertical = flow.format === "short";
  const activeReleaseMeta =
    RELEASE_MODES.find((r) => r.id === flow.releaseMode) ?? RELEASE_MODES[0];

  const togglePreviewPlay = () => {
    const vid = previewVideoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => { });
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
      } catch { }
    }
  };

  const submitNewChannel = () => {
    if (flow.addCustomChannel(newChannelName)) {
      setNewChannelName("");
      setAddingChannel(false);
    }
  };

  return (
    <section className="rv-page w-full">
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
      <input
        ref={thumbInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          flow.handleCustomThumbnailPick(e.target.files?.[0]);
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
            className="max-w-[920px] mx-auto pt-4 pb-8 space-y-8"
          >
            <header className="text-center space-y-2.5 max-w-[580px] mx-auto">
              <span className="inline-flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.22em] text-[var(--accent)]">
                <span className="w-5 h-px bg-[var(--accent)]/60" />
                Realty Vids Atelier
                <span className="w-5 h-px bg-[var(--accent)]/60" />
              </span>
              <h1 className="text-[34px] lg:text-[42px] font-bold tracking-[-0.03em] text-[var(--text-primary)] leading-[1.08]">
                Upload Property Video
              </h1>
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
              className={`group relative overflow-hidden rounded-[4px] ios-card min-h-[420px] p-8 lg:p-12 flex flex-col items-center justify-center text-center transition-all duration-300 cursor-pointer ${dragging
                ? "border-[#c81e32] shadow-[0_0_0_4px_rgba(200,30,50,0.16),var(--shadow-xl)] scale-[1.005]"
                : "border-[var(--border-strong)] hover:border-[var(--accent-border)] hover:shadow-[var(--shadow-xl)]"
                }`}
            >
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 transition-opacity duration-500 bg-[#c81e32]/5 ${dragging ? "opacity-100" : "opacity-0 group-hover:opacity-60"
                  }`}
              />

              <span
                aria-hidden="true"
                className={`pointer-events-none absolute top-4 left-4 w-5 h-5 border-t-2 border-l-2 rounded-tl-[2px] transition-colors ${dragging
                  ? "border-[#c81e32]"
                  : "border-[var(--border-strong)] group-hover:border-[#c81e32]"
                  }`}
              />
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute top-4 right-4 w-5 h-5 border-t-2 border-r-2 rounded-tr-[2px] transition-colors ${dragging
                  ? "border-[#c81e32]"
                  : "border-[var(--border-strong)] group-hover:border-[#c81e32]"
                  }`}
              />
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute bottom-4 left-4 w-5 h-5 border-b-2 border-l-2 rounded-bl-[2px] transition-colors ${dragging
                  ? "border-[#c81e32]"
                  : "border-[var(--border-strong)] group-hover:border-[#c81e32]"
                  }`}
              />
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute bottom-4 right-4 w-5 h-5 border-b-2 border-r-2 rounded-br-[2px] transition-colors ${dragging
                  ? "border-[#c81e32]"
                  : "border-[var(--border-strong)] group-hover:border-[#c81e32]"
                  }`}
              />

              <div className="relative z-10 flex flex-col items-center max-w-[460px]">
                <m.div
                  animate={dragging ? { y: -6, scale: 1.06 } : { y: 0, scale: 1 }}
                  transition={{ duration: 0.22, ease: RV_EASE }}
                  className={`w-20 h-20 rounded-full grid place-items-center mb-6 border transition-all duration-300 ${dragging
                    ? "bg-[#c81e32] text-white border-transparent shadow-[0_12px_32px_rgba(200,30,50,0.42)]"
                    : "rv-glass-tile border-[var(--border-strong)] text-[#c81e32] group-hover:border-[var(--accent-border)] shadow-[var(--shadow-md)]"
                    }`}
                >
                  <DropzoneFilmIcon size={30} />
                </m.div>

                <h2 className="text-[22px] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                  {dragging ? "Release to upload your film" : "Drag & drop your video here"}
                </h2>
                <div className="mt-7">
                  <ShaderUploadButton asSpan label="Upload Video File" />
                </div>

                {flow.fileError && (
                  <p
                    role="alert"
                    className="mt-4 px-3.5 py-1.5 rounded-[4px] bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[12px] font-medium text-[var(--accent)]"
                  >
                    {flow.fileError}
                  </p>
                )}

                <div className="mt-8 pt-6 border-t border-[var(--border-subtle)] w-full flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] font-medium tracking-[0.06em] uppercase text-[var(--text-tertiary)]">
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
                  <span className="text-[10.5px] font-bold tracking-[0.14em] text-[var(--text-tertiary)] tabular">
                    {item.code}
                  </span>
                  <span className="text-[12px] font-medium text-[var(--text-secondary)] truncate">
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
                <h1 className="text-[28px] font-bold tracking-[-0.025em] text-[var(--text-primary)]">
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
                  className={`w-full object-cover ${isVertical ? "aspect-[9/16] max-h-[360px]" : "aspect-video"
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
          <UploadStepsDesktop
            flow={flow}
            fileInputRef={fileInputRef}
            thumbInputRef={thumbInputRef}
            previewVideoRef={previewVideoRef}
            paused={paused}
            togglePreviewPlay={togglePreviewPlay}
            seekCoverFrame={seekCoverFrame}
            addingChannel={addingChannel}
            setAddingChannel={setAddingChannel}
            newChannelName={newChannelName}
            setNewChannelName={setNewChannelName}
            submitNewChannel={submitNewChannel}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
