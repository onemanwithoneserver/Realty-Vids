import { useState } from "react";
import { useViewport } from "../../../lib/viewport";

export const BUDGET_OPTIONS = ["₹2–4 Cr", "₹4–8 Cr", "₹8–12 Cr", "₹12 Cr+"] as const;

export const PREFERRED_AREAS = ["Worli", "Bandra West", "Alibaug", "Lower Parel", "Juhu"] as const;

export const ALERT_SETTINGS = [
  { id: "deals", label: "Verified Opportunity Alerts", detail: "10%+ below registered comps" },
  { id: "launches", label: "New Project Film Releases", detail: "Curated coastal & city launches" },
  { id: "digest", label: "Weekly Market Briefing", detail: "Economist summary every Sunday" },
] as const;

export function useProfilePreferencesState() {
  const { onShareFeedback } = useViewport();
  const [budget, setBudget] = useState<string>("₹4–8 Cr");
  const [areas, setAreas] = useState<Set<string>>(
    () => new Set(["Worli", "Bandra West", "Alibaug"]),
  );
  const [alerts, setAlerts] = useState<Set<string>>(() => new Set(["deals", "launches"]));

  const toggleArea = (area: string) => {
    setAreas((prev) => {
      const next = new Set(prev);
      next.has(area) ? next.delete(area) : next.add(area);
      return next;
    });
  };

  const toggleAlert = (id: string, label: string) => {
    setAlerts((prev) => {
      const next = new Set(prev);
      const turningOn = !next.has(id);
      turningOn ? next.add(id) : next.delete(id);
      onShareFeedback(`${label} ${turningOn ? "enabled" : "paused"}.`);
      return next;
    });
  };

  return { budget, setBudget, areas, toggleArea, alerts, toggleAlert };
}
