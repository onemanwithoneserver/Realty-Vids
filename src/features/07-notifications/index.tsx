import { useIsMobile } from "../../lib/viewport";
import type { NotificationsPageProps } from "./data";
import { DesktopNotifications } from "./desktop";
import { MobileNotifications } from "./mobile";

export type { NotificationsPageProps };

export default function NotificationsPage(props: NotificationsPageProps) {
  const isMobile = useIsMobile();
  return isMobile ? <MobileNotifications {...props} /> : <DesktopNotifications {...props} />;
}
