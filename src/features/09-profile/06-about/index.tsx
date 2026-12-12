import { useIsMobile } from "../../../lib/viewport";
import type { ProfileAboutSectionProps } from "./data";
import { DesktopProfileAboutSection } from "./desktop";
import { MobileProfileAboutSection } from "./mobile";

export type { ProfileAboutSectionProps };

export function ProfileAboutSection(props: ProfileAboutSectionProps) {
  const isMobile = useIsMobile();
  return isMobile ? (
    <MobileProfileAboutSection {...props} />
  ) : (
    <DesktopProfileAboutSection {...props} />
  );
}
