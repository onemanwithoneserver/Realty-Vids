import { useIsMobile } from "../../../lib/viewport";
import type { UploadFlightStageProps } from "./data";
import { DesktopUploadFlightStage } from "./desktop";
import { MobileUploadFlightStage } from "./mobile";

export type { UploadFlightStageProps };

export function UploadFlightStage(props: UploadFlightStageProps) {
  const isMobile = useIsMobile();
  return isMobile || props.compact ? (
    <MobileUploadFlightStage {...props} />
  ) : (
    <DesktopUploadFlightStage {...props} />
  );
}
