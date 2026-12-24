import { useEffect, useState } from "react";

export type TwoFactorMethodId =
  | "authenticator"
  | "sms"
  | "passkey"
  | "mobile"
  | "recovery";

export interface SecurityKeyEntry {
  id: string;
  name: string;
  addedAt: string;
  kind: "Passkey" | "Hardware Key";
}

export interface TrustedMobileDevice {
  id: string;
  name: string;
  location: string;
  lastActive: string;
}

export interface AuthSecurityState {
  twoFactorEnabled: boolean;
  authenticatorConfigured: boolean;
  smsConfigured: boolean;
  phoneNumber: string;
  passkeys: SecurityKeyEntry[];
  mobileConfigured: boolean;
  mobileDevices: TrustedMobileDevice[];
  recoveryCodes: string[];
  recoveryViewed: boolean;
}

const DEFAULT_AUTH_SECURITY_STATE: AuthSecurityState = {
  twoFactorEnabled: false,
  authenticatorConfigured: true,
  smsConfigured: true,
  phoneNumber: "+91 9820417489",
  passkeys: [
    {
      id: "pk-macbook",
      name: "MacBook Pro · Touch ID",
      addedAt: "Nov 2026",
      kind: "Passkey",
    },
    {
      id: "pk-yubikey",
      name: "YubiKey 5C NFC",
      addedAt: "Dec 2026",
      kind: "Hardware Key",
    },
  ],
  mobileConfigured: true,
  mobileDevices: [
    {
      id: "dev-iphone",
      name: "Arjun's iPhone 16 Pro",
      location: "Mumbai, IN",
      lastActive: "Active now",
    },
  ],
  recoveryCodes: [
    "RV94-281K",
    "RV71-604M",
    "RV38-952P",
    "RV62-119X",
    "RV85-473W",
    "RV19-830Z",
    "RV47-365N",
    "RV53-702Q",
  ],
  recoveryViewed: false,
};

const STORAGE_KEY = "rv-auth-security-v1";
const STORE_EVENT = "rv-auth-security-updated";
let memorySecurityCache: AuthSecurityState | null = null;

export function maskPhoneMiddle(phone: string): string {
  const trimmed = phone.trim();
  if (trimmed.length <= 4) return trimmed;
  const match = trimmed.match(/^(\+\d{1,3}\s?)?(.*)$/);
  const prefix = match?.[1] || "";
  const body = (match?.[2] || trimmed).replace(/\s+/g, "");
  if (body.length <= 4) return trimmed;
  return `${prefix}${"X".repeat(body.length - 4)}${body.slice(-4)}`;
}

export function generateFreshRecoveryCodes(): string[] {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const makeChunk = (len: number) =>
    Array.from({ length: len }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
  return Array.from({ length: 8 }, () => `RV${makeChunk(2)}-${makeChunk(4)}`);
}

export function loadAuthSecurityState(): AuthSecurityState {
  if (memorySecurityCache) return memorySecurityCache;
  if (typeof window === "undefined") return { ...DEFAULT_AUTH_SECURITY_STATE };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_AUTH_SECURITY_STATE };
    const parsed = JSON.parse(raw) as Partial<AuthSecurityState>;
    memorySecurityCache = {
      ...DEFAULT_AUTH_SECURITY_STATE,
      ...parsed,
      passkeys: Array.isArray(parsed.passkeys)
        ? parsed.passkeys
        : DEFAULT_AUTH_SECURITY_STATE.passkeys,
      mobileDevices: Array.isArray(parsed.mobileDevices)
        ? parsed.mobileDevices
        : DEFAULT_AUTH_SECURITY_STATE.mobileDevices,
      recoveryCodes: Array.isArray(parsed.recoveryCodes)
        ? parsed.recoveryCodes
        : DEFAULT_AUTH_SECURITY_STATE.recoveryCodes,
    };
    return memorySecurityCache;
  } catch {
    return { ...DEFAULT_AUTH_SECURITY_STATE };
  }
}

export function updateAuthSecurityState(
  updater:
    | Partial<AuthSecurityState>
    | ((prev: AuthSecurityState) => AuthSecurityState),
) {
  const current = loadAuthSecurityState();
  const next = typeof updater === "function" ? updater(current) : { ...current, ...updater };
  memorySecurityCache = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
    }
    window.dispatchEvent(new CustomEvent(STORE_EVENT));
  }
}

export function useAuthSecurityStore(): [
  AuthSecurityState,
  (
    updater:
      | Partial<AuthSecurityState>
      | ((prev: AuthSecurityState) => AuthSecurityState),
  ) => void,
] {
  const [state, setState] = useState<AuthSecurityState>(() => loadAuthSecurityState());

  useEffect(() => {
    const sync = () => setState(loadAuthSecurityState());
    window.addEventListener(STORE_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(STORE_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return [state, updateAuthSecurityState];
}
