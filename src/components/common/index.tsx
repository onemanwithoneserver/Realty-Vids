import { useIsMobile } from "../../lib/viewport";
import type {
  FeaturedBannerProps,
  ResultsToolbarProps,
  SectionSearchPreviewItem,
  VerticalFeedProps,
  VideoCardProps,
} from "./data";
import {
  BrandLogo,
  DesktopCardGridSkeleton,
  DesktopDetailHeader,
  DesktopDiscoverHeroSkeleton,
  DesktopFeaturedBanner,
  DesktopInsightsHeroSkeleton,
  DesktopPageSkeleton,
  type PageSkeletonVariant,
  DesktopResultsToolbar,
  DesktopSectionSearch,
  DesktopVerticalFeed,
  DesktopVideoCard,
  GlassReveal,
  PlayOrb,
  SharedIcon,
  SmoothImage,
} from "./desktop";
import {
  HorizontalScrollRail,
  MobileCardGridSkeleton,
  MobileDetailHeader,
  MobileDiscoverHeroSkeleton,
  MobileFeaturedBanner,
  MobileInsightsHeroSkeleton,
  MobilePageSkeleton,
  MobileResultsToolbar,
  MobileSectionSearchTrigger,
  MobileStickyTabBar,
  MobileVerticalFeed,
  MobileVideoCard,
  useMobileStickySearch,
} from "./mobile";

export {
  formatRadiusKm,
  RV_EASE,
  RV_SPRING,
  RV_SPRING_SOFT,
  RV_VIEWPORT,
  shortenSearchLabel,
  useBriefSkeleton,
  useHorizontalScrollArrows,
} from "./data";
export { CloudUploadGlyph, PerimeterRedProgress, ShaderUploadButton } from "./ShaderUploadButton";
export { Modern3DTabIcon, type Tab3DIconId } from "./ThreeDTabIcon";
export {
  BrandLogo as Brand,
  DesktopCardGridSkeleton,
  DesktopDiscoverHeroSkeleton,
  DesktopInsightsHeroSkeleton,
  DesktopSectionSearch,
  GlassReveal,
  HorizontalScrollRail,
  MobileCardGridSkeleton,
  MobileDiscoverHeroSkeleton,
  MobileInsightsHeroSkeleton,
  MobileSectionSearchTrigger,
  MobileStickyTabBar,
  PlayOrb as PlayButton,
  SharedIcon as Icon,
  SmoothImage,
  useMobileStickySearch,
};
export type {
  PageSkeletonVariant,
  FeaturedBannerProps,
  ResultsToolbarProps,
  SectionSearchPreviewItem,
  VerticalFeedProps,
  VideoCardProps,
};

export function PageSkeleton({ variant = "grid" }: { variant?: PageSkeletonVariant }) {
  const isMobile = useIsMobile();
  return isMobile ? (
    <MobilePageSkeleton variant={variant} />
  ) : (
    <DesktopPageSkeleton variant={variant} />
  );
}

export function DetailHeader(_props: { label: string; onBack: () => void }) {
  return null;
}

export function FeaturedVideoBanner(props: FeaturedBannerProps) {
  const isMobile = useIsMobile();
  return isMobile ? <MobileFeaturedBanner {...props} /> : <DesktopFeaturedBanner {...props} />;
}

export function VideoRailCard(props: VideoCardProps) {
  const isMobile = useIsMobile();
  return isMobile ? <MobileVideoCard {...props} /> : <DesktopVideoCard {...props} />;
}

export function VerticalVideoFeed(props: VerticalFeedProps) {
  const isMobile = useIsMobile();
  return isMobile ? <MobileVerticalFeed {...props} /> : <DesktopVerticalFeed {...props} />;
}

export function ResultsHeader(props: ResultsToolbarProps) {
  const isMobile = useIsMobile();
  return isMobile ? <MobileResultsToolbar {...props} /> : <DesktopResultsToolbar {...props} />;
}
