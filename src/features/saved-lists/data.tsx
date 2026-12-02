import { useCallback, useEffect, useState } from "react";
import { IMAGES, VIDEOS } from "../../lib/assets";
import type { IconName } from "../../components/common/data";

export const page = { path: "/lists", label: "Upload Video" } as const;

export type UploadFormatId = "reel" | "walkthrough" | "story";

export const UPLOAD_FORMATS: readonly {
  id: UploadFormatId;
  label: string;
  aspectLabel: string;
  icon: IconName;
}[] = [
  { id: "reel", label: "Reel / Short", aspectLabel: "9:16 Vertical", icon: "shortVideo" },
  { id: "walkthrough", label: "Walkthrough", aspectLabel: "16:9 Cinema", icon: "longVideo" },
  { id: "story", label: "Site Story", aspectLabel: "15s Update", icon: "spark" },
] as const;

export const SAMPLE_STUDIO_CLIPS = [
  {
    id: "clip-aurelia",
    label: "Aurelia Sky Deck",
    poster: IMAGES.tower,
    videoSrc: VIDEOS.feedBanner,
    duration: "0:48",
    city: "Mumbai · Worli",
    property: "Aurelia Residences",
  },
  {
    id: "clip-reserve",
    label: "The Reserve Pool",
    poster: IMAGES.pool,
    videoSrc: VIDEOS.discoverPrimary,
    duration: "0:54",
    city: "Mumbai · Alibaug",
    property: "The Reserve Coastal Villas",
  },
  {
    id: "clip-grove",
    label: "Indiranagar Grove",
    poster: IMAGES.discover07,
    videoSrc: VIDEOS.discoverSecondary,
    duration: "0:42",
    city: "Bengaluru · Indiranagar",
    property: "The Grove Courtyard Homes",
  },
  {
    id: "clip-goa",
    label: "Casa Maré Goa",
    poster: IMAGES.discover02,
    videoSrc: VIDEOS.insightsBanner,
    duration: "0:36",
    city: "Goa · Assagao",
    property: "Casa Maré Portuguese Villas",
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

export const STUDIO_LOCATIONS = [
  "Mumbai · Worli",
  "Mumbai · Bandra West",
  "Bengaluru · Indiranagar",
  "Delhi NCR · Gurugram",
  "Hyderabad · Jubilee Hills",
  "Pune · Koregaon Park",
  "Goa · Assagao",
] as const;

export const STUDIO_PROJECTS = [
  "Aurelia Residences · Worli",
  "The Reserve Coastal Villas · Alibaug",
  "The Grove Courtyard Homes · Bengaluru",
  "Aravalli Ridge Estates · Gurugram",
  "Jubilee Crest Sky Villas · Hyderabad",
  "Casa Maré Portuguese Villas · Goa",
] as const;

export const STUDIO_TOPICS = ["My Home", "Architecture", "Investment", "Education"] as const;

export interface StudioUploadItem {
  id: string;
  title: string;
  caption: string;
  format: UploadFormatId;
  poster: string;
  videoSrc: string;
  location: string;
  property: string;
  topic: string;
  duration: string;
  status: "Published" | "Draft";
  views: string;
  createdAt: string;
}

export const INITIAL_STUDIO_UPLOADS: readonly StudioUploadItem[] = [
  {
    id: "upload-01",
    title: "Evening light across Aurelia sky deck",
    caption: "Golden hour walk through the 42nd floor sea-facing deck at Aurelia Residences.",
    format: "reel",
    poster: IMAGES.tower,
    videoSrc: VIDEOS.feedBanner,
    location: "Mumbai · Worli",
    property: "Aurelia Residences · Worli",
    topic: "My Home",
    duration: "0:48",
    status: "Published",
    views: "14.2K",
    createdAt: "2h ago",
  },
  {
    id: "upload-02",
    title: "Biophilic courtyard materials tour",
    caption: "Hand-pressed terracotta louvres & natural cross-ventilation notes from Indiranagar.",
    format: "walkthrough",
    poster: IMAGES.discover07,
    videoSrc: VIDEOS.discoverPrimary,
    location: "Bengaluru · Indiranagar",
    property: "The Grove Courtyard Homes · Bengaluru",
    topic: "Architecture",
    duration: "04:18",
    status: "Published",
    views: "8.6K",
    createdAt: "Yesterday",
  },
  {
    id: "upload-03",
    title: "Assagao plunge pool site progress",
    caption: "Quick framing check from Phase I coastal villas before monsoon waterproofing.",
    format: "story",
    poster: IMAGES.pool,
    videoSrc: VIDEOS.discoverSecondary,
    location: "Goa · Assagao",
    property: "Casa Maré Portuguese Villas · Goa",
    topic: "Investment",
    duration: "0:15",
    status: "Draft",
    views: "—",
    createdAt: "Draft saved",
  },
] as const;

export function useUploadStudio(onShareFeedback: (msg: string) => void) {
  const [studioTab, setStudioTab] = useState<"create" | "library">("create");
  const [format, setFormat] = useState<UploadFormatId>("reel");
  const [selectedClipIndex, setSelectedClipIndex] = useState(0);
  const [customFileUrl, setCustomFileUrl] = useState<string | null>(null);
  const [customFileName, setCustomFileName] = useState<string>("");
  const [isImageFile, setIsImageFile] = useState(false);
  const [caption, setCaption] = useState(
    "Sunset proportions from the 42nd floor sky deck — natural cross breeze and unobstructed Arabian Sea views. #WorliSeafront #VerifiedListing",
  );
  const [location, setLocation] = useState<string>(STUDIO_LOCATIONS[0]);
  const [propertyTag, setPropertyTag] = useState<string>(STUDIO_PROJECTS[0]);
  const [topic, setTopic] = useState<string>(STUDIO_TOPICS[0]);
  const [coverIndex, setCoverIndex] = useState(0);
  const [trimEnd, setTrimEnd] = useState(45);
  const [mutedPreview, setMutedPreview] = useState(true);
  const [showPricePill, setShowPricePill] = useState(true);
  const [allowEnquiries, setAllowEnquiries] = useState(true);
  const [shareToCities, setShareToCities] = useState(true);
  const [hideCounts, setHideCounts] = useState(false);
  const [publishState, setPublishState] = useState<"idle" | "uploading" | "done">("idle");
  const [uploads, setUploads] = useState<StudioUploadItem[]>([...INITIAL_STUDIO_UPLOADS]);

  useEffect(() => {
    return () => {
      if (customFileUrl) URL.revokeObjectURL(customFileUrl);
    };
  }, [customFileUrl]);

  const activeSample = SAMPLE_STUDIO_CLIPS[selectedClipIndex] ?? SAMPLE_STUDIO_CLIPS[0];
  const activeVideoSrc = customFileUrl && !isImageFile ? customFileUrl : activeSample.videoSrc;
  const activePoster =
    customFileUrl && isImageFile
      ? customFileUrl
      : (SAMPLE_STUDIO_CLIPS[coverIndex]?.poster ?? activeSample.poster);

  const handleFilePick = useCallback((file: File | undefined | null) => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setCustomFileUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return url;
    });
    setCustomFileName(file.name);
    setIsImageFile(file.type.startsWith("image/"));
  }, []);

  const clearCustomFile = useCallback(() => {
    setCustomFileUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
    setCustomFileName("");
    setIsImageFile(false);
  }, []);

  const appendHashtag = useCallback((tag: string) => {
    setCaption((prev) => {
      if (prev.includes(tag)) return prev;
      return `${prev.trim()} ${tag}`.trim();
    });
  }, []);

  const saveDraft = useCallback(() => {
    const newDraft: StudioUploadItem = {
      id: `upload-${Date.now()}`,
      title: caption.trim().slice(0, 48) || activeSample.label,
      caption: caption.trim() || "Saved draft video",
      format,
      poster: activePoster,
      videoSrc: activeVideoSrc,
      location,
      property: propertyTag,
      topic,
      duration: `0:${String(trimEnd).padStart(2, "0")}`,
      status: "Draft",
      views: "—",
      createdAt: "Just now",
    };
    setUploads((prev) => [newDraft, ...prev]);
    onShareFeedback("Saved draft to your Upload Studio");
  }, [
    activePoster,
    activeSample.label,
    activeVideoSrc,
    caption,
    format,
    location,
    onShareFeedback,
    propertyTag,
    topic,
    trimEnd,
  ]);

  const publishVideo = useCallback(() => {
    setPublishState("uploading");
    window.setTimeout(() => {
      const publishedItem: StudioUploadItem = {
        id: `upload-${Date.now()}`,
        title: caption.trim().slice(0, 52) || activeSample.label,
        caption: caption.trim() || `${propertyTag} walkthrough`,
        format,
        poster: activePoster,
        videoSrc: activeVideoSrc,
        location,
        property: propertyTag,
        topic,
        duration: `0:${String(trimEnd).padStart(2, "0")}`,
        status: "Published",
        views: "1",
        createdAt: "Just now",
      };
      setUploads((prev) => [publishedItem, ...prev]);
      setPublishState("done");
      onShareFeedback(`Uploaded "${publishedItem.title}" to Feed`);
      window.setTimeout(() => {
        setPublishState("idle");
        setStudioTab("library");
      }, 1100);
    }, 850);
  }, [
    activePoster,
    activeSample.label,
    activeVideoSrc,
    caption,
    format,
    location,
    onShareFeedback,
    propertyTag,
    topic,
    trimEnd,
  ]);

  return {
    studioTab,
    setStudioTab,
    format,
    setFormat,
    selectedClipIndex,
    setSelectedClipIndex,
    customFileUrl,
    customFileName,
    isImageFile,
    activeVideoSrc,
    activePoster,
    caption,
    setCaption,
    location,
    setLocation,
    propertyTag,
    setPropertyTag,
    topic,
    setTopic,
    coverIndex,
    setCoverIndex,
    trimEnd,
    setTrimEnd,
    mutedPreview,
    setMutedPreview,
    showPricePill,
    setShowPricePill,
    allowEnquiries,
    setAllowEnquiries,
    shareToCities,
    setShareToCities,
    hideCounts,
    setHideCounts,
    publishState,
    uploads,
    handleFilePick,
    clearCustomFile,
    appendHashtag,
    saveDraft,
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
