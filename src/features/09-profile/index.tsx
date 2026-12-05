import { useIsMobile } from "../../lib/viewport";
import type { ProfilePageProps } from "./data";
import { DesktopProfile } from "./desktop";
import { MobileProfile } from "./mobile";

export type { ProfilePageProps };

export default function ProfilePage(props: ProfilePageProps) {
  const isMobile = useIsMobile();
  return isMobile ? <MobileProfile {...props} /> : <DesktopProfile {...props} />;
}
