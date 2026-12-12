import { useIsMobile } from "../../../lib/viewport";
import type { PhotoSourceModalProps } from "./data";
import { DesktopPhotoSourceModal } from "./desktop";
import { MobilePhotoSourceModal } from "./mobile";

export type { PhotoSourceModalProps };

export function PhotoSourceModal(props: PhotoSourceModalProps) {
  const isMobile = useIsMobile();
  return isMobile ? (
    <MobilePhotoSourceModal {...props} />
  ) : (
    <DesktopPhotoSourceModal {...props} />
  );
}
