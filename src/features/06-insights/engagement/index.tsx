import { useIsMobile } from "../../../lib/viewport";
import {
  AnimatedPollCard,
  AudioMessagePlayer,
  type EngagementPanelTab,
  type InsightEngagementDialogProps,
  type InsightEngagementHubProps,
  type InsightSidebarPulseProps,
} from "./data";
import {
  DesktopEngagementDialog,
  DesktopEngagementHub,
  DesktopSidebarPulse,
} from "./desktop";
import {
  MobileEngagementDialog,
  MobileEngagementHub,
  MobileSidebarPulse,
} from "./mobile";

export { AnimatedPollCard, AudioMessagePlayer };
export type {
  EngagementPanelTab,
  InsightEngagementDialogProps,
  InsightEngagementHubProps,
  InsightSidebarPulseProps,
};

export function InsightEngagementHub(props: InsightEngagementHubProps) {
  const isMobile = useIsMobile();
  return isMobile ? <MobileEngagementHub {...props} /> : <DesktopEngagementHub {...props} />;
}

export function InsightSidebarPulse(props: InsightSidebarPulseProps) {
  const isMobile = useIsMobile();
  return isMobile ? <MobileSidebarPulse {...props} /> : <DesktopSidebarPulse {...props} />;
}

export function InsightEngagementDialog(props: InsightEngagementDialogProps) {
  const isMobile = useIsMobile();
  return isMobile ? (
    <MobileEngagementDialog {...props} />
  ) : (
    <DesktopEngagementDialog {...props} />
  );
}
