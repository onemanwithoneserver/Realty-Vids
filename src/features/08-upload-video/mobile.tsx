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
import { UploadStepsMobile } from "./03-steps";

export function MobileSavedLists({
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
  const [addingChannel, setAddingChannel] = useState(false);
  const [newChannelName, setNewChannelName] = useState("");

  const submitNewChannel = () => {
    if (flow.addCustomChannel(newChannelName)) {
      setNewChannelName("");
      setAddingChannel(false);
    }
  };

  return (
    <section className="rv-page-mobile !pb-[calc(var(--mobile-tabbar-h)+24px)]">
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
            className="space-y-4 pt-1"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <button
                  type="button"
                  onClick={onBack}
                  aria-label="Back"
                  className="w-8 h-8 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[var(--text-primary)] inline-flex items-center justify-center shrink-0 rv-pressable"
                >
                  <Icon name="back" size={13} />
                </button>
                <h1 className="text-[17px] font-bold tracking-[-0.02em] text-[var(--text-primary)] truncate">
                  Upload Property Video
                </h1>
              </div>

              {onConfigureProject && (
                <button
                  type="button"
                  onClick={onConfigureProject}
                  className="h-8 px-2.5 rounded-full bg-white/85 dark:bg-white/[0.05] border border-[var(--border-subtle)] text-[11px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 shrink-0 rv-pressable"
                >
                  <Modern3DTabIcon name="settingsProjectConfig" size={14} />
                  <span>Projects</span>
                </button>
              )}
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
              className={`relative overflow-hidden rounded-[14px] min-h-[290px] p-6 border-2 border-dashed bg-white/85 dark:bg-[#141724]/85 backdrop-blur-xl flex flex-col items-center justify-center text-center transition ${
                dragging
                  ? "border-[#c81e32] bg-[#c81e32]/[0.03]"
                  : "border-[var(--border-strong)]"
              }`}
            >
              <span className="w-12 h-12 rounded-[12px] bg-[#7c3aed] text-white grid place-items-center mb-4 shadow-[0_8px_20px_rgba(124,58,237,0.28)]">
                <CloudUploadGlyph size={22} />
              </span>

              <h2 className="text-[16px] font-bold text-[var(--text-primary)]">
                Upload Property Video
              </h2>
              <span className="text-[11.5px] text-[var(--text-tertiary)] mt-1">
                MP4, MOV or WebM · 9:16 &amp; 16:9
              </span>

              <span className="mt-5 h-9.5 px-5 rounded-full bg-[#c81e32] text-white text-[12.5px] font-bold inline-flex items-center gap-1.5 shadow-[0_6px_16px_rgba(200,30,50,0.24)] rv-pressable">
                <span>Upload Video File</span>
                <Icon name="arrow" size={13} />
              </span>

              {flow.fileError && (
                <p
                  role="alert"
                  className="mt-3 px-3 py-1 rounded-[8px] bg-[var(--accent-soft)] text-[11.5px] font-medium text-[var(--accent)]"
                >
                  {flow.fileError}
                </p>
              )}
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
        ) : (
          <UploadStepsMobile
            flow={flow}
            fileInputRef={fileInputRef}
            thumbInputRef={thumbInputRef}
            previewVideoRef={previewVideoRef}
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
