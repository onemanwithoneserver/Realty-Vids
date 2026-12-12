import { useState } from "react";

export const INITIAL_BLOCKED_ACCOUNTS = [
  { id: "blk-1", name: "Karan Broker Desk", handle: "@karan.unverified", reason: "Spam leads" },
  { id: "blk-2", name: "QuickFlip Realty", handle: "@quickflip.mumbai", reason: "Cold outreach" },
] as const;

export interface SettingsPrivacyBlockedProps {
  onFeedback: (msg: string) => void;
}

export function useSettingsPrivacyBlockedState(onFeedback: (msg: string) => void) {
  const [privateProfile, setPrivateProfile] = useState(false);
  const [showLocality, setShowLocality] = useState(true);
  const [showSavedLists, setShowSavedLists] = useState(false);
  const [blockedList, setBlockedList] = useState<
    Array<{ id: string; name: string; handle: string; reason: string }>
  >(() => [...INITIAL_BLOCKED_ACCOUNTS]);

  const unblock = (id: string, name: string) => {
    setBlockedList((prev) => prev.filter((item) => item.id !== id));
    onFeedback(`Unblocked ${name}`);
  };

  return {
    privateProfile,
    setPrivateProfile,
    showLocality,
    setShowLocality,
    showSavedLists,
    setShowSavedLists,
    blockedList,
    unblock,
  };
}
