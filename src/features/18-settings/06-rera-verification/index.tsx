import { useIsMobile } from "../../../lib/viewport";
import type { SettingsReraVerificationProps } from "./data";
import { DesktopSettingsReraVerification } from "./desktop";
import { MobileSettingsReraVerification } from "./mobile";

export type { SettingsReraVerificationProps };

export function SettingsReraVerification(props: SettingsReraVerificationProps) {
  const isMobile = useIsMobile();
  return isMobile ? (
    <MobileSettingsReraVerification {...props} />
  ) : (
    <DesktopSettingsReraVerification {...props} />
  );
}
