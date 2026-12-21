import { useEffect, useMemo, useState } from "react";
import type { Tab3DIconId } from "../../components/common";

export const page = { path: "/settings", label: "Settings" } as const;

export type SettingsSectionId =
  | "edit-profile"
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
    title: "How you use Realty Vids",
    items: [
      {
        id: "edit-profile",
        label: "Edit Profile",
        subtitle: "Name, handle, locality & bio",
        keywords: "profile name handle bio locality photo",
        icon: "user",
      },
      {
        id: "notifications",
        label: "Notifications",
        subtitle: "RERA filings, price gaps & walkthrough drops",
        keywords: "notifications alerts rera oc price drop quiet hours",
        icon: "bell",
      },
    ],
  },
  {
    title: "Who can see your activity",
    items: [
      {
        id: "privacy-blocked",
        label: "Profile Privacy & Blocked",
        subtitle: "Account visibility, shortlists & blocked brokers",
        keywords: "privacy private public blocked unblock shortlists locality",
        icon: "lock",
      },
    ],
  },
  {
    title: "How others interact with you",
    items: [
      {
        id: "messages-enquiries",
        label: "Messages & Enquiries",
        subtitle: "Advisor proposals, comments, sharing & site visits",
        keywords: "messages enquiries advisor comments sharing site visits",
        icon: "mail",
      },
    ],
  },
  {
    title: "What you see",
    items: [
      {
        id: "property-preferences",
        label: "Property & Media Preferences",
        subtitle: "Segments, search radius, 4K playback & language",
        keywords: "property segments primary resale villas playback 4k language captions",
        icon: "sliders",
      },
    ],
  },
  {
    title: "For professionals",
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
        label: "Project Configuration",
        subtitle: "Add, edit & organize real estate projects",
        keywords:
          "project configuration flats villas plots commercial warehouse add edit",
        icon: "layers",
      },
      {
        id: "insights-management",
        label: "Insights Management",
        subtitle: "Publish & manage news, guides & learning videos",
        keywords:
          "insights management news articles education learning video publish draft editorial",
        icon: "insights",
      },
      {
        id: "opportunities-management",
        label: "Opportunities Management",
        subtitle: "Upload & manage real estate deal opportunities",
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
  onOpenInsight?: (slug: string) => void;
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
