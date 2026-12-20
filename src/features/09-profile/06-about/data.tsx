export interface ProfileAboutSectionProps {
  bio: string;
  displayedLocation: string;
  onEditLocation: () => void;
  onPlayVideo: () => void;
  onFeedback?: (msg: string) => void;
}
