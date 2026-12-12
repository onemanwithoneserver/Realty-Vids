import { useIsMobile } from "../../../lib/viewport";
import type { UploadStepsBaseProps, UploadStepsDesktopProps } from "./data";
import { UploadStepsDesktop } from "./desktop";
import { UploadStepsMobile } from "./mobile";

export { UploadStepsDesktop, UploadStepsMobile };
export type { UploadStepsBaseProps, UploadStepsDesktopProps };

export function UploadSteps(props: UploadStepsDesktopProps) {
  const isMobile = useIsMobile();
  return isMobile ? <UploadStepsMobile {...props} /> : <UploadStepsDesktop {...props} />;
}
