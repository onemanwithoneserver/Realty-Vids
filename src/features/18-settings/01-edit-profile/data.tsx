import { useCallback, useEffect, useMemo, useState } from "react";
import { useProfileIdentityStore } from "../../../lib/profile-store";

export interface SettingsEditProfileProps {
  onFeedback: (msg: string) => void;
}

export function useSettingsEditProfileState(onFeedback: (msg: string) => void) {
  const [identity, updateIdentity] = useProfileIdentityStore();

  const [editorTab, setEditorTab] = useState<"write" | "preview">("write");
  const [name, setName] = useState(identity.displayName);
  const [handle, setHandle] = useState(identity.handle);
  const [location, setLocation] = useState(identity.location);
  const [bio, setBio] = useState(identity.bio);
  const [coverImage, setCoverImage] = useState(identity.coverImage);
  const [avatarImage, setAvatarImage] = useState(identity.avatarImage);
  const [photoSourceOpen, setPhotoSourceOpen] = useState(false);
  const [cropDraft, setCropDraft] = useState<{ mode: "cover" | "avatar"; src: string } | null>(
    null,
  );

  useEffect(() => {
    setCoverImage(identity.coverImage);
  }, [identity.coverImage]);

  useEffect(() => {
    setAvatarImage(identity.avatarImage);
  }, [identity.avatarImage]);

  const previewHandle = useMemo(() => {
    const trimmed = handle.trim();
    if (!trimmed) return "@handle";
    return trimmed.startsWith("@") ? trimmed : `@${trimmed}`;
  }, [handle]);

  const previewLocation = location.trim() || "Add location";

  const previewInitials = useMemo(() => {
    return (
      name
        .trim()
        .split(" ")
        .filter(Boolean)
        .map((part) => part[0])
        .slice(0, 2)
        .join("")
        .toUpperCase() || "AK"
    );
  }, [name]);

  const handleImageUpload = useCallback(
    (file: File | undefined | null, target: "cover" | "avatar") => {
      if (!file) return;
      if (!file.type.startsWith("image/")) {
        onFeedback("Please select a PNG, JPG, or WebP image.");
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result !== "string") return;
        setCropDraft({ mode: target, src: reader.result });
      };
      reader.readAsDataURL(file);
    },
    [onFeedback],
  );

  const applyCroppedImage = useCallback(
    (croppedDataUrl: string) => {
      if (!cropDraft) return;
      if (cropDraft.mode === "cover") {
        setCoverImage(croppedDataUrl);
        updateIdentity({ coverImage: croppedDataUrl });
        onFeedback("Background cover updated");
      } else {
        setAvatarImage(croppedDataUrl);
        updateIdentity({ avatarImage: croppedDataUrl });
        onFeedback("Profile photo updated");
      }
      setCropDraft(null);
    },
    [cropDraft, onFeedback, updateIdentity],
  );

  const openCropperWithSrc = useCallback((mode: "cover" | "avatar", src: string) => {
    setCropDraft({ mode, src });
  }, []);

  const closeCropper = useCallback(() => {
    setCropDraft(null);
  }, []);

  const removeAvatarImage = useCallback(() => {
    setAvatarImage("");
    updateIdentity({ avatarImage: "" });
    onFeedback("Profile photo removed");
  }, [onFeedback, updateIdentity]);

  const save = () => {
    if (!name.trim()) return;
    const normalizedHandle = handle.trim()
      ? handle.trim().startsWith("@")
        ? handle.trim()
        : `@${handle.trim()}`
      : "@arjunkapoor.realty";
    updateIdentity({
      displayName: name.trim(),
      handle: normalizedHandle,
      location: location.trim(),
      bio: bio.trim(),
      coverImage,
      avatarImage,
    });
    setHandle(normalizedHandle);
    onFeedback("Profile Card updated");
  };

  return {
    editorTab,
    setEditorTab,
    name,
    setName,
    handle,
    setHandle,
    location,
    setLocation,
    bio,
    setBio,
    coverImage,
    avatarImage,
    previewHandle,
    previewLocation,
    previewInitials,
    photoSourceOpen,
    setPhotoSourceOpen,
    cropDraft,
    handleImageUpload,
    applyCroppedImage,
    openCropperWithSrc,
    closeCropper,
    removeAvatarImage,
    save,
  };
}
