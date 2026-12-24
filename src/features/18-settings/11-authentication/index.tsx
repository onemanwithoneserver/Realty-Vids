import { useViewport } from "../../../lib/viewport";
import type { SettingsAuthenticationProps } from "./data";
import { DesktopSettingsAuthentication } from "./desktop";
import { MobileSettingsAuthentication } from "./mobile";

export type { SettingsAuthenticationProps } from "./data";

export function SettingsAuthentication(props: SettingsAuthenticationProps) {
  const { isMobile } = useViewport();
  return isMobile ? (
    <MobileSettingsAuthentication {...props} />
  ) : (
    <DesktopSettingsAuthentication {...props} />
  );
}
