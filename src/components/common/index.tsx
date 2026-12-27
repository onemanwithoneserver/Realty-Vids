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
  DesktopDetailHeader,
  DesktopFeaturedBanner,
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
  MobileDetailHeader,
  MobileFeaturedBanner,
  MobileResultsToolbar,
  MobileSectionSearchTrigger,
  MobileStickyTabBar,
  MobileVerticalFeed,
  MobileVideoCard,
  useMobileStickySearch,
} from "./mobile";

export {
  DesktopCardGridSkeleton,
  DesktopDiscoverHeroSkeleton,
  DesktopInsightsHeroSkeleton,
  DesktopPageSkeleton,
  MobileCardGridSkeleton,
  MobileDiscoverHeroSkeleton,
  MobileInsightsHeroSkeleton,
  MobilePageSkeleton,
  PageSkeleton,
  useBriefSkeleton,
  type PageSkeletonVariant,
} from "../../skeleton";

export {
  formatRadiusKm,
  RV_EASE,
  RV_SPRING,
  RV_SPRING_SOFT,
  RV_VIEWPORT,
  shortenSearchLabel,
  useHorizontalScrollArrows,
} from "./data";
export { CloudUploadGlyph, PerimeterRedProgress, ShaderUploadButton } from "./ShaderUploadButton";
export { Modern3DTabIcon, type Tab3DIconId } from "./ThreeDTabIcon";
export {
  BrandLogo as Brand,
  DesktopSectionSearch,
  GlassReveal,
  HorizontalScrollRail,
  MobileSectionSearchTrigger,
  MobileStickyTabBar,
  PlayOrb as PlayButton,
  SharedIcon as Icon,
  SmoothImage,
  useMobileStickySearch,
};
export type {
  FeaturedBannerProps,
  ResultsToolbarProps,
  SectionSearchPreviewItem,
  VerticalFeedProps,
  VideoCardProps,
};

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
