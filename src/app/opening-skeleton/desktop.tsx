import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { RV_EASE } from "../../components/common";
import { getThemeBrandAssets } from "../../lib/assets";
import type { AppTheme } from "../../lib/types";

interface DesktopOpeningSkeletonProps {
  theme: AppTheme;
  visible: boolean;
}

export function DesktopOpeningSkeleton({
  theme,
  visible,
}: DesktopOpeningSkeletonProps) {
  const reduceMotion = useReducedMotion();
  const brand = getThemeBrandAssets(theme);

  return (
    <AnimatePresence>
      {visible && (
        <m.div
          key="desktop-opening-skeleton"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0.1 : 0.24, ease: RV_EASE }}
          role="status"
          aria-busy="true"
          className="fixed inset-0 z-[180] grid place-items-center bg-[var(--bg-page)] p-6"
        >
          <span className="sr-only">Loading Realty Vids</span>

          <m.div
            aria-hidden="true"
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, ease: RV_EASE }}
            className="relative select-none"
          >
            <div className="flex items-center gap-3">
              <img
                src={brand.symbol}
                alt=""
                width={44}
                height={44}
                draggable={false}
                className="block size-11 shrink-0 object-contain"
              />
              <span className="whitespace-nowrap text-[28px] font-bold leading-none tracking-[-0.03em] text-[var(--text-primary)]">
                Realty Vids
              </span>
            </div>
            <div className="absolute left-1/2 top-full mt-7 h-[3px] w-32 -translate-x-1/2 overflow-hidden rounded-full">
              <div className="absolute inset-0 bg-[var(--text-primary)] opacity-10" />
              <m.div
                className="absolute inset-y-0 left-0 w-2/5 rounded-full bg-[var(--text-primary)]"
                initial={{ x: reduceMotion ? "75%" : "-100%" }}
                animate={{ x: reduceMotion ? "75%" : "250%" }}
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : { duration: 1.1, ease: "easeInOut", repeat: Infinity }
                }
              />
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}