import { useState } from "react";

export const NOTIFICATION_CONTROLS = [
  {
    id: "rera",
    group: "Market & RERA",
    label: "MahaRERA & OC filings",
    detail: "Instant alerts when tracked projects publish quarterly construction or OC updates.",
  },
  {
    id: "price-gap",
    group: "Market & RERA",
    label: "Sub-registrar price gaps",
    detail: "Notify when audited resale comps drop below locality benchmark.",
  },
  {
    id: "walkthroughs",
    group: "Reels & Tours",
    label: "New walkthrough drops",
    detail: "Alerts when connected advisors or developers post new reels & tours.",
  },
  {
    id: "enquiries",
    group: "Direct Activity",
    label: "Advisor replies & site visit slots",
    detail: "Push alerts for incoming messages and scheduled property tours.",
  },
  {
    id: "quiet",
    group: "Direct Activity",
    label: "Quiet hours (10 PM – 8 AM IST)",
    detail: "Pause non-urgent property feed alerts overnight.",
  },
] as const;

export interface SettingsNotificationsProps {
  onFeedback: (msg: string) => void;
}

export function useSettingsNotificationsState(onFeedback: (msg: string) => void) {
  const [enabled, setEnabled] = useState<Set<string>>(
    () => new Set(["rera", "price-gap", "enquiries"]),
  );

  const toggle = (id: string, label: string) => {
    setEnabled((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        onFeedback(`${label} paused`);
      } else {
        next.add(id);
        onFeedback(`${label} enabled`);
      }
      return next;
    });
  };

  return { enabled, toggle };
}
