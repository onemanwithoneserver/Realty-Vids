import { createPortal } from "react-dom";
import { AnimatePresence, m } from "framer-motion";
import { Icon, RV_EASE } from "../../../components/common";
import { usePhotoSourceState, type PhotoSourceModalProps } from "./data";

export function DesktopPhotoSourceModal(props: PhotoSourceModalProps) {
  const { isOpen, avatarImage, onPickFile, onRemovePhoto, onClose } = props;
  const state = usePhotoSourceState(props);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          onClick={onClose}
          className="fixed inset-0 z-[225] bg-black/55 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Profile photo options"
        >
          <input
            ref={state.captureInputRef}
            type="file"
            accept="image/*"
            capture="user"
            className="hidden"
            onChange={(e) => {
              state.handleFallbackCaptureFile(e.target.files?.[0]);
              e.target.value = "";
            }}
          />

          <m.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 6 }}
            transition={{ duration: 0.16, ease: RV_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[420px] bg-white dark:bg-[#141724] rounded-[4px] border border-[var(--border-strong)] shadow-[var(--shadow-xl)] overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-[var(--border-subtle)] flex items-center justify-between gap-3">
              <div>
                <h2 className="font-bold text-[17px] text-[var(--text-primary)]">
                  {state.mode === "camera" ? "Camera Capture" : "Update Profile Image"}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close photo dialog"
                className="w-8 h-8 rounded-full bg-[#f8fafc] dark:bg-white/10 border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] grid place-items-center cursor-pointer transition"
              >
                <Icon name="close" size={15} />
              </button>
            </div>

            {state.mode === "choose" ? (
              <div className="p-5 space-y-4">
                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => state.setMode("camera")}
                    className="w-full p-3.5 rounded-[4px] bg-white dark:bg-white/[0.04] border border-[var(--border-strong)] hover:border-[var(--accent-border)] hover:bg-[#fff8f8] dark:hover:bg-[var(--accent-soft)] flex items-center justify-between gap-3 text-left cursor-pointer transition"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-10 h-10 rounded-full bg-[#c81e32] border border-[#c81e32] text-white grid place-items-center shrink-0">
                        <svg
                          width="17"
                          height="17"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
                          <circle cx="12" cy="13" r="3" />
                        </svg>
                      </span>
                      <div className="min-w-0">
                        <strong className="block text-[13.5px] font-bold text-[var(--text-primary)]">
                          Open Camera
                        </strong>
                        <span className="block text-[11.5px] text-[var(--text-secondary)]">
                          Take a live photo using your camera
                        </span>
                      </div>
                    </div>
                    <Icon name="arrow" size={14} className="text-[var(--text-tertiary)] shrink-0" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onPickFile();
                    }}
                    className="w-full p-3.5 rounded-[4px] bg-white dark:bg-white/[0.04] border border-[var(--border-strong)] hover:border-[var(--accent-border)] hover:bg-[#fff8f8] dark:hover:bg-[var(--accent-soft)] flex items-center justify-between gap-3 text-left cursor-pointer transition"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-10 h-10 rounded-full bg-[#334155] dark:bg-[#2a3247] border border-[#334155] dark:border-white/15 text-white grid place-items-center shrink-0">
                        <svg
                          width="17"
                          height="17"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                          <polyline points="17 8 12 3 7 8" />
                          <line x1="12" y1="3" x2="12" y2="15" />
                        </svg>
                      </span>
                      <div className="min-w-0">
                        <strong className="block text-[13.5px] font-bold text-[var(--text-primary)]">
                          Upload via Files
                        </strong>
                        <span className="block text-[11.5px] text-[var(--text-secondary)]">
                          Browse PNG, JPG, or WebP from your device
                        </span>
                      </div>
                    </div>
                    <Icon name="arrow" size={14} className="text-[var(--text-tertiary)] shrink-0" />
                  </button>

                  {avatarImage && onRemovePhoto && (
                    <button
                      type="button"
                      onClick={() => {
                        onRemovePhoto();
                        onClose();
                      }}
                      className="w-full h-9 rounded-full bg-[#f8fafc] dark:bg-white/[0.05] border border-[var(--border-subtle)] text-[12px] font-bold text-[var(--text-secondary)] hover:text-[#c81e32] cursor-pointer transition"
                    >
                      Remove Current Photo
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="p-5 space-y-4">
                <div className="relative aspect-square max-h-[300px] w-full mx-auto rounded-[4px] bg-[#0f1320] overflow-hidden border border-[var(--border-subtle)] flex items-center justify-center">
                  {state.cameraError ? (
                    <div className="p-5 text-center space-y-3">
                      <p className="text-[12.5px] font-medium text-white/80 leading-relaxed">
                        {state.cameraError}
                      </p>
                      <button
                        type="button"
                        onClick={() => state.captureInputRef.current?.click()}
                        className="h-9 px-4 rounded-full bg-[#c81e32] text-white text-[12px] font-bold cursor-pointer"
                      >
                        Use Device Camera / Files
                      </button>
                    </div>
                  ) : (
                    <>
                      <video
                        ref={state.videoRef}
                        autoPlay
                        playsInline
                        muted
                        className="w-full h-full object-cover scale-x-[-1]"
                      />
                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                        <div className="w-[74%] h-[74%] rounded-full border-2 border-white/80 shadow-[0_0_0_9999px_rgba(10,13,22,0.45)]" />
                      </div>
                    </>
                  )}
                </div>

                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => state.setMode("choose")}
                    className="h-9 px-4 rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-strong)] text-[12.5px] font-bold text-[var(--text-primary)] cursor-pointer"
                  >
                    Back
                  </button>
                  {!state.cameraError && (
                    <button
                      type="button"
                      disabled={!state.cameraReady}
                      onClick={state.handleCaptureFrame}
                      className="h-9 px-5 rounded-full bg-[#c81e32] hover:bg-[#ad1729] disabled:opacity-50 text-white text-[12.5px] font-bold cursor-pointer transition"
                    >
                      Capture Photo
                    </button>
                  )}
                </div>
              </div>
            )}
          </m.div>
        </m.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
