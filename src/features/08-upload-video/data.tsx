import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { IMAGES } from "../../lib/assets";
import {
  attachVideoToInsight,
  createEmptyInsightDraft,
  saveInsightArticle,
  slugifyInsight,
  useInsightsStore,
  type InsightArticle,
  type InsightCategoryId,
  type InsightContentType,
} from "../../lib/insights-store";
import { useProjectsCatalog, type RealEstateProject } from "../../lib/project-catalog";
import { setSelectedProjectId } from "../../lib/project-config-store";
import {
  captureVideoFramePoster,
  startGlobalFilmUpload,
  undoPublishedFilm,
  useUploadStore,
} from "../../lib/upload-store";
import type { FeedbackOptions } from "../../lib/viewport";
import { saveCustomFeedTab } from "../01-feed/data";
import type { IconName } from "../../components/common/data";
import type { Tab3DIconId } from "../../components/common";

export const page = { path: "/lists", label: "Upload Video" } as const;

export type UploadFormatId = "short" | "long";
export type ReleaseModeId = "public" | "verified" | "scheduled";
export type ThumbnailModeId = "video" | "custom";
export type ProjectLinkMode = "project" | "insight" | "standalone";
export type InsightLinkAction = "attach" | "create";
export type ProjectVideoPlacement = "hero" | "plans-media" | "site-progress" | "related";

export const PROJECT_VIDEO_PLACEMENTS: readonly {
  id: ProjectVideoPlacement;
  label: string;
  badge: string;
  hint: string;
  icon3d: Tab3DIconId;
}[] = [
  {
    id: "hero",
    label: "Hero Walkthrough",
    badge: "Overview",
    hint: "Primary film at top of project page",
    icon3d: "primaryMarket",
  },
  {
    id: "plans-media",
    label: "Plans & Media",
    badge: "Gallery",
    hint: "Attached inside Plans & Media tab",
    icon3d: "allProperties",
  },
  {
    id: "site-progress",
    label: "Site Progress",
    badge: "Updates",
    hint: "Construction & site milestone reel",
    icon3d: "marketUpdates",
  },
  {
    id: "related",
    label: "Related Videos",
    badge: "Explore",
    hint: "Shown in project walkthrough list",
    icon3d: "expertTalks",
  },
] as const;

export interface VideoFrameThumb {
  time: number;
  url: string;
}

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

export const UPLOAD_STEPS: readonly {
  step: number;
  code: string;
  label: string;
  icon3d: Tab3DIconId;
}[] = [
  { step: 1, code: "01", label: "Format & Cut", icon3d: "expertTalks" },
  { step: 2, code: "02", label: "Title & Story", icon3d: "learn" },
  { step: 3, code: "03", label: "Link Content", icon3d: "settingsProjectConfig" },
  { step: 4, code: "04", label: "Final Release", icon3d: "earlyLaunches" },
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
    badge: "Instant",
    hint: "Live across feeds & search",
  },
  {
    id: "verified",
    label: "Verified Buyers",
    badge: "Private",
    hint: "RERA-verified buyers only",
  },
  {
    id: "scheduled",
    label: "Schedule Release",
    badge: "Timed",
    hint: "Auto-publish at set date & time",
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
  return addr.building.trim() || "Property Location";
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

export function useVideoUploadFlow(
  onShareFeedback: (msg: string, options?: FeedbackOptions) => void,
  onPublished?: () => void,
) {
  const store = useUploadStore();
  const { projects, saveProject } = useProjectsCatalog();
  const insights = useInsightsStore();
  const [video, setVideo] = useState<UploadedVideoMeta | null>(null);
  const [fileError, setFileError] = useState<string>("");

  const preservedUrlsRef = useRef<Set<string>>(new Set());
  const mountedRef = useRef<boolean>(true);
  const stepLoadingTimerRef = useRef<number | null>(null);
  const onPublishedRef = useRef(onPublished);
  onPublishedRef.current = onPublished;

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (stepLoadingTimerRef.current !== null) {
        window.clearTimeout(stepLoadingTimerRef.current);
      }
    };
  }, []);

  const [unlockedStep, setUnlockedStep] = useState<number>(0);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [stepDirection, setStepDirection] = useState<1 | -1>(1);
  const [sectionLoading, setSectionLoading] = useState<boolean>(false);

  const [linkMode, setLinkMode] = useState<ProjectLinkMode>("project");
  const [projectTypeFilter, setProjectTypeFilter] = useState<string>("all");
  const [linkedProjectId, setLinkedProjectId] = useState<string>("");
  const [linkedPlacement, setLinkedPlacement] = useState<ProjectVideoPlacement>("plans-media");

  const [insightAction, setInsightAction] = useState<InsightLinkAction>("attach");
  const [linkedInsightId, setLinkedInsightId] = useState<string>("");
  const [insightCategory, setInsightCategory] = useState<InsightCategoryId>("Learn");
  const [insightContentType, setInsightContentType] = useState<InsightContentType>("Video Lesson");
  const [insightSubtitle, setInsightSubtitle] = useState<string>("");
  const [insightTakeaway, setInsightTakeaway] = useState<string>("");
  const [updateInsightCover, setUpdateInsightCover] = useState<boolean>(true);

  const [format, setFormat] = useState<UploadFormatId>("short");
  const [trimEnd, setTrimEnd] = useState<number>(45);
  const [coverTime, setCoverTime] = useState<number>(2);
  const [mutedPreview, setMutedPreview] = useState<boolean>(true);
  const [capturedPoster, setCapturedPoster] = useState<string>("");
  const [thumbnailMode, setThumbnailMode] = useState<ThumbnailModeId>("video");
  const [customThumbnail, setCustomThumbnail] = useState<string>("");
  const [videoThumbnails, setVideoThumbnails] = useState<VideoFrameThumb[]>([]);
  const frameExtractRunRef = useRef<number>(0);

  const [title, setTitle] = useState<string>("");
  const [caption, setCaption] = useState<string>("");
  const [customChannels, setCustomChannels] = useState<string[]>(() => loadCustomChannels());
  const [topic, setTopic] = useState<string>(STUDIO_TOPICS[0]);

  const [selectedPresetId, setSelectedPresetId] = useState<string>("custom");
  const [address, setAddress] = useState<PropertyAddress>({
    building: "",
    street: "",
    locality: "",
    city: "",
    state: "",
    postalCode: "",
  });
  const [showPricePill, setShowPricePill] = useState<boolean>(true);

  const [releaseMode, setReleaseMode] = useState<ReleaseModeId>("public");
  const [scheduleDate, setScheduleDate] = useState<string>("2026-12-10");
  const [scheduleTime, setScheduleTime] = useState<string>("18:00");
  const [allowEnquiries, setAllowEnquiries] = useState<boolean>(true);
  const [shareToCities, setShareToCities] = useState<boolean>(true);
  const [enableHdr, setEnableHdr] = useState<boolean>(true);
  const [hideCounts, setHideCounts] = useState<boolean>(false);

  const [localDone, setLocalDone] = useState<boolean>(false);

  const channels = useMemo(() => {
    const merged = [...STUDIO_TOPICS, ...customChannels];
    return [...new Set(merged)];
  }, [customChannels]);

  const filteredProjects = useMemo<RealEstateProject[]>(() => {
    if (projectTypeFilter === "all") return projects;
    return projects.filter((p) => p.propertyType === projectTypeFilter);
  }, [projectTypeFilter, projects]);

  const linkedProject = useMemo<RealEstateProject | null>(
    () => projects.find((p) => p.id === linkedProjectId) ?? null,
    [linkedProjectId, projects],
  );

  const linkedInsight = useMemo<InsightArticle | null>(
    () => insights.find((item) => item.id === linkedInsightId) ?? insights[0] ?? null,
    [insights, linkedInsightId],
  );

  const selectLinkedProject = useCallback(
    (projectId: string) => {
      setLinkedProjectId(projectId);
      const found = projects.find((p) => p.id === projectId);
      if (found) {
        setLinkMode("project");
        setSelectedPresetId("custom");
        setAddress((prev) => ({
          ...prev,
          building: found.title,
          locality: found.locationInfo?.microMarket || found.location,
          city: found.city,
          street: found.locationInfo?.address || prev.street,
          postalCode: found.locationInfo?.pincode || prev.postalCode,
        }));
      }
    },
    [projects],
  );

  const triggerStepTransition = useCallback((fn: () => void) => {
    if (stepLoadingTimerRef.current !== null) {
      window.clearTimeout(stepLoadingTimerRef.current);
    }
    fn();
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      setSectionLoading(false);
      return;
    }
    setSectionLoading(true);
    stepLoadingTimerRef.current = window.setTimeout(() => {
      setSectionLoading(false);
      stepLoadingTimerRef.current = null;
    }, 160);
  }, []);

  useEffect(() => {
    return () => {
      if (video?.url && !preservedUrlsRef.current.has(video.url)) {
        URL.revokeObjectURL(video.url);
      }
    };
  }, [video?.url]);

  const handleVideoPick = useCallback((file: File | undefined | null) => {
    if (!file) return;
    if (!file.type.startsWith("video/")) {
      setFileError("Please upload a valid video file (MP4, MOV, or WebM).");
      return;
    }
    setFileError("");
    setCapturedPoster("");
    setCustomThumbnail("");
    setThumbnailMode("video");
    setVideoThumbnails([]);
    frameExtractRunRef.current += 1;
    setLocalDone(false);

    const url = URL.createObjectURL(file);
    setVideo((prev) => {
      if (prev?.url && !preservedUrlsRef.current.has(prev.url)) {
        URL.revokeObjectURL(prev.url);
      }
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
    setTitle(cleanFileNameToTitle(file.name));
    setUnlockedStep(1);
    setActiveStep(1);
  }, []);

  const handleVideoMetadata = useCallback(
    (durationSec: number, width: number, height: number, videoEl?: HTMLVideoElement | null) => {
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
      if (videoEl) {
        const snap = captureVideoFramePoster(videoEl, "");
        if (snap) setCapturedPoster(snap);
      }

      if (durationSec > 0 && video?.url) {
        const runId = ++frameExtractRunRef.current;
        const ratios = [0.12, 0.35, 0.6, 0.85];
        const sampler = document.createElement("video");
        sampler.muted = true;
        sampler.playsInline = true;
        sampler.preload = "auto";
        sampler.src = video.url;

        const captureSequence = async () => {
          const collected: VideoFrameThumb[] = [];
          await new Promise<void>((resolve) => {
            if (sampler.readyState >= 1) {
              resolve();
              return;
            }
            const onReady = () => {
              sampler.removeEventListener("loadeddata", onReady);
              resolve();
            };
            sampler.addEventListener("loadeddata", onReady);
            window.setTimeout(resolve, 1200);
          });

          for (const ratio of ratios) {
            if (frameExtractRunRef.current !== runId) break;
            const targetSec = Math.max(
              0.2,
              Math.min(durationSec - 0.2, Math.round(durationSec * ratio * 10) / 10),
            );
            await new Promise<void>((resolve) => {
              let settled = false;
              const finish = () => {
                if (settled) return;
                settled = true;
                sampler.removeEventListener("seeked", finish);
                resolve();
              };
              sampler.addEventListener("seeked", finish);
              try {
                sampler.currentTime = targetSec;
              } catch {
                finish();
              }
              window.setTimeout(finish, 900);
            });
            if (frameExtractRunRef.current !== runId) break;
            const frameUrl = captureVideoFramePoster(sampler, "");
            if (frameUrl) {
              collected.push({ time: Math.round(targetSec), url: frameUrl });
            }
          }

          sampler.removeAttribute("src");
          sampler.load();
          if (frameExtractRunRef.current === runId && collected.length > 0) {
            setVideoThumbnails(collected);
          }
        };

        captureSequence().catch(() => {});
      }
    },
    [video?.url],
  );

  const updateCapturedPoster = useCallback((videoEl: HTMLVideoElement | null) => {
    const snap = captureVideoFramePoster(videoEl, "");
    if (snap) setCapturedPoster(snap);
  }, []);

  const handleCustomThumbnailPick = useCallback(
    (file: File | undefined | null) => {
      if (!file) return;
      if (!file.type.startsWith("image/")) {
        onShareFeedback("Please choose a PNG, JPG, or WebP image.");
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setCustomThumbnail(reader.result);
          setThumbnailMode("custom");
        }
      };
      reader.readAsDataURL(file);
    },
    [onShareFeedback],
  );

  const selectVideoThumbnail = useCallback(
    (thumb: VideoFrameThumb) => {
      setThumbnailMode("video");
      setCoverTime(thumb.time);
      setCapturedPoster(thumb.url);
    },
    [],
  );

  const resetUpload = useCallback(() => {
    frameExtractRunRef.current += 1;
    setVideo((prev) => {
      if (prev?.url && !preservedUrlsRef.current.has(prev.url)) {
        URL.revokeObjectURL(prev.url);
      }
      return null;
    });
    setCapturedPoster("");
    setCustomThumbnail("");
    setThumbnailMode("video");
    setVideoThumbnails([]);
    setFileError("");
    setUnlockedStep(0);
    setActiveStep(0);
    setStepDirection(1);
    setTitle("");
    setCaption("");
    setLinkedProjectId("");
    setProjectTypeFilter("all");
    setLinkMode("project");
    setLinkedPlacement("plans-media");
    setInsightAction("attach");
    setLinkedInsightId("");
    setInsightCategory("Learn");
    setInsightContentType("Video Lesson");
    setInsightSubtitle("");
    setInsightTakeaway("");
    setUpdateInsightCover(true);
    setLocalDone(false);
  }, []);

  const scrollUploadTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const advanceToStep = useCallback(
    (nextStep: number) => {
      const clamped = Math.max(1, Math.min(4, nextStep));
      triggerStepTransition(() => {
        setStepDirection(clamped >= activeStep ? 1 : -1);
        setUnlockedStep((prev) => Math.max(prev, clamped));
        setActiveStep(clamped);
      });
      scrollUploadTop();
    },
    [activeStep, scrollUploadTop, triggerStepTransition],
  );

  const selectStep = useCallback(
    (step: number) => {
      if (step <= unlockedStep) {
        if (step !== activeStep) {
          triggerStepTransition(() => {
            setStepDirection(step >= activeStep ? 1 : -1);
            setActiveStep(step);
          });
          scrollUploadTop();
        }
      }
    },
    [activeStep, scrollUploadTop, triggerStepTransition, unlockedStep],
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
      saveCustomFeedTab(trimmed);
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

  const completeAddress = useMemo(() => formatCompleteAddress(address), [address]);
  const shortAddress = useMemo(() => formatShortAddress(address), [address]);

  const publishVideo = useCallback(
    (previewEl?: HTMLVideoElement | null) => {
      if (!video || store.activeJob) return;
      preservedUrlsRef.current.add(video.url);

      if (!["Education", "My Home", "Investment"].includes(topic)) {
        saveCustomFeedTab(topic);
      }

      const freshPoster =
        thumbnailMode === "custom" && customThumbnail
          ? customThumbnail
          : capturedPoster || captureVideoFramePoster(previewEl ?? null, "") || IMAGES.tower;
      const activeMode =
        RELEASE_MODES.find((m) => m.id === releaseMode) ?? RELEASE_MODES[0];
      const finalTitle = title.trim() || cleanFileNameToTitle(video.name) || "Property Film";
      const placementMeta =
        PROJECT_VIDEO_PLACEMENTS.find((p) => p.id === linkedPlacement) ??
        PROJECT_VIDEO_PLACEMENTS[1];
      const activeLinkedProject = linkMode === "project" ? linkedProject : null;
      const durationStr = formatDuration(trimEnd || video.durationSec || 45);
      let linkedInsightLabel = "";

      if (linkMode === "insight") {
        if (insightAction === "attach" && linkedInsight) {
          attachVideoToInsight(linkedInsight.id, {
            videoSrc: video.url,
            videoPoster: freshPoster,
            videoDuration: durationStr,
            videoTitle: finalTitle,
            updateCover: updateInsightCover,
          });
          linkedInsightLabel = linkedInsight.title;
        } else {
          const baseDraft = createEmptyInsightDraft();
          const savedInsight = saveInsightArticle({
            ...baseDraft,
            title: finalTitle,
            slug: slugifyInsight(finalTitle),
            subtitle: insightSubtitle.trim() || caption.trim() || finalTitle,
            summary: caption.trim() || insightSubtitle.trim() || finalTitle,
            category: insightCategory,
            contentType: insightContentType,
            status: "published",
            coverImage: freshPoster,
            coverCaption: `${finalTitle} · Video briefing`,
            videoSrc: video.url,
            videoPoster: freshPoster,
            videoDuration: durationStr,
            videoTitle: finalTitle,
            keyTakeaways: insightTakeaway.trim()
              ? [insightTakeaway.trim()]
              : [`Video explainer covering ${finalTitle}.`],
            sections: [
              {
                id: `sec-${Date.now()}`,
                heading: "Video Briefing Notes",
                paragraphs: [
                  caption.trim() ||
                    insightSubtitle.trim() ||
                    `Watch the full ${durationStr} video briefing for structured educational insights on ${finalTitle}.`,
                ],
              },
            ],
            tags: [insightCategory, insightContentType],
          });
          linkedInsightLabel = savedInsight.title;
        }
      }

      if (activeLinkedProject) {
        const newVideoEntry = {
          id: `vid-upload-${Date.now().toString(36)}`,
          image: freshPoster,
          videoSrc: video.url,
          title: finalTitle,
          category: placementMeta.label,
          duration: durationStr,
          summary: caption.trim() || `${activeLinkedProject.title} · ${placementMeta.label}`,
        };
        const updatedVideos =
          linkedPlacement === "hero"
            ? [newVideoEntry, ...activeLinkedProject.videos]
            : [...activeLinkedProject.videos, newVideoEntry];
        saveProject({
          ...activeLinkedProject,
          videoSrc: linkedPlacement === "hero" ? video.url : activeLinkedProject.videoSrc,
          thumbnail: linkedPlacement === "hero" ? freshPoster : activeLinkedProject.thumbnail,
          videos: updatedVideos,
          videoCount: updatedVideos.length,
        });
        setSelectedProjectId(activeLinkedProject.id);
      }

      startGlobalFilmUpload(
        {
          title: finalTitle,
          caption: caption.trim() || completeAddress,
          topic: linkMode === "insight" ? "Education" : topic,
          format: format === "short" ? "portrait" : "landscape",
          duration: durationStr,
          videoSrc: video.url,
          poster: freshPoster,
          building:
            address.building.trim() ||
            activeLinkedProject?.title ||
            (linkMode === "insight" ? `Insights · ${insightCategory}` : "Verified Residence"),
          shortAddress,
          completeAddress,
          releaseModeLabel:
            releaseMode === "scheduled"
              ? `Scheduled · ${scheduleDate} ${scheduleTime}`
              : activeMode.label,
          allowEnquiries,
          showPricePill,
          hideCounts,
          linkedProjectId: activeLinkedProject?.id,
          linkedProjectTitle: activeLinkedProject?.title,
          linkedPropertyType: activeLinkedProject?.propertyType,
          linkedPlacement: activeLinkedProject
            ? placementMeta.label
            : linkMode === "insight"
              ? `Insights · ${insightCategory}`
              : undefined,
        },
        {
          fileName: video.name,
          fileSizeLabel: formatFileSize(video.sizeBytes),
        },
        (published) => {
          const linkedNote = activeLinkedProject
            ? ` & linked to ${activeLinkedProject.title} (${placementMeta.label})`
            : linkedInsightLabel
              ? ` & published to Insights ("${linkedInsightLabel}")`
              : "";
          onShareFeedback(`Published "${published.title}"${linkedNote}`, {
            durationMs: 7000,
            action: {
              label: "Undo",
              onAction: () => {
                const removed = undoPublishedFilm(published.id);
                if (removed) {
                  onShareFeedback(`Upload undone for "${removed.title}"`);
                }
              },
            },
          });
          if (mountedRef.current) {
            setLocalDone(true);
            onPublishedRef.current?.();
          }
        },
      );
      scrollUploadTop();
    },
    [
      address.building,
      allowEnquiries,
      caption,
      capturedPoster,
      completeAddress,
      customThumbnail,
      format,
      hideCounts,
      insightAction,
      insightCategory,
      insightContentType,
      insightSubtitle,
      insightTakeaway,
      linkMode,
      linkedInsight,
      linkedPlacement,
      linkedProject,
      onShareFeedback,
      releaseMode,
      saveProject,
      scheduleDate,
      scheduleTime,
      scrollUploadTop,
      shortAddress,
      showPricePill,
      store.activeJob,
      thumbnailMode,
      title,
      topic,
      trimEnd,
      updateInsightCover,
      video,
    ],
  );

  const maxTrim = video && video.durationSec > 0 ? Math.max(5, Math.round(video.durationSec)) : 90;
  const publishState: "idle" | "uploading" | "blast" | "done" = store.activeJob
    ? store.activeJob.phase
    : localDone
      ? "done"
      : "idle";
  const uploadProgress = store.activeJob ? store.activeJob.progress : localDone ? 100 : 0;

  return {
    video,
    fileError,
    unlockedStep,
    activeStep,
    stepDirection,
    sectionLoading,
    projects,
    filteredProjects,
    linkMode,
    setLinkMode,
    projectTypeFilter,
    setProjectTypeFilter,
    linkedProjectId,
    linkedProject,
    selectLinkedProject,
    linkedPlacement,
    setLinkedPlacement,
    insights,
    insightAction,
    setInsightAction,
    linkedInsightId,
    setLinkedInsightId,
    linkedInsight,
    insightCategory,
    setInsightCategory,
    insightContentType,
    setInsightContentType,
    insightSubtitle,
    setInsightSubtitle,
    insightTakeaway,
    setInsightTakeaway,
    updateInsightCover,
    setUpdateInsightCover,
    format,
    setFormat,
    trimEnd,
    setTrimEnd,
    maxTrim,
    coverTime,
    setCoverTime,
    mutedPreview,
    setMutedPreview,
    capturedPoster,
    thumbnailMode,
    setThumbnailMode,
    customThumbnail,
    setCustomThumbnail,
    videoThumbnails,
    handleCustomThumbnailPick,
    selectVideoThumbnail,
    updateCapturedPoster,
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
  onPublished?: () => void;
  onConfigureProject?: () => void;
  onConfigureInsights?: () => void;
}
