import { useIsMobile } from "../../../lib/viewport";
import {
  AdminSeoPreviewBanner,
  AgentContactCard,
  DocumentPreviewModal,
  type ProjectSectionRendererProps,
} from "./data";
import { DesktopProjectSectionRenderer } from "./desktop";
import { MobileProjectSectionRenderer } from "./mobile";

export {
  AdminSeoPreviewBanner,
  AgentContactCard,
  DesktopProjectSectionRenderer,
  DocumentPreviewModal,
  MobileProjectSectionRenderer,
};
export type { ProjectSectionRendererProps };

export function ProjectSectionRenderer(props: ProjectSectionRendererProps) {
  const isMobile = useIsMobile();
  return isMobile || props.compact ? (
    <MobileProjectSectionRenderer {...props} />
  ) : (
    <DesktopProjectSectionRenderer {...props} />
  );
}
