import { useIsMobile } from "../../lib/viewport";
import { page, type ThirdPartyProfileProps } from "./data";
import { DesktopThirdPartyProfile } from "./desktop";
import { MobileThirdPartyProfile } from "./mobile";

export { page };
export type { ThirdPartyProfileProps };

export default function ThirdPartyProfile(props: ThirdPartyProfileProps) {
  const isMobile = useIsMobile();
  return isMobile ? <MobileThirdPartyProfile {...props} /> : <DesktopThirdPartyProfile {...props} />;
}
