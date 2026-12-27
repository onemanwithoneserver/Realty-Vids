import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { getThemeBrandAssets } from "../lib/assets";
import type { AppTheme } from "../lib/types";
import { useViewport } from "../lib/viewport";
import type { PageSkeletonVariant } from "./data";

export function MobileOpeningSkeleton({
  theme,
  visible,
}: {
  theme: AppTheme;
  visible: boolean;
}) {
  const { isPreviewFrame } = useViewport();
  const reduceMotion = useReducedMotion();
  const brand = getThemeBrandAssets(theme);

  return (
    <AnimatePresence>
      {visible && (
        <m.div
          key="mobile-opening-skeleton"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0.1 : 0.24, ease: [0.22, 1, 0.36, 1] }}
          role="status"
          aria-busy="true"
          aria-label="Loading Realty Vids"
          className={`fixed inset-0 z-[180] bg-[var(--bg-page)] flex items-center justify-center p-6 ${
            isPreviewFrame ? "mx-auto w-full max-w-[430px] border-x border-[var(--border-subtle)]" : ""
          }`}
        >
          <m.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center text-center gap-3.5 select-none"
          >
            <img
              src={brand.symbol}
              alt="Realty Vids"
              className="w-16 h-16 object-contain shrink-0"
            />
            <h1 className="text-[26px] font-bold tracking-[-0.03em] text-[var(--text-primary)] leading-none">
              Realty Vids
            </h1>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}

export function MobilePageSkeleton({
  variant = "grid",
}: {
  variant?: PageSkeletonVariant;
}) {
  if (variant === "feed") {
    return (
      <div className="rv-page-mobile !py-0 !px-2 !pt-0 space-y-3" aria-busy="true" aria-label="Loading feed">
        <div className="py-2 flex items-center gap-2 overflow-hidden">
          {[56, 86, 76, 72].map((w) => (
            <div key={w} style={{ width: w }} className="h-[34px] rounded-full rv-skeleton shrink-0" />
          ))}
        </div>
        {[0, 1].map((idx) => (
          <div key={idx} className="ios-card p-3 space-y-2.5">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full rv-skeleton shrink-0" />
              <div className="flex-1 space-y-1.5">
                <div className="h-3 w-32 rv-skeleton" />
                <div className="h-2.5 w-20 rv-skeleton" />
              </div>
            </div>
            <div className="aspect-video w-full rounded-[4px] rv-skeleton" />
            <div className="flex items-center justify-between pt-0.5">
              <div className="h-6 w-24 rounded-full rv-skeleton" />
              <div className="h-6 w-16 rounded-full rv-skeleton" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (variant === "detail") {
    return (
      <div className="rv-page-mobile space-y-3.5" aria-busy="true" aria-label="Loading details">
        <div className="aspect-video w-full rounded-[4px] rv-skeleton" />
        <div className="ios-card p-3.5 space-y-2">
          <div className="h-4.5 w-3/4 rv-skeleton" />
          <div className="h-3 w-1/2 rv-skeleton" />
        </div>
        <div className="ios-card p-3.5 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full rv-skeleton shrink-0" />
          <div className="flex-1 space-y-1.5">
            <div className="h-3.5 w-32 rv-skeleton" />
            <div className="h-2.5 w-20 rv-skeleton" />
          </div>
          <div className="h-8 w-20 rounded-full rv-skeleton shrink-0" />
        </div>
        <MobileCardGridSkeleton count={2} />
      </div>
    );
  }

  if (variant === "profile") {
    return (
      <div className="rv-page-mobile space-y-3.5" aria-busy="true" aria-label="Loading profile">
        <div className="ios-card overflow-hidden">
          <div className="h-28 w-full rv-skeleton rounded-none" />
          <div className="px-4 pb-4 space-y-2.5">
            <div className="w-18 h-18 -mt-9 rounded-full rv-skeleton border-4 border-[var(--bg-elevated)]" />
            <div className="h-4.5 w-40 rv-skeleton" />
            <div className="h-3 w-56 rv-skeleton" />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[0, 1, 2].map((idx) => (
            <div key={idx} className="aspect-[9/16] rounded-[4px] rv-skeleton" />
          ))}
        </div>
      </div>
    );
  }

  if (variant === "list") {
    return (
      <div className="rv-page-mobile space-y-3" aria-busy="true" aria-label="Loading list">
        <div className="flex items-center justify-between gap-2">
          <div className="h-6 w-32 rv-skeleton" />
          <div className="h-8 w-24 rounded-full rv-skeleton" />
        </div>
        <div className="ios-card divide-y divide-[var(--border-subtle)] overflow-hidden">
          {[0, 1, 2, 3].map((idx) => (
            <div key={idx} className="p-3 flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full rv-skeleton shrink-0" />
              <div className="flex-1 space-y-1.5">
                <div className="h-3.5 w-2/3 rv-skeleton" />
                <div className="h-2.5 w-1/2 rv-skeleton" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="rv-page-mobile space-y-3.5" aria-busy="true" aria-label="Loading page">
      <div className="flex items-center gap-2 overflow-hidden">
        {[68, 92, 82, 76].map((w) => (
          <div key={w} style={{ width: w }} className="h-8 rounded-[4px] rv-skeleton shrink-0" />
        ))}
      </div>
      <div className="aspect-[16/10] w-full rounded-[4px] rv-skeleton" />
      <MobileCardGridSkeleton count={3} />
    </div>
  );
}

export function MobileCardGridSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-3.5" aria-busy="true" aria-label="Loading items">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="ios-card overflow-hidden">
          <div className="aspect-[16/10] rv-skeleton rounded-none" />
          <div className="p-3 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <div className="h-3.5 w-3/5 rv-skeleton" />
              <div className="h-3.5 w-14 rv-skeleton shrink-0" />
            </div>
            <div className="h-3 w-2/5 rv-skeleton" />
          </div>
          <div className="px-3 pb-2.5 pt-2 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)]">
            <div className="flex items-center gap-2">
              <div className="w-5.5 h-5.5 rounded-full rv-skeleton shrink-0" />
              <div className="h-2.5 w-20 rv-skeleton" />
            </div>
            <div className="h-6 w-14 rounded-full rv-skeleton shrink-0" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function MobileDiscoverHeroSkeleton({
  showTabsRow = true,
  cardCount = 3,
}: {
  showTabsRow?: boolean;
  cardCount?: number;
}) {
  return (
    <div className="space-y-3.5" aria-busy="true" aria-label="Loading listings">
      <div className="space-y-2.5">
        <div className="h-[186px] w-full rounded-[4px] rv-skeleton" />
        <div className="ios-card p-3 flex items-center gap-3">
          <div className="w-14 h-14 rounded-[4px] rv-skeleton shrink-0" />
          <div className="flex-1 min-w-0 space-y-1.5">
            <div className="h-3 w-20 rv-skeleton" />
            <div className="h-3.5 w-4/5 rv-skeleton" />
            <div className="flex items-center justify-between pt-0.5">
              <div className="h-3.5 w-16 rv-skeleton" />
              <div className="w-7 h-7 rounded-[4px] rv-skeleton" />
            </div>
          </div>
        </div>
      </div>

      {showTabsRow && (
        <div className="flex items-center gap-1.5 overflow-hidden py-0.5">
          {[74, 68, 72, 64, 78].map((w, i) => (
            <div key={i} style={{ width: w }} className="h-7.5 rounded-[4px] rv-skeleton shrink-0" />
          ))}
        </div>
      )}

      <MobileCardGridSkeleton count={cardCount} />
    </div>
  );
}

export function MobileInsightsHeroSkeleton({
  cardCount = 3,
}: {
  cardCount?: number;
}) {
  return (
    <div className="space-y-3.5" aria-busy="true" aria-label="Loading insights">
      <div className="ios-card overflow-hidden">
        <div className="aspect-[16/9] w-full rv-skeleton rounded-none" />
        <div className="p-3 space-y-2">
          <div className="h-3 w-32 rv-skeleton" />
          <div className="h-4.5 w-4/5 rv-skeleton" />
          <div className="h-3 w-full rv-skeleton" />
          <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-5.5 h-5.5 rounded-full rv-skeleton" />
              <div className="h-3 w-24 rv-skeleton" />
            </div>
            <div className="h-3.5 w-20 rv-skeleton" />
          </div>
        </div>
      </div>

      <div className="ios-card p-3.5 space-y-2.5">
        <div className="h-3.5 w-24 rv-skeleton" />
        <div className="h-4 w-4/5 rv-skeleton" />
        <div className="space-y-2">
          {[0, 1, 2].map((idx) => (
            <div key={idx} className="h-9 w-full rounded-[4px] rv-skeleton" />
          ))}
        </div>
      </div>

      <div className="flex items-center gap-1.5 overflow-hidden py-0.5">
        {[58, 76, 84, 72, 78].map((w, i) => (
          <div key={i} style={{ width: w }} className="h-7.5 rounded-[4px] rv-skeleton shrink-0" />
        ))}
      </div>

      <MobileCardGridSkeleton count={cardCount} />
    </div>
  );
}
