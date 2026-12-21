import { useMemo, useState, type Dispatch, type SetStateAction } from "react";
import type { IconName } from "../../components/common/data";
import {
  INITIAL_NOTIFICATIONS,
  countUnreadNotifications,
  useInboxNotificationsStore,
  type NotificationItem,
  type NotificationReason,
} from "../../lib/notifications-store";
import { useViewport } from "../../lib/viewport";

export const page = { path: "/notifications", label: "Notifications" } as const;

export { INITIAL_NOTIFICATIONS, type NotificationItem, type NotificationReason };

export interface CustomNotificationFilter {
  id: string;
  label: string;
  reason: NotificationReason | "all";
  query: string;
}

export const REASON_META: Record<
  NotificationReason,
  {
    label: string;
    icon: IconName;
    pillClass: string;
  }
> = {
  opportunity: {
    label: "Deals",
    icon: "spark",
    pillClass: "bg-[var(--emerald-soft)] text-[var(--emerald)] border border-[var(--emerald)]/25",
  },
  insight: {
    label: "Insights",
    icon: "play",
    pillClass: "bg-[var(--save-soft)] text-[var(--save)] border border-[var(--save)]/25",
  },
  property: {
    label: "Resale",
    icon: "verified",
    pillClass: "bg-[var(--amber-soft)] text-[var(--amber)] border border-[var(--amber)]/25",
  },
  project: {
    label: "Projects",
    icon: "apartment",
    pillClass: "bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)]",
  },
};

export const REASON_FILTER_OPTIONS: readonly {
  id: NotificationReason | "all";
  label: string;
}[] = [
  { id: "all", label: "All Types" },
  { id: "opportunity", label: "Deals" },
  { id: "project", label: "Projects" },
  { id: "property", label: "Resale" },
  { id: "insight", label: "Insights" },
] as const;

export const INITIAL_CUSTOM_FILTERS: readonly CustomNotificationFilter[] = [
  { id: "cf-deals", label: "Price & Deal Alerts", reason: "opportunity", query: "" },
  { id: "cf-worli", label: "Worli & South Mumbai", reason: "all", query: "Worli" },
  { id: "cf-films", label: "New Films & Briefings", reason: "insight", query: "" },
];

export const CHANNEL_OPTIONS: readonly {
  id: string;
  label: string;
  detail: string;
  icon: IconName;
}[] = [
  { id: "inbox", label: "In-App Inbox", detail: "Instant real-time stream", icon: "mobile" },
  { id: "email", label: "Email Summary", detail: "Morning digest with dossiers", icon: "mail" },
  { id: "whatsapp", label: "Priority Alerts", detail: "High-conviction deals only", icon: "alert" },
] as const;

export const DIGEST_FREQUENCIES = ["Instant", "Daily", "Weekly"] as const;

export const SUBSCRIBED_SOURCES = [
  "The Reserve · Alibaug",
  "Aurelia Residences · Worli",
  "Rhea Mehta · Insights",
  "Parkside Residences · Lower Parel",
  "Altamount Road Resale",
] as const;

export interface NotificationPreviewContent {
  facts: readonly { label: string; value: string }[];
  highlights: readonly string[];
}

export function getNotificationPreviewContent(
  item: NotificationItem,
): NotificationPreviewContent {
  switch (item.id) {
    case "notif-1":
      return {
        facts: [
          { label: "Pricing", value: item.metric },
          { label: "Inventory", value: "2 Villas" },
          { label: "Media", value: "Walkthrough" },
        ],
        highlights: [
          "2 corner coastal residences unlocked 8% below recent Alibaug sub-registrar comps",
          "Updated site drone pass and architectural floorplan walkthrough included",
          "Private viewing slots open directly via the Lodha Group desk",
        ],
      };
    case "notif-2":
      return {
        facts: [
          { label: "Runtime", value: item.metric },
          { label: "Micro-Market", value: "Worli · Q4" },
          { label: "Analyst", value: "Rhea Mehta" },
        ],
        highlights: [
          "Video breakdown of Q4 RERA-registered luxury transactions across Worli",
          "Supply absorption velocity and benchmark price-per-sq-ft comparison",
          "Actionable outlook for South Mumbai end-users and long-term buyers",
        ],
      };
    case "notif-3":
      return {
        facts: [
          { label: "Format", value: item.metric },
          { label: "Developer", value: "K Raheja Corp" },
          { label: "Aspect", value: "Dual Feed" },
        ],
        highlights: [
          "Evening seafront drone pass highlighting uninterrupted Arabian Sea frontage",
          "Podium amenity deck, private elevator foyer, and sky-club tour",
          "Stream-ready in 4K landscape and mobile vertical formats",
        ],
      };
    case "notif-4":
      return {
        facts: [
          { label: "Status", value: item.metric },
          { label: "Segment", value: "Resale" },
          { label: "Access", value: "Private Slot" },
        ],
        highlights: [
          "Verified Occupancy Certificate and society transfer NOC dossier uploaded",
          "Complete title chain cleared for confidential buyer inspection",
          "Direct viewing windows available through Secondary Desk",
        ],
      };
    case "notif-5":
      return {
        facts: [
          { label: "Window", value: item.metric },
          { label: "Advantage", value: "12% Below" },
          { label: "Units Left", value: "2 × 3 BHK" },
        ],
        highlights: [
          "12% sub-registrar pricing advantage closes within 6 days",
          "Only 2 ready-to-move 3 BHK units remain in this verified allocation",
          "Immediate possession readiness with audited developer schedule",
        ],
      };
    case "notif-6":
      return {
        facts: [
          { label: "Handover", value: item.metric },
          { label: "Stage", value: "Topped Out" },
          { label: "Locality", value: "Bandra West" },
        ],
        highlights: [
          "Super-structure topped out with possession locked for Q2 next year",
          "Facade material review and construction milestone film published",
          "Watchlist timeline automatically updated with latest RERA milestone",
        ],
      };
    default: {
      const bodyLines = (item.mailBody || item.summary)
        .split(/\n+/)
        .map((s) => s.trim())
        .filter(Boolean);
      const recipientsLabel = item.recipients?.length
        ? item.recipients.join(", ")
        : item.sourceMeta;
      return {
        facts: [
          { label: "Category", value: item.reasonLabel },
          { label: "Highlight", value: item.metric },
          { label: "Recipients", value: recipientsLabel },
        ],
        highlights:
          bodyLines.length > 0 ? bodyLines : [item.summary],
      };
    }
  }
}

export interface NotificationsPageProps {
  mutedSources: Set<string>;
  setMutedSources: Dispatch<SetStateAction<Set<string>>>;
  onBack: () => void;
  onProject: () => void;
  onProperty: () => void;
  onOpportunity: () => void;
  onExpert: () => void;
  onVideo: () => void;
}

export function useNotificationsInbox(actions: NotificationsPageProps) {
  const { onShareFeedback } = useViewport();
  const [items, setItems] = useInboxNotificationsStore();
  const [customFilters, setCustomFilters] = useState<CustomNotificationFilter[]>(() => [
    ...INITIAL_CUSTOM_FILTERS,
  ]);
  const [box, setBox] = useState<"inbox" | "saved" | "done">("inbox");
  const [onlyUnread, setOnlyUnread] = useState(false);
  const [reasonFilter, setReasonFilter] = useState<NotificationReason | "all">("all");
  const [sourceFilter, setSourceFilter] = useState<string>("All");
  const [activeFilterId, setActiveFilterId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set());
  const [customiseOpen, setCustomiseOpen] = useState(false);
  const [newFilterName, setNewFilterName] = useState("");
  const [newFilterReason, setNewFilterReason] = useState<NotificationReason | "all">("all");
  const [channels, setChannels] = useState<Set<string>>(() => new Set(["inbox", "whatsapp"]));
  const [digest, setDigest] = useState<string>("Daily");
  const { mutedSources, setMutedSources } = actions;
  const [previewId, setPreviewId] = useState<string | null>(null);

  const previewItem = useMemo(
    () => items.find((i) => i.id === previewId) ?? null,
    [items, previewId],
  );

  const activeCustomFilter = customFilters.find((f) => f.id === activeFilterId) ?? null;

  const sources = useMemo(() => {
    const map = new Map<string, number>();
    for (const item of items) {
      if (!item.done && !mutedSources.has(item.source)) {
        map.set(item.source, (map.get(item.source) ?? 0) + 1);
      }
    }
    return Array.from(map.entries());
  }, [items, mutedSources]);

  const counts = useMemo(
    () => ({
      inbox: items.filter((i) => !i.done && !mutedSources.has(i.source)).length,
      unread: countUnreadNotifications(items, mutedSources),
      saved: items.filter((i) => i.saved).length,
      done: items.filter((i) => i.done).length,
    }),
    [items, mutedSources],
  );

  const visibleItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      if (box === "inbox" && item.done) return false;
      if (box === "inbox" && mutedSources.has(item.source)) return false;
      if (box === "saved" && !item.saved) return false;
      if (box === "done" && !item.done) return false;
      if (onlyUnread && !item.unread) return false;
      if (reasonFilter !== "all" && item.reason !== reasonFilter) return false;
      if (sourceFilter !== "All" && item.source !== sourceFilter) return false;
      if (activeCustomFilter) {
        if (activeCustomFilter.reason !== "all" && item.reason !== activeCustomFilter.reason) {
          return false;
        }
        if (
          activeCustomFilter.query &&
          !`${item.source} ${item.title} ${item.summary}`
            .toLowerCase()
            .includes(activeCustomFilter.query.toLowerCase())
        ) {
          return false;
        }
      }
      if (q) {
        const hay =
          `${item.source} ${item.sourceMeta} ${item.title} ${item.summary} ${item.reasonLabel} ${item.metric}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    activeCustomFilter,
    box,
    items,
    mutedSources,
    onlyUnread,
    reasonFilter,
    search,
    sourceFilter,
  ]);

  const groupedItems = useMemo(() => {
    const today = visibleItems.filter((item) => item.group === "Today");
    const earlier = visibleItems.filter((item) => item.group === "Earlier");
    const groups: { label: "Today" | "Earlier"; items: NotificationItem[] }[] = [];
    if (today.length > 0) groups.push({ label: "Today", items: today });
    if (earlier.length > 0) groups.push({ label: "Earlier", items: earlier });
    return groups;
  }, [visibleItems]);

  const hasActiveFilters =
    onlyUnread ||
    reasonFilter !== "all" ||
    sourceFilter !== "All" ||
    activeFilterId !== null ||
    search.trim().length > 0;

  const resetAllFilters = () => {
    setOnlyUnread(false);
    setReasonFilter("all");
    setSourceFilter("All");
    setActiveFilterId(null);
    setSearch("");
  };

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (visibleItems.length > 0 && visibleItems.every((i) => selectedIds.has(i.id))) {
      setSelectedIds(new Set());
      return;
    }
    setSelectedIds(new Set(visibleItems.map((i) => i.id)));
  };

  const toggleSave = (id: string) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, saved: !i.saved } : i)));
  };

  const toggleUnread = (id: string) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, unread: !i.unread } : i)));
  };

  const toggleDone = (id: string) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, done: !i.done, unread: false } : i)));
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  };

  const markAllRead = () => {
    setItems((prev) => prev.map((i) => ({ ...i, unread: false })));
    onShareFeedback("All inbox notifications marked as read.");
  };

  const applyBulk = (action: "read" | "save" | "done") => {
    if (selectedIds.size === 0) return;
    setItems((prev) =>
      prev.map((item) => {
        if (!selectedIds.has(item.id)) return item;
        if (action === "read") return { ...item, unread: false };
        if (action === "save") return { ...item, saved: true };
        return { ...item, done: true, unread: false };
      }),
    );
    const count = selectedIds.size;
    setSelectedIds(new Set());
    onShareFeedback(
      action === "done"
        ? `Archived ${count} notification${count === 1 ? "" : "s"}.`
        : action === "save"
          ? `Saved ${count} notification${count === 1 ? "" : "s"}.`
          : `Marked ${count} as read.`,
    );
  };

  const addCustomFilter = () => {
    const clean = newFilterName.trim();
    if (!clean) return;
    const created: CustomNotificationFilter = {
      id: `cf-${Date.now()}`,
      label: clean,
      reason: newFilterReason,
      query: "",
    };
    setCustomFilters((prev) => [...prev, created]);
    setBox("inbox");
    setActiveFilterId(created.id);
    setNewFilterName("");
    setNewFilterReason("all");
    onShareFeedback(`Custom filter "${clean}" added.`);
  };

  const removeCustomFilter = (id: string) => {
    setCustomFilters((prev) => prev.filter((f) => f.id !== id));
    if (activeFilterId === id) setActiveFilterId(null);
  };

  const toggleChannel = (id: string, label: string) => {
    setChannels((prev) => {
      const next = new Set(prev);
      const on = !next.has(id);
      on ? next.add(id) : next.delete(id);
      onShareFeedback(`${label} ${on ? "enabled" : "muted"}.`);
      return next;
    });
  };

  const toggleMuteSource = (source: string) => {
    const muting = !mutedSources.has(source);
    setMutedSources((prev) => {
      const next = new Set(prev);
      muting ? next.add(source) : next.delete(source);
      return next;
    });
    if (muting && sourceFilter === source) setSourceFilter("All");
    onShareFeedback(`${source} ${muting ? "muted" : "unmuted"}.`);
  };

  const clearMutedSources = () => {
    setMutedSources(new Set());
    onShareFeedback("All muted projects and creators restored.");
  };

  const openPreview = (item: NotificationItem) => {
    setItems((prev) => prev.map((x) => (x.id === item.id ? { ...x, unread: false } : x)));
    setPreviewId(item.id);
  };

  const closePreview = () => {
    setPreviewId(null);
  };

  const openNotificationTarget = (item: NotificationItem) => {
    setItems((prev) => prev.map((x) => (x.id === item.id ? { ...x, unread: false } : x)));
    setPreviewId(null);
    if (item.reason === "opportunity") actions.onOpportunity();
    else if (item.reason === "property") actions.onProperty();
    else if (item.reason === "insight") actions.onExpert();
    else actions.onProject();
  };

  return {
    box,
    setBox,
    onlyUnread,
    setOnlyUnread,
    reasonFilter,
    setReasonFilter,
    sourceFilter,
    setSourceFilter,
    activeFilterId,
    setActiveFilterId,
    search,
    setSearch,
    selectedIds,
    customiseOpen,
    setCustomiseOpen,
    customFilters,
    newFilterName,
    setNewFilterName,
    newFilterReason,
    setNewFilterReason,
    channels,
    digest,
    setDigest,
    mutedSources,
    sources,
    counts,
    visibleItems,
    groupedItems,
    hasActiveFilters,
    resetAllFilters,
    toggleSelect,
    toggleSelectAll,
    toggleSave,
    toggleUnread,
    toggleDone,
    markAllRead,
    applyBulk,
    addCustomFilter,
    removeCustomFilter,
    toggleChannel,
    toggleMuteSource,
    clearMutedSources,
    previewItem,
    openPreview,
    closePreview,
    openNotificationTarget,
  };
}
