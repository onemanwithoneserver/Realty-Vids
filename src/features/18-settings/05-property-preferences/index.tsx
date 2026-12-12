import { useIsMobile } from "../../../lib/viewport";
import type { SettingsPropertyPreferencesProps } from "./data";
import { DesktopSettingsPropertyPreferences } from "./desktop";
import { MobileSettingsPropertyPreferences } from "./mobile";

export type { SettingsPropertyPreferencesProps };

export function SettingsPropertyPreferences(props: SettingsPropertyPreferencesProps) {
  const isMobile = useIsMobile();
  return isMobile ? (
    <MobileSettingsPropertyPreferences {...props} />
  ) : (
    <DesktopSettingsPropertyPreferences {...props} />
  );
}
