import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { getThemeBrandAssets } from "../lib/assets";
import type { AppTheme } from "../lib/types";
import type { PageSkeletonVariant } from "./data";

export function DesktopOpeningSkeleton({
  theme,
  visible,
}: {
  theme: AppTheme;
  visible: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const brand = getThemeBrandAssets(theme);

  return (
    <AnimatePresence>
      {visible && (
        <m.div
          key="desktop-opening-skeleton"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0.1 : 0.24, ease: [0.22, 1, 0.36, 1] }}
          role="status"
          aria-busy="true"
          aria-label="Loading Realty Vids"
          className="fixed inset-0 z-[180] bg-[var(--bg-page)] flex items-center justify-center p-6"
        >
          <m.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-3 select-none"
          >
            <img
              src={brand.symbol}
              alt="Realty Vids"
              className="w-12 h-12 object-contain shrink-0"
            />
            <h1 className="text-[28px] font-bold tracking-[-0.03em] text-[var(--text-primary)] leading-none">
              Realty Vids
            </h1>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}

export function DesktopPageSkeleton({
  variant = "grid",
}: {
  variant?: PageSkeletonVariant;
}) {
  if (variant === "feed") {
    return (
      <div className="w-full pb-16" aria-busy="true" aria-label="Loading feed">
        <div className="h-16 px-6 lg:px-8 border-b border-[var(--border-subtle)] flex items-center justify-between gap-4">
          <div className="h-9 w-36 rounded-full rv-skeleton" />
          <div className="flex items-center gap-2">
            {[64, 96, 84, 76].map((w) => (
              <div key={w} style={{ width: w }} className="h-9 rounded-full rv-skeleton" />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full rv-skeleton" />
            <div className="w-9 h-9 rounded-full rv-skeleton" />
          </div>
        </div>
        <div className="max-w-[580px] mx-auto pt-4 px-2 space-y-4">
          {[0, 1].map((idx) => (
            <div key={idx} className="ios-card p-4 space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full rv-skeleton shrink-0" />
                <div className="flex-1 space-y-1.5">
                  <div className="h-3.5 w-40 rv-skeleton" />
                  <div className="h-2.5 w-24 rv-skeleton" />
                </div>
              </div>
              <div className="aspect-video w-full rounded-[4px] rv-skeleton" />
              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-2">
                  <div className="h-7 w-16 rounded-full rv-skeleton" />
                  <div className="h-7 w-16 rounded-full rv-skeleton" />
                </div>
                <div className="h-7 w-20 rounded-full rv-skeleton" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (variant === "detail") {
    return (
      <div className="rv-page space-y-5" aria-busy="true" aria-label="Loading details">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
          <div className="xl:col-span-8 space-y-3">
            <div className="aspect-video w-full rounded-[4px] rv-skeleton" />
            <div className="ios-card p-4 space-y-2.5">
              <div className="h-5 w-2/3 rv-skeleton" />
              <div className="h-3.5 w-1/3 rv-skeleton" />
            </div>
          </div>
          <div className="xl:col-span-4 space-y-3">
            <div className="ios-card p-4 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full rv-skeleton shrink-0" />
                <div className="flex-1 space-y-1.5">
                  <div className="h-3.5 w-32 rv-skeleton" />
                  <div className="h-3 w-24 rv-skeleton" />
                </div>
              </div>
              <div className="h-9 w-full rounded-full rv-skeleton" />
              <div className="h-9 w-full rounded-full rv-skeleton" />
            </div>
          </div>
        </div>
        <DesktopCardGridSkeleton count={3} />
      </div>
    );
  }

  if (variant === "profile") {
    return (
      <div className="rv-page" aria-busy="true" aria-label="Loading profile">
        <div className="max-w-[940px] mx-auto space-y-5">
          <div className="ios-card overflow-hidden">
            <div className="h-40 w-full rv-skeleton rounded-none" />
            <div className="px-6 pb-6">
              <div className="flex items-end justify-between gap-4 -mt-12">
                <div className="w-24 h-24 rounded-full rv-skeleton border-4 border-[var(--bg-elevated)]" />
                <div className="flex gap-2">
                  <div className="h-9 w-24 rounded-full rv-skeleton" />
                  <div className="h-9 w-28 rounded-full rv-skeleton" />
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <div className="h-5 w-48 rv-skeleton" />
                <div className="h-3.5 w-72 rv-skeleton" />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {[0, 1, 2, 3].map((idx) => (
              <div key={idx} className="aspect-[9/16] rounded-[4px] rv-skeleton" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (variant === "list") {
    return (
      <div className="rv-page space-y-4" aria-busy="true" aria-label="Loading list">
        <div className="flex items-center justify-between gap-4">
          <div className="h-7 w-40 rv-skeleton" />
          <div className="flex gap-2">
            <div className="h-9 w-28 rounded-[4px] rv-skeleton" />
            <div className="h-9 w-28 rounded-[4px] rv-skeleton" />
          </div>
        </div>
        <div className="ios-card divide-y divide-[var(--border-subtle)] overflow-hidden">
          {[0, 1, 2, 3, 4].map((idx) => (
            <div key={idx} className="px-4 py-3.5 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full rv-skeleton shrink-0" />
              <div className="flex-1 space-y-1.5 min-w-0">
                <div className="h-3.5 w-2/5 rv-skeleton" />
                <div className="h-3 w-3/5 rv-skeleton" />
              </div>
              <div className="h-7 w-20 rounded-full rv-skeleton shrink-0" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="rv-page space-y-5" aria-busy="true" aria-label="Loading page">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {[88, 108, 96, 92].map((w) => (
            <div key={w} style={{ width: w }} className="h-8 rounded-[4px] rv-skeleton" />
          ))}
        </div>
        <div className="h-9 w-64 rounded-full rv-skeleton" />
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <div className="xl:col-span-8 aspect-[16/9] rounded-[4px] rv-skeleton" />
        <div className="xl:col-span-4 ios-card p-5 space-y-3">
          <div className="h-4 w-28 rv-skeleton" />
          <div className="h-5 w-4/5 rv-skeleton" />
          <div className="space-y-2 pt-2">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-10 w-full rounded-[4px] rv-skeleton" />
            ))}
          </div>
        </div>
      </div>
      <DesktopCardGridSkeleton count={6} />
    </div>
  );
}

export function DesktopCardGridSkeleton({
  count = 6,
  columns = "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
  portrait = false,
}: {
  count?: number;
  columns?: string;
  portrait?: boolean;
}) {
  return (
    <div className={`grid ${columns} gap-5`} aria-busy="true" aria-label="Loading items">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="ios-card overflow-hidden flex flex-col justify-between">
          <div>
            <div
              className={`${
                portrait ? "aspect-[9/14]" : "aspect-[16/10]"
              } rv-skeleton rounded-none`}
            />
            <div className="p-3 pb-2 space-y-1.5">
              <div className="flex items-center justify-between gap-3">
                <div className="h-3.5 w-3/5 rv-skeleton" />
                <div className="h-3.5 w-16 rv-skeleton shrink-0" />
              </div>
              <div className="h-3 w-2/5 rv-skeleton" />
            </div>
          </div>
          <div className="px-3 pb-2.5 pt-2 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)]">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full rv-skeleton shrink-0" />
              <div className="h-3 w-20 rv-skeleton" />
            </div>
            <div className="h-6 w-14 rounded-full rv-skeleton shrink-0" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function DesktopDiscoverHeroSkeleton({
  showTabsRow = true,
  cardCount = 6,
}: {
  showTabsRow?: boolean;
  cardCount?: number;
}) {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Loading listings">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
        <div className="xl:col-span-7 relative min-h-[320px] rounded-[4px] overflow-hidden rv-skeleton" />
        <div className="xl:col-span-5 flex flex-col justify-between gap-4">
          <div className="flex-1 min-h-[150px] rounded-[4px] rv-skeleton" />
          <div className="rounded-[4px] ios-card p-4 flex items-center gap-4">
            <div className="w-[80px] h-[80px] rounded-[4px] rv-skeleton shrink-0" />
            <div className="flex-1 min-w-0 space-y-2">
              <div className="flex items-center gap-2">
                <div className="h-4 w-16 rounded-[2px] rv-skeleton" />
                <div className="h-3 w-24 rv-skeleton" />
              </div>
              <div className="h-4 w-4/5 rv-skeleton" />
              <div className="h-3 w-3/5 rv-skeleton" />
              <div className="flex items-center justify-between pt-1">
                <div className="h-4 w-20 rv-skeleton" />
                <div className="w-8 h-8 rounded-[4px] rv-skeleton" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {showTabsRow && (
        <div className="flex items-center gap-1.5 overflow-hidden py-0.5">
          {[96, 82, 74, 88, 92, 78, 84].map((w, i) => (
            <div key={i} style={{ width: w }} className="h-8 rounded-[4px] rv-skeleton shrink-0" />
          ))}
        </div>
      )}

      <DesktopCardGridSkeleton
        count={cardCount}
        columns="grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
      />
    </div>
  );
}

export function DesktopInsightsHeroSkeleton({
  cardCount = 6,
}: {
  cardCount?: number;
}) {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Loading insights">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
        <div className="xl:col-span-7 ios-card overflow-hidden flex flex-col">
          <div className="min-h-[256px] w-full rv-skeleton rounded-none" />
          <div className="p-4 space-y-2.5">
            <div className="h-3 w-40 rv-skeleton" />
            <div className="h-5 w-4/5 rv-skeleton" />
            <div className="h-3.5 w-full rv-skeleton" />
            <div className="pt-2.5 border-t border-[var(--border-subtle)] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-6.5 h-6.5 rounded-full rv-skeleton" />
                <div className="h-3 w-28 rv-skeleton" />
              </div>
              <div className="h-8 w-28 rounded-full rv-skeleton" />
            </div>
          </div>
        </div>
        <div className="xl:col-span-5 ios-card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="h-4 w-28 rv-skeleton" />
            <div className="h-3 w-12 rv-skeleton" />
          </div>
          <div className="h-5 w-4/5 rv-skeleton" />
          <div className="space-y-2.5">
            {[0, 1, 2, 3].map((idx) => (
              <div key={idx} className="h-11 w-full rounded-[4px] rv-skeleton" />
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2.5">
        <div className="flex items-center gap-1.5 overflow-hidden">
          {[64, 88, 96, 84, 92, 78].map((w, i) => (
            <div key={i} style={{ width: w }} className="h-8 rounded-[4px] rv-skeleton shrink-0" />
          ))}
        </div>
        <div className="w-[158px] h-8 rounded-[4px] rv-skeleton shrink-0" />
      </div>

      <DesktopCardGridSkeleton count={cardCount} />
    </div>
  );
}
