import { useIsMobile } from "../../lib/viewport";
import type {
  FeaturedBannerProps,
  ResultsToolbarProps,
  VerticalFeedProps,
  VideoCardProps,
} from "./data";
import {
  BrandLogo,
  DesktopDetailHeader,
  DesktopFeaturedBanner,
  DesktopResultsToolbar,
  DesktopVerticalFeed,
  DesktopVideoCard,
  GlassReveal,
  PlayOrb,
  SharedIcon,
} from "./desktop";
import {
  HorizontalScrollRail,
  MobileDetailHeader,
  MobileFeaturedBanner,
  MobileResultsToolbar,
  MobileVerticalFeed,
  MobileVideoCard,
} from "./mobile";

export { formatRadiusKm, RV_EASE, RV_SPRING, useHorizontalScrollArrows } from "./data";
export { CloudUploadGlyph, PerimeterRedProgress, ShaderUploadButton } from "./ShaderUploadButton";
export { Modern3DTabIcon, type Tab3DIconId } from "./ThreeDTabIcon";
export {
  BrandLogo as Brand,
  GlassReveal,
  HorizontalScrollRail,
  PlayOrb as PlayButton,
  SharedIcon as Icon,
};
export type { FeaturedBannerProps, ResultsToolbarProps, VerticalFeedProps, VideoCardProps };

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
