import { useIsMobile } from "../../../lib/viewport";
import type { SettingsPrivacyBlockedProps } from "./data";
import { DesktopSettingsPrivacyBlocked } from "./desktop";
import { MobileSettingsPrivacyBlocked } from "./mobile";

export type { SettingsPrivacyBlockedProps };

export function SettingsPrivacyBlocked(props: SettingsPrivacyBlockedProps) {
  const isMobile = useIsMobile();
  return isMobile ? (
    <MobileSettingsPrivacyBlocked {...props} />
  ) : (
    <DesktopSettingsPrivacyBlocked {...props} />
  );
}
