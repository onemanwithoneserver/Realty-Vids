import { useIsMobile } from "../../../lib/viewport";
import type { ProfileAccountProps } from "./data";
import { DesktopProfileAccount } from "./desktop";
import { MobileProfileAccount } from "./mobile";

export type { ProfileAccountProps };

export function ProfileAccount(props: ProfileAccountProps) {
  const isMobile = useIsMobile();
  return isMobile ? <MobileProfileAccount {...props} /> : <DesktopProfileAccount {...props} />;
}
