import { IMAGES } from "../../../lib/assets";

export const RECENTLY_WATCHED = [
  {
    id: "watch-aurelia",
    title: "Aurelia Residences · Worli Seafront",
    meta: "Realty Vids Studios · 06:24",
    progress: "84%",
    image: IMAGES.tower,
  },
  {
    id: "watch-reserve",
    title: "The Reserve · Alibaug Estates",
    meta: "Coastal Walkthrough · 05:18",
    progress: "100%",
    image: IMAGES.pool,
  },
  {
    id: "watch-outlook",
    title: "2026 South Mumbai Market Briefing",
    meta: "Rhea Mehta · 12:46",
    progress: "42%",
    image: IMAGES.lounge,
  },
] as const;

export interface ProfileActivityProps {
  savedCount: number;
  onOpenLists: () => void;
  onPlayVideo: () => void;
  onOpenProject: () => void;
}
