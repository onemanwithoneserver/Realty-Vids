import { useEffect, useMemo, useRef, useState } from "react";
import {
  getInsightBySlug,
  incrementInsightHelpful,
  useInsightsStore,
  type InsightArticle,
  type InsightGalleryItem,
} from "../../../lib/insights-store";
import type { SelectedVideo, VideoFormat, VideoKind } from "../../../lib/types";
import { getRelatedVideoInsights, type InsightAuthorRef } from "../data";

export const page = { path: "/insights/read", label: "Insights Read" } as const;

export interface InsightDetailProps {
  slug?: string;
  initialMediaMode?: "photo" | "video";
  initialTab?: "overview" | "takeaways" | "images" | "related-videos" | "engage";
  scrollToComments?: boolean;
  saved: Set<string>;
  toggle: (id: string) => void;
  onBack: () => void;
  onOpenInsight: (slug: string, openVideo?: boolean) => void;
  onSelectTag?: (tag: string) => void;
  onVideo: (kind: VideoKind, format?: VideoFormat, selected?: SelectedVideo) => void;
  onManageInsights?: () => void;
  onOpenAuthor?: (author: InsightAuthorRef) => void;
  onEnquire?: () => void;
}

export function useInsightDetailState(
  slug?: string,
  initialMediaMode: "photo" | "video" = "video",
) {
  const allInsights = useInsightsStore();
  const article: InsightArticle | null = useMemo(() => {
    if (!slug) return allInsights[0] ?? null;
    return (
      allInsights.find((item) => item.slug === slug || item.id === slug) ??
      getInsightBySlug(slug)
    );
  }, [allInsights, slug]);

  const relatedVideos = useMemo(() => {
    if (!article) return [];
    return getRelatedVideoInsights(article, allInsights);
  }, [allInsights, article]);

  const upNextVideos = useMemo(() => relatedVideos.slice(0, 4), [relatedVideos]);

  const visualImages: InsightGalleryItem[] = useMemo(() => {
    if (!article) return [];
    if (article.gallery.length > 0) return article.gallery;
    return [{ url: article.coverImage, caption: article.coverCaption || article.title }];
  }, [article]);

  const defaultMode: "photo" | "video" =
    article?.videoSrc ? (initialMediaMode === "photo" ? "photo" : "video") : "photo";

  const [mediaMode, setMediaMode] = useState<"photo" | "video">(defaultMode);
  const [autoPlayVideo, setAutoPlayVideo] = useState(initialMediaMode === "video");
  const [votedHelpful, setVotedHelpful] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<{ url: string; caption: string } | null>(
    null,
  );
  const [isPlayingInline, setIsPlayingInline] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const nextMode: "photo" | "video" =
      article?.videoSrc ? (initialMediaMode === "photo" ? "photo" : "video") : "photo";
    setMediaMode(nextMode);
    setAutoPlayVideo(initialMediaMode === "video");
    setVotedHelpful(false);
    setLightboxImage(null);
    setIsPlayingInline(false);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [article?.id, article?.videoSrc, initialMediaMode]);

  const handleVoteHelpful = () => {
    if (!article || votedHelpful) return;
    incrementInsightHelpful(article.id);
    setVotedHelpful(true);
  };

  const scrollToSection = (sectionId: string) => {
    if (typeof document === "undefined") return;
    const el = document.getElementById(`insight-sec-${sectionId}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return {
    article,
    relatedVideos,
    upNextVideos,
    visualImages,
    mediaMode,
    setMediaMode,
    autoPlayVideo,
    setAutoPlayVideo,
    votedHelpful,
    handleVoteHelpful,
    lightboxImage,
    setLightboxImage,
    videoRef,
    isPlayingInline,
    setIsPlayingInline,
    scrollToSection,
  };
}
