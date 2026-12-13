import { useIsMobile } from "../../../lib/viewport";
import type { SettingsProjectConfigurationProps } from "./data";
import { DesktopSettingsProjectConfiguration } from "./desktop";
import { MobileSettingsProjectConfiguration } from "./mobile";

export type { SettingsProjectConfigurationProps };

export function SettingsProjectConfiguration(props: SettingsProjectConfigurationProps) {
  const isMobile = useIsMobile();
  return isMobile ? (
    <MobileSettingsProjectConfiguration {...props} />
  ) : (
    <DesktopSettingsProjectConfiguration {...props} />
  );
}
