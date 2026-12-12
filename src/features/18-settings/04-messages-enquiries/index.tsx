import { useIsMobile } from "../../../lib/viewport";
import type { SettingsMessagesEnquiriesProps } from "./data";
import { DesktopSettingsMessagesEnquiries } from "./desktop";
import { MobileSettingsMessagesEnquiries } from "./mobile";

export type { SettingsMessagesEnquiriesProps };

export function SettingsMessagesEnquiries(props: SettingsMessagesEnquiriesProps) {
  const isMobile = useIsMobile();
  return isMobile ? (
    <MobileSettingsMessagesEnquiries {...props} />
  ) : (
    <DesktopSettingsMessagesEnquiries {...props} />
  );
}
