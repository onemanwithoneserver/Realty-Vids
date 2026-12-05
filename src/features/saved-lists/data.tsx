import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { IconName } from "../../components/common/data";

export const page = { path: "/lists", label: "Upload Video" } as const;

export type UploadFormatId = "short" | "long";
export type ReleaseModeId = "public" | "verified" | "scheduled";

export const UPLOAD_FORMATS: readonly {
  id: UploadFormatId;
  label: string;
  aspectLabel: string;
  hint: string;
  icon: IconName;
}[] = [
  {
    id: "short",
    label: "Short Reel",
    aspectLabel: "9:16 Vertical",
    hint: "Quick walkthroughs, sky-deck moments & highlights",
    icon: "shortVideo",
  },
  {
    id: "long",
    label: "Cinema Film",
    aspectLabel: "16:9 Widescreen",
    hint: "Full architectural tours & developer briefings",
    icon: "longVideo",
  },
] as const;

export const UPLOAD_STEPS = [
  { step: 1, code: "01", label: "Format & Cut" },
  { step: 2, code: "02", label: "Title & Story" },
  { step: 3, code: "03", label: "Property & Address" },
  { step: 4, code: "04", label: "Final Release" },
] as const;

export const RELEASE_MODES: readonly {
  id: ReleaseModeId;
  label: string;
  badge: string;
  hint: string;
}[] = [
  {
    id: "public",
    label: "Public Premiere",
    badge: "Recommended",
    hint: "Live immediately across For You, Discover & Visual Search",
  },
  {
    id: "verified",
    label: "Verified Buyers Only",
    badge: "Private",
    hint: "Exclusive preview limited to RERA-verified high-intent buyers",
  },
  {
    id: "scheduled",
    label: "Schedule Release",
    badge: "Timed",
    hint: "Queue your film to premiere automatically at a set date & time",
  },
] as const;

export const STUDIO_HASHTAGS = [
  "#WorliSeafront",
  "#VerifiedListing",
  "#LuxuryVillas",
  "#Architecture",
  "#NewLaunch",
  "#SampleFlatTour",
] as const;

export const STUDIO_TOPICS = ["My Home", "Architecture", "Investment", "Education"] as const;

const CUSTOM_CHANNELS_STORAGE_KEY = "rv_upload_custom_channels";

export interface PropertyAddress {
  building: string;
  street: string;
  locality: string;
  city: string;
  state: string;
  postalCode: string;
}

export interface AddressPreset {
  id: string;
  label: string;
  address: PropertyAddress;
}

export const ADDRESS_PRESETS: readonly AddressPreset[] = [
  {
    id: "aurelia",
    label: "Aurelia Residences · Worli, Mumbai",
    address: {
      building: "Aurelia Residences, Tower B",
      street: "Dr. Annie Besant Road, Sea Face Frontage",
      locality: "Worli",
      city: "Mumbai",
      state: "Maharashtra",
      postalCode: "400018",
    },
  },
  {
    id: "reserve",
    label: "The Reserve Coastal Villas · Alibaug",
    address: {
      building: "The Reserve Coastal Villas, Plot 14",
      street: "Mandwa Jetty Coastal Road",
      locality: "Sasawane, Alibaug",
      city: "Raigad",
      state: "Maharashtra",
      postalCode: "402201",
    },
  },
  {
    id: "grove",
    label: "The Grove Courtyard Homes · Bengaluru",
    address: {
      building: "The Grove Courtyard Residences",
      street: "100 Feet Road, HAL 2nd Stage",
      locality: "Indiranagar",
      city: "Bengaluru",
      state: "Karnataka",
      postalCode: "560038",
    },
  },
  {
    id: "aravalli",
    label: "Aravalli Ridge Estates · Gurugram",
    address: {
      building: "Aravalli Ridge Penthouse Enclave",
      street: "Golf Course Extension Road, Sector 65",
      locality: "Golf Course Ext.",
      city: "Gurugram",
      state: "Haryana",
      postalCode: "122018",
    },
  },
  {
    id: "jubilee",
    label: "Jubilee Crest Sky Villas · Hyderabad",
    address: {
      building: "Jubilee Crest Sky Villas",
      street: "Road No. 45, Near KBR Park",
      locality: "Jubilee Hills",
      city: "Hyderabad",
      state: "Telangana",
      postalCode: "500033",
    },
  },
  {
    id: "casamare",
    label: "Casa Maré Portuguese Villas · Goa",
    address: {
      building: "Casa Maré Heritage Estate",
      street: "Bouta Waddo, Palm Grove Lane",
      locality: "Assagao",
      city: "North Goa",
      state: "Goa",
      postalCode: "403507",
    },
  },
] as const;

export function formatCompleteAddress(addr: PropertyAddress): string {
  const line1 = [addr.building.trim(), addr.street.trim()].filter(Boolean).join(", ");
  const line2 = [addr.locality.trim(), addr.city.trim()].filter(Boolean).join(", ");
  const line3 = [addr.state.trim(), addr.postalCode.trim()].filter(Boolean).join(" ");
  return [line1, line2, line3].filter(Boolean).join(", ");
}

export function formatShortAddress(addr: PropertyAddress): string {
  const parts = [addr.locality.trim(), addr.city.trim()].filter(Boolean);
  if (parts.length > 0) return parts.join(" · ");
  return addr.building.trim() || "Custom Location";
}

export interface UploadedVideoMeta {
  url: string;
  name: string;
  sizeBytes: number;
  mimeType: string;
  durationSec: number;
  width: number;
  height: number;
}

export function formatFileSize(bytes: number): string {
  if (bytes <= 0) return "0 MB";
  const mb = bytes / (1024 * 1024);
  if (mb < 1) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${mb.toFixed(1)} MB`;
}

export function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return "0:00";
  const total = Math.round(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

function cleanFileNameToTitle(fileName: string): string {
  const base = fileName.replace(/\.[^/.]+$/, "").replace(/[_-]+/g, " ").trim();
  if (!base) return "";
  return base.charAt(0).toUpperCase() + base.slice(1);
}

function loadCustomChannels(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(CUSTOM_CHANNELS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((x): x is string => typeof x === "string" && x.trim().length > 0);
    }
  } catch {}
  return [];
}

export function useVideoUploadFlow(onShareFeedback: (msg: string) => void) {
  const [video, setVideo] = useState<UploadedVideoMeta | null>(null);
  const [fileError, setFileError] = useState<string>("");

  // Progressive section reveal: 0 = dropzone only, 1..4 = steps unlocked one by one
  const [unlockedStep, setUnlockedStep] = useState<number>(0);
  const [activeStep, setActiveStep] = useState<number>(0);

  const [format, setFormat] = useState<UploadFormatId>("short");
  const [trimEnd, setTrimEnd] = useState<number>(45);
  const [coverTime, setCoverTime] = useState<number>(2);
  const [mutedPreview, setMutedPreview] = useState<boolean>(true);

  const [title, setTitle] = useState<string>("");
  const [caption, setCaption] = useState<string>("");
  const [customChannels, setCustomChannels] = useState<string[]>(() => loadCustomChannels());
  const [topic, setTopic] = useState<string>(STUDIO_TOPICS[0]);

  const [selectedPresetId, setSelectedPresetId] = useState<string>(ADDRESS_PRESETS[0].id);
  const [address, setAddress] = useState<PropertyAddress>({ ...ADDRESS_PRESETS[0].address });
  const [showPricePill, setShowPricePill] = useState<boolean>(true);

  const [releaseMode, setReleaseMode] = useState<ReleaseModeId>("public");
  const [scheduleDate, setScheduleDate] = useState<string>("2026-12-10");
  const [scheduleTime, setScheduleTime] = useState<string>("18:00");
  const [allowEnquiries, setAllowEnquiries] = useState<boolean>(true);
  const [shareToCities, setShareToCities] = useState<boolean>(true);
  const [enableHdr, setEnableHdr] = useState<boolean>(true);
  const [hideCounts, setHideCounts] = useState<boolean>(false);

  const [publishState, setPublishState] = useState<"idle" | "uploading" | "blast" | "done">("idle");
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const publishTimersRef = useRef<number[]>([]);

  const channels = useMemo(() => {
    const merged = [...STUDIO_TOPICS, ...customChannels];
    return [...new Set(merged)];
  }, [customChannels]);

  const clearPublishTimers = useCallback(() => {
    publishTimersRef.current.forEach((id) => window.clearTimeout(id));
    publishTimersRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      clearPublishTimers();
      if (video?.url) URL.revokeObjectURL(video.url);
    };
  }, [clearPublishTimers, video?.url]);

  const handleVideoPick = useCallback(
    (file: File | undefined | null) => {
      if (!file) return;
      if (!file.type.startsWith("video/")) {
        setFileError("Please upload a valid video file (MP4, MOV, or WebM).");
        return;
      }
      clearPublishTimers();
      setFileError("");
      const url = URL.createObjectURL(file);
      setVideo((prev) => {
        if (prev?.url) URL.revokeObjectURL(prev.url);
        return {
          url,
          name: file.name,
          sizeBytes: file.size,
          mimeType: file.type,
          durationSec: 0,
          width: 0,
          height: 0,
        };
      });
      setTitle((prev) => prev || cleanFileNameToTitle(file.name));
      setPublishState("idle");
      setUploadProgress(0);
      setUnlockedStep(1);
      setActiveStep(1);
    },
    [clearPublishTimers],
  );

  const handleVideoMetadata = useCallback((durationSec: number, width: number, height: number) => {
    setVideo((prev) => {
      if (!prev) return prev;
      return { ...prev, durationSec, width, height };
    });
    if (width > 0 && height > 0) {
      setFormat(height >= width ? "short" : "long");
    }
    if (durationSec > 0) {
      const clampedEnd = Math.max(5, Math.min(Math.round(durationSec), 180));
      setTrimEnd(clampedEnd);
      setCoverTime(Math.min(2, Math.floor(durationSec / 2)));
    }
  }, []);

  const resetUpload = useCallback(() => {
    clearPublishTimers();
    setVideo((prev) => {
      if (prev?.url) URL.revokeObjectURL(prev.url);
      return null;
    });
    setFileError("");
    setUnlockedStep(0);
    setActiveStep(0);
    setTitle("");
    setCaption("");
    setPublishState("idle");
    setUploadProgress(0);
  }, [clearPublishTimers]);

  const advanceToStep = useCallback((nextStep: number) => {
    const clamped = Math.max(1, Math.min(4, nextStep));
    setUnlockedStep((prev) => Math.max(prev, clamped));
    setActiveStep(clamped);
  }, []);

  const selectStep = useCallback(
    (step: number) => {
      if (step <= unlockedStep) setActiveStep(step);
    },
    [unlockedStep],
  );

  const addCustomChannel = useCallback(
    (rawName: string) => {
      const trimmed = rawName.trim().slice(0, 28);
      if (!trimmed) return false;
      const existing = channels.find((c) => c.toLowerCase() === trimmed.toLowerCase());
      if (existing) {
        setTopic(existing);
        return true;
      }
      setCustomChannels((prev) => {
        const next = [...prev, trimmed];
        try {
          localStorage.setItem(CUSTOM_CHANNELS_STORAGE_KEY, JSON.stringify(next));
        } catch {}
        return next;
      });
      setTopic(trimmed);
      onShareFeedback(`Created Editorial Channel "${trimmed}"`);
      return true;
    },
    [channels, onShareFeedback],
  );

  const removeCustomChannel = useCallback((channelName: string) => {
    setCustomChannels((prev) => {
      const next = prev.filter((c) => c !== channelName);
      try {
        localStorage.setItem(CUSTOM_CHANNELS_STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
    setTopic((curr) => (curr === channelName ? STUDIO_TOPICS[0] : curr));
  }, []);

  const applyAddressPreset = useCallback((presetId: string) => {
    const preset = ADDRESS_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setSelectedPresetId(preset.id);
    setAddress({ ...preset.address });
  }, []);

  const updateAddressField = useCallback((field: keyof PropertyAddress, value: string) => {
    setSelectedPresetId("custom");
    setAddress((prev) => ({ ...prev, [field]: value }));
  }, []);

  const appendHashtag = useCallback((tag: string) => {
    setCaption((prev) => {
      if (prev.includes(tag)) return prev;
      return `${prev.trim()} ${tag}`.trim();
    });
  }, []);

  const publishVideo = useCallback(() => {
    if (!video || publishState === "uploading" || publishState === "blast") return;
    clearPublishTimers();
    setPublishState("uploading");
    setUploadProgress(4);

    // Smooth continuous progression from start (0%) to finish (100%)
    const checkpoints: [number, number][] = [
      [140, 14],
      [340, 28],
      [580, 46],
      [840, 65],
      [1120, 82],
      [1400, 95],
      [1620, 100],
    ];

    checkpoints.forEach(([delay, pct]) => {
      const id = window.setTimeout(() => setUploadProgress(pct), delay);
      publishTimersRef.current.push(id);
    });

    // Trigger celebratory blast burst right as the file symbol reaches 100%
    const blastId = window.setTimeout(() => {
      setPublishState("blast");
    }, 1780);
    publishTimersRef.current.push(blastId);

    // Transition smoothly to the published confirmation card after the blast blooms
    const doneId = window.setTimeout(() => {
      setPublishState("done");
      onShareFeedback(
        `Published "${title.trim() || cleanFileNameToTitle(video.name) || "Property Film"}"`,
      );
    }, 2850);
    publishTimersRef.current.push(doneId);
  }, [clearPublishTimers, onShareFeedback, publishState, title, video]);

  const maxTrim = video && video.durationSec > 0 ? Math.max(5, Math.round(video.durationSec)) : 90;
  const completeAddress = useMemo(() => formatCompleteAddress(address), [address]);
  const shortAddress = useMemo(() => formatShortAddress(address), [address]);

  return {
    video,
    fileError,
    unlockedStep,
    activeStep,
    format,
    setFormat,
    trimEnd,
    setTrimEnd,
    maxTrim,
    coverTime,
    setCoverTime,
    mutedPreview,
    setMutedPreview,
    title,
    setTitle,
    caption,
    setCaption,
    channels,
    customChannels,
    topic,
    setTopic,
    addCustomChannel,
    removeCustomChannel,
    selectedPresetId,
    address,
    completeAddress,
    shortAddress,
    applyAddressPreset,
    updateAddressField,
    showPricePill,
    setShowPricePill,
    releaseMode,
    setReleaseMode,
    scheduleDate,
    setScheduleDate,
    scheduleTime,
    setScheduleTime,
    allowEnquiries,
    setAllowEnquiries,
    shareToCities,
    setShareToCities,
    enableHdr,
    setEnableHdr,
    hideCounts,
    setHideCounts,
    publishState,
    uploadProgress,
    handleVideoPick,
    handleVideoMetadata,
    resetUpload,
    advanceToStep,
    selectStep,
    appendHashtag,
    publishVideo,
  };
}

export interface SavedListsProps {
  saved: Set<string>;
  onBack: () => void;
  onCreate: () => void;
  onProject: () => void;
  onVideo: () => void;
}
