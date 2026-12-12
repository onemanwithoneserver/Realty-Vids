import { createPortal } from "react-dom";
import { AnimatePresence, m } from "framer-motion";
import { Icon, RV_EASE } from "../../../components/common";
import { formatAspect, useImageCropState, type ImageCropModalProps } from "./data";

export function MobileImageCropModal(props: ImageCropModalProps) {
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
          className="fixed inset-0 z-[230] bg-black/65 backdrop-blur-md flex items-end justify-center"
          role="dialog"
          aria-modal="true"
          aria-label={crop.isAvatar ? "Crop profile photo" : "Crop background cover"}
        >
          <m.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.2, ease: RV_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-h-[92vh] flex flex-col bg-white dark:bg-[#141724] rounded-t-[4px] border-t border-[var(--border-strong)] shadow-[var(--shadow-xl)] overflow-hidden"
          >
            <div className="px-4 py-3.5 border-b border-[var(--border-subtle)] flex items-center justify-between gap-2 shrink-0">
              <div>
                <span className="text-[9.5px] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
                  {crop.isAvatar ? "Profile Photo" : "Background Cover"}
                </span>
                <h2 className="font-bold text-[16px] text-[var(--text-primary)]">
                  Preview &amp; Frame Cut
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close cropper"
                className="w-8 h-8 rounded-full bg-[#f8fafc] dark:bg-white/10 border border-[var(--border-subtle)] text-[var(--text-secondary)] grid place-items-center"
              >
                <Icon name="close" size={15} />
              </button>
            </div>

            <div className="p-4 space-y-4 overflow-y-auto">
              <div className="flex items-center justify-center">
                <div className="inline-flex rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-subtle)] p-0.5">
                  <button
                    type="button"
                    onClick={() => {
                      crop.setFitMode("fill");
                      crop.setZoom(1);
                      crop.setOffset({ x: 0, y: 0 });
                    }}
                    className={`h-7 px-3 rounded-full text-[11px] font-bold ${
                      crop.fitMode === "fill"
                        ? "bg-[#111116] dark:bg-white text-white dark:text-[#111116]"
                        : "text-[var(--text-secondary)]"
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
                    className={`h-7 px-3 rounded-full text-[11px] font-bold ${
                      crop.fitMode === "uncut"
                        ? "bg-[#111116] dark:bg-white text-white dark:text-[#111116]"
                        : "text-[var(--text-secondary)]"
                    }`}
                  >
                    Fit Uncut
                  </button>
                </div>
              </div>

              <div className="p-4 rounded-[4px] bg-[#0d1018] min-h-[220px] flex items-center justify-center">
                <div
                  ref={crop.frameRef}
                  onPointerDown={crop.handlePointerDown}
                  onPointerMove={crop.handlePointerMove}
                  onPointerUp={crop.handlePointerUp}
                  onPointerCancel={crop.handlePointerUp}
                  className={`relative overflow-hidden border-2 border-white/80 touch-none select-none bg-[#141926] ${
                    crop.isAvatar ? "w-52 h-52 rounded-full" : "w-full aspect-[3/1] rounded-[4px]"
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
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="p-2.5 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)]">
                  <span className="block text-[9.5px] font-bold uppercase text-[var(--text-tertiary)]">
                    Original Size
                  </span>
                  <strong className="block text-[12px] font-bold text-[var(--text-primary)] tabular-nums">
                    {crop.naturalSize.w > 0
                      ? `${crop.naturalSize.w} × ${crop.naturalSize.h}`
                      : "Detecting…"}
                  </strong>
                  <span className="text-[10.5px] text-[var(--text-secondary)]">
                    {formatAspect(crop.naturalSize.w, crop.naturalSize.h)}
                  </span>
                </div>
                <div className="p-2.5 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)]">
                  <span className="block text-[9.5px] font-bold uppercase text-[var(--text-tertiary)]">
                    Output / Uncut
                  </span>
                  <strong className="block text-[12px] font-bold text-[var(--text-primary)] tabular-nums">
                    {crop.outW} × {crop.outH}
                  </strong>
                  <span className="block text-[10.5px] text-[var(--text-secondary)] truncate">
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
                  className="w-full h-1.5 rounded-full appearance-none accent-[#c81e32]"
                />
                <div className="flex items-center justify-between text-[11px] text-[var(--text-tertiary)]">
                  <span>Drag inside frame</span>
                  <button
                    type="button"
                    onClick={() => {
                      crop.setZoom(1);
                      crop.setFitMode("fill");
                      crop.setOffset({ x: 0, y: 0 });
                    }}
                    className="font-bold text-[var(--accent)] bg-transparent border-0 p-0"
                  >
                    Reset
                  </button>
                </div>
              </div>
            </div>

            <div className="px-4 py-3.5 border-t border-[var(--border-subtle)] flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 h-10 rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-strong)] text-[var(--text-primary)] text-[12.5px] font-bold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={crop.handleApplyCrop}
                className="flex-1 h-10 rounded-full bg-[#c81e32] text-white text-[12.5px] font-bold"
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
