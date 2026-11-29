import { useMemo, useState } from "react";
import { useViewport } from "../../lib/viewport";

export const page = { path: "/notifications", label: "Notifications" } as const;

export type NotificationReason = "project" | "property" | "opportunity" | "insight";

export interface NotificationItem {
  id: string;
  source: string;
  sourceMeta: string;
  title: string;
  summary: string;
  reason: NotificationReason;
  reasonLabel: string;
  time: string;
  unread: boolean;
  saved: boolean;
  done: boolean;
}

export interface CustomNotificationFilter {
  id: string;
  label: string;
  reason: NotificationReason | "all";
  query: string;
}

export const INITIAL_NOTIFICATIONS: readonly NotificationItem[] = [
  {
    id: "notif-1",
    source: "The Reserve · Alibaug",
    sourceMeta: "Lodha Group",
    title: "2 new coastal residences released below benchmark comp",
    summary: "Updated phase inventory & verified architectural walkthrough added.",
    reason: "opportunity",
    reasonLabel: "Verified Deal",
    time: "14m ago",
    unread: true,
    saved: true,
    done: false,
  },
  {
    id: "notif-2",
    source: "Rhea Mehta · Insights",
    sourceMeta: "Market Economist",
    title: "New briefing: South Mumbai luxury supply & RERA velocity",
    summary: "12-minute video breakdown of Q4 registered transactions across Worli.",
    reason: "insight",
    reasonLabel: "Expert Briefing",
    time: "1h ago",
    unread: true,
    saved: false,
    done: false,
  },
  {
    id: "notif-3",
    source: "Aurelia Residences · Worli",
    sourceMeta: "K Raheja Corp",
    title: "Sky residence tour published in 4K landscape & vertical",
    summary: "Includes evening seafront drone pass and podium amenity inspection.",
    reason: "project",
    reasonLabel: "New Film",
    time: "3h ago",
    unread: true,
    saved: false,
    done: false,
  },
  {
    id: "notif-4",
    source: "Altamount Road Resale",
    sourceMeta: "Secondary Desk",
    title: "Seller uploaded verified OC & society NOC dossier",
    summary: "All title checks cleared for confidential private viewing slots.",
    reason: "property",
    reasonLabel: "Doc Verified",
    time: "6h ago",
    unread: false,
    saved: true,
    done: false,
  },
  {
    id: "notif-5",
    source: "Parkside Residences · Lower Parel",
    sourceMeta: "Opportunity Desk",
    title: "Reminder: 12% sub-registrar advantage window closes in 6 days",
    summary: "2 ready 3 BHK units remain in this verified allocation.",
    reason: "opportunity",
    reasonLabel: "Expiring Soon",
    time: "1d ago",
    unread: false,
    saved: false,
    done: false,
  },
  {
    id: "notif-6",
    source: "Maison 77 · Bandra West",
    sourceMeta: "Project Watch",
    title: "Possession timeline confirmed for Q2 next year",
    summary: "Structure topping-out video and facade sample review added.",
    reason: "project",
    reasonLabel: "Milestone",
    time: "2d ago",
    unread: false,
    saved: false,
    done: true,
  },
];

export const INITIAL_CUSTOM_FILTERS: readonly CustomNotificationFilter[] = [
  { id: "cf-deals", label: "Price & Deal Alerts", reason: "opportunity", query: "" },
  { id: "cf-worli", label: "Worli & South Mumbai", reason: "all", query: "Worli" },
  { id: "cf-films", label: "New Films & Briefings", reason: "insight", query: "" },
];

export const CHANNEL_OPTIONS = [
  { id: "inbox", label: "In-App Inbox", detail: "Instant real-time stream" },
  { id: "email", label: "Email Summary", detail: "Morning digest with dossiers" },
  { id: "whatsapp", label: "Priority Alerts", detail: "High-conviction deals only" },
] as const;

export const DIGEST_FREQUENCIES = ["Instant", "Daily", "Weekly"] as const;

export const SUBSCRIBED_SOURCES = [
  "The Reserve · Alibaug",
  "Aurelia Residences · Worli",
  "Rhea Mehta · Insights",
  "Parkside · Lower Parel",
  "Altamount Road Resale",
] as const;

export interface NotificationsPageProps {
  onBack: () => void;
  onProject: () => void;
  onProperty: () => void;
  onOpportunity: () => void;
  onExpert: () => void;
  onVideo: () => void;
}

export function useNotificationsInbox(actions: NotificationsPageProps) {
  const { onShareFeedback } = useViewport();
  const [items, setItems] = useState<NotificationItem[]>(() => [...INITIAL_NOTIFICATIONS]);
  const [customFilters, setCustomFilters] = useState<CustomNotificationFilter[]>(() => [
    ...INITIAL_CUSTOM_FILTERS,
  ]);
  const [box, setBox] = useState<"inbox" | "saved" | "done">("inbox");
  const [onlyUnread, setOnlyUnread] = useState(false);
  const [sourceFilter, setSourceFilter] = useState<string>("All");
  const [activeFilterId, setActiveFilterId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set());
  const [customiseOpen, setCustomiseOpen] = useState(false);
  const [newFilterName, setNewFilterName] = useState("");
  const [newFilterReason, setNewFilterReason] = useState<NotificationReason | "all">("all");
  const [channels, setChannels] = useState<Set<string>>(() => new Set(["inbox", "whatsapp"]));
  const [digest, setDigest] = useState<string>("Daily");
  const [mutedSources, setMutedSources] = useState<Set<string>>(() => new Set());

  const activeCustomFilter = customFilters.find((f) => f.id === activeFilterId) ?? null;

  const sources = useMemo(() => {
    const map = new Map<string, number>();
    for (const item of items) {
      if (!item.done) {
        map.set(item.source, (map.get(item.source) ?? 0) + 1);
      }
    }
    return Array.from(map.entries());
  }, [items]);

  const counts = useMemo(
    () => ({
      inbox: items.filter((i) => !i.done).length,
      unread: items.filter((i) => !i.done && i.unread).length,
      saved: items.filter((i) => i.saved).length,
      done: items.filter((i) => i.done).length,
    }),
    [items],
  );

  const visibleItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      if (box === "inbox" && item.done) return false;
      if (box === "saved" && !item.saved) return false;
      if (box === "done" && !item.done) return false;
      if (onlyUnread && !item.unread) return false;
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
          `${item.source} ${item.title} ${item.summary} ${item.reasonLabel}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [activeCustomFilter, box, items, onlyUnread, search, sourceFilter]);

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
    setMutedSources((prev) => {
      const next = new Set(prev);
      const muting = !next.has(source);
      muting ? next.add(source) : next.delete(source);
      onShareFeedback(`${source} ${muting ? "muted" : "unmuted"}.`);
      return next;
    });
  };

  const openNotificationTarget = (item: NotificationItem) => {
    setItems((prev) => prev.map((x) => (x.id === item.id ? { ...x, unread: false } : x)));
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
    openNotificationTarget,
  };
}
