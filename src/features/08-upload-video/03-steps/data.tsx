import type { RefObject } from "react";
import type { useVideoUploadFlow } from "../data";

export type UploadFlowState = ReturnType<typeof useVideoUploadFlow>;

export interface UploadStepsBaseProps {
  flow: UploadFlowState;
  fileInputRef: RefObject<HTMLInputElement | null>;
  thumbInputRef: RefObject<HTMLInputElement | null>;
  previewVideoRef: RefObject<HTMLVideoElement | null>;
  addingChannel: boolean;
  setAddingChannel: (v: boolean) => void;
  newChannelName: string;
  setNewChannelName: (v: string) => void;
  submitNewChannel: () => void;
}

export interface UploadStepsDesktopProps extends UploadStepsBaseProps {
  paused: boolean;
  togglePreviewPlay: () => void;
}
