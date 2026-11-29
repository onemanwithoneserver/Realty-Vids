export const page = { path: "/profile", label: "Profile" } as const;

export const PROFILE_SECTIONS = ["All", "Account", "Activity", "Preferences"] as const;

export const PROFILE_SUMMARY_STATS = [
  { label: "Watched Films", value: "28" },
  { label: "Shortlisted", value: "4 Projects" },
  { label: "Search Radius", value: "25 km" },
] as const;

export interface ProfilePageProps {
  saved: Set<string>;
  onBack: () => void;
  onEditLocation: () => void;
  onOpenLists: () => void;
  onPlayVideo: () => void;
  onOpenProject: () => void;
  onEnquire: () => void;
}
