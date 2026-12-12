import { useState } from "react";

export interface SettingsEditProfileProps {
  onFeedback: (msg: string) => void;
}

export function useSettingsEditProfileState(onFeedback: (msg: string) => void) {
  const [name, setName] = useState("Arjun Kapoor");
  const [handle, setHandle] = useState("@arjunkapoor.realty");
  const [location, setLocation] = useState("Worli, Mumbai · India");
  const [bio, setBio] = useState(
    "Exploring architectural sky-decks, seafront residences & RERA-verified coastal villas across Mumbai, Alibaug & Goa.",
  );

  const save = () => {
    if (!name.trim()) return;
    onFeedback("Profile identity saved");
  };

  return {
    name,
    setName,
    handle,
    setHandle,
    location,
    setLocation,
    bio,
    setBio,
    save,
  };
}
