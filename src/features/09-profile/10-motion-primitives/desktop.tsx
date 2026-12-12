import { useEffect, useRef, useState } from "react";
import { animate, m, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { RV_EASE } from "../../../components/common";
import type {
  AnimatedCounterProps,
  MagneticButtonProps,
  ProfileMediaSkeletonProps,
  ScrollRevealProps,
  TiltCardProps,
} from "./data";

export function DesktopMagneticButton({
  children,
  className = "",
  onClick,
  ariaLabel,
  title,
  strength = 0.22,
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 320, damping: 22, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 320, damping: 22, mass: 0.4 });

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (reduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    rawX.set(Math.max(-8, Math.min(8, dx * strength)));
    rawY.set(Math.max(-6, Math.min(6, dy * strength)));
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <m.button
      ref={ref}
      type="button"
      aria-label={ariaLabel}
      title={title}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      whileTap={reduceMotion ? undefined : { scale: 0.96 }}
      style={reduceMotion ? undefined : { x, y }}
      className={className}
    >
      {children}
    </m.button>
  );
}

export function DesktopAnimatedCounter({ value, className = "" }: AnimatedCounterProps) {
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(reduceMotion ? value : 0);

  useEffect(() => {
    if (reduceMotion) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 0.7,
      ease: RV_EASE,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [value, reduceMotion]);

  return <span className={`tabular-nums ${className}`}>{display}</span>;
}

export function DesktopTiltCard({
  children,
  className = "",
  onClick,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const rotateX = useSpring(rawRx, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(rawRy, { stiffness: 260, damping: 24 });
  const [spot, setSpot] = useState({ x: 50, y: 50, visible: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawRx.set((0.5 - py) * 7);
    rawRy.set((px - 0.5) * 7);
    setSpot({ x: Math.round(px * 100), y: Math.round(py * 100), visible: true });
  };

  const handleLeave = () => {
    rawRx.set(0);
    rawRy.set(0);
    setSpot((prev) => ({ ...prev, visible: false }));
  };

  return (
    <m.div
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      whileHover={reduceMotion ? undefined : { y: -3 }}
      whileTap={reduceMotion ? undefined : { scale: 0.985 }}
      style={
        reduceMotion
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 900,
              transformStyle: "preserve-3d",
            }
      }
      className={`relative will-change-transform ${className}`}
    >
      {children}
      {!reduceMotion && (
        <span
          aria-hidden="true"
          style={{
            opacity: spot.visible ? 1 : 0,
            background: `radial-gradient(240px circle at ${spot.x}% ${spot.y}%, rgba(255,255,255,0.22), transparent 72%)`,
          }}
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-200 z-10"
        />
      )}
    </m.div>
  );
}

export function DesktopScrollReveal({
  children,
  className = "",
  delay = 0,
}: ScrollRevealProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <m.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.36, delay, ease: RV_EASE }}
      className={className}
    >
      {children}
    </m.div>
  );
}

export function DesktopProfileMediaSkeleton({
  variant,
  count = variant === "reels" ? 4 : 3,
}: ProfileMediaSkeletonProps) {
  const items = Array.from({ length: count }, (_, idx) => idx);

  if (variant === "reels") {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3" aria-busy="true">
        {items.map((idx) => (
          <div
            key={idx}
            className="aspect-[9/16] rounded-[8px] bg-[#f1f5f9] dark:bg-white/[0.06] border border-[var(--border-subtle)] overflow-hidden relative"
          >
            <div className="absolute inset-0 animate-pulse bg-[#e2e8f0]/60 dark:bg-white/[0.04]" />
            <div className="absolute inset-x-3 bottom-3 space-y-1.5">
              <div className="h-3 w-3/4 rounded-[2px] bg-white/70 dark:bg-white/15 animate-pulse" />
              <div className="h-2.5 w-1/3 rounded-[2px] bg-white/50 dark:bg-white/10 animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5" aria-busy="true">
      {items.map((idx) => (
        <div
          key={idx}
          className="aspect-video rounded-[8px] bg-[#f1f5f9] dark:bg-white/[0.06] border border-[var(--border-subtle)] overflow-hidden relative"
        >
          <div className="absolute inset-0 animate-pulse bg-[#e2e8f0]/60 dark:bg-white/[0.04]" />
          <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
            <div className="h-3 w-2/3 rounded-[2px] bg-white/70 dark:bg-white/15 animate-pulse" />
            <div className="h-3 w-10 rounded-[2px] bg-white/50 dark:bg-white/10 animate-pulse" />
          </div>
        </div>
      ))}
    </div>
  );
}
