import { useMemo, useState } from "react";

export const page = { path: "/connections", label: "Connections" } as const;

export interface ConnectionPerson {
  id: string;
  name: string;
  handle: string;
  initials: string;
  role: string;
  category: "Advisors" | "Developers" | "Creators";
  city: string;
  tone: string;
  verified: boolean;
  mutualNote: string;
}

export const CONNECTED_PEOPLE: readonly ConnectionPerson[] = [
  {
    id: "conn-01",
    name: "Rhea Mehta",
    handle: "@rheamehta.econ",
    initials: "RM",
    role: "Lead Property Economist",
    category: "Advisors",
    city: "Mumbai",
    tone: "#c81e32",
    verified: true,
    mutualNote: "4 briefings reviewed · Worli & Alibaug",
  },
  {
    id: "conn-02",
    name: "Aarav Mehta",
    handle: "@aarav.sobo",
    initials: "AM",
    role: "Private Resale Advisor",
    category: "Advisors",
    city: "South Mumbai",
    tone: "#1d4ed8",
    verified: true,
    mutualNote: "Altamount Rd Desk · Registered comps",
  },
  {
    id: "conn-03",
    name: "Lodha Luxury",
    handle: "@lodhaluxury",
    initials: "LL",
    role: "Verified Developer",
    category: "Developers",
    city: "Mumbai · Alibaug",
    tone: "#b45309",
    verified: true,
    mutualNote: "18 RERA towers · Coastal villas",
  },
  {
    id: "conn-04",
    name: "Studio Ardete",
    handle: "@studioardete",
    initials: "SA",
    role: "Architectural Film Creator",
    category: "Creators",
    city: "Mumbai · Goa",
    tone: "#6d28d9",
    verified: true,
    mutualNote: "Design & lighting walkthroughs",
  },
  {
    id: "conn-05",
    name: "Mira Shah",
    handle: "@mirashah.tours",
    initials: "MS",
    role: "Coastal Villa Curator",
    category: "Creators",
    city: "Alibaug · Goa",
    tone: "#be185d",
    verified: true,
    mutualNote: "14 coastal walkthroughs",
  },
] as const;

export interface ConnectionsPageProps {
  onBack: () => void;
  onOpenThirdParty: () => void;
  onEnquire: () => void;
}

export function useConnectionsDirectory() {
  const [category, setCategory] = useState<string>("All");
  const [search, setSearch] = useState<string>("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CONNECTED_PEOPLE.filter((person) => {
      const catMatch = category === "All" || person.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        person.name.toLowerCase().includes(q) ||
        person.handle.toLowerCase().includes(q) ||
        person.role.toLowerCase().includes(q) ||
        person.city.toLowerCase().includes(q)
      );
    });
  }, [category, search]);

  return {
    category,
    setCategory,
    search,
    setSearch,
    filtered,
    totalCount: CONNECTED_PEOPLE.length,
  };
}
