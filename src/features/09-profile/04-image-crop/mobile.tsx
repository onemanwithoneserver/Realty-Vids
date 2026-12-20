import { useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m } from "framer-motion";
import { Icon, RV_EASE } from "../../../components/common";
import { useImageCropState, type ImageCropModalProps } from "./data";

function MobileUploadCloudSvg({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 19V11.5" />
      <path d="M9 14.5L12 11.5L15 14.5" />
      <path d="M16.2 19H17.5C19.985 19 22 16.985 22 14.5C22 12.238 20.332 10.367 18.16 10.048C17.657 7.185 15.16 5 12.15 5C8.78 5 6.05 7.73 6.05 11.1C6.05 11.24 6.055 11.378 6.065 11.515C3.78 12.025 2 14.063 2 16.5C2 19.32 4.28 19 7.8 19" />
    </svg>
  );
}

function MobileRotateCwSvg({ size = 13 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 12a9 9 0 1 1-2.64-6.36" />
      <path d="M21 3v6h-6" />
    </svg>
  );
}

export function MobileImageCropModal(props: ImageCropModalProps) {
  const { isOpen, onClose } = props;
  const crop = useImageCropState(props);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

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
          className="fixed inset-0 z-[230] bg-black/65 backdrop-blur-md flex items-end justify-center"
          role="dialog"
          aria-modal="true"
          aria-label={crop.isAvatar ? "Profile Photo" : "Background Cover"}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="hidden"
            onChange={(e) => {
              crop.loadFile(e.target.files?.[0]);
              e.target.value = "";
            }}
          />

          <m.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.2, ease: RV_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-h-[92vh] flex flex-col bg-white dark:bg-[#141724] rounded-t-[18px] border-t border-[var(--border-subtle)] shadow-2xl overflow-hidden"
          >
            <div className="px-4 py-3.5 border-b border-[var(--border-subtle)] flex items-center justify-between gap-2 shrink-0">
              <h2 className="font-bold text-[16px] text-[var(--text-primary)]">
                {crop.isAvatar ? "Profile Photo" : "Background Cover"}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="w-8 h-8 rounded-full bg-[#f4f6f9] dark:bg-white/10 text-[var(--text-secondary)] grid place-items-center"
              >
                <Icon name="close" size={15} />
              </button>
            </div>

            {!crop.activeSrc ? (
              <div className="p-4 pb-6">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full min-h-[190px] rounded-[14px] border-2 border-dashed border-[var(--border-strong)] bg-[#f8fafc] dark:bg-white/[0.03] flex flex-col items-center justify-center gap-2.5 p-5 text-center"
                >
                  <span className="w-11 h-11 rounded-[12px] bg-[#7c3aed] text-white grid place-items-center shadow-[0_6px_16px_rgba(124,58,237,0.28)]">
                    <MobileUploadCloudSvg size={20} />
                  </span>
                  <div className="space-y-0.5">
                    <strong className="block text-[13.5px] font-bold text-[var(--text-primary)]">
                      Upload {crop.isAvatar ? "Profile Photo" : "Background Cover"}
                    </strong>
                    <span className="block text-[11px] text-[var(--text-tertiary)]">
                      PNG, JPG or WebP
                    </span>
                  </div>
                </button>
              </div>
            ) : (
              <>
                <div className="p-4 space-y-3.5 overflow-y-auto no-scrollbar">
                  <div className="relative p-3.5 rounded-[12px] bg-[#0f131d] min-h-[170px] flex items-center justify-center">
                    <div
                      ref={crop.frameRef}
                      onPointerDown={crop.handlePointerDown}
                      onPointerMove={crop.handlePointerMove}
                      onPointerUp={crop.handlePointerUp}
                      onPointerCancel={crop.handlePointerUp}
                      className={`relative overflow-hidden border-2 border-white/85 touch-none select-none bg-[#141926] flex items-center justify-center ${
                        crop.isAvatar ? "w-44 h-44 rounded-full" : "w-full aspect-[4/1] rounded-[8px]"
                      }`}
                    >
                      <img
                        ref={crop.imgRef}
                        src={crop.activeSrc}
                        alt="Preview"
                        draggable={false}
                        onLoad={(e) => {
                          crop.setNaturalSize({
                            w: e.currentTarget.naturalWidth,
                            h: e.currentTarget.naturalHeight,
                          });
                        }}
                        style={{
                          ...crop.imgDimensions,
                          transform: `translate(${crop.offset.x}px, ${crop.offset.y}px) rotate(${crop.totalDeg}deg) scale(${crop.zoom})`,
                          filter: crop.filterString,
                        }}
                        className={
                          crop.imgDimensions
                            ? "max-w-none shrink-0 origin-center pointer-events-none select-none"
                            : "w-full h-full object-cover origin-center pointer-events-none select-none"
                        }
                      />

                      {crop.vignette > 0 && (
                        <div
                          aria-hidden="true"
                          style={{
                            boxShadow: `inset 0 0 ${Math.round(crop.vignette * 0.9)}px rgba(0, 0, 0, ${(crop.vignette / 100) * 0.72})`,
                          }}
                          className="pointer-events-none absolute inset-0"
                        />
                      )}
                    </div>
                    <span className="pointer-events-none absolute bottom-1.5 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-black/55 text-[10px] font-medium text-white/85">
                      Drag to reposition
                    </span>
                  </div>

                  <div className="rounded-[12px] bg-[#f8fafc] dark:bg-white/[0.03] border border-[var(--border-subtle)] p-3.5 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[12px] font-bold text-[var(--text-primary)]">
                        Adjustments
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={crop.rotateQuarter}
                          className="h-7 px-2.5 rounded-full bg-white dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[11px] font-bold text-[var(--text-primary)] flex items-center gap-1"
                        >
                          <MobileRotateCwSvg size={12} />
                          <span>Rotate</span>
                        </button>
                        <button
                          type="button"
                          onClick={crop.resetFrame}
                          disabled={!crop.isAdjusted}
                          className="h-7 px-2.5 rounded-full bg-white dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[11px] font-bold text-[var(--text-secondary)] disabled:opacity-45"
                        >
                          Reset
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-x-3.5 gap-y-2.5">
                      {crop.adjustmentSliders.map((slider) => (
                        <div key={slider.key} className="space-y-1">
                          <div className="flex items-center justify-between gap-1">
                            <label
                              htmlFor={`mobile-crop-${slider.key}`}
                              className="text-[11px] font-bold text-[var(--text-secondary)]"
                            >
                              {slider.label}
                            </label>
                            <span className="text-[11px] font-bold text-[var(--accent)] tabular">
                              {slider.display}
                            </span>
                          </div>
                          <input
                            id={`mobile-crop-${slider.key}`}
                            type="range"
                            min={slider.min}
                            max={slider.max}
                            step={slider.step}
                            value={slider.value}
                            onChange={(e) => slider.onChange(Number(e.target.value))}
                            style={{ background: "rgba(148,163,184,0.25)" }}
                            className="w-full h-1.5 rounded-full appearance-none accent-[#c81e32]"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-4 py-3.5 border-t border-[var(--border-subtle)] flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="h-10 px-3.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[var(--text-primary)] text-[12px] font-bold shrink-0"
                  >
                    Change
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 h-10 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[var(--text-primary)] text-[12.5px] font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={crop.handleApplyCrop}
                    className="flex-1 h-10 rounded-full bg-[#c81e32] text-white text-[12.5px] font-bold shadow-[0_4px_12px_rgba(200,30,50,0.22)]"
                  >
                    Apply
                  </button>
                </div>
              </>
            )}
          </m.div>
        </m.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
