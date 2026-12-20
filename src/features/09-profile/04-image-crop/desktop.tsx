import { useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m } from "framer-motion";
import { Icon, RV_EASE } from "../../../components/common";
import { useImageCropState, type ImageCropModalProps } from "./data";

function UploadCloudSvg({ size = 22 }: { size?: number }) {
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

function RotateCwSvg({ size = 14 }: { size?: number }) {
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

export function DesktopImageCropModal(props: ImageCropModalProps) {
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
          className="fixed inset-0 z-[230] bg-black/65 backdrop-blur-md flex items-center justify-center p-4"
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
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 6 }}
            transition={{ duration: 0.18, ease: RV_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[720px] max-h-[92vh] flex flex-col bg-white dark:bg-[#141724] rounded-[16px] border border-[var(--border-subtle)] shadow-2xl overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-[var(--border-subtle)] flex items-center justify-between gap-3 shrink-0">
              <h2 className="font-bold text-[18px] tracking-[-0.015em] text-[var(--text-primary)]">
                {crop.isAvatar ? "Profile Photo" : "Background Cover"}
              </h2>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="w-8 h-8 rounded-full bg-[#f4f6f9] dark:bg-white/10 text-[var(--text-secondary)] hover:text-[var(--text-primary)] grid place-items-center cursor-pointer transition"
              >
                <Icon name="close" size={15} />
              </button>
            </div>

            {!crop.activeSrc ? (
              <div className="p-6">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    crop.loadFile(e.dataTransfer.files?.[0]);
                  }}
                  className="w-full min-h-[240px] rounded-[14px] border-2 border-dashed border-[var(--border-strong)] hover:border-[#c81e32] bg-[#f8fafc] dark:bg-white/[0.03] flex flex-col items-center justify-center gap-3 p-6 text-center cursor-pointer transition group"
                >
                  <span className="w-12 h-12 rounded-[12px] bg-[#7c3aed] text-white grid place-items-center shadow-[0_6px_18px_rgba(124,58,237,0.28)] group-hover:scale-105 transition">
                    <UploadCloudSvg size={22} />
                  </span>
                  <div className="space-y-1">
                    <strong className="block text-[14.5px] font-bold text-[var(--text-primary)]">
                      Upload {crop.isAvatar ? "Profile Photo" : "Background Cover"}
                    </strong>
                    <span className="block text-[12px] text-[var(--text-tertiary)]">
                      Click to browse or drop PNG, JPG, WebP
                    </span>
                  </div>
                </button>
              </div>
            ) : (
              <>
                <div className="p-5 sm:p-6 space-y-4 overflow-y-auto no-scrollbar">
                  <div
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      crop.loadFile(e.dataTransfer.files?.[0]);
                    }}
                    className="relative p-4 sm:p-6 rounded-[12px] bg-[#0f131d] min-h-[205px] flex items-center justify-center"
                  >
                    <div
                      ref={crop.frameRef}
                      onPointerDown={crop.handlePointerDown}
                      onPointerMove={crop.handlePointerMove}
                      onPointerUp={crop.handlePointerUp}
                      onPointerCancel={crop.handlePointerUp}
                      className={`relative overflow-hidden border-2 border-white/85 shadow-xl touch-none select-none bg-[#141926] flex items-center justify-center ${
                        crop.dragging ? "cursor-grabbing" : "cursor-grab"
                      } ${
                        crop.isAvatar
                          ? "w-52 h-52 rounded-full"
                          : "w-full aspect-[4/1] rounded-[10px]"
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
                            boxShadow: `inset 0 0 ${Math.round(crop.vignette * 1.15)}px rgba(0, 0, 0, ${(crop.vignette / 100) * 0.72})`,
                          }}
                          className="pointer-events-none absolute inset-0"
                        />
                      )}

                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 transition-opacity duration-200 ${
                          crop.dragging ? "opacity-80" : "opacity-0"
                        }`}
                      >
                        <div className="absolute inset-y-0 left-1/3 w-px bg-white/35" />
                        <div className="absolute inset-y-0 left-2/3 w-px bg-white/35" />
                        <div className="absolute inset-x-0 top-1/3 h-px bg-white/35" />
                        <div className="absolute inset-x-0 top-2/3 h-px bg-white/35" />
                      </div>
                    </div>

                    <span className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-black/55 backdrop-blur-sm text-[10.5px] font-medium text-white/85">
                      Drag to reposition
                    </span>
                  </div>

                  <div className="rounded-[12px] bg-[#f8fafc] dark:bg-white/[0.03] border border-[var(--border-subtle)] p-4 space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[12.5px] font-bold text-[var(--text-primary)]">
                        Adjustments
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={crop.rotateQuarter}
                          className="h-7 px-3 rounded-full bg-white dark:bg-white/[0.06] border border-[var(--border-subtle)] hover:border-[#c81e32]/40 text-[11.5px] font-bold text-[var(--text-primary)] flex items-center gap-1.5 cursor-pointer transition"
                        >
                          <RotateCwSvg size={13} />
                          <span>Rotate 90°</span>
                        </button>
                        <button
                          type="button"
                          onClick={crop.resetFrame}
                          disabled={!crop.isAdjusted}
                          className="h-7 px-3 rounded-full bg-white dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[11.5px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer transition"
                        >
                          Reset All
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-x-6 gap-y-3">
                      {crop.adjustmentSliders.map((slider) => (
                        <div key={slider.key} className="space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <label
                              htmlFor={`desktop-crop-${slider.key}`}
                              className="text-[11.5px] font-bold text-[var(--text-secondary)]"
                            >
                              {slider.label}
                            </label>
                            <span className="text-[11.5px] font-bold text-[var(--accent)] tabular">
                              {slider.display}
                            </span>
                          </div>
                          <input
                            id={`desktop-crop-${slider.key}`}
                            type="range"
                            min={slider.min}
                            max={slider.max}
                            step={slider.step}
                            value={slider.value}
                            onChange={(e) => slider.onChange(Number(e.target.value))}
                            style={{ background: "rgba(148,163,184,0.25)" }}
                            className="w-full h-1.5 rounded-full appearance-none accent-[#c81e32] cursor-pointer"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="h-9 px-4 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] hover:bg-[#e2e8f0] dark:hover:bg-white/[0.12] text-[var(--text-primary)] text-[12.5px] font-bold cursor-pointer transition"
                  >
                    Change Photo
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={onClose}
                      className="h-9 px-4 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[var(--text-primary)] text-[12.5px] font-bold cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={crop.handleApplyCrop}
                      className="h-9 px-5 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white text-[12.5px] font-bold cursor-pointer transition shadow-[0_4px_14px_rgba(200,30,50,0.24)] rv-pressable"
                    >
                      Apply
                    </button>
                  </div>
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
