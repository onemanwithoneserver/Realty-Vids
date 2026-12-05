export const ACCOUNT_DETAILS = [
  { label: "Full Name", value: "Arjun Kapoor" },
  { label: "Email", value: "arjun.kapoor@example.com" },
  { label: "Phone", value: "+91 98204 51190" },
  { label: "Buyer Tier", value: "Verified End-User · Priority Desk" },
] as const;

export const PROFILE_VERIFICATIONS = [
  "KYC Identity Verified",
  "Dedicated Advisor Assigned",
  "Private Viewing Pass Active",
] as const;

export interface ProfileAccountProps {
  onEditLocation: () => void;
}
