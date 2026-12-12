import { useEffect, useState } from "react";

export const PROFILE_SETTINGS_TOGGLES = [
  { id: "rera", label: "MahaRERA & OC alerts", detail: "Notify on new filings in your region" },
  { id: "drops", label: "New walkthrough drops", detail: "Weekly digest from verified advisors" },
  {
    id: "dm",
    label: "Direct advisor messages",
    detail: "Allow advisors to message on saved listings",
  },
] as const;

export interface ProfileSettingsModalProps {
  isOpen: boolean;
  locationLabel: string;
  onEditProfile: () => void;
  onEditLocation: () => void;
  onChangePhoto: () => void;
  onChangeCover: () => void;
  onFeedback: (msg: string) => void;
  onClose: () => void;
}

export function useProfileSettingsState({
  isOpen,
  onFeedback,
  onClose,
}: Pick<ProfileSettingsModalProps, "isOpen" | "onFeedback" | "onClose">) {
  const [enabled, setEnabled] = useState<Set<string>>(() => new Set(["rera", "dm"]));

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const toggleSetting = (id: string, label: string) => {
    setEnabled((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        onFeedback(`${label} turned off`);
      } else {
        next.add(id);
        onFeedback(`${label} turned on`);
      }
      return next;
    });
  };

  return { enabled, toggleSetting };
}
