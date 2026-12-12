import { useIsMobile } from "../../../lib/viewport";
import type { SearchPopupProps } from "./data";
import { DesktopSearchPopup } from "./desktop";
import { MobileSearchPopup } from "./mobile";

export type { SearchPopupProps };

export function SearchPopup(props: SearchPopupProps) {
  const isMobile = useIsMobile();
  return isMobile || props.compact ? (
    <MobileSearchPopup {...props} />
  ) : (
    <DesktopSearchPopup {...props} />
  );
}
