import { useState } from "react";
import { IMAGES } from "../../lib/assets";
import { saveCustomFeedTab } from "../../features/feed/data";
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

export const QUICK_LOCATIONS = [
  { place: "Mumbai", kind: "Metropolitan region", projects: 148 },
  { place: "Worli", kind: "South Mumbai seafront", projects: 42 },
  { place: "Bandra West", kind: "Coastal residential", projects: 31 },
  { place: "BKC", kind: "Financial district", projects: 19 },
  { place: "Alibaug", kind: "Coastal villas & plots", projects: 18 },
] as const;

export const RADIUS_STEPS = [2, 5, 10, 15, 25, 50] as const;

export const NEARBY_INVENTORY = [
  { title: "Aurelia Residences", meta: "Worli · 3.2 km", image: IMAGES.tower },
  { title: "Maison 77", meta: "Bandra West · 8.6 km", image: IMAGES.lounge },
  { title: "Sea-facing residence", meta: "Altamount Rd · 5.1 km", image: IMAGES.interior },
] as const;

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
