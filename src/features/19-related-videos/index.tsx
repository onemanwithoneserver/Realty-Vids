import { useIsMobile } from "../../lib/viewport";
import { page, type RelatedVideosPageProps } from "./data";
import { DesktopRelatedVideos } from "./desktop";
import { MobileRelatedVideos } from "./mobile";

export { page };
export type { RelatedVideosPageProps };

export default function RelatedVideosPage(props: RelatedVideosPageProps) {
  const isMobile = useIsMobile();
  return isMobile ? <MobileRelatedVideos {...props} /> : <DesktopRelatedVideos {...props} />;
}
