import type { AppTheme } from "../../lib/types";

export const page = { path: "/create-account", label: "Create Account" } as const;

export type AccountRoleId = "buyer" | "broker" | "developer" | "architect";
export type RegistrationStep = 1 | 2 | 3 | 4;

export interface AccountRoleOption {
  id: AccountRoleId;
  label: string;
  description: string;
  handleSuffix: string;
}

export const ACCOUNT_ROLE_OPTIONS: readonly AccountRoleOption[] = [
  {
    id: "buyer",
    label: "Buyer / Investor",
    description: "Explore homes, tours & investment insights",
    handleSuffix: "homes",
  },
  {
    id: "broker",
    label: "Channel Partner",
    description: "Showcase inventory & connect with buyers",
    handleSuffix: "advisor",
  },
  {
    id: "developer",
    label: "Developer",
    description: "Publish project films & official updates",
    handleSuffix: "builds",
  },
  {
    id: "architect",
    label: "Architect",
    description: "Share spaces, materiality & walkthroughs",
    handleSuffix: "studio",
  },
] as const;

export const REGISTRATION_STEPS: readonly {
  step: RegistrationStep;
  title: string;
  subtitle: string;
  shortLabel: string;
}[] = [
  {
    step: 1,
    title: "Create your account",
    subtitle: "Tell us a little about yourself to personalize your feed.",
    shortLabel: "Details",
  },
  {
    step: 2,
    title: "Choose a username",
    subtitle: "Pick a unique handle or tap one of our smart suggestions.",
    shortLabel: "Username",
  },
  {
    step: 3,
    title: "Secure your account",
    subtitle: "Create a strong password and confirm it to continue.",
    shortLabel: "Password",
  },
  {
    step: 4,
    title: "Verify your contact",
    subtitle: "Confirm both your email address and phone number via OTP.",
    shortLabel: "Verify",
  },
] as const;

export interface CreateAccountPageProps {
  theme: AppTheme;
  onAccountCreated: (fullName: string, role: AccountRoleId) => void;
  onGoToLogin: () => void;
}

const RESERVED_HANDLES = new Set(["admin", "realtyvids", "support", "official", "moderator"]);

export function sanitizeHandle(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/^@+/, "")
    .replace(/[^a-z0-9._]/g, "")
    .slice(0, 24);
}

export function generateUsernameSuggestions(
  fullName: string,
  role: AccountRoleId,
  variantSeed = 0,
): string[] {
  const parts = fullName
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  const first = parts[0] || "member";
  const last = parts[1] || "";
  const initial = first.charAt(0);
  const roleSuffix =
    ACCOUNT_ROLE_OPTIONS.find((item) => item.id === role)?.handleSuffix || "realty";
  const yearTag = String(26 + (variantSeed % 3));
  const numTag = String(11 + ((variantSeed * 7 + first.length * 3) % 88));

  const pool = [
    last ? `${first}.${last}` : `${first}.${roleSuffix}`,
    last ? `${first}${last}` : `${first}_${roleSuffix}`,
    `${first}.${roleSuffix}`,
    last ? `${initial}${last}.${roleSuffix}` : `${first}.realty`,
    last ? `${first}_${last}${yearTag}` : `${first}${numTag}.in`,
    `${first}.estates`,
    last ? `${first}.${last}.in` : `${first}_india`,
    `${first}${numTag}`,
    last ? `${first}_${roleSuffix}` : `${first}.spaces`,
  ].map((s) => sanitizeHandle(s));

  const unique = Array.from(new Set(pool.filter((h) => h.length >= 3)));
  const shift = variantSeed % Math.max(1, unique.length);
  const rotated = [...unique.slice(shift), ...unique.slice(0, shift)];
  return rotated.slice(0, 6);
}

export function checkUsernameStatus(
  rawHandle: string,
): "empty" | "short" | "taken" | "available" {
  const clean = sanitizeHandle(rawHandle);
  if (!clean) return "empty";
  if (clean.length < 3) return "short";
  if (RESERVED_HANDLES.has(clean)) return "taken";
  return "available";
}

export function getPasswordChecks(password: string, confirmPassword: string) {
  return {
    minLength: password.length >= 8,
    mixedCase: /[A-Z]/.test(password) && /[a-z]/.test(password),
    numberOrSymbol: /\d|[^A-Za-z0-9]/.test(password),
    matches: password.length > 0 && password === confirmPassword,
  };
}

export function getPasswordStrength(password: string): {
  score: 0 | 1 | 2 | 3 | 4;
  label: string;
  color: string;
} {
  if (!password) return { score: 0, label: "", color: "#cbd5e1" };
  let score = 0;
  if (password.length >= 6) score += 1;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/\d|[^A-Za-z0-9]/.test(password)) score += 1;
  const clamped = Math.min(4, Math.max(1, score)) as 1 | 2 | 3 | 4;
  if (clamped === 1) return { score: 1, label: "Weak", color: "#c81e32" };
  if (clamped === 2) return { score: 2, label: "Fair", color: "#d97706" };
  if (clamped === 3) return { score: 3, label: "Good", color: "#1d4ed8" };
  return { score: 4, label: "Strong", color: "#0d7a3e" };
}

export function validateStep1(fields: {
  fullName: string;
  email: string;
  phone: string;
  role: AccountRoleId | "";
}) {
  if (fields.fullName.trim().length < 2) {
    return { field: "fullName", message: "Enter your full name." };
  }
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim());
  if (!emailOk) {
    return { field: "email", message: "Enter a valid email address." };
  }
  const digits = fields.phone.replace(/\D/g, "");
  if (digits.length < 8) {
    return { field: "phone", message: "Enter a valid phone number." };
  }
  if (!fields.role) {
    return { field: "role", message: "Select how you are joining." };
  }
  return null;
}

export function validateStep2(username: string) {
  const status = checkUsernameStatus(username);
  if (status === "empty") return "Choose a username to continue.";
  if (status === "short") return "Username must be at least 3 characters.";
  if (status === "taken") return "That username is already taken. Try another suggestion.";
  return null;
}

export function validateStep3(password: string, confirmPassword: string) {
  const checks = getPasswordChecks(password, confirmPassword);
  if (!checks.minLength) return "Password must be at least 8 characters.";
  if (!checks.mixedCase) return "Include both uppercase and lowercase letters.";
  if (!checks.numberOrSymbol) return "Add at least one number or symbol.";
  if (!checks.matches) return "Passwords do not match.";
  return null;
}

export function maskEmail(email: string): string {
  const [local = "", domain = ""] = email.trim().split("@");
  if (!local || !domain) return email;
  const shown = local.slice(0, Math.min(2, local.length));
  return `${shown}${"•".repeat(Math.max(2, local.length - shown.length))}@${domain}`;
}

export function maskPhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length <= 4) return phone;
  return `${"•".repeat(Math.max(4, digits.length - 4))}${digits.slice(-4)}`;
}
