export interface ProfileAboutSectionProps {
  bio: string;
  displayedLocation: string;
  onEditBio: () => void;
  onEditLocation: () => void;
  onPlayVideo: () => void;
  onFeedback?: (msg: string) => void;
}
