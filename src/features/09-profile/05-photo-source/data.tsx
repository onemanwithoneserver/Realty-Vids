import { useEffect, useRef, useState } from "react";

export interface PhotoSourceModalProps {
  isOpen: boolean;
  avatarImage: string;
  initials: string;
  onPickFile: () => void;
  onCaptureDataUrl: (dataUrl: string) => void;
  onRemovePhoto?: () => void;
  onClose: () => void;
}

export function usePhotoSourceState({
  isOpen,
  onCaptureDataUrl,
  onClose,
}: Pick<PhotoSourceModalProps, "isOpen" | "onCaptureDataUrl" | "onClose">) {
  const [mode, setMode] = useState<"choose" | "camera">("choose");
  const [cameraError, setCameraError] = useState("");
  const [cameraReady, setCameraReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const captureInputRef = useRef<HTMLInputElement>(null);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraReady(false);
  };

  useEffect(() => {
    if (!isOpen) {
      stopCamera();
      setMode("choose");
      setCameraError("");
      return;
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      stopCamera();
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || mode !== "camera") {
      stopCamera();
      return;
    }

    let cancelled = false;

    const startCamera = async () => {
      setCameraError("");
      setCameraReady(false);
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setCameraError("Live webcam unavailable in this browser. Use device capture or file upload.");
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user", width: { ideal: 960 }, height: { ideal: 960 } },
          audio: false,
        });
        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play().catch(() => undefined);
          setCameraReady(true);
        }
      } catch {
        if (!cancelled) {
          setCameraError("Camera access was denied or no camera was detected.");
        }
      }
    };

    void startCamera();

    return () => {
      cancelled = true;
      stopCamera();
    };
  }, [isOpen, mode]);

  const handleCaptureFrame = () => {
    const video = videoRef.current;
    if (!video || video.videoWidth === 0 || video.videoHeight === 0) return;

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const dataUrl = canvas.toDataURL("image/png", 0.92);
    stopCamera();
    onClose();
    onCaptureDataUrl(dataUrl);
  };

  const handleFallbackCaptureFile = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") return;
      onClose();
      onCaptureDataUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  return {
    mode,
    setMode,
    cameraError,
    cameraReady,
    videoRef,
    captureInputRef,
    handleCaptureFrame,
    handleFallbackCaptureFile,
  };
}
