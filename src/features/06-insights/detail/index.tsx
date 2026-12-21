import { useIsMobile } from "../../../lib/viewport";
import type { InsightDetailProps } from "./data";
import { DesktopInsightDetail } from "./desktop";
import { MobileInsightDetail } from "./mobile";

export type { InsightDetailProps };

export default function InsightDetailPage(props: InsightDetailProps) {
  const isMobile = useIsMobile();
  return isMobile ? <MobileInsightDetail {...props} /> : <DesktopInsightDetail {...props} />;
}
