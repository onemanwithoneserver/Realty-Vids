import { useState } from "react";
import type { Tab3DIconId } from "../../../components/common";

export interface AccountRoleOption {
  id: string;
  label: string;
  icon3d: Tab3DIconId;
}

export const ACCOUNT_ROLES: readonly AccountRoleOption[] = [
  {
    id: "buyer",
    label: "Verified Buyer / Family Office",
    icon3d: "villas",
  },
  {
    id: "advisor",
    label: "RERA Registered Advisor",
    icon3d: "expertAdvice",
  },
  {
    id: "developer",
    label: "Developer Studio",
    icon3d: "primaryMarket",
  },
];

export const RERA_AUTHORITY_OPTIONS = [
  "MahaRERA",
  "TSRERA",
  "KRERA",
  "HRERA",
  "UPRERA",
  "GJ RERA",
] as const;

export interface SettingsReraVerificationProps {
  onFeedback: (msg: string) => void;
}

export function ReraCloudUploadIcon({ size = 15 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 19V11.5" />
      <path d="M9 14.5L12 11.5L15 14.5" />
      <path d="M16.2 19H17.5C19.985 19 22 16.985 22 14.5C22 12.238 20.332 10.367 18.16 10.048C17.657 7.185 15.16 5 12.15 5C8.78 5 6.05 7.73 6.05 11.1C6.05 11.24 6.055 11.378 6.065 11.515C3.78 12.025 2 14.063 2 16.5C2 19.32 4.28 19 7.8 19" />
    </svg>
  );
}

export function useSettingsReraVerificationState(onFeedback: (msg: string) => void) {
  const [role, setRole] = useState<string>("buyer");
  const [authority, setAuthority] = useState<string>("MahaRERA");
  const [reraNumber, setReraNumber] = useState("MRERA-FA-48219");
  const [certificatePreview, setCertificatePreview] = useState<string>("");
  const [certificateName, setCertificateName] = useState<string>("");
  const [leadDesk, setLeadDesk] = useState(true);
  const [showBadgePublicly, setShowBadgePublicly] = useState(true);

  const selectRole = (id: string, label: string) => {
    setRole(id);
    onFeedback(`Account profile set to ${label}`);
  };

  const saveRera = () => {
    if (!reraNumber.trim()) {
      onFeedback("Enter a valid RERA credential ID");
      return;
    }
    onFeedback(`${authority} credential saved`);
  };

  const uploadCertificate = (file: File | undefined) => {
    if (!file) return;
    setCertificateName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setCertificatePreview(reader.result);
        onFeedback("RERA certificate uploaded");
      }
    };
    reader.readAsDataURL(file);
  };

  const removeCertificate = () => {
    setCertificatePreview("");
    setCertificateName("");
    onFeedback("RERA certificate removed");
  };

  return {
    role,
    selectRole,
    authority,
    setAuthority,
    reraNumber,
    setReraNumber,
    certificatePreview,
    certificateName,
    uploadCertificate,
    removeCertificate,
    leadDesk,
    setLeadDesk,
    showBadgePublicly,
    setShowBadgePublicly,
    saveRera,
  };
}
