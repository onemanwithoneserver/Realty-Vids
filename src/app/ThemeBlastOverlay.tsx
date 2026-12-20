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

const ROCK_SHARDS = [
  { angle: -82, dist: 128, size: 12, rot: -145, delay: 0, clip: "polygon(50% 0%, 100% 38%, 82% 100%, 14% 88%, 0% 32%)" },
  { angle: -42, dist: 156, size: 10, rot: 165, delay: 0.02, clip: "polygon(25% 0%, 95% 20%, 100% 80%, 30% 100%, 0% 55%)" },
  { angle: -12, dist: 138, size: 13, rot: -115, delay: 0.01, clip: "polygon(55% 0%, 100% 45%, 70% 100%, 5% 82%, 12% 20%)" },
  { angle: 24, dist: 164, size: 9, rot: 210, delay: 0.03, clip: "polygon(40% 0%, 100% 30%, 80% 100%, 0% 72%)" },
  { angle: 56, dist: 122, size: 11, rot: -180, delay: 0.01, clip: "polygon(18% 0%, 90% 15%, 100% 78%, 42% 100%, 0% 45%)" },
  { angle: 96, dist: 150, size: 12, rot: 135, delay: 0.02, clip: "polygon(50% 0%, 98% 42%, 75% 100%, 12% 85%, 0% 25%)" },
  { angle: 134, dist: 132, size: 10, rot: -160, delay: 0.015, clip: "polygon(30% 0%, 100% 25%, 88% 95%, 20% 100%, 0% 50%)" },
  { angle: 168, dist: 160, size: 13, rot: 190, delay: 0.025, clip: "polygon(60% 0%, 100% 50%, 65% 100%, 8% 75%, 10% 18%)" },
  { angle: -158, dist: 124, size: 9, rot: -200, delay: 0.01, clip: "polygon(35% 0%, 96% 32%, 76% 100%, 4% 78%)" },
  { angle: -122, dist: 152, size: 11, rot: 150, delay: 0.03, clip: "polygon(48% 0%, 100% 36%, 84% 100%, 18% 90%, 0% 38%)" },
] as const;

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
            <>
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

              <div
                style={{
                  left: wave.x - 180,
                  top: wave.y - 180,
                  viewTransitionName: "theme-blast-shards",
                }}
                className="fixed w-[360px] h-[360px] pointer-events-none"
              >
                <span
                  style={{
                    left: 162,
                    top: 162,
                    backgroundColor: isToDark ? "#ff7a85" : "#fbbf24",
                    boxShadow: isToDark
                      ? "0 0 28px 10px rgba(200,30,50,0.55)"
                      : "0 0 28px 10px rgba(245,158,11,0.48)",
                  }}
                  className="absolute w-9 h-9 rounded-full opacity-80"
                />
                {ROCK_SHARDS.map((shard, idx) => {
                  const rad = (shard.angle * Math.PI) / 180;
                  const sx = 180 + Math.cos(rad) * shard.dist - shard.size / 2;
                  const sy = 180 + Math.sin(rad) * shard.dist - shard.size / 2;
                  return (
                    <span
                      key={idx}
                      style={{
                        left: sx,
                        top: sy,
                        width: shard.size,
                        height: shard.size,
                        transform: `rotate(${shard.rot}deg)`,
                        clipPath: shard.clip,
                        backgroundColor:
                          idx % 2 === 0
                            ? isToDark
                              ? "#ff7a85"
                              : "#c81e32"
                            : isToDark
                              ? "#cbd5e1"
                              : "#475569",
                      }}
                      className="absolute"
                    />
                  );
                })}
              </div>
            </>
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
                initial={{ scale: 0.25, opacity: 0.95 }}
                animate={{ scale: 3.2, opacity: 0 }}
                transition={{ duration: 0.46, ease: RV_EASE }}
                style={{
                  left: wave.x - 28,
                  top: wave.y - 28,
                  backgroundColor: isToDark ? "#ff7a85" : "#fbbf24",
                  boxShadow: isToDark
                    ? "0 0 38px 14px rgba(200,30,50,0.55)"
                    : "0 0 38px 14px rgba(245,158,11,0.48)",
                }}
                className="absolute w-14 h-14 rounded-full"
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

              {ROCK_SHARDS.map((shard, idx) => {
                const rad = (shard.angle * Math.PI) / 180;
                const tx = Math.cos(rad) * shard.dist;
                const ty = Math.sin(rad) * shard.dist;
                return (
                  <m.span
                    key={idx}
                    initial={{
                      x: -shard.size / 2,
                      y: -shard.size / 2,
                      scale: 0.4,
                      rotate: 0,
                      opacity: 0.95,
                    }}
                    animate={{
                      x: tx - shard.size / 2,
                      y: ty - shard.size / 2,
                      scale: [0.55, 1.15, 0.25],
                      rotate: shard.rot,
                      opacity: [0.95, 0.85, 0],
                    }}
                    transition={{
                      duration: 0.56,
                      delay: shard.delay,
                      ease: RV_EASE,
                    }}
                    style={{
                      left: wave.x,
                      top: wave.y,
                      width: shard.size,
                      height: shard.size,
                      clipPath: shard.clip,
                      backgroundColor:
                        idx % 2 === 0
                          ? isToDark
                            ? "#ff7a85"
                            : "#c81e32"
                          : isToDark
                            ? "#94a3b8"
                            : "#475569",
                    }}
                    className="absolute"
                  />
                );
              })}
            </>
          )}
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
