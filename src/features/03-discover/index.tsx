import { useIsMobile } from "../../lib/viewport";
import { page, type DiscoverProps } from "./data";
import { DesktopDiscover } from "./desktop";
import { MobileDiscover } from "./mobile";

export { page };
export type { DiscoverProps };

export default function DiscoverHome(props: DiscoverProps) {
  const isMobile = useIsMobile();
  return isMobile ? <MobileDiscover {...props} /> : <DesktopDiscover {...props} />;
}
