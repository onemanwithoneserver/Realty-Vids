import { useEffect, useState } from "react";
import { animate, m, useReducedMotion } from "framer-motion";
import { RV_EASE } from "../../../components/common";
import type {
  AnimatedCounterProps,
  MagneticButtonProps,
  ProfileMediaSkeletonProps,
  ScrollRevealProps,
  TiltCardProps,
} from "./data";

export function MobileMagneticButton({
  children,
  className = "",
  onClick,
  ariaLabel,
  title,
}: MagneticButtonProps) {
  const reduceMotion = useReducedMotion();

  return (
    <m.button
      type="button"
      aria-label={ariaLabel}
      title={title}
      onClick={onClick}
      whileTap={reduceMotion ? undefined : { scale: 0.96 }}
      className={className}
    >
      {children}
    </m.button>
  );
}

export function MobileAnimatedCounter({ value, className = "" }: AnimatedCounterProps) {
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(reduceMotion ? value : 0);

  useEffect(() => {
    if (reduceMotion) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 0.6,
      ease: RV_EASE,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [value, reduceMotion]);

  return <span className={`tabular-nums ${className}`}>{display}</span>;
}

export function MobileTiltCard({ children, className = "", onClick }: TiltCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <m.div
      onClick={onClick}
      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
      className={className}
    >
      {children}
    </m.div>
  );
}

export function MobileScrollReveal({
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
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.28, delay, ease: RV_EASE }}
      className={className}
    >
      {children}
    </m.div>
  );
}

export function MobileProfileMediaSkeleton({
  variant,
  count = variant === "reels" ? 3 : 2,
}: ProfileMediaSkeletonProps) {
  const items = Array.from({ length: count }, (_, idx) => idx);

  if (variant === "reels") {
    return (
      <div className="grid grid-cols-3 gap-2" aria-busy="true">
        {items.map((idx) => (
          <div
            key={idx}
            className="aspect-[9/16] rounded-[8px] bg-[#f1f5f9] dark:bg-white/[0.06] animate-pulse"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-2.5" aria-busy="true">
      {items.map((idx) => (
        <div
          key={idx}
          className="aspect-video rounded-[8px] bg-[#f1f5f9] dark:bg-white/[0.06] animate-pulse"
        />
      ))}
    </div>
  );
}
