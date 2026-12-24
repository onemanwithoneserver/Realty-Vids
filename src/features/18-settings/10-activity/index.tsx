import { useIsMobile } from "../../../lib/viewport";
import type { SettingsActivityProps } from "./data";
import { DesktopSettingsActivity } from "./desktop";
import { MobileSettingsActivity } from "./mobile";

export type { SettingsActivityProps };

export function SettingsActivity(props: SettingsActivityProps) {
  const isMobile = useIsMobile();
  return isMobile ? (
    <MobileSettingsActivity {...props} />
  ) : (
    <DesktopSettingsActivity {...props} />
  );
}
