import { useEffect, useState } from "react";

export interface EditProfileModalProps {
  isOpen: boolean;
  name: string;
  handle: string;
  location: string;
  fallbackLocation?: string;
  bio: string;
  coverImage?: string;
  avatarImage?: string;
  initials?: string;
  onChangeCover?: () => void;
  onChangeAvatar?: () => void;
  onSave: (next: {
    name: string;
    handle: string;
    location: string;
    bio: string;
  }) => void;
  onClose: () => void;
}

export function useEditProfileState({
  isOpen,
  name,
  handle,
  location,
  fallbackLocation,
  bio,
  initials,
  onClose,
}: Pick<
  EditProfileModalProps,
  "isOpen" | "name" | "handle" | "location" | "fallbackLocation" | "bio" | "initials" | "onClose"
>) {
  const [draftName, setDraftName] = useState(name);
  const [draftHandle, setDraftHandle] = useState(handle);
  const [draftLocation, setDraftLocation] = useState(location);
  const [draftBio, setDraftBio] = useState(bio);

  useEffect(() => {
    if (!isOpen) return;
    setDraftName(name);
    setDraftHandle(handle);
    setDraftLocation(location);
    setDraftBio(bio);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [bio, handle, isOpen, location, name, onClose]);

  const previewHandle = draftHandle.trim()
    ? draftHandle.trim().startsWith("@")
      ? draftHandle.trim()
      : `@${draftHandle.trim()}`
    : "@handle";
  const previewLocation = draftLocation.trim() || fallbackLocation || "Add location";
  const previewInitials =
    draftName
      .trim()
      .split(" ")
      .filter(Boolean)
      .map((part) => part[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() ||
    initials ||
    "AK";

  return {
    draftName,
    setDraftName,
    draftHandle,
    setDraftHandle,
    draftLocation,
    setDraftLocation,
    draftBio,
    setDraftBio,
    previewHandle,
    previewLocation,
    previewInitials,
  };
}
