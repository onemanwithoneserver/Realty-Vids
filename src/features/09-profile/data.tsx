import { useCallback, useMemo, useState } from "react";
import { IMAGES } from "../../lib/assets";

export const page = { path: "/profile", label: "Profile" } as const;

export type ProfileTabId = "reels" | "saved" | "history" | "connections" | "settings";

export type SettingsCategoryId = "account" | "privacy" | "notifications" | "connected" | "playback";

export const PROFILE_TABS = [
  { id: "reels", label: "Reels", icon: "shortVideo" },
  { id: "saved", label: "Saved", icon: "bookmark" },
  { id: "history", label: "History", icon: "clock" },
  { id: "connections", label: "Connections", icon: "user" },
  { id: "settings", label: "Settings", icon: "settings" },
] as const;

export const PROFILE_HIGHLIGHTS = [
  {
    id: "hl-worli",
    label: "Worli Sky",
    image: IMAGES.tower,
    count: "6 reels",
    tab: "reels" as const,
  },
  {
    id: "hl-alibaug",
    label: "Alibaug",
    image: IMAGES.pool,
    count: "4 villas",
    tab: "saved" as const,
  },
  {
    id: "hl-bandra",
    label: "Bandra",
    image: IMAGES.lounge,
    count: "5 homes",
    tab: "saved" as const,
  },
  {
    id: "hl-visits",
    label: "Site Visits",
    image: IMAGES.interior,
    count: "3 tours",
    tab: "history" as const,
  },
  {
    id: "hl-goa",
    label: "Goa Coast",
    image: IMAGES.discover05,
    count: "4 villas",
    tab: "reels" as const,
  },
] as const;

export interface ProfileReelItem {
  id: string;
  title: string;
  location: string;
  image: string;
  views: string;
  likes: string;
  duration: string;
  tag: string;
  pinned?: boolean;
}

export const PROFILE_REELS: readonly ProfileReelItem[] = [
  {
    id: "pr-01",
    title: "Evening light across Aurelia sky deck",
    location: "Worli · Mumbai",
    image: IMAGES.tower,
    views: "14.2K",
    likes: "1.4K",
    duration: "0:48",
    tag: "Reel",
    pinned: true,
  },
  {
    id: "pr-02",
    title: "The Reserve courtyard pool walkthrough",
    location: "Mandwa · Alibaug",
    image: IMAGES.pool,
    views: "11.8K",
    likes: "1.1K",
    duration: "0:54",
    tag: "Tour",
  },
  {
    id: "pr-03",
    title: "Altamount sea-facing living proportions",
    location: "South Mumbai",
    image: IMAGES.interior,
    views: "9.4K",
    likes: "890",
    duration: "0:42",
    tag: "Reel",
  },
  {
    id: "pr-04",
    title: "Bandra West terrace duplex golden hour",
    location: "Pali Hill · Mumbai",
    image: IMAGES.lounge,
    views: "16.1K",
    likes: "1.9K",
    duration: "0:51",
    tag: "Tour",
  },
  {
    id: "pr-05",
    title: "Assagao laterite villa material study",
    location: "North Goa",
    image: IMAGES.discover05,
    views: "8.7K",
    likes: "740",
    duration: "0:39",
    tag: "Reel",
  },
  {
    id: "pr-06",
    title: "BKC commercial skyline yield tour",
    location: "BKC · Mumbai",
    image: IMAGES.skyline,
    views: "12.5K",
    likes: "960",
    duration: "1:12",
    tag: "Briefing",
  },
] as const;

export interface ProfileSavedItem {
  id: string;
  collection: "Shortlist" | "Walkthroughs" | "Price Drops";
  title: string;
  subtitle: string;
  price: string;
  image: string;
  badge: string;
}

export const INITIAL_SAVED_ITEMS: readonly ProfileSavedItem[] = [
  {
    id: "sv-01",
    collection: "Shortlist",
    title: "Aurelia Residences",
    subtitle: "Worli · K Raheja · 3 & 4 BHK",
    price: "From ₹6.8 Cr",
    image: IMAGES.tower,
    badge: "RERA Verified",
  },
  {
    id: "sv-02",
    collection: "Shortlist",
    title: "The Reserve Coastal Villas",
    subtitle: "Alibaug · Lodha · 18 Acres",
    price: "From ₹4.25 Cr",
    image: IMAGES.pool,
    badge: "Private Tour",
  },
  {
    id: "sv-03",
    collection: "Walkthroughs",
    title: "Sea-Facing Altamount Suite",
    subtitle: "Altamount Rd · 2,180 sq ft",
    price: "₹9.4 Cr",
    image: IMAGES.interior,
    badge: "Direct Owner",
  },
  {
    id: "sv-04",
    collection: "Price Drops",
    title: "Parkside Residences 3 BHK",
    subtitle: "Lower Parel · 12% Below Comp",
    price: "₹5.95 Cr",
    image: IMAGES.discover07,
    badge: "Save ₹80L",
  },
  {
    id: "sv-05",
    collection: "Walkthroughs",
    title: "Maison 77 Terrace Duplex",
    subtitle: "Bandra West · Ready to Move",
    price: "₹11.2 Cr",
    image: IMAGES.lounge,
    badge: "OC Received",
  },
  {
    id: "sv-06",
    collection: "Price Drops",
    title: "Canopy Sky Villas",
    subtitle: "Indiranagar · Bengaluru",
    price: "From ₹5.4 Cr",
    image: IMAGES.discover11,
    badge: "Pre-Launch",
  },
] as const;

export interface ProfileHistoryItem {
  id: string;
  group: "Today" | "This Week";
  title: string;
  creator: string;
  location: string;
  duration: string;
  watchedAt: string;
  progressPct: number;
  image: string;
  kind: "Reel" | "Walkthrough" | "Briefing";
}

export const INITIAL_WATCH_HISTORY: readonly ProfileHistoryItem[] = [
  {
    id: "hist-01",
    group: "Today",
    title: "60 Seconds Inside The Reserve Coastal Courtyard",
    creator: "Mira Shah",
    location: "Alibaug",
    duration: "0:54",
    watchedAt: "24 mins ago",
    progressPct: 86,
    image: IMAGES.pool,
    kind: "Reel",
  },
  {
    id: "hist-02",
    group: "Today",
    title: "How to Audit Carpet vs Loading Ratios Before You Visit",
    creator: "Rhea Mehta",
    location: "Buyer Academy",
    duration: "05:42",
    watchedAt: "2 hours ago",
    progressPct: 100,
    image: IMAGES.discover02,
    kind: "Briefing",
  },
  {
    id: "hist-03",
    group: "Today",
    title: "Interior Proportions You'll Love at Aurelia",
    creator: "Prime Infra",
    location: "Worli",
    duration: "0:48",
    watchedAt: "5 hours ago",
    progressPct: 62,
    image: IMAGES.interior,
    kind: "Reel",
  },
  {
    id: "hist-04",
    group: "This Week",
    title: "Lower Parel Registered Comps Breakdown: ₹80L Advantage",
    creator: "Verification Desk",
    location: "Lower Parel",
    duration: "14:22",
    watchedAt: "Yesterday",
    progressPct: 45,
    image: IMAGES.tower,
    kind: "Walkthrough",
  },
  {
    id: "hist-05",
    group: "This Week",
    title: "Inside a 4,200 Sq Ft Assagao Laterite Villa",
    creator: "Coastal Estates",
    location: "North Goa",
    duration: "0:56",
    watchedAt: "3 days ago",
    progressPct: 100,
    image: IMAGES.discover05,
    kind: "Reel",
  },
] as const;

export interface ProfileConnection {
  id: string;
  name: string;
  handle: string;
  initials: string;
  role: string;
  category: "Advisors" | "Developers" | "Creators";
  city: string;
  tone: string;
  verified: boolean;
  connected: boolean;
  mutualNote: string;
}

export const INITIAL_CONNECTIONS: readonly ProfileConnection[] = [
  {
    id: "conn-01",
    name: "Rhea Mehta",
    handle: "@rheamehta.econ",
    initials: "RM",
    role: "Lead Property Economist",
    category: "Advisors",
    city: "Mumbai",
    tone: "linear-gradient(135deg, #e11d48 0%, #9f1239 100%)",
    verified: true,
    connected: true,
    mutualNote: "4 briefings watched",
  },
  {
    id: "conn-02",
    name: "Aarav Mehta",
    handle: "@aarav.sobo",
    initials: "AM",
    role: "Private Resale Advisor",
    category: "Advisors",
    city: "South Mumbai",
    tone: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)",
    verified: true,
    connected: true,
    mutualNote: "Altamount Rd Desk",
  },
  {
    id: "conn-03",
    name: "Lodha Luxury",
    handle: "@lodhaluxury",
    initials: "LL",
    role: "Verified Developer",
    category: "Developers",
    city: "Mumbai · Alibaug",
    tone: "linear-gradient(135deg, #d97706 0%, #b45309 100%)",
    verified: true,
    connected: true,
    mutualNote: "18 RERA towers",
  },
  {
    id: "conn-04",
    name: "Studio Ardete",
    handle: "@studioardete",
    initials: "SA",
    role: "Architectural Film Creator",
    category: "Creators",
    city: "Mumbai · Goa",
    tone: "linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)",
    verified: true,
    connected: true,
    mutualNote: "Design & lighting tours",
  },
  {
    id: "conn-05",
    name: "K Raheja Corp",
    handle: "@krahejahomes",
    initials: "KR",
    role: "Verified Developer",
    category: "Developers",
    city: "Worli · Pune",
    tone: "linear-gradient(135deg, #059669 0%, #047857 100%)",
    verified: true,
    connected: false,
    mutualNote: "Aurelia Residences",
  },
  {
    id: "conn-06",
    name: "Mira Shah",
    handle: "@mirashah.tours",
    initials: "MS",
    role: "Coastal Villa Curator",
    category: "Creators",
    city: "Alibaug · Goa",
    tone: "linear-gradient(135deg, #ec4899 0%, #be185d 100%)",
    verified: true,
    connected: true,
    mutualNote: "14 coastal walkthroughs",
  },
] as const;

export interface ConnectedServiceItem {
  id: string;
  name: string;
  description: string;
  statusLabel: string;
  icon: "mail" | "clock" | "verified" | "pin";
  connected: boolean;
}

export const INITIAL_CONNECTED_SERVICES: readonly ConnectedServiceItem[] = [
  {
    id: "svc-whatsapp",
    name: "WhatsApp Concierge",
    description: "Receive private viewing slots & RERA brochures instantly",
    statusLabel: "+91 98201 ••••2",
    icon: "mail",
    connected: true,
  },
  {
    id: "svc-calendar",
    name: "Google Calendar Sync",
    description: "Auto-add scheduled site visits and 1:1 economist sessions",
    statusLabel: "arjun.kapoor@gmail.com",
    icon: "clock",
    connected: true,
  },
  {
    id: "svc-rera",
    name: "MahaRERA Alert Feed",
    description: "Instant alerts when shortlisted towers file quarterly updates",
    statusLabel: "4 towers monitored",
    icon: "verified",
    connected: true,
  },
  {
    id: "svc-maps",
    name: "Location & Commute Sync",
    description: "Keep commute baselines synced to Worli & BKC work pins",
    statusLabel: "Not linked",
    icon: "pin",
    connected: false,
  },
] as const;

export const SETTINGS_CATEGORIES: readonly {
  id: SettingsCategoryId;
  label: string;
  hint: string;
  icon: "user" | "eye" | "bell" | "spark" | "play";
}[] = [
  {
    id: "account",
    label: "Account & Intent",
    hint: "Identity, handle, buying budget & region",
    icon: "user",
  },
  {
    id: "privacy",
    label: "Privacy & History",
    hint: "Shortlist visibility, watch history & DMs",
    icon: "eye",
  },
  {
    id: "notifications",
    label: "Alerts & Digests",
    hint: "Price drops, RERA launches & push cadence",
    icon: "bell",
  },
  {
    id: "connected",
    label: "Connected Apps",
    hint: "WhatsApp, Calendar & RERA registry sync",
    icon: "spark",
  },
  {
    id: "playback",
    label: "Video & Playback",
    hint: "4K HDR streaming, autoplay & audio start",
    icon: "play",
  },
] as const;

export const BUYING_INTENT_OPTIONS = [
  "End-Use Residence",
  "Luxury Upgrade",
  "Coastal Second Home",
  "Rental Yield Portfolio",
] as const;

export const DIGEST_CADENCE_OPTIONS = ["Instant", "Daily", "Weekly"] as const;

export interface ProfilePageProps {
  saved: Set<string>;
  onBack: () => void;
  onEditLocation: () => void;
  onOpenLists: () => void;
  onPlayVideo: () => void;
  onOpenProject: () => void;
  onEnquire: () => void;
}

export function useInstagramProfile(onFeedback: (msg: string) => void) {
  const [activeTab, setActiveTab] = useState<ProfileTabId>("reels");
  const [settingsCategory, setSettingsCategory] = useState<SettingsCategoryId>("account");
  const [editOpen, setEditOpen] = useState(false);

  const [displayName, setDisplayName] = useState("Arjun Kapoor");
  const [handle, setHandle] = useState("@arjunkapoor.realty");
  const [bio, setBio] = useState(
    "Exploring architectural sky-decks, seafront residences & RERA-verified coastal villas across Mumbai, Alibaug & Goa.",
  );
  const [buyingIntent, setBuyingIntent] = useState<string>(BUYING_INTENT_OPTIONS[0]);
  const [budgetRange, setBudgetRange] = useState("₹5 Cr – ₹12 Cr · 3 & 4 BHK");

  const [savedFilter, setSavedFilter] = useState<string>("All");
  const [savedItems, setSavedItems] = useState<ProfileSavedItem[]>(() => [...INITIAL_SAVED_ITEMS]);

  const [historyItems, setHistoryItems] = useState<ProfileHistoryItem[]>(() => [
    ...INITIAL_WATCH_HISTORY,
  ]);
  const [pauseHistory, setPauseHistory] = useState(false);

  const [connectionFilter, setConnectionFilter] = useState<string>("All");
  const [connectionSearch, setConnectionSearch] = useState("");
  const [connections, setConnections] = useState<ProfileConnection[]>(() => [
    ...INITIAL_CONNECTIONS,
  ]);

  const [services, setServices] = useState<ConnectedServiceItem[]>(() => [
    ...INITIAL_CONNECTED_SERVICES,
  ]);

  const [privacySettings, setPrivacySettings] = useState({
    privateShortlist: true,
    hideCounts: false,
    allowAdvisorDms: true,
    showOnlineStatus: false,
  });

  const [alertSettings, setAlertSettings] = useState({
    priceDrops: true,
    newLaunches: true,
    creatorReels: true,
    reraFilings: true,
    cadence: "Daily" as (typeof DIGEST_CADENCE_OPTIONS)[number],
  });

  const [playbackSettings, setPlaybackSettings] = useState({
    autoplayReels: true,
    hdStreaming: true,
    startMuted: false,
    dataSaver: false,
  });

  const connectedCount = useMemo(
    () => connections.filter((c) => c.connected).length,
    [connections],
  );

  const filteredSaved = useMemo(() => {
    if (savedFilter === "All") return savedItems;
    return savedItems.filter((item) => item.collection === savedFilter);
  }, [savedFilter, savedItems]);

  const filteredConnections = useMemo(() => {
    const q = connectionSearch.trim().toLowerCase();
    return connections.filter((person) => {
      const catMatch = connectionFilter === "All" || person.category === connectionFilter;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        person.name.toLowerCase().includes(q) ||
        person.handle.toLowerCase().includes(q) ||
        person.role.toLowerCase().includes(q) ||
        person.city.toLowerCase().includes(q)
      );
    });
  }, [connectionFilter, connectionSearch, connections]);

  const removeSavedItem = useCallback(
    (id: string) => {
      setSavedItems((prev) => prev.filter((item) => item.id !== id));
      onFeedback("Removed from Saved collection");
    },
    [onFeedback],
  );

  const restoreSavedItems = useCallback(() => {
    setSavedItems([...INITIAL_SAVED_ITEMS]);
    onFeedback("Restored saved items");
  }, [onFeedback]);

  const removeHistoryItem = useCallback((id: string) => {
    setHistoryItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearHistory = useCallback(() => {
    setHistoryItems([]);
    onFeedback("Watch history cleared");
  }, [onFeedback]);

  const restoreHistory = useCallback(() => {
    setHistoryItems([...INITIAL_WATCH_HISTORY]);
    onFeedback("Watch history restored");
  }, [onFeedback]);

  const toggleConnection = useCallback(
    (id: string) => {
      setConnections((prev) =>
        prev.map((person) => {
          if (person.id !== id) return person;
          const nextConnected = !person.connected;
          onFeedback(
            nextConnected ? `Connected with ${person.name}` : `Disconnected from ${person.name}`,
          );
          return { ...person, connected: nextConnected };
        }),
      );
    },
    [onFeedback],
  );

  const toggleService = useCallback(
    (id: string) => {
      setServices((prev) =>
        prev.map((svc) => {
          if (svc.id !== id) return svc;
          const next = !svc.connected;
          onFeedback(next ? `${svc.name} connected` : `${svc.name} disconnected`);
          return {
            ...svc,
            connected: next,
            statusLabel: next ? "Synced just now" : "Not linked",
          };
        }),
      );
    },
    [onFeedback],
  );

  const saveProfileDetails = useCallback(
    (next: { name: string; handle: string; bio: string; budget: string }) => {
      if (next.name.trim()) setDisplayName(next.name.trim());
      if (next.handle.trim()) {
        const cleaned = next.handle.trim().startsWith("@")
          ? next.handle.trim()
          : `@${next.handle.trim()}`;
        setHandle(cleaned);
      }
      setBio(next.bio.trim());
      if (next.budget.trim()) setBudgetRange(next.budget.trim());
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
    setActiveTab,
    settingsCategory,
    setSettingsCategory,
    editOpen,
    setEditOpen,
    displayName,
    initials,
    handle,
    bio,
    buyingIntent,
    setBuyingIntent,
    budgetRange,
    savedFilter,
    setSavedFilter,
    savedItems,
    filteredSaved,
    removeSavedItem,
    restoreSavedItems,
    historyItems,
    pauseHistory,
    setPauseHistory,
    removeHistoryItem,
    clearHistory,
    restoreHistory,
    connectionFilter,
    setConnectionFilter,
    connectionSearch,
    setConnectionSearch,
    connections,
    filteredConnections,
    connectedCount,
    toggleConnection,
    services,
    toggleService,
    privacySettings,
    setPrivacySettings,
    alertSettings,
    setAlertSettings,
    playbackSettings,
    setPlaybackSettings,
    saveProfileDetails,
  };
}
