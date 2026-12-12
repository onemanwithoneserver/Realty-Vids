import type { ReactNode } from "react";

export interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  ariaLabel?: string;
  title?: string;
  strength?: number;
}

export interface AnimatedCounterProps {
  value: number;
  className?: string;
}

export interface TiltCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  role?: string;
  tabIndex?: number;
}

export interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export interface ProfileMediaSkeletonProps {
  variant: "reels" | "long";
  count?: number;
}
