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
  { value: 2, label: "2 km" },
  { value: 4, label: "4 km" },
  { value: 100, label: "Full" },
] as const;

export interface CityPreset {
  id: string;
  city: string;
  state: string;
  query: string;
  projectsCount: string;
}

export const MAJOR_CITY_PRESETS: readonly CityPreset[] = [
  {
    id: "hyderabad",
    city: "Hyderabad",
    state: "Telangana",
    query: "Hyderabad, Telangana",
    projectsCount: "312 verified",
  },
  {
    id: "mumbai",
    city: "Mumbai",
    state: "Maharashtra",
    query: "Mumbai, Maharashtra",
    projectsCount: "284 verified",
  },
  {
    id: "bengaluru",
    city: "Bengaluru",
    state: "Karnataka",
    query: "Bengaluru, Karnataka",
    projectsCount: "268 verified",
  },
  {
    id: "delhi-ncr",
    city: "Delhi NCR",
    state: "NCR",
    query: "Delhi NCR",
    projectsCount: "225 verified",
  },
  {
    id: "pune",
    city: "Pune",
    state: "Maharashtra",
    query: "Pune, Maharashtra",
    projectsCount: "194 verified",
  },
  {
    id: "chennai",
    city: "Chennai",
    state: "Tamil Nadu",
    query: "Chennai, Tamil Nadu",
    projectsCount: "148 verified",
  },
] as const;

export function formatDefaultCityQuery(city: string): string {
  const clean = city.trim() || "Hyderabad";
  if (clean.includes(",")) return clean;
  const preset = MAJOR_CITY_PRESETS.find(
    (item) => item.city.toLowerCase() === clean.toLowerCase(),
  );
  return preset ? preset.query : clean;
}

export interface LocationSuggestion {
  id: string;
  name: string;
  shortName: string;
  subtitle: string;
  projects: string;
  x: number;
  y: number;
  coords: string;
}

export const CURRENT_LOCATION_DEFAULT: LocationSuggestion = {
  id: "current-location",
  name: "Jubilee Hills, Hyderabad",
  shortName: "Jubilee Hills",
  subtitle: "Detected via GPS · West Hyderabad",
  projects: "34 projects",
  x: 56,
  y: 44,
  coords: "17.4326° N, 78.4071° E",
};

export const LOCATION_SUGGESTIONS: readonly LocationSuggestion[] = [
  {
    id: "jubilee-hills",
    name: "Jubilee Hills, Hyderabad",
    shortName: "Jubilee Hills",
    subtitle: "Prime Villas & Luxury Homes · West Hyderabad",
    projects: "34 projects",
    x: 56,
    y: 44,
    coords: "17.4326° N, 78.4071° E",
  },
  {
    id: "kokapet-neopolis",
    name: "Kokapet & Neopolis, Hyderabad",
    shortName: "Kokapet",
    subtitle: "High-Rise Skyline & ORR Corridor",
    projects: "46 projects",
    x: 34,
    y: 59,
    coords: "17.3915° N, 78.3324° E",
  },
  {
    id: "financial-district",
    name: "Financial District, Hyderabad",
    shortName: "Financial Dist.",
    subtitle: "IT & Grade-A Sky Towers · Nanakramguda",
    projects: "41 projects",
    x: 38,
    y: 49,
    coords: "17.4167° N, 78.3426° E",
  },
  {
    id: "banjara-hills",
    name: "Banjara Hills, Hyderabad",
    shortName: "Banjara Hills",
    subtitle: "Heritage Luxury Residences · Central",
    projects: "28 projects",
    x: 65,
    y: 49,
    coords: "17.4156° N, 78.4347° E",
  },
  {
    id: "gachibowli",
    name: "Gachibowli, Hyderabad",
    shortName: "Gachibowli",
    subtitle: "Tech & Residential Hub · West",
    projects: "39 projects",
    x: 42,
    y: 40,
    coords: "17.4401° N, 78.3489° E",
  },
  {
    id: "hitec-city",
    name: "HITEC City & Madhapur, Hyderabad",
    shortName: "HITEC City",
    subtitle: "Commercial Offices & High-Rises",
    projects: "36 projects",
    x: 49,
    y: 36,
    coords: "17.4435° N, 78.3772° E",
  },
  {
    id: "kondapur",
    name: "Kondapur, Hyderabad",
    shortName: "Kondapur",
    subtitle: "Gated Communities & Parks · North-West",
    projects: "31 projects",
    x: 44,
    y: 26,
    coords: "17.4622° N, 78.3568° E",
  },
  {
    id: "tellapur",
    name: "Tellapur & Nallagandla, Hyderabad",
    shortName: "Tellapur",
    subtitle: "ORR Township Growth Zone",
    projects: "29 projects",
    x: 27,
    y: 30,
    coords: "17.4694° N, 78.2856° E",
  },
  {
    id: "mokila",
    name: "Mokila – Shankarpally, Hyderabad",
    shortName: "Mokila",
    subtitle: "HMDA Plotted Estates & Villa Enclaves",
    projects: "24 projects",
    x: 16,
    y: 44,
    coords: "17.4418° N, 78.1812° E",
  },
  {
    id: "shamshabad",
    name: "Shamshabad Airport Corridor, Hyderabad",
    shortName: "Shamshabad",
    subtitle: "Aero City, Logistics & Plotted Layouts",
    projects: "19 projects",
    x: 58,
    y: 82,
    coords: "17.2403° N, 78.4294° E",
  },
] as const;

export interface SavedLocationEntry {
  id: string;
  label: string;
  address: string;
}

const SAVED_LOCATIONS_KEY = "rv_saved_locations_v2";

const DEFAULT_SAVED_LOCATIONS: readonly SavedLocationEntry[] = [
  { id: "saved-home", label: "Home", address: "Jubilee Hills, Hyderabad" },
  { id: "saved-office", label: "Office", address: "HITEC City & Madhapur, Hyderabad" },
  { id: "saved-site", label: "Site Visit", address: "Kokapet & Neopolis, Hyderabad" },
];

export function loadSavedLocations(): SavedLocationEntry[] {
  try {
    const raw = localStorage.getItem(SAVED_LOCATIONS_KEY);
    if (raw === null) return [...DEFAULT_SAVED_LOCATIONS];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [...DEFAULT_SAVED_LOCATIONS];
  }
}

export function persistSavedLocations(entries: SavedLocationEntry[]) {
  try {
    localStorage.setItem(SAVED_LOCATIONS_KEY, JSON.stringify(entries));
  } catch {
    return;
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
  initialCity = "Hyderabad",
  initialRadius = 25,
  onSuccess,
}: Omit<ActionSheetProps, "close">) {
  const [step, setStep] = useState<"form" | "loading" | "success">("form");
  const [radius, setRadius] = useState(initialRadius);
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [locationQuery, setLocationQuery] = useState(() =>
    formatDefaultCityQuery(initialCity),
  );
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
    const cleanCity = locationQuery.split(",")[0]?.trim() || "Hyderabad";
    if (type === "location") {
      setError("");
      onSuccess(
        `Location updated to ${cleanCity} (${radius >= 100 ? "100+" : radius} km).`,
        { city: cleanCity, radius },
      );
      return;
    }
    setError("");
    setStep("loading");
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
            : type === "feed"
              ? `Custom feed "${feedName}" created and added as new tab.`
              : type === "list"
                ? "Custom list applied."
                : "Filters applied.",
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
