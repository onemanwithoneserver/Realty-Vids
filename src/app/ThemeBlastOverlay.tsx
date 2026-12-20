import { createPortal } from "react-dom";
import { AnimatePresence, m } from "framer-motion";
import { RV_EASE } from "../components/common";
import type { AppTheme } from "../lib/types";

export interface ThemeBlastWave {
  id: number;
  x: number;
  y: number;
  endRadius: number;
  targetTheme: AppTheme;
  useFallbackCurtain: boolean;
}

export function ThemeBlastOverlay({ wave }: { wave: ThemeBlastWave | null }) {
  if (typeof document === "undefined") return null;

  const isToDark = wave?.targetTheme === "dark";

  return createPortal(
    <AnimatePresence>
      {wave && (
        <div
          key={wave.id}
          aria-hidden="true"
          className="fixed inset-0 z-[999] pointer-events-none overflow-hidden"
        >
          {!wave.useFallbackCurtain && (
            <span
              style={{
                left: wave.x - 24,
                top: wave.y - 24,
                viewTransitionName: "theme-blast-ring",
                borderColor: isToDark ? "rgba(255,122,133,0.85)" : "rgba(245,158,11,0.8)",
                boxShadow: isToDark
                  ? "0 0 18px rgba(200,30,50,0.45), inset 0 0 12px rgba(255,122,133,0.32)"
                  : "0 0 18px rgba(245,158,11,0.45), inset 0 0 12px rgba(251,191,36,0.32)",
              }}
              className="fixed w-12 h-12 rounded-full border pointer-events-none"
            />
          )}

          {wave.useFallbackCurtain && (
            <>
              <m.div
                initial={{
                  clipPath: `circle(0px at ${wave.x}px ${wave.y}px)`,
                  opacity: 0.44,
                }}
                animate={{
                  clipPath: `circle(${wave.endRadius}px at ${wave.x}px ${wave.y}px)`,
                  opacity: 0,
                }}
                transition={{ duration: 0.65, ease: RV_EASE }}
                style={{
                  backgroundColor: isToDark ? "#060811" : "#f2f5fc",
                }}
                className="absolute inset-0"
              />

              <m.span
                initial={{
                  width: 24,
                  height: 24,
                  x: -12,
                  y: -12,
                  opacity: 0.92,
                  scale: 1,
                }}
                animate={{
                  scale: Math.max(12, Math.round(wave.endRadius / 13)),
                  opacity: 0,
                }}
                transition={{ duration: 0.66, ease: RV_EASE }}
                style={{
                  left: wave.x,
                  top: wave.y,
                  borderColor: isToDark ? "rgba(255,122,133,0.75)" : "rgba(200,30,50,0.65)",
                  boxShadow: isToDark
                    ? "0 0 24px rgba(200,30,50,0.45)"
                    : "0 0 24px rgba(245,158,11,0.35)",
                }}
                className="absolute rounded-full border-2"
              />
            </>
          )}
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
