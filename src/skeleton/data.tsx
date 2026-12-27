import { useEffect, useRef, useState } from "react";

export type PageSkeletonVariant = "grid" | "feed" | "detail" | "profile" | "list";

function prefersReducedMotionNow(): boolean {
  return (
    typeof window !== "undefined" &&
    Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)
  );
}

export function useBriefSkeleton(
  triggerKey: string | number,
  durationMs = 240,
  initialLoad = true,
): boolean {
  const [loading, setLoading] = useState(() => initialLoad && !prefersReducedMotionNow());
  const firstRenderRef = useRef(true);

  useEffect(() => {
    if (prefersReducedMotionNow()) {
      setLoading(false);
      return;
    }
    if (firstRenderRef.current) {
      firstRenderRef.current = false;
      if (!initialLoad) return;
    }
    setLoading(true);
    const timer = window.setTimeout(() => setLoading(false), durationMs);
    return () => window.clearTimeout(timer);
  }, [triggerKey, durationMs, initialLoad]);

  return loading;
}
