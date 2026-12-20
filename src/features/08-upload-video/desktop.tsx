import { useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { useViewport } from "../../lib/viewport";
import {
  CloudUploadGlyph,
  Icon,
  Modern3DTabIcon,
  RV_EASE,
} from "../../components/common";
import {
  useVideoUploadFlow,
  type SavedListsProps,
} from "./data";
import { UploadFlightStage } from "./01-flight-stage";
import { UploadStepsDesktop } from "./03-steps";

export function DesktopSavedLists({
  onBack,
  onPublished,
  onConfigureProject,
}: SavedListsProps) {
  const { onShareFeedback } = useViewport();
  const flow = useVideoUploadFlow(onShareFeedback, onPublished);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const thumbInputRef = useRef<HTMLInputElement>(null);
  const previewVideoRef = useRef<HTMLVideoElement>(null);
  const [dragging, setDragging] = useState(false);
  const [paused, setPaused] = useState(false);
  const [addingChannel, setAddingChannel] = useState(false);
  const [newChannelName, setNewChannelName] = useState("");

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
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: RV_EASE }}
            className="max-w-[820px] mx-auto pt-2 pb-10 space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={onBack}
                  aria-label="Back"
                  className="w-8.5 h-8.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] hover:bg-[#e2e8f0] dark:hover:bg-white/[0.12] text-[var(--text-primary)] inline-flex items-center justify-center cursor-pointer transition rv-pressable shrink-0"
                >
                  <Icon name="back" size={14} />
                </button>
                <h1 className="text-[20px] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                  Upload Property Video
                </h1>
              </div>

              {onConfigureProject && (
                <button
                  type="button"
                  onClick={onConfigureProject}
                  className="h-9 px-3.5 rounded-full bg-white/85 dark:bg-white/[0.05] backdrop-blur-md border border-[var(--border-subtle)] hover:border-[#c81e32]/40 text-[12px] font-bold text-[var(--text-primary)] hover:text-[#c81e32] inline-flex items-center gap-2 cursor-pointer transition rv-pressable"
                >
                  <Modern3DTabIcon name="settingsProjectConfig" size={16} />
                  <span>Project Configuration</span>
                </button>
              )}
            </div>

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
              className={`group relative overflow-hidden rounded-[14px] min-h-[360px] p-8 lg:p-12 border-2 border-dashed bg-white/85 dark:bg-[#141724]/85 backdrop-blur-xl flex flex-col items-center justify-center text-center transition-all duration-300 cursor-pointer ${
                dragging
                  ? "border-[#c81e32] bg-[#c81e32]/[0.03] shadow-[0_0_0_4px_rgba(200,30,50,0.14)] scale-[1.005]"
                  : "border-[var(--border-strong)] hover:border-[#c81e32] shadow-[0_4px_20px_rgba(15,23,42,0.05)] hover:shadow-[0_14px_34px_rgba(15,23,42,0.09)]"
              }`}
            >
              <div className="relative z-10 flex flex-col items-center max-w-[440px]">
                <m.span
                  animate={dragging ? { y: -5, scale: 1.08 } : { y: 0, scale: 1 }}
                  transition={{ duration: 0.22, ease: RV_EASE }}
                  className="w-14 h-14 rounded-[14px] bg-[#7c3aed] text-white grid place-items-center mb-5 shadow-[0_10px_24px_rgba(124,58,237,0.3)] group-hover:scale-105 transition-transform"
                >
                  <CloudUploadGlyph size={26} />
                </m.span>

                <h2 className="text-[19px] font-bold tracking-[-0.015em] text-[var(--text-primary)]">
                  {dragging ? "Release to upload video" : "Drag & drop or browse property video"}
                </h2>
                <span className="mt-1.5 text-[12.5px] font-medium text-[var(--text-tertiary)]">
                  MP4, MOV or WebM · 9:16 Short &amp; 16:9 Cinema · Up to 4K HDR
                </span>

                <span className="mt-6 h-10 px-6 rounded-full bg-[#c81e32] group-hover:bg-[#ad1729] text-white text-[13px] font-bold inline-flex items-center gap-2 shadow-[0_8px_20px_rgba(200,30,50,0.24)] transition rv-pressable">
                  <span>Upload Video File</span>
                  <Icon name="arrow" size={14} />
                </span>

                {flow.fileError && (
                  <p
                    role="alert"
                    className="mt-4 px-3.5 py-1.5 rounded-[8px] bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[12px] font-medium text-[var(--accent)]"
                  >
                    {flow.fileError}
                  </p>
                )}
              </div>
            </div>
          </m.div>
        ) : flow.publishState === "uploading" || flow.publishState === "blast" ? (
          <div key="flight-stage-wrap" className="max-w-[840px] mx-auto pt-8 pb-16">
            <UploadFlightStage
              phase={flow.publishState}
              progress={flow.uploadProgress}
              fileName={flow.video.name}
              fileSize={flow.video.sizeBytes}
              title={flow.title.trim()}
              onBrowseHome={onBack}
            />
          </div>
        ) : (
          <UploadStepsDesktop
            flow={flow}
            fileInputRef={fileInputRef}
            thumbInputRef={thumbInputRef}
            previewVideoRef={previewVideoRef}
            paused={paused}
            togglePreviewPlay={togglePreviewPlay}
            addingChannel={addingChannel}
            setAddingChannel={setAddingChannel}
            newChannelName={newChannelName}
            setNewChannelName={setNewChannelName}
            submitNewChannel={submitNewChannel}
            onConfigureProject={onConfigureProject}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
