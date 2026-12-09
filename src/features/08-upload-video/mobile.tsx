import { useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { useViewport } from "../../lib/viewport";
import {
  DetailHeader,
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
import { UploadStepsMobile } from "./UploadStepsMobile";

export function MobileSavedLists({ onBack }: SavedListsProps) {
  const { onShareFeedback } = useViewport();
  const flow = useVideoUploadFlow(onShareFeedback);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const thumbInputRef = useRef<HTMLInputElement>(null);
  const previewVideoRef = useRef<HTMLVideoElement>(null);
  const [dragging, setDragging] = useState(false);
  const [addingChannel, setAddingChannel] = useState(false);
  const [newChannelName, setNewChannelName] = useState("");

  const isVertical = flow.format === "short";
  const activeReleaseMeta =
    RELEASE_MODES.find((r) => r.id === flow.releaseMode) ?? RELEASE_MODES[0];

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
              <h1 className="text-[26px] font-bold tracking-[-0.025em] text-[var(--text-primary)] leading-tight">
                Upload Property Video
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
              className={`relative overflow-hidden rounded-[4px] ios-card min-h-[310px] p-6 flex flex-col items-center justify-center text-center transition ${dragging ? "border-[#c81e32] shadow-[0_0_0_3px_rgba(200,30,50,0.16)]" : ""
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

              <h2 className="text-[17px] font-bold text-[var(--text-primary)]">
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
                  className="mt-3 px-3 py-1 rounded-[4px] bg-[var(--accent-soft)] text-[11.5px] font-medium text-[var(--accent)]"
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
                  <span className="text-[10px] font-bold text-[var(--text-tertiary)] tabular">
                    {item.code}
                  </span>
                  <span className="text-[11.5px] font-medium text-[var(--text-secondary)] truncate">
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
              <h2 className="text-[20px] font-bold text-[var(--text-primary)] mt-0.5">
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
                className={`w-full object-cover ${isVertical ? "aspect-[9/16] max-h-[260px]" : "aspect-video"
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
          <UploadStepsMobile
            flow={flow}
            fileInputRef={fileInputRef}
            thumbInputRef={thumbInputRef}
            previewVideoRef={previewVideoRef}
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
