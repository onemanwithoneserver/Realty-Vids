import { useIsMobile } from "../../lib/viewport";
import { page, type ConnectionsPageProps } from "./data";
import { DesktopConnections } from "./desktop";
import { MobileConnections } from "./mobile";

export { page };
export type { ConnectionsPageProps };

export default function ConnectionsPage(props: ConnectionsPageProps) {
  const isMobile = useIsMobile();
  return isMobile ? <MobileConnections {...props} /> : <DesktopConnections {...props} />;
}
