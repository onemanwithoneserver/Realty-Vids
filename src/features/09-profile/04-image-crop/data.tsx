import { useEffect, useRef, useState } from "react";

export interface ImageCropModalProps {
  isOpen: boolean;
  mode: "cover" | "avatar";
  src: string;
  onApply: (croppedDataUrl: string) => void;
  onClose: () => void;
}

export function formatAspect(w: number, h: number) {
  if (!w || !h) return "—";
  const ratio = w / h;
  if (Math.abs(ratio - 1) < 0.04) return "1:1";
  if (Math.abs(ratio - 3) < 0.12) return "3:1";
  if (Math.abs(ratio - 16 / 9) < 0.08) return "16:9";
  if (Math.abs(ratio - 4 / 3) < 0.06) return "4:3";
  return `${ratio.toFixed(2)}:1`;
}

export function useImageCropState({
  isOpen,
  mode,
  src,
  onApply,
  onClose,
}: ImageCropModalProps) {
  const [zoom, setZoom] = useState(1);
  const [fitMode, setFitMode] = useState<"fill" | "uncut">("fill");
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [naturalSize, setNaturalSize] = useState({ w: 0, h: 0 });
  const [frameBox, setFrameBox] = useState({ w: 0, h: 0 });
  const [dragging, setDragging] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setZoom(1);
    setFitMode("fill");
    setOffset({ x: 0, y: 0 });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, src, mode, onClose]);

  useEffect(() => {
    if (!isOpen || !frameRef.current) return;
    const el = frameRef.current;
    const sync = () => {
      setFrameBox({ w: el.clientWidth, h: el.clientHeight });
    };
    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(el);
    return () => observer.disconnect();
  }, [isOpen, mode]);

  const isAvatar = mode === "avatar";
  const outW = isAvatar ? 512 : 1200;
  const outH = isAvatar ? 512 : 400;
  const displaySpec = isAvatar ? "128 × 128 px · Circle" : "940 × 176 px · Banner";
  const maxPan = 220;

  const fw = frameBox.w || (isAvatar ? 288 : 680);
  const fh = frameBox.h || (isAvatar ? 288 : 227);

  let visiblePctW = 100;
  let visiblePctH = 100;
  let uncutSummary = "Loading dimensions…";

  if (naturalSize.w > 0 && naturalSize.h > 0) {
    const baseScale =
      fitMode === "uncut"
        ? Math.min(fw / naturalSize.w, fh / naturalSize.h)
        : Math.max(fw / naturalSize.w, fh / naturalSize.h);
    const totalScale = baseScale * zoom;
    const drawnW = naturalSize.w * totalScale;
    const drawnH = naturalSize.h * totalScale;
    const imgLeft = (fw - drawnW) / 2 + offset.x;
    const imgTop = (fh - drawnH) / 2 + offset.y;

    const visLeft = Math.max(0, imgLeft);
    const visTop = Math.max(0, imgTop);
    const visRight = Math.min(fw, imgLeft + drawnW);
    const visBottom = Math.min(fh, imgTop + drawnH);
    const visW = Math.max(0, visRight - visLeft);
    const visH = Math.max(0, visBottom - visTop);

    visiblePctW = Math.min(100, Math.round((visW / drawnW) * 100));
    visiblePctH = Math.min(100, Math.round((visH / drawnH) * 100));

    if (visiblePctW >= 99 && visiblePctH >= 99) {
      uncutSummary = "100% Uncut · Full image preserved";
    } else if (visiblePctW >= 99) {
      uncutSummary = `Full width · ${visiblePctH}% height in frame`;
    } else if (visiblePctH >= 99) {
      uncutSummary = `${visiblePctW}% width · Full height in frame`;
    } else {
      uncutSummary = `${visiblePctW}% W × ${visiblePctH}% H visible`;
    }
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      ox: offset.x,
      oy: offset.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setOffset({
      x: Math.max(-maxPan, Math.min(maxPan, dragStartRef.current.ox + dx)),
      y: Math.max(-maxPan, Math.min(maxPan, dragStartRef.current.oy + dy)),
    });
  };

  const handlePointerUp = () => {
    setDragging(false);
    dragStartRef.current = null;
  };

  const handleApplyCrop = () => {
    const img = imgRef.current;
    const frame = frameRef.current;
    if (!img || !frame || naturalSize.w === 0 || naturalSize.h === 0) {
      onApply(src);
      return;
    }

    const canvas = document.createElement("canvas");
    canvas.width = outW;
    canvas.height = outH;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      onApply(src);
      return;
    }

    const activeFw = frame.clientWidth || outW;
    const activeFh = frame.clientHeight || outH;
    const baseScale =
      fitMode === "uncut"
        ? Math.min(activeFw / naturalSize.w, activeFh / naturalSize.h)
        : Math.max(activeFw / naturalSize.w, activeFh / naturalSize.h);
    const totalScale = baseScale * zoom;
    const drawnW = naturalSize.w * totalScale;
    const drawnH = naturalSize.h * totalScale;
    const imgLeft = (activeFw - drawnW) / 2 + offset.x;
    const imgTop = (activeFh - drawnH) / 2 + offset.y;

    const visLeft = Math.max(0, imgLeft);
    const visTop = Math.max(0, imgTop);
    const visRight = Math.min(activeFw, imgLeft + drawnW);
    const visBottom = Math.min(activeFh, imgTop + drawnH);
    const visW = Math.max(1, visRight - visLeft);
    const visH = Math.max(1, visBottom - visTop);

    const sx = ((visLeft - imgLeft) / drawnW) * naturalSize.w;
    const sy = ((visTop - imgTop) / drawnH) * naturalSize.h;
    const sw = (visW / drawnW) * naturalSize.w;
    const sh = (visH / drawnH) * naturalSize.h;

    const dx = (visLeft / activeFw) * outW;
    const dy = (visTop / activeFh) * outH;
    const dw = (visW / activeFw) * outW;
    const dh = (visH / activeFh) * outH;

    ctx.fillStyle = "#141926";
    ctx.fillRect(0, 0, outW, outH);
    ctx.drawImage(
      img,
      Math.max(0, sx),
      Math.max(0, sy),
      Math.max(1, sw),
      Math.max(1, sh),
      dx,
      dy,
      dw,
      dh,
    );

    try {
      const result = canvas.toDataURL("image/jpeg", 0.92);
      onApply(result);
    } catch {
      onApply(src);
    }
  };

  return {
    zoom,
    setZoom,
    fitMode,
    setFitMode,
    offset,
    setOffset,
    naturalSize,
    setNaturalSize,
    dragging,
    frameRef,
    imgRef,
    isAvatar,
    outW,
    outH,
    displaySpec,
    visiblePctW,
    visiblePctH,
    uncutSummary,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handleApplyCrop,
  };
}
