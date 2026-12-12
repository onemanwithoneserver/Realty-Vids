import { useIsMobile } from "../../../lib/viewport";
import type { ProfileSettingsModalProps } from "./data";
import { DesktopProfileSettingsModal } from "./desktop";
import { MobileProfileSettingsModal } from "./mobile";

export type { ProfileSettingsModalProps };

export function ProfileSettingsModal(props: ProfileSettingsModalProps) {
  const isMobile = useIsMobile();
  return isMobile ? (
    <MobileProfileSettingsModal {...props} />
  ) : (
    <DesktopProfileSettingsModal {...props} />
  );
}
