import { useIsMobile } from "../../../lib/viewport";
import { DesktopProfilePreferences } from "./desktop";
import { MobileProfilePreferences } from "./mobile";

export function ProfilePreferences() {
  const isMobile = useIsMobile();
  return isMobile ? <MobileProfilePreferences /> : <DesktopProfilePreferences />;
}
