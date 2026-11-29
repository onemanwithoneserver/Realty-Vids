import { useIsMobile } from "../../../lib/viewport";
import type { ProfileActivityProps } from "./data";
import { DesktopProfileActivity } from "./desktop";
import { MobileProfileActivity } from "./mobile";

export type { ProfileActivityProps };

export function ProfileActivity(props: ProfileActivityProps) {
  const isMobile = useIsMobile();
  return isMobile ? <MobileProfileActivity {...props} /> : <DesktopProfileActivity {...props} />;
}
