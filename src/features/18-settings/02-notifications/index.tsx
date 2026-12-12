import { useIsMobile } from "../../../lib/viewport";
import type { SettingsNotificationsProps } from "./data";
import { DesktopSettingsNotifications } from "./desktop";
import { MobileSettingsNotifications } from "./mobile";

export type { SettingsNotificationsProps };

export function SettingsNotifications(props: SettingsNotificationsProps) {
  const isMobile = useIsMobile();
  return isMobile ? (
    <MobileSettingsNotifications {...props} />
  ) : (
    <DesktopSettingsNotifications {...props} />
  );
}
