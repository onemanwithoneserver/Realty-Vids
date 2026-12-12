import { useIsMobile } from "../../../lib/viewport";
import type {
  AnimatedCounterProps,
  MagneticButtonProps,
  ProfileMediaSkeletonProps,
  ScrollRevealProps,
  TiltCardProps,
} from "./data";
import {
  DesktopAnimatedCounter,
  DesktopMagneticButton,
  DesktopProfileMediaSkeleton,
  DesktopScrollReveal,
  DesktopTiltCard,
} from "./desktop";
import {
  MobileAnimatedCounter,
  MobileMagneticButton,
  MobileProfileMediaSkeleton,
  MobileScrollReveal,
  MobileTiltCard,
} from "./mobile";

export type {
  AnimatedCounterProps,
  MagneticButtonProps,
  ProfileMediaSkeletonProps,
  ScrollRevealProps,
  TiltCardProps,
};

export function MagneticButton(props: MagneticButtonProps) {
  const isMobile = useIsMobile();
  return isMobile ? <MobileMagneticButton {...props} /> : <DesktopMagneticButton {...props} />;
}

export function AnimatedCounter(props: AnimatedCounterProps) {
  const isMobile = useIsMobile();
  return isMobile ? <MobileAnimatedCounter {...props} /> : <DesktopAnimatedCounter {...props} />;
}

export function TiltCard(props: TiltCardProps) {
  const isMobile = useIsMobile();
  return isMobile ? <MobileTiltCard {...props} /> : <DesktopTiltCard {...props} />;
}

export function ScrollReveal(props: ScrollRevealProps) {
  const isMobile = useIsMobile();
  return isMobile ? <MobileScrollReveal {...props} /> : <DesktopScrollReveal {...props} />;
}

export function ProfileMediaSkeleton(props: ProfileMediaSkeletonProps) {
  const isMobile = useIsMobile();
  return isMobile ? (
    <MobileProfileMediaSkeleton {...props} />
  ) : (
    <DesktopProfileMediaSkeleton {...props} />
  );
}
