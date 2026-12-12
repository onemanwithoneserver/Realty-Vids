import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { IMAGES } from "../../lib/assets";

export const page = { path: "/profile", label: "Profile" } as const;

export type ProfileTabId = "reels" | "long" | "about";

export const PROFILE_TABS = [
  { id: "reels", label: "Short Reels", icon: "shortVideo" },
  { id: "long", label: "Video Tours", icon: "longVideo" },
  { id: "about", label: "About", icon: "user" },
] as const;

export interface ProfileVideoItem {
  id: string;
  title: string;
  location: string;
  image: string;
  duration: string;
  format: "short" | "long";
}

export const PROFILE_REELS: readonly ProfileVideoItem[] = [
  {
    id: "pr-01",
    title: "Aurelia sky deck at dusk",
    location: "Worli",
    image: IMAGES.tower,
    duration: "0:48",
    format: "short",
  },
  {
    id: "pr-02",
    title: "The Reserve courtyard pool",
    location: "Alibaug",
    image: IMAGES.pool,
    duration: "0:54",
    format: "short",
  },
  {
    id: "pr-03",
    title: "Altamount sea-facing living",
    location: "South Mumbai",
    image: IMAGES.interior,
    duration: "0:42",
    format: "short",
  },
  {
    id: "pr-04",
    title: "Bandra West terrace duplex",
    location: "Pali Hill",
    image: IMAGES.lounge,
    duration: "0:51",
    format: "short",
  },
] as const;

export const PROFILE_LONG_VIDEOS: readonly ProfileVideoItem[] = [
  {
    id: "pl-01",
    title: "BKC Commercial Skyline Yield Tour",
    location: "BKC · Mumbai",
    image: IMAGES.skyline,
    duration: "08:24",
    format: "long",
  },
  {
    id: "pl-02",
    title: "Assagao Laterite Villa Walkthrough",
    location: "North Goa",
    image: IMAGES.discover05,
    duration: "06:15",
    format: "long",
  },
  {
    id: "pl-03",
    title: "Worli Sea-Face RERA & Carpet Audit",
    location: "Worli · Mumbai",
    image: IMAGES.aerial,
    duration: "11:40",
    format: "long",
  },
] as const;

export const PROFILE_FEATURED = [
  {
    id: "pf-01",
    title: "Worli Sea-Face Sky Decks",
    subtitle: "Primary Luxury · 4 BHK+",
    image: IMAGES.tower,
  },
  {
    id: "pf-02",
    title: "Alibaug Coastal Villas",
    subtitle: "Second Home · Private Pool",
    image: IMAGES.pool,
  },
  {
    id: "pf-03",
    title: "North Goa Heritage Plots",
    subtitle: "RERA Audited · Assagao",
    image: IMAGES.discover05,
  },
] as const;

export const PROFILE_EXPERTISE = [
  {
    title: "Principal · Residential Portfolio & Acquisition",
    organization: "Kapoor Family Office · Mumbai & Coastal",
    period: "2021 – Present · 5 yrs",
    image: IMAGES.skyline,
    summary:
      "Lead diligence on prime end-use residences, coastal second homes in Alibaug & North Goa, and sub-registrar deed benchmarking across Worli and South Mumbai.",
  },
  {
    title: "Product & Real Estate Tech Strategy",
    organization: "UrbanSpace Capital · Mumbai",
    period: "2017 – 2021 · 4 yrs",
    image: IMAGES.city,
    summary:
      "Evaluated residential tower supply, carpet-to-loading ratios, and MahaRERA quarterly construction milestones across Grade-A developers.",
  },
] as const;

export const PROFILE_EDUCATION = [
  {
    degree: "Master of Science · Real Estate Economics & Urban Policy",
    institution: "London School of Economics (LSE)",
    period: "2015 – 2016",
    image: IMAGES.lounge,
    detail: "Focus on residential capital cycles, coastal zoning & institutional valuation.",
  },
  {
    degree: "Bachelor of Architecture (B.Arch)",
    institution: "Sir J.J. College of Architecture, Mumbai",
    period: "2010 – 2015",
    image: IMAGES.interior,
    detail: "Architectural proportions, structural daylighting & coastal material resilience.",
  },
] as const;

export const PROFILE_CERTIFICATIONS = [
  {
    title: "MahaRERA Certified Real Estate Financial Analyst",
    issuer: "Maharashtra RERA Academy",
    issued: "Issued Jan 2024 · Active",
    credentialId: "MRERA-FA-48219",
    image: IMAGES.aerial,
    detail: "Quarterly escrow tracking, carpet area verification & OC title clearance.",
  },
  {
    title: "RICS Valuation & Residential Due Diligence",
    issuer: "Royal Institution of Chartered Surveyors",
    issued: "Issued Aug 2022 · No Expiration",
    credentialId: "RICS-IN-90341",
    image: IMAGES.discover01,
    detail: "Comparable deed underwriting and luxury residential yield modelling.",
  },
  {
    title: "IGBC Accredited Green Homes Reviewer",
    issuer: "Indian Green Building Council",
    issued: "Issued Mar 2021 · Active",
    credentialId: "IGBC-AP-21704",
    image: IMAGES.discover03,
    detail: "Solar orientation, water harvesting & low-embodied-carbon finishes.",
  },
] as const;

export interface ProfilePageProps {
  saved: Set<string>;
  onBack: () => void;
  onEditLocation: () => void;
  onOpenLists?: () => void;
  onOpenThirdParty?: () => void;
  onOpenConnections?: () => void;
  onOpenSettings?: () => void;
  onPlayVideo: () => void;
  onOpenProject: () => void;
  onEnquire: () => void;
}

export function useInstagramProfile(onFeedback: (msg: string) => void) {
  const [activeTab, setActiveTab] = useState<ProfileTabId>("reels");
  const [tabLoading, setTabLoading] = useState(false);
  const tabTimerRef = useRef<number | null>(null);
  const [editOpen, setEditOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    return () => {
      if (tabTimerRef.current !== null) {
        window.clearTimeout(tabTimerRef.current);
      }
    };
  }, []);

  const selectTab = useCallback(
    (next: ProfileTabId) => {
      if (next === activeTab) return;
      if (tabTimerRef.current !== null) {
        window.clearTimeout(tabTimerRef.current);
      }
      setActiveTab(next);
      if (next === "reels" || next === "long") {
        setTabLoading(true);
        tabTimerRef.current = window.setTimeout(() => {
          setTabLoading(false);
          tabTimerRef.current = null;
        }, 180);
      } else {
        setTabLoading(false);
      }
    },
    [activeTab],
  );

  const [displayName, setDisplayName] = useState("Arjun Kapoor");
  const [handle, setHandle] = useState("@arjunkapoor.realty");
  const [bio, setBio] = useState(
    "Exploring architectural sky-decks, seafront residences & RERA-verified coastal villas across Mumbai, Alibaug & Goa.",
  );
  const [location, setLocation] = useState("");
  const [coverImage, setCoverImage] = useState<string>(IMAGES.skyline);
  const [avatarImage, setAvatarImage] = useState<string>("");
  const [photoSourceOpen, setPhotoSourceOpen] = useState(false);
  const [cropDraft, setCropDraft] = useState<{ mode: "cover" | "avatar"; src: string } | null>(null);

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
        onFeedback("Background cover updated");
      } else {
        setAvatarImage(croppedDataUrl);
        onFeedback("Profile photo updated");
      }
      setCropDraft(null);
    },
    [cropDraft, onFeedback],
  );

  const closeCropper = useCallback(() => {
    setCropDraft(null);
  }, []);

  const openCropperWithSrc = useCallback((mode: "cover" | "avatar", src: string) => {
    setCropDraft({ mode, src });
  }, []);

  const removeAvatarImage = useCallback(() => {
    setAvatarImage("");
    onFeedback("Profile photo removed");
  }, [onFeedback]);

  const saveProfileDetails = useCallback(
    (next: { name: string; handle: string; location: string; bio: string }) => {
      if (next.name.trim()) setDisplayName(next.name.trim());
      if (next.handle.trim()) {
        const cleaned = next.handle.trim().startsWith("@")
          ? next.handle.trim()
          : `@${next.handle.trim()}`;
        setHandle(cleaned);
      }
      setLocation(next.location.trim());
      setBio(next.bio.trim());
      setEditOpen(false);
      onFeedback("Profile updated");
    },
    [onFeedback],
  );

  const initials = useMemo(() => {
    return (
      displayName
        .split(" ")
        .filter(Boolean)
        .map((part) => part[0])
        .slice(0, 2)
        .join("")
        .toUpperCase() || "AK"
    );
  }, [displayName]);

  return {
    activeTab,
    setActiveTab: selectTab,
    tabLoading,
    networkCount: 5,
    editOpen,
    setEditOpen,
    settingsOpen,
    setSettingsOpen,
    displayName,
    initials,
    handle,
    location,
    bio,
    coverImage,
    avatarImage,
    photoSourceOpen,
    setPhotoSourceOpen,
    cropDraft,
    handleImageUpload,
    openCropperWithSrc,
    applyCroppedImage,
    closeCropper,
    removeAvatarImage,
    saveProfileDetails,
  };
}
