import { useState } from "react";
import { saveCustomFeedTab } from "../../features/01-feed/data";
import type { IconName } from "../common/data";
import type { Sheet } from "../../lib/types";

export const SHEET_TITLES: Record<Exclude<Sheet, null>, { eyebrow: string; title: string }> = {
  location: { eyebrow: "", title: "Choose your search area" },
  filters: { eyebrow: "PRECISION DISCOVERY", title: "Refine your discovery" },
  feed: { eyebrow: "", title: "Create a custom feed" },
  list: { eyebrow: "RESEARCH COLLECTION", title: "Create a custom list" },
  enquiry: { eyebrow: "CONCIERGE ADVISORY", title: "Request a private consultation" },
  search: { eyebrow: "QUICK SPOTLIGHT", title: "Search Realty Vids" },
};

export const RADIUS_MILESTONES = [
  { value: 1, label: "1 km" },
  { value: 25, label: "25 km" },
  { value: 50, label: "50 km" },
  { value: 75, label: "75 km" },
  { value: 105, label: "100+ km" },
] as const;

export interface LocationSuggestion {
  id: string;
  name: string;
  subtitle: string;
  x: number;
  y: number;
  coords: string;
}

export const CURRENT_LOCATION_DEFAULT: LocationSuggestion = {
  id: "current-location",
  name: "Worli Sea Face, Mumbai",
  subtitle: "Detected via GPS · South Central Mumbai",
  x: 36,
  y: 58,
  coords: "19.0176° N, 72.8162° E",
};

export const LOCATION_SUGGESTIONS: readonly LocationSuggestion[] = [
  {
    id: "worli",
    name: "Worli, Mumbai",
    subtitle: "South Central · 42 verified projects",
    x: 37,
    y: 56,
    coords: "19.0176° N, 72.8162° E",
  },
  {
    id: "bandra-west",
    name: "Bandra West, Mumbai",
    subtitle: "Pali Hill & Carter Rd · 31 projects",
    x: 31,
    y: 41,
    coords: "19.0596° N, 72.8295° E",
  },
  {
    id: "bkc",
    name: "Bandra Kurla Complex (BKC)",
    subtitle: "Commercial & Luxury Hub · 19 projects",
    x: 49,
    y: 43,
    coords: "19.0653° N, 72.8682° E",
  },
  {
    id: "lower-parel",
    name: "Lower Parel, Mumbai",
    subtitle: "High-Rise Corridor · 26 projects",
    x: 42,
    y: 62,
    coords: "18.9977° N, 72.8376° E",
  },
  {
    id: "altamount",
    name: "Altamount Road, South Mumbai",
    subtitle: "Heritage Residences · 14 projects",
    x: 34,
    y: 74,
    coords: "18.9675° N, 72.8091° E",
  },
  {
    id: "marine-drive",
    name: "Marine Drive, South Mumbai",
    subtitle: "Art Deco Promenade · 16 projects",
    x: 33,
    y: 84,
    coords: "18.9432° N, 72.8235° E",
  },
  {
    id: "juhu",
    name: "Juhu Tara Road, Mumbai",
    subtitle: "Beachfront Estates · 11 projects",
    x: 27,
    y: 26,
    coords: "19.0988° N, 72.8264° E",
  },
  {
    id: "powai",
    name: "Powai Lakefront, Mumbai",
    subtitle: "Lakeview Towers · 22 projects",
    x: 64,
    y: 28,
    coords: "19.1176° N, 72.9060° E",
  },
  {
    id: "alibaug",
    name: "Alibaug & Mandwa Jetty, Raigad",
    subtitle: "Coastal Villas · 18 projects",
    x: 56,
    y: 88,
    coords: "18.6414° N, 72.8722° E",
  },
  {
    id: "thane",
    name: "Thane West, MMR",
    subtitle: "Eastern Growth Corridor · 29 projects",
    x: 78,
    y: 19,
    coords: "19.2183° N, 72.9781° E",
  },
] as const;

export interface SavedLocationEntry {
  id: string;
  label: string;
  address: string;
}

const SAVED_LOCATIONS_KEY = "rv_saved_locations";

export function loadSavedLocations(): SavedLocationEntry[] {
  try {
    const raw = localStorage.getItem(SAVED_LOCATIONS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function persistSavedLocations(entries: SavedLocationEntry[]) {
  try {
    localStorage.setItem(SAVED_LOCATIONS_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage quota or sandbox restrictions.
  }
}

export const VIDEO_FORMAT_CARDS: readonly {
  id: string;
  label: string;
  icon: IconName;
}[] = [
  {
    id: "Full walkthroughs",
    label: "Full Walkthroughs",
    icon: "longVideo",
  },
  {
    id: "Short format reels",
    label: "Short Format Reels",
    icon: "shortVideo",
  },
];

export const FILTER_GROUPS = {
  propertyType: ["Apartment", "Villa", "Plot", "Penthouse"],
  projectStatus: ["New launch", "Ready to move", "Under construction", "Upcoming"],
  listedBy: ["Builder", "Owner", "Broker", "Verified"],
  bedrooms: ["2", "3", "4", "5+"],
  feedTopics: [
    "Market benchmarks",
    "Project tours",
    "Developer interviews",
    "Locality guides",
    "Education",
    "My Home",
    "Investment",
    "Expert advice",
  ],
  savedItems: [
    "The Reserve · Alibaug Project",
    "Aurelia Residences · Worli Project",
    "2026 Market Outlook · Insight Film",
  ],
} as const;

export interface ActionSheetProps {
  type: Exclude<Sheet, null>;
  initialCity?: string;
  initialRadius?: number;
  close: () => void;
  onSuccess: (message: string, locationUpdate?: { city: string; radius: number }) => void;
  onSearchNavigate?: (target: "project" | "property" | "location") => void;
}

export function useActionSheetForm({
  type,
  initialCity = "Mumbai",
  initialRadius = 25,
  onSuccess,
}: Omit<ActionSheetProps, "close">) {
  const [step, setStep] = useState<"form" | "loading" | "success">("form");
  const [radius, setRadius] = useState(initialRadius);
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [locationQuery, setLocationQuery] = useState(`${initialCity}, Maharashtra`);
  const [choices, setChoices] = useState(
    () =>
      new Set([
        "Apartment",
        "Villa",
        "3",
        "Full walkthroughs",
        "Short format reels",
        "Project tours",
        "Education",
      ]),
  );

  const toggleChoice = (value: string) => {
    setChoices((prev) => {
      const next = new Set(prev);
      next.has(value) ? next.delete(value) : next.add(value);
      return next;
    });
  };

  const selectChoices = (values: readonly string[]) => {
    setChoices((prev) => new Set([...prev, ...values]));
  };

  const clearChoices = (values: readonly string[]) => {
    setChoices((prev) => {
      const next = new Set(prev);
      values.forEach((v) => next.delete(v));
      return next;
    });
  };

  const submit = () => {
    if ((type === "feed" || type === "list") && !name.trim()) {
      setError(`Please enter a name for your custom ${type}.`);
      return;
    }
    setError("");
    setStep("loading");
    const cleanCity = locationQuery.split(",")[0]?.trim() || "Mumbai";
    const feedName = name.trim();
    if (type === "feed" && feedName) {
      saveCustomFeedTab(feedName);
    }
    window.setTimeout(() => {
      setStep("success");
      window.setTimeout(() => {
        onSuccess(
          type === "enquiry"
            ? "Enquiry sent. A dedicated advisor will reach out shortly."
            : type === "location"
              ? `Location updated to ${cleanCity} (${radius >= 100 ? "100+" : radius} km).`
              : type === "feed"
                ? `Custom feed "${feedName}" created and added as new tab.`
                : type === "list"
                  ? "Custom list applied."
                  : "Filters applied.",
          type === "location" ? { city: cleanCity, radius } : undefined,
        );
      }, 620);
    }, 440);
  };

  return {
    step,
    radius,
    setRadius,
    name,
    setName,
    error,
    locationQuery,
    setLocationQuery,
    choices,
    toggleChoice,
    selectChoices,
    clearChoices,
    submit,
  };
}
