import { useEffect, useState } from "react";
import { IMAGES } from "./assets";

export interface ProfileIdentityData {
  displayName: string;
  handle: string;
  location: string;
  bio: string;
  coverImage: string;
  avatarImage: string;
}

export const DEFAULT_PROFILE_IDENTITY: ProfileIdentityData = {
  displayName: "Arjun Kapoor",
  handle: "@arjunkapoor.realty",
  location: "Worli, Mumbai · India",
  bio: "Exploring architectural sky-decks, seafront residences & RERA-verified coastal villas across Mumbai, Alibaug & Goa.",
  coverImage: IMAGES.skyline,
  avatarImage: "",
};

const STORAGE_KEY = "rv-profile-identity-v1";
const STORE_EVENT = "rv-profile-identity-updated";
let memoryIdentityCache: ProfileIdentityData | null = null;

export function loadProfileIdentity(): ProfileIdentityData {
  if (memoryIdentityCache) return memoryIdentityCache;
  if (typeof window === "undefined") return { ...DEFAULT_PROFILE_IDENTITY };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROFILE_IDENTITY };
    const parsed = JSON.parse(raw) as Partial<ProfileIdentityData>;
    memoryIdentityCache = {
      displayName:
        typeof parsed.displayName === "string" && parsed.displayName.trim()
          ? parsed.displayName
          : DEFAULT_PROFILE_IDENTITY.displayName,
      handle:
        typeof parsed.handle === "string" && parsed.handle.trim()
          ? parsed.handle
          : DEFAULT_PROFILE_IDENTITY.handle,
      location:
        typeof parsed.location === "string"
          ? parsed.location
          : DEFAULT_PROFILE_IDENTITY.location,
      bio:
        typeof parsed.bio === "string" ? parsed.bio : DEFAULT_PROFILE_IDENTITY.bio,
      coverImage:
        typeof parsed.coverImage === "string" && parsed.coverImage
          ? parsed.coverImage
          : DEFAULT_PROFILE_IDENTITY.coverImage,
      avatarImage:
        typeof parsed.avatarImage === "string"
          ? parsed.avatarImage
          : DEFAULT_PROFILE_IDENTITY.avatarImage,
    };
    return memoryIdentityCache;
  } catch {
    return { ...DEFAULT_PROFILE_IDENTITY };
  }
}

export function saveProfileIdentity(next: Partial<ProfileIdentityData>) {
  const current = loadProfileIdentity();
  const merged: ProfileIdentityData = {
    ...current,
    ...next,
  };
  memoryIdentityCache = merged;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
    } catch {
    }
    window.dispatchEvent(new CustomEvent(STORE_EVENT));
  }
}

export function useProfileIdentityStore(): [
  ProfileIdentityData,
  (next: Partial<ProfileIdentityData>) => void,
] {
  const [identity, setIdentity] = useState<ProfileIdentityData>(() => loadProfileIdentity());

  useEffect(() => {
    const sync = () => setIdentity(loadProfileIdentity());
    window.addEventListener(STORE_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(STORE_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const updateIdentity = (next: Partial<ProfileIdentityData>) => {
    saveProfileIdentity(next);
  };

  return [identity, updateIdentity];
}
