import { useState } from "react";

export const PROPERTY_SEGMENTS = [
  "Primary Market",
  "Resale Homes",
  "Coastal Villas",
  "Luxury Flats",
  "Open Plots",
  "Commercial Yield",
] as const;

export const APP_LANGUAGES = ["English (India)", "हिन्दी (Hindi)", "मराठी (Marathi)"] as const;

export interface SettingsPropertyPreferencesProps {
  locationLabel: string;
  radiusKm: number;
  onEditLocation: () => void;
  onFeedback: (msg: string) => void;
}

export function useSettingsPropertyPreferencesState(onFeedback: (msg: string) => void) {
  const [segments, setSegments] = useState<Set<string>>(
    () => new Set(["Primary Market", "Coastal Villas", "Luxury Flats"]),
  );
  const [hdPlayback, setHdPlayback] = useState(true);
  const [autoplayWifi, setAutoplayWifi] = useState(true);
  const [captions, setCaptions] = useState(true);
  const [language, setLanguage] = useState<string>(APP_LANGUAGES[0]);

  const toggleSegment = (seg: string) => {
    setSegments((prev) => {
      const next = new Set(prev);
      if (next.has(seg)) {
        next.delete(seg);
        onFeedback(`Removed ${seg} from feed preferences`);
      } else {
        next.add(seg);
        onFeedback(`Added ${seg} to feed preferences`);
      }
      return next;
    });
  };

  return {
    segments,
    toggleSegment,
    hdPlayback,
    setHdPlayback,
    autoplayWifi,
    setAutoplayWifi,
    captions,
    setCaptions,
    language,
    setLanguage,
  };
}
