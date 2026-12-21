import { useIsMobile } from "../../../lib/viewport";
import type { SettingsInsightsManagementProps } from "./data";
import { DesktopSettingsInsightsManagement } from "./desktop";
import { MobileSettingsInsightsManagement } from "./mobile";

export type { SettingsInsightsManagementProps };

export function SettingsInsightsManagement(props: SettingsInsightsManagementProps) {
  const isMobile = useIsMobile();
  return isMobile ? (
    <MobileSettingsInsightsManagement {...props} />
  ) : (
    <DesktopSettingsInsightsManagement {...props} />
  );
}
