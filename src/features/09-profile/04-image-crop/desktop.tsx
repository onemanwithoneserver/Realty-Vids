import { createPortal } from "react-dom";
import { AnimatePresence, m } from "framer-motion";
import { Icon, RV_EASE } from "../../../components/common";
import { formatAspect, useImageCropState, type ImageCropModalProps } from "./data";

export function DesktopImageCropModal(props: ImageCropModalProps) {
  const { isOpen, src, onClose } = props;
  const crop = useImageCropState(props);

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
          aria-label={crop.isAvatar ? "Crop profile photo" : "Crop background cover"}
        >
          <m.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 6 }}
            transition={{ duration: 0.18, ease: RV_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[780px] max-h-[94vh] flex flex-col bg-white dark:bg-[#141724] rounded-[4px] border border-[var(--border-strong)] shadow-[var(--shadow-xl)] overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-[var(--border-subtle)] flex items-center justify-between gap-3 shrink-0">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
                  {crop.isAvatar ? "Profile Photo" : "Background Cover"}
                </span>
                <h2 className="font-bold text-[19px] text-[var(--text-primary)]">
                  Preview &amp; Frame Cut
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <div className="inline-flex rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-subtle)] p-0.5">
                  <button
                    type="button"
                    onClick={() => {
                      crop.setFitMode("fill");
                      crop.setZoom(1);
                      crop.setOffset({ x: 0, y: 0 });
                    }}
                    className={`h-7 px-3 rounded-full text-[11px] font-bold cursor-pointer transition ${
                      crop.fitMode === "fill"
                        ? "bg-[#111116] dark:bg-white text-white dark:text-[#111116]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    Fill Frame
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      crop.setFitMode("uncut");
                      crop.setZoom(1);
                      crop.setOffset({ x: 0, y: 0 });
                    }}
                    className={`h-7 px-3 rounded-full text-[11px] font-bold cursor-pointer transition ${
                      crop.fitMode === "uncut"
                        ? "bg-[#111116] dark:bg-white text-white dark:text-[#111116]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    Fit Uncut
                  </button>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close cropper"
                  className="w-8 h-8 rounded-full bg-[#f8fafc] dark:bg-white/10 border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] grid place-items-center cursor-pointer transition"
                >
                  <Icon name="close" size={16} />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-5 overflow-y-auto">
              <div className="p-6 rounded-[4px] bg-[#0d1018] min-h-[290px] sm:min-h-[340px] flex items-center justify-center">
                <div
                  ref={crop.frameRef}
                  onPointerDown={crop.handlePointerDown}
                  onPointerMove={crop.handlePointerMove}
                  onPointerUp={crop.handlePointerUp}
                  onPointerCancel={crop.handlePointerUp}
                  className={`relative overflow-hidden border-2 border-white/80 shadow-lg touch-none select-none bg-[#141926] ${
                    crop.dragging ? "cursor-grabbing" : "cursor-grab"
                  } ${
                    crop.isAvatar
                      ? "w-72 h-72 rounded-full"
                      : "w-full aspect-[3/1] rounded-[4px]"
                  }`}
                >
                  <img
                    ref={crop.imgRef}
                    src={src}
                    alt="Crop preview"
                    draggable={false}
                    onLoad={(e) => {
                      crop.setNaturalSize({
                        w: e.currentTarget.naturalWidth,
                        h: e.currentTarget.naturalHeight,
                      });
                    }}
                    style={{
                      transform: `translate(${crop.offset.x}px, ${crop.offset.y}px) scale(${crop.zoom})`,
                    }}
                    className={`w-full h-full origin-center pointer-events-none select-none ${
                      crop.fitMode === "uncut" ? "object-contain" : "object-cover"
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 border border-white/25"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)]">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                    Original (Uncut) Size
                  </span>
                  <strong className="mt-0.5 block text-[13px] font-bold text-[var(--text-primary)] tabular-nums">
                    {crop.naturalSize.w > 0
                      ? `${crop.naturalSize.w} × ${crop.naturalSize.h} px`
                      : "Detecting…"}
                  </strong>
                  <span className="text-[11px] font-medium text-[var(--text-secondary)]">
                    Aspect {formatAspect(crop.naturalSize.w, crop.naturalSize.h)}
                  </span>
                </div>

                <div className="p-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)]">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                    Output &amp; Display Size
                  </span>
                  <strong className="mt-0.5 block text-[13px] font-bold text-[var(--text-primary)] tabular-nums">
                    {crop.outW} × {crop.outH} px ({crop.isAvatar ? "1:1" : "3:1"})
                  </strong>
                  <span className="text-[11px] font-medium text-[var(--text-secondary)]">
                    Display: {crop.displaySpec}
                  </span>
                </div>

                <div className="p-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)]">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                    Uncut / Frame Info
                  </span>
                  <strong className="mt-0.5 block text-[13px] font-bold text-[var(--text-primary)]">
                    {crop.visiblePctW >= 99 && crop.visiblePctH >= 99
                      ? "Full Uncut"
                      : "Frame Cropped"}
                  </strong>
                  <span className="text-[11px] font-medium text-[var(--text-secondary)]">
                    {crop.uncutSummary}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-[12px]">
                  <span className="font-bold text-[var(--text-primary)]">Zoom</span>
                  <span className="font-bold text-[var(--accent)] tabular">
                    {crop.zoom.toFixed(1)}×
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={2.5}
                  step={0.05}
                  value={crop.zoom}
                  onChange={(e) => crop.setZoom(Number(e.target.value))}
                  aria-label="Zoom image"
                  style={{ background: "rgba(148,163,184,0.25)" }}
                  className="w-full h-1.5 rounded-full appearance-none accent-[#c81e32] dark:accent-[#ff7a85] cursor-pointer"
                />
                <div className="flex items-center justify-between text-[11px] text-[var(--text-tertiary)]">
                  <span>Drag inside the frame to adjust position</span>
                  <button
                    type="button"
                    onClick={() => {
                      crop.setZoom(1);
                      crop.setFitMode("fill");
                      crop.setOffset({ x: 0, y: 0 });
                    }}
                    className="font-bold text-[var(--accent)] hover:underline bg-transparent border-0 p-0 cursor-pointer"
                  >
                    Reset Frame
                  </button>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-[var(--border-subtle)] flex items-center justify-end gap-2 shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="h-9 px-4 rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-strong)] text-[var(--text-primary)] text-[12.5px] font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={crop.handleApplyCrop}
                className="h-9 px-5 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white text-[12.5px] font-bold cursor-pointer transition"
              >
                Apply Frame
              </button>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
