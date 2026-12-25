import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { shortenSearchLabel, type SectionSearchPreviewItem } from "../../components/common";
import {
  INSIGHT_CATEGORIES_META,
  INSIGHT_CONTENT_TYPES,
  type InsightArticle,
  type InsightCategoryId,
  type InsightContentType,
} from "../../lib/insights-store";
import type { SelectedVideo, VideoFormat, VideoKind } from "../../lib/types";

export const page = { path: "/insights", label: "Insights" } as const;

export type InsightFormatFilter = "All Formats" | InsightContentType;
export type InsightSortMode = "latest" | "popular" | "video";

export const INSIGHT_FORMAT_FILTERS: readonly InsightFormatFilter[] = [
  "All Formats",
  ...INSIGHT_CONTENT_TYPES,
] as const;

export const INSIGHT_SORT_OPTIONS: readonly { id: InsightSortMode; label: string }[] = [
  { id: "latest", label: "Latest" },
  { id: "popular", label: "Most Read" },
  { id: "video", label: "With Video" },
] as const;

export function getCategoryMeta(category: InsightCategoryId) {
  return (
    INSIGHT_CATEGORIES_META.find((item) => item.id === category) ?? INSIGHT_CATEGORIES_META[0]
  );
}

export function formatViewsCompact(count: number): string {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1).replace(/\.0$/, "")}k reads`;
  }
  return `${count} reads`;
}

export function truncateWords(text: string, maxWords: number): string {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length <= maxWords) return text.trim();
  const slice = words.slice(0, maxWords).join(" ").replace(/[,;:\-–—]+$/, "");
  return `${slice}...`;
}

export function buildInsightSearchPreview(
  articles: readonly InsightArticle[],
  onSelectArticle: (article: InsightArticle) => void,
  onSelectAuthor?: (article: InsightArticle) => void,
): SectionSearchPreviewItem[] {
  const seenUsers = new Set<string>();
  const userRows: SectionSearchPreviewItem[] = [];
  const newsRows: SectionSearchPreviewItem[] = [];

  for (const article of articles) {
    if (!seenUsers.has(article.authorName) && userRows.length < 3) {
      seenUsers.add(article.authorName);
      userRows.push({
        id: `user-${article.id}`,
        kind: "user",
        sectionLabel: article.authorRole,
        title: article.authorName,
        subtitle: shortenSearchLabel(article.title, 5),
        onSelect: () => (onSelectAuthor ? onSelectAuthor(article) : onSelectArticle(article)),
      });
    }

    if (newsRows.length < 5) {
      newsRows.push({
        id: article.id,
        kind: "news",
        sectionLabel: `${article.category} · ${article.contentType}`,
        title: shortenSearchLabel(article.title, 6),
        subtitle: `${article.authorName} · ${article.readTime}`,
        onSelect: () => onSelectArticle(article),
      });
    }
  }

  return [...newsRows, ...userRows];
}

export function getRelatedInsights(
  current: InsightArticle,
  all: readonly InsightArticle[],
  limit = 6,
): InsightArticle[] {
  const published = all.filter((item) => item.status === "published" && item.id !== current.id);
  const currentTags = new Set(current.tags.map((t) => t.toLowerCase()));

  const scored = published.map((item) => {
    let score = 0;
    if (item.category === current.category) score += 4;
    if (item.contentType === current.contentType) score += 2;
    if (item.videoSrc) score += 2;
    for (const tag of item.tags) {
      if (currentTags.has(tag.toLowerCase())) score += 2;
    }
    if (item.featured) score += 1;
    return { item, score };
  });

  scored.sort((a, b) => b.score - a.score || b.item.viewsCount - a.item.viewsCount);
  return scored.slice(0, limit).map((entry) => entry.item);
}

export function getRelatedVideoInsights(
  current: InsightArticle,
  all: readonly InsightArticle[],
): InsightArticle[] {
  const published = all.filter((item) => item.status === "published" && item.id !== current.id);
  const currentTags = new Set(current.tags.map((t) => t.toLowerCase()));

  const scored = published.map((item) => {
    let score = 0;
    if (item.videoSrc) score += 5;
    if (item.category === current.category) score += 4;
    if (item.contentType === current.contentType) score += 2;
    for (const tag of item.tags) {
      if (currentTags.has(tag.toLowerCase())) score += 2;
    }
    return { item, score };
  });

  scored.sort((a, b) => b.score - a.score || b.item.viewsCount - a.item.viewsCount);
  return interleaveShortAndLongInsights(scored.map((entry) => entry.item));
}

export function interleaveShortAndLongInsights<T extends InsightArticle>(items: readonly T[]): T[] {
  const shorts = items.filter((item) => item.videoFormat === "portrait");
  const longs = items.filter((item) => item.videoFormat !== "portrait");
  if (shorts.length === 0 || longs.length === 0) return [...items];

  const mixed: T[] = [];
  const maxLen = Math.max(shorts.length, longs.length);
  for (let i = 0; i < maxLen; i += 1) {
    if (i < longs.length) mixed.push(longs[i]);
    if (i < shorts.length) mixed.push(shorts[i]);
  }
  return mixed;
}

export interface InfiniteFeedEntry<T extends InsightArticle = InsightArticle> {
  key: string;
  article: T;
  cycle: number;
}

export function useInfiniteInsightsFeed<T extends InsightArticle>(
  sourceItems: readonly T[],
  resetKey: string,
  initialBatch = 6,
  stepBatch = 6,
) {
  const [visibleCount, setVisibleCount] = useState(initialBatch);
  const [loadingMore, setLoadingMore] = useState(false);
  const [sentinelNode, setSentinelNode] = useState<HTMLDivElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const loadingRef = useRef(false);

  const sentinelRef = useCallback((node: HTMLDivElement | null) => {
    setSentinelNode(node);
  }, []);

  const clearPendingTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    loadingRef.current = false;
  }, []);

  useEffect(() => {
    clearPendingTimer();
    setVisibleCount(initialBatch);
    setLoadingMore(false);
  }, [clearPendingTimer, resetKey, initialBatch]);

  useEffect(() => clearPendingTimer, [clearPendingTimer]);

  useEffect(() => {
    if (!sentinelNode || sourceItems.length === 0) return;

    const triggerLoad = () => {
      if (loadingRef.current) return;
      loadingRef.current = true;
      setLoadingMore(true);
      timerRef.current = window.setTimeout(() => {
        setVisibleCount((prev) => prev + stepBatch);
        setLoadingMore(false);
        loadingRef.current = false;
        timerRef.current = null;
      }, 260);
    };

    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          triggerLoad();
        }
      },
      { rootMargin: "260px 0px" },
    );

    observer.observe(sentinelNode);
    return () => observer.disconnect();
  }, [sentinelNode, sourceItems.length, stepBatch, resetKey, visibleCount]);

  const entries: InfiniteFeedEntry<T>[] = useMemo(() => {
    if (sourceItems.length === 0) return [];
    const total = Math.max(initialBatch, visibleCount);
    const list: InfiniteFeedEntry<T>[] = [];
    for (let i = 0; i < total; i += 1) {
      const cycle = Math.floor(i / sourceItems.length);
      const article = sourceItems[i % sourceItems.length];
      list.push({
        key: `${article.id}-c${cycle}-i${i}`,
        article,
        cycle,
      });
    }
    return list;
  }, [initialBatch, sourceItems, visibleCount]);

  return {
    entries,
    loadingMore,
    sentinelRef,
  };
}

export interface InsightAuthorRef {
  name: string;
  role?: string;
  avatar?: string;
}

export interface InsightMediaFrameProps {
  src: string;
  alt: string;
  isShort?: boolean;
  compact?: boolean;
  loading?: "lazy" | "eager";
  className?: string;
  children?: ReactNode;
}

export function InsightMediaFrame({
  src,
  alt,
  isShort = false,
  compact = false,
  loading = "lazy",
  className = "",
  children,
}: InsightMediaFrameProps) {
  return (
    <div className={`relative overflow-hidden bg-[#0c0f17] ${className}`}>
      {isShort ? (
        <>
          <img
            src={src}
            alt=""
            aria-hidden="true"
            loading={loading}
            className="absolute inset-0 w-full h-full object-cover scale-110 blur-[10px] opacity-55 pointer-events-none"
          />
          <div className="absolute inset-0 bg-black/30 pointer-events-none" />
          <div
            className={`relative z-[1] w-full h-full flex items-center justify-center ${
              compact ? "py-1" : "py-2"
            }`}
          >
            <img
              src={src}
              alt={alt}
              loading={loading}
              className="h-full aspect-[9/16] rounded-[4px] object-cover ring-1 ring-white/30 shadow-[0_4px_12px_rgba(0,0,0,0.45)] group-hover:scale-[1.04] transition-transform duration-500 ease-out"
            />
          </div>
        </>
      ) : (
        <>
          <img
            src={src}
            alt={alt}
            loading={loading}
            className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out"
          />
          <div className="absolute inset-0 bg-black/15 group-hover:bg-black/5 transition-colors pointer-events-none" />
        </>
      )}
      {children}
    </div>
  );
}

export interface InsightsProps {
  saved: Set<string>;
  toggle: (id: string) => void;
  onVideo: (kind: VideoKind, format?: VideoFormat, selected?: SelectedVideo) => void;
  onOpenInsight: (slug: string, openVideo?: boolean) => void;
  onManageInsights?: () => void;
  onOpenAuthor?: (author: InsightAuthorRef) => void;
  onEnquire?: () => void;
  initialTag?: string;
  previewPaused?: boolean;
}
