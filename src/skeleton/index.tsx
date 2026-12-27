import type { AppTheme } from "../lib/types";
import { useIsMobile } from "../lib/viewport";
import type { PageSkeletonVariant } from "./data";
import {
  DesktopCardGridSkeleton,
  DesktopDiscoverHeroSkeleton,
  DesktopInsightsHeroSkeleton,
  DesktopOpeningSkeleton,
  DesktopPageSkeleton,
} from "./desktop";
import {
  MobileCardGridSkeleton,
  MobileDiscoverHeroSkeleton,
  MobileInsightsHeroSkeleton,
  MobileOpeningSkeleton,
  MobilePageSkeleton,
} from "./mobile";

export { useBriefSkeleton, type PageSkeletonVariant } from "./data";
export {
  DesktopCardGridSkeleton,
  DesktopDiscoverHeroSkeleton,
  DesktopInsightsHeroSkeleton,
  DesktopOpeningSkeleton,
  DesktopPageSkeleton,
} from "./desktop";
export {
  MobileCardGridSkeleton,
  MobileDiscoverHeroSkeleton,
  MobileInsightsHeroSkeleton,
  MobileOpeningSkeleton,
  MobilePageSkeleton,
} from "./mobile";

export function PageSkeleton({ variant = "grid" }: { variant?: PageSkeletonVariant }) {
  const isMobile = useIsMobile();
  return isMobile ? (
    <MobilePageSkeleton variant={variant} />
  ) : (
    <DesktopPageSkeleton variant={variant} />
  );
}

export function OpeningSkeletonOverlay({
  theme,
  visible,
}: {
  theme: AppTheme;
  visible: boolean;
}) {
  const isMobile = useIsMobile();
  return isMobile ? (
    <MobileOpeningSkeleton theme={theme} visible={visible} />
  ) : (
    <DesktopOpeningSkeleton theme={theme} visible={visible} />
  );
}
