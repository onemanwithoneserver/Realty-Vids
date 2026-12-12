import { useMemo, useState } from "react";
import type { FeedbackOptions } from "../../lib/viewport";

export const page = { path: "/connections", label: "My Network" } as const;

export interface ConnectionPerson {
  id: string;
  name: string;
  initials: string;
  tone: string;
  verified: boolean;
}

export const CONNECTED_PEOPLE: readonly ConnectionPerson[] = [
  {
    id: "conn-01",
    name: "Rhea Mehta",
    initials: "RM",
    tone: "#c81e32",
    verified: true,
  },
  {
    id: "conn-02",
    name: "Aarav Mehta",
    initials: "AM",
    tone: "#1d4ed8",
    verified: true,
  },
  {
    id: "conn-03",
    name: "Lodha Luxury",
    initials: "LL",
    tone: "#b45309",
    verified: true,
  },
  {
    id: "conn-04",
    name: "Studio Ardete",
    initials: "SA",
    tone: "#6d28d9",
    verified: true,
  },
  {
    id: "conn-05",
    name: "Mira Shah",
    initials: "MS",
    tone: "#be185d",
    verified: true,
  },
] as const;

export interface ConnectionsPageProps {
  onBack: () => void;
  onOpenThirdParty: () => void;
  onEnquire?: () => void;
}

export function useConnectionsDirectory(
  onFeedback?: (msg: string, options?: FeedbackOptions) => void,
) {
  const [search, setSearch] = useState<string>("");
  const [connectedIds, setConnectedIds] = useState<Set<string>>(
    () => new Set(CONNECTED_PEOPLE.map((person) => person.id)),
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return CONNECTED_PEOPLE;
    return CONNECTED_PEOPLE.filter((person) => person.name.toLowerCase().includes(q));
  }, [search]);

  const toggleConnection = (person: ConnectionPerson) => {
    setConnectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(person.id)) {
        next.delete(person.id);
        onFeedback?.(`Disconnected from ${person.name}`);
      } else {
        next.add(person.id);
        onFeedback?.(`Connected with ${person.name}`, { durationMs: 5000 });
      }
      return next;
    });
  };

  return {
    search,
    setSearch,
    filtered,
    connectedIds,
    toggleConnection,
  };
}
