import { useIsMobile } from "../../../lib/viewport";
import type { ImageCropModalProps } from "./data";
import { DesktopImageCropModal } from "./desktop";
import { MobileImageCropModal } from "./mobile";

export type { ImageCropModalProps };

export function ImageCropModal(props: ImageCropModalProps) {
  const isMobile = useIsMobile();
  return isMobile ? <MobileImageCropModal {...props} /> : <DesktopImageCropModal {...props} />;
}
