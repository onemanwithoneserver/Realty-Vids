export const UPLOAD_STAGES = [
  { id: "stream", label: "Upload", threshold: 0 },
  { id: "frames", label: "Optimize", threshold: 30 },
  { id: "details", label: "Metadata", threshold: 65 },
  { id: "publish", label: "Publish", threshold: 90 },
] as const;

export interface UploadFlightStageProps {
  phase?: "uploading" | "blast";
  progress: number;
  fileName: string;
  fileSize: number;
  title: string;
  onBrowseHome?: () => void;
  compact?: boolean;
}
