import { useIsMobile } from "../../lib/viewport";
import { page, type SettingsPageProps } from "./data";
import { DesktopSettings } from "./desktop";
import { MobileSettings } from "./mobile";

export { page };
export type { SettingsPageProps };

export default function SettingsPage(props: SettingsPageProps) {
  const isMobile = useIsMobile();
  return isMobile ? <MobileSettings {...props} /> : <DesktopSettings {...props} />;
}
