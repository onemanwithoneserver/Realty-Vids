import { useIsMobile } from "../../../lib/viewport";
import type { EditProfileModalProps } from "./data";
import { DesktopEditProfileModal } from "./desktop";
import { MobileEditProfileModal } from "./mobile";

export type { EditProfileModalProps };

export function EditProfileModal(props: EditProfileModalProps) {
  const isMobile = useIsMobile();
  return isMobile ? (
    <MobileEditProfileModal {...props} />
  ) : (
    <DesktopEditProfileModal {...props} />
  );
}
