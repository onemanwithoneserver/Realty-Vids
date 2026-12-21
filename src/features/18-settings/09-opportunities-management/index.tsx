import { useIsMobile } from "../../../lib/viewport";
import { type SettingsOpportunitiesManagementProps } from "./data";
import { DesktopSettingsOpportunitiesManagement } from "./desktop";
import { MobileSettingsOpportunitiesManagement } from "./mobile";

export type { SettingsOpportunitiesManagementProps };

export function SettingsOpportunitiesManagement(props: SettingsOpportunitiesManagementProps) {
  const isMobile = useIsMobile();
  return isMobile ? (
    <MobileSettingsOpportunitiesManagement {...props} />
  ) : (
    <DesktopSettingsOpportunitiesManagement {...props} />
  );
}
