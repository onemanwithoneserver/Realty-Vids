import { useEffect, useRef, useState } from "react";

export interface ImageCropModalProps {
  isOpen: boolean;
  mode: "cover" | "avatar";
  src: string;
  onApply: (croppedDataUrl: string) => void;
  onClose: () => void;
}

export function useImageCropState({
  isOpen,
  mode,
  src,
  onApply,
  onClose,
}: ImageCropModalProps) {
  const [activeSrc, setActiveSrc] = useState(src);
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [straighten, setStraighten] = useState(0);
  const [brightness, setBrightness] = useState(0);
  const [contrast, setContrast] = useState(0);
  const [saturation, setSaturation] = useState(0);
  const [vignette, setVignette] = useState(0);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [naturalSize, setNaturalSize] = useState({ w: 0, h: 0 });
  const [frameSize, setFrameSize] = useState({ w: 0, h: 0 });
  const [dragging, setDragging] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const resetAllAdjustments = () => {
    setZoom(1);
    setRotation(0);
    setStraighten(0);
    setBrightness(0);
    setContrast(0);
    setSaturation(0);
    setVignette(0);
    setOffset({ x: 0, y: 0 });
  };

  useEffect(() => {
    if (!isOpen) return;
    setActiveSrc(src);
    resetAllAdjustments();
    setNaturalSize({ w: 0, h: 0 });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, src, mode, onClose]);

  useEffect(() => {
    if (!isOpen || !activeSrc) return;
    const el = frameRef.current;
    if (!el) return;
    const updateSize = () => {
      setFrameSize({ w: el.clientWidth, h: el.clientHeight });
    };
    updateSize();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, [isOpen, activeSrc]);

  const loadFile = (file: File | undefined | null) => {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") return;
      setActiveSrc(reader.result);
      resetAllAdjustments();
      setNaturalSize({ w: 0, h: 0 });
    };
    reader.readAsDataURL(file);
  };

  const rotateQuarter = () => {
    setRotation((prev) => (prev + 90) % 360);
  };

  const isAdjusted =
    zoom !== 1 ||
    rotation !== 0 ||
    straighten !== 0 ||
    brightness !== 0 ||
    contrast !== 0 ||
    saturation !== 0 ||
    vignette !== 0 ||
    offset.x !== 0 ||
    offset.y !== 0;

  const isAvatar = mode === "avatar";
  const outW = isAvatar ? 512 : 1200;
  const outH = isAvatar ? 512 : 300;
  const maxPan = 220;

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

  const isQuarterTurn = Math.abs(rotation) % 180 === 90;

  const adjustmentSliders = [
    {
      key: "zoom",
      label: "Zoom",
      min: 1,
      max: 2.5,
      step: 0.05,
      value: zoom,
      display: `${zoom.toFixed(1)}×`,
      onChange: (val: number) => setZoom(val),
    },
    {
      key: "straighten",
      label: "Straighten",
      min: -45,
      max: 45,
      step: 1,
      value: straighten,
      display: `${straighten > 0 ? `+${straighten}` : straighten}°`,
      onChange: (val: number) => setStraighten(val),
    },
    {
      key: "brightness",
      label: "Brightness",
      min: -50,
      max: 50,
      step: 1,
      value: brightness,
      display: `${brightness > 0 ? `+${brightness}` : brightness}`,
      onChange: (val: number) => setBrightness(val),
    },
    {
      key: "contrast",
      label: "Contrast",
      min: -50,
      max: 50,
      step: 1,
      value: contrast,
      display: `${contrast > 0 ? `+${contrast}` : contrast}`,
      onChange: (val: number) => setContrast(val),
    },
    {
      key: "saturation",
      label: "Saturation",
      min: -50,
      max: 50,
      step: 1,
      value: saturation,
      display: `${saturation > 0 ? `+${saturation}` : saturation}`,
      onChange: (val: number) => setSaturation(val),
    },
    {
      key: "vignette",
      label: "Vignette",
      min: 0,
      max: 100,
      step: 1,
      value: vignette,
      display: `${vignette}%`,
      onChange: (val: number) => setVignette(val),
    },
  ];

  const imgDimensions = (() => {
    if (!naturalSize.w || !naturalSize.h || !frameSize.w || !frameSize.h) {
      return undefined;
    }
    const effW = isQuarterTurn ? naturalSize.h : naturalSize.w;
    const effH = isQuarterTurn ? naturalSize.w : naturalSize.h;
    const baseScale = Math.max(frameSize.w / effW, frameSize.h / effH);
    return {
      width: `${naturalSize.w * baseScale}px`,
      height: `${naturalSize.h * baseScale}px`,
    };
  })();

  const filterString = `brightness(${100 + brightness}%) contrast(${100 + contrast}%) saturate(${100 + saturation}%)`;
  const totalDeg = rotation + straighten;

  const handleApplyCrop = () => {
    if (!activeSrc) return;
    const img = imgRef.current;
    const frame = frameRef.current;
    if (!img || !frame || naturalSize.w === 0 || naturalSize.h === 0) {
      onApply(activeSrc);
      return;
    }

    const canvas = document.createElement("canvas");
    canvas.width = outW;
    canvas.height = outH;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      onApply(activeSrc);
      return;
    }

    const activeFw = frame.clientWidth || outW;
    const activeFh = frame.clientHeight || outH;
    const scaleX = outW / activeFw;
    const scaleY = outH / activeFh;

    const effW = isQuarterTurn ? naturalSize.h : naturalSize.w;
    const effH = isQuarterTurn ? naturalSize.w : naturalSize.h;
    const baseScale = Math.max(outW / effW, outH / effH);
    const drawnW = naturalSize.w * baseScale * zoom;
    const drawnH = naturalSize.h * baseScale * zoom;

    ctx.fillStyle = "#141926";
    ctx.fillRect(0, 0, outW, outH);

    ctx.save();
    ctx.filter = filterString;
    ctx.translate(outW / 2 + offset.x * scaleX, outH / 2 + offset.y * scaleY);
    ctx.rotate((totalDeg * Math.PI) / 180);
    ctx.drawImage(img, -drawnW / 2, -drawnH / 2, drawnW, drawnH);
    ctx.restore();

    if (vignette > 0) {
      const rOuter = Math.hypot(outW / 2, outH / 2);
      const grad = ctx.createRadialGradient(
        outW / 2,
        outH / 2,
        rOuter * 0.3,
        outW / 2,
        outH / 2,
        rOuter,
      );
      grad.addColorStop(0, "rgba(0,0,0,0)");
      grad.addColorStop(1, `rgba(0,0,0,${(vignette / 100) * 0.72})`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, outW, outH);
    }

    try {
      const result = canvas.toDataURL("image/jpeg", 0.85);
      onApply(result);
    } catch {
      onApply(activeSrc);
    }
  };

  return {
    activeSrc,
    loadFile,
    zoom,
    setZoom,
    rotation,
    rotateQuarter,
    straighten,
    setStraighten,
    brightness,
    setBrightness,
    contrast,
    setContrast,
    saturation,
    setSaturation,
    vignette,
    setVignette,
    adjustmentSliders,
    offset,
    setNaturalSize,
    imgDimensions,
    filterString,
    totalDeg,
    isAdjusted,
    dragging,
    frameRef,
    imgRef,
    isAvatar,
    resetFrame: resetAllAdjustments,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handleApplyCrop,
  };
}
