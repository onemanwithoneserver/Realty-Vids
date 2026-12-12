import { useIsMobile } from "../../../lib/viewport";
import type { SettingsEditProfileProps } from "./data";
import { DesktopSettingsEditProfile } from "./desktop";
import { MobileSettingsEditProfile } from "./mobile";

export type { SettingsEditProfileProps };

export function SettingsEditProfile(props: SettingsEditProfileProps) {
  const isMobile = useIsMobile();
  return isMobile ? (
    <MobileSettingsEditProfile {...props} />
  ) : (
    <DesktopSettingsEditProfile {...props} />
  );
}
