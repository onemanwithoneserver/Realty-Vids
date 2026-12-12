import { useState } from "react";

export const ACCOUNT_ROLES = [
  {
    id: "buyer",
    label: "Verified Buyer / Family Office",
    detail: "Access audited deeds, shortlist walkthroughs, and connect with RERA advisors.",
  },
  {
    id: "advisor",
    label: "RERA Registered Advisor",
    detail: "Publish property films, showcase RERA registration, and manage buyer enquiries.",
  },
  {
    id: "developer",
    label: "Developer Studio",
    detail: "Publish project launches, construction milestone reels, and tower disclosures.",
  },
] as const;

export interface SettingsReraVerificationProps {
  onFeedback: (msg: string) => void;
}

export function useSettingsReraVerificationState(onFeedback: (msg: string) => void) {
  const [role, setRole] = useState<string>("buyer");
  const [reraNumber, setReraNumber] = useState("MRERA-FA-48219");
  const [leadDesk, setLeadDesk] = useState(true);

  const selectRole = (id: string, label: string) => {
    setRole(id);
    onFeedback(`Account profile set to ${label}`);
  };

  const saveRera = () => {
    if (!reraNumber.trim()) return;
    onFeedback("RERA verification credential saved");
  };

  return {
    role,
    selectRole,
    reraNumber,
    setReraNumber,
    leadDesk,
    setLeadDesk,
    saveRera,
  };
}
