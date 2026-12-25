import { useEffect, useMemo, useState } from "react";
import type { Tab3DIconId } from "../../components/common";
import type { SelectedVideo, VideoFormat, VideoKind } from "../../lib/types";
import type { LinkedInVideoPost } from "../01-feed/data";

export const page = { path: "/settings", label: "Settings" } as const;

export type SettingsSectionId =
  | "edit-profile"
  | "authentication"
  | "saved"
  | "history"
  | "comments"
  | "polls"
  | "notifications"
  | "privacy-blocked"
  | "messages-enquiries"
  | "property-preferences"
  | "rera-verification"
  | "project-configuration"
  | "insights-management"
  | "opportunities-management";

export interface SettingsMenuItem {
  id: SettingsSectionId;
  label: string;
  subtitle: string;
  keywords: string;
  icon:
    | "user"
    | "authentication"
    | "saved"
    | "history"
    | "comments"
    | "polls"
    | "bell"
    | "lock"
    | "mail"
    | "sliders"
    | "verified"
    | "layers"
    | "insights"
    | "opportunities";
}

export interface SettingsMenuGroup {
  title: string;
  items: readonly SettingsMenuItem[];
}

export const SETTINGS_GROUPS: readonly SettingsMenuGroup[] = [
  {
    title: "Account",
    items: [
      {
        id: "edit-profile",
        label: "Profile & Bio",
        subtitle: "Name, handle, locality & bio",
        keywords: "profile name handle bio locality photo edit profile",
        icon: "user",
      },
      {
        id: "authentication",
        label: "Authentication",
        subtitle: "2FA, passkeys, mobile & recovery codes",
        keywords: "authentication 2fa two factor passkey security key authenticator sms mobile recovery",
        icon: "authentication",
      },
      {
        id: "notifications",
        label: "Notifications",
        subtitle: "Alerts, filings & walkthrough drops",
        keywords: "notifications alerts rera oc price drop quiet hours handle",
        icon: "bell",
      },
      {
        id: "privacy-blocked",
        label: "Privacy & Blocked",
        subtitle: "Account visibility, shortlists & blocked users",
        keywords: "privacy private public blocked unblock shortlists locality",
        icon: "lock",
      },
      {
        id: "messages-enquiries",
        label: "Messages & Enquiries",
        subtitle: "Advisor proposals, replies & site visits",
        keywords: "messages enquiries advisor comments sharing site visits",
        icon: "mail",
      },
    ],
  },
  {
    title: "Your Activity",
    items: [
      {
        id: "saved",
        label: "Saved",
        subtitle: "Bookmarked videos & shorts",
        keywords: "saved bookmarks videos shorts discover insights opportunities",
        icon: "saved",
      },
      {
        id: "history",
        label: "Watch History",
        subtitle: "Previously viewed videos & shorts",
        keywords: "history watch viewed recently discover insights opportunities",
        icon: "history",
      },
      {
        id: "comments",
        label: "Comments",
        subtitle: "Your comments on videos & shorts",
        keywords: "comments replies voice discover insights opportunities",
        icon: "comments",
      },
      {
        id: "polls",
        label: "Polls",
        subtitle: "Your polls across Opportunities videos & shorts",
        keywords: "polls votes survey questions videos shorts opportunities deals",
        icon: "polls",
      },
    ],
  },
  {
    title: "Display & Preferences",
    items: [
      {
        id: "property-preferences",
        label: "Theme & Feed Preferences",
        subtitle: "Appearance, location, segments & playback",
        keywords: "theme light dark property segments primary resale villas playback 4k language captions location",
        icon: "sliders",
      },
    ],
  },
  {
    title: "Content Studio",
    items: [
      {
        id: "rera-verification",
        label: "RERA & Verification",
        subtitle: "Account type, RERA credential & badge",
        keywords: "rera verification badge advisor developer studio analytics",
        icon: "verified",
      },
      {
        id: "project-configuration",
        label: "Projects Manager",
        subtitle: "Add, edit & organize real estate projects",
        keywords:
          "project configuration flats villas plots commercial warehouse add edit",
        icon: "layers",
      },
      {
        id: "insights-management",
        label: "Insights Manager",
        subtitle: "Publish news, learning videos & admin polls",
        keywords:
          "insights management news articles education learning video publish draft editorial polls",
        icon: "insights",
      },
      {
        id: "opportunities-management",
        label: "Opportunities Manager",
        subtitle: "Upload & manage real estate deals",
        keywords:
          "opportunities deals real estate hot deals early launches investment rental video upload",
        icon: "opportunities",
      },
    ],
  },
] as const;

export function getSetting3DIcon(icon: SettingsMenuItem["icon"]): Tab3DIconId {
  switch (icon) {
    case "user":
      return "settingsProfile";
    case "authentication":
      return "settingsAuthentication";
    case "saved":
      return "settingsSaved";
    case "history":
      return "settingsHistory";
    case "comments":
      return "settingsComments";
    case "polls":
      return "settingsPolls";
    case "bell":
      return "settingsNotifications";
    case "lock":
      return "settingsPrivacy";
    case "mail":
      return "settingsMessages";
    case "sliders":
      return "settingsPreferences";
    case "verified":
      return "settingsVerification";
    case "layers":
      return "settingsProjectConfig";
    case "insights":
      return "settingsInsights";
    case "opportunities":
      return "settingsOpportunities";
  }
}

export const ALL_SETTINGS_ITEMS: readonly SettingsMenuItem[] = SETTINGS_GROUPS.flatMap(
  (group) => group.items,
);

export interface SettingsPageProps {
  onBack: () => void;
  onEditLocation: () => void;
  initialSection?: SettingsSectionId;
  onOpenListing?: () => void;
  onOpenProject?: () => void;
  onOpenInsight?: (
    slug: string,
    options?: {
      initialTab?: "overview" | "takeaways" | "images" | "related-videos" | "engage";
      scrollToComments?: boolean;
    },
  ) => void;
  onOpenVideo?: (kind: VideoKind, format: VideoFormat, selected?: SelectedVideo) => void;
  onOpenReelDeck?: (posts: readonly LinkedInVideoPost[], initialIndex: number) => void;
  onOpenCommentSection?: (target: { sourceSection: string; insightSlug?: string }) => void;
  saved?: Set<string>;
  onToggleSave?: (id: string) => void;
}

export function useSettingsState(initialSection?: SettingsSectionId) {
  const [activeSection, setActiveSection] = useState<SettingsSectionId>(
    initialSection ?? "edit-profile",
  );
  const [mobileDetail, setMobileDetail] = useState<SettingsSectionId | null>(
    initialSection ?? null,
  );
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (!initialSection) return;
    setActiveSection(initialSection);
    setMobileDetail(initialSection);
  }, [initialSection]);

  const filteredGroups = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return SETTINGS_GROUPS;
    return SETTINGS_GROUPS.map((group) => ({
      ...group,
      items: group.items.filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.keywords.toLowerCase().includes(q),
      ),
    })).filter((group) => group.items.length > 0);
  }, [searchQuery]);

  return {
    activeSection,
    setActiveSection,
    mobileDetail,
    setMobileDetail,
    searchQuery,
    setSearchQuery,
    filteredGroups,
  };
}
