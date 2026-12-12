import { useIsMobile } from "../../../lib/viewport";
import type { ProfileTabIconProps } from "./data";
import { DesktopProfileTabIcon } from "./desktop";
import { MobileProfileTabIcon } from "./mobile";

export type { ProfileTabIconProps };

export function ProfileTabIcon(props: ProfileTabIconProps) {
  const isMobile = useIsMobile();
  return isMobile ? <MobileProfileTabIcon {...props} /> : <DesktopProfileTabIcon {...props} />;
}
