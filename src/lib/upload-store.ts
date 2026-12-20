import { useSyncExternalStore } from "react";
import { IMAGES } from "./assets";
import type { VideoFormat } from "./types";

export interface PublishedUserFilm {
  id: string;
  title: string;
  caption: string;
  topic: string;
  format: VideoFormat;
  duration: string;
  videoSrc: string;
  poster: string;
  building: string;
  shortAddress: string;
  completeAddress: string;
  releaseModeLabel: string;
  createdAt: string;
  allowEnquiries: boolean;
  showPricePill: boolean;
  hideCounts: boolean;
  linkedProjectId?: string;
  linkedProjectTitle?: string;
  linkedPropertyType?: string;
  linkedPlacement?: string;
}

export interface ActiveUploadJob {
  id: string;
  title: string;
  fileName: string;
  fileSizeLabel: string;
  topic: string;
  shortAddress: string;
  completeAddress: string;
  poster: string;
  videoSrc: string;
  format: VideoFormat;
  duration: string;
  progress: number;
  secondsLeft: number;
  phase: "uploading" | "blast";
}

interface UploadStoreSnapshot {
  activeJob: ActiveUploadJob | null;
  publishedFilms: readonly PublishedUserFilm[];
  recentPublishedId: string | null;
}

export const UPLOAD_DURATION_MS = 10_000;

let snapshot: UploadStoreSnapshot = {
  activeJob: null,
  publishedFilms: [],
  recentPublishedId: null,
};

const listeners = new Set<() => void>();
let activeRaf: number | null = null;
let blastTimeout: number | null = null;

function emit() {
  listeners.forEach((fn) => fn());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): UploadStoreSnapshot {
  return snapshot;
}

export function useUploadStore(): UploadStoreSnapshot {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export function captureVideoFramePoster(
  videoEl: HTMLVideoElement | null,
  fallback: string = IMAGES.tower,
): string {
  if (!videoEl || videoEl.videoWidth <= 0 || videoEl.videoHeight <= 0) {
    return fallback;
  }
  try {
    const maxDim = 720;
    const scale = Math.min(1, maxDim / Math.max(videoEl.videoWidth, videoEl.videoHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(2, Math.round(videoEl.videoWidth * scale));
    canvas.height = Math.max(2, Math.round(videoEl.videoHeight * scale));
    const ctx = canvas.getContext("2d");
    if (!ctx) return fallback;
    ctx.drawImage(videoEl, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
    return dataUrl && dataUrl.length > 128 ? dataUrl : fallback;
  } catch {
    return fallback;
  }
}

export function undoPublishedFilm(id: string): PublishedUserFilm | null {
  const removed = snapshot.publishedFilms.find((film) => film.id === id) ?? null;
  if (!removed) return null;
  snapshot = {
    ...snapshot,
    publishedFilms: snapshot.publishedFilms.filter((film) => film.id !== id),
    recentPublishedId: snapshot.recentPublishedId === id ? null : snapshot.recentPublishedId,
  };
  emit();
  return removed;
}

export function dismissPublishStatus() {
  if (!snapshot.recentPublishedId) return;
  snapshot = {
    ...snapshot,
    recentPublishedId: null,
  };
  emit();
}

export function startGlobalFilmUpload(
  filmDraft: Omit<PublishedUserFilm, "id" | "createdAt">,
  meta: { fileName: string; fileSizeLabel: string },
  onFinished?: (published: PublishedUserFilm) => void,
) {
  if (activeRaf !== null) {
    window.cancelAnimationFrame(activeRaf);
    activeRaf = null;
  }
  if (blastTimeout !== null) {
    window.clearTimeout(blastTimeout);
    blastTimeout = null;
  }

  const jobId = `user-film-${Date.now()}`;
  const startedAt = performance.now();

  snapshot = {
    ...snapshot,
    activeJob: {
      id: jobId,
      title: filmDraft.title,
      fileName: meta.fileName,
      fileSizeLabel: meta.fileSizeLabel,
      topic: filmDraft.topic,
      shortAddress: filmDraft.shortAddress,
      completeAddress: filmDraft.completeAddress,
      poster: filmDraft.poster,
      videoSrc: filmDraft.videoSrc,
      format: filmDraft.format,
      duration: filmDraft.duration,
      progress: 1,
      secondsLeft: 10,
      phase: "uploading",
    },
  };
  emit();

  const tick = (now: number) => {
    const elapsed = Math.max(0, now - startedAt);
    const ratio = Math.min(1, elapsed / UPLOAD_DURATION_MS);
    const pct = Math.min(100, Math.max(1, Math.round(ratio * 100)));
    const secsLeft = Math.max(0, Math.ceil((UPLOAD_DURATION_MS - elapsed) / 1000));

    if (snapshot.activeJob && snapshot.activeJob.id === jobId) {
      if (
        snapshot.activeJob.progress !== pct ||
        snapshot.activeJob.secondsLeft !== secsLeft
      ) {
        snapshot = {
          ...snapshot,
          activeJob: {
            ...snapshot.activeJob,
            progress: pct,
            secondsLeft: secsLeft,
          },
        };
        emit();
      }
    }

    if (ratio < 1) {
      activeRaf = window.requestAnimationFrame(tick);
      return;
    }

    activeRaf = null;
    if (snapshot.activeJob && snapshot.activeJob.id === jobId) {
      snapshot = {
        ...snapshot,
        activeJob: {
          ...snapshot.activeJob,
          progress: 100,
          secondsLeft: 0,
          phase: "blast",
        },
      };
      emit();
    }

    blastTimeout = window.setTimeout(() => {
      blastTimeout = null;
      const published: PublishedUserFilm = {
        ...filmDraft,
        id: jobId,
        createdAt: "Just now",
      };
      snapshot = {
        activeJob: null,
        publishedFilms: [published, ...snapshot.publishedFilms],
        recentPublishedId: published.id,
      };
      emit();
      onFinished?.(published);
    }, 260);
  };

  activeRaf = window.requestAnimationFrame(tick);
  return jobId;
}
