import { useEffect, useMemo, useRef, useState } from "react";
import { GALLERY_POOL } from "./assets";
import type { CuratedRow, VerticalVideoItem, VideoKind } from "./types";

export interface InfiniteFeedEntry<T> {
  item: T;
  renderKey: string;
  cycleIndex: number;
}

export function useInfiniteFeedItems<T extends { id: string }>(
  items: readonly T[],
  resetKey: string,
  initialBatch = 6,
  batchStep = 6,
) {
  const [visibleCount, setVisibleCount] = useState(initialBatch);
  const [loadingMore, setLoadingMore] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setVisibleCount(initialBatch);
    setLoadingMore(false);
  }, [initialBatch, resetKey]);

  useEffect(() => {
    if (items.length === 0) return;
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    let timer: number | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setLoadingMore(true);
        timer = window.setTimeout(() => {
          setVisibleCount((current) => current + batchStep);
          setLoadingMore(false);
        }, 220);
      },
      { rootMargin: "520px 0px" },
    );

    observer.observe(sentinel);
    return () => {
      observer.disconnect();
      if (timer) window.clearTimeout(timer);
    };
  }, [batchStep, items.length, visibleCount]);

  const entries: InfiniteFeedEntry<T>[] = useMemo(() => {
    if (items.length === 0) return [];
    return Array.from({ length: visibleCount }, (_, idx) => {
      const sourceIndex = idx % items.length;
      const item = items[sourceIndex];
      return {
        item,
        renderKey: `${item.id}-inf-${idx}`,
        cycleIndex: Math.floor(idx / items.length),
      };
    });
  }, [items, visibleCount]);

  const loadMore = () => setVisibleCount((current) => current + batchStep);

  return { entries, loadingMore, sentinelRef, loadMore };
}

export function createCuratedRow(
  eyebrow: string,
  title: string,
  videoTitles: string[],
  imageOffset: number,
  labels: string[],
  contexts: string[],
): CuratedRow {
  const creators = ["Realty Vids Studios", "Verification Desk", "Mira Shah", "Aarav Mehta"];
  return {
    eyebrow,
    title,
    videos: videoTitles.map(
      (videoTitle, index) =>
        [
          GALLERY_POOL[(imageOffset + index) % GALLERY_POOL.length],
          videoTitle,
          creators[index % creators.length],
          contexts[index % contexts.length],
          `0${3 + index}:${[18, 42, 27, 54][index % 4]}`,
          labels[index % labels.length],
        ] as const,
    ),
  };
}

export function buildVerticalPool(
  prefix: string,
  titles: string[],
  kind: VideoKind,
  categories: string[],
  locations: string[],
  creators: string[],
  imageOffset: number,
  verified = false,
): VerticalVideoItem[] {
  return titles.map((title, index) => {
    const duration = `${String(2 + (index % 7)).padStart(2, "0")}:${String(
      12 + ((index * 13) % 47),
    ).padStart(2, "0")}`;
    const category = categories[index % categories.length];
    const location = locations[index % locations.length];
    const creator = creators[index % creators.length];
    return {
      id: `${prefix}-${index + 1}`,
      title,
      creator,
      creatorMeta: `${category} · ${location}`,
      poster: GALLERY_POOL[(imageOffset + index) % GALLERY_POOL.length],
      eyebrow: `${category.toUpperCase()} · ${duration}`,
      kind,
      format: index % 4 === 2 ? "portrait" : "landscape",
      category,
      location,
      contextTitle: kind === "education" ? category : `${location} Market Brief`,
      contextMeta:
        kind === "opportunity"
          ? `₹${[18, 24, 36, 52][index % 4]}L documented benefit · Independently reviewed`
          : kind === "education"
            ? `${2 + (index % 5)} key takeaways · Video learning series`
            : `${["2 & 3 BHK", "3 BHK", "4 BHK", "2,400 sq ft"][index % 4]} · Updated today`,
      engagement: `${(1.2 + index * 0.4).toFixed(1)}K`,
      verified,
    };
  });
}
