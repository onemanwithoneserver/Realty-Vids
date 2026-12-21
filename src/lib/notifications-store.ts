import { useEffect, useRef, useState } from "react";
import { IMAGES } from "./assets";

export type NotificationReason = "project" | "property" | "opportunity" | "insight";

export interface NotificationItem {
  id: string;
  source: string;
  sourceMeta: string;
  title: string;
  summary: string;
  reason: NotificationReason;
  reasonLabel: string;
  metric: string;
  actionLabel: string;
  thumbnail: string;
  hasVideo: boolean;
  group: "Today" | "Earlier";
  time: string;
  unread: boolean;
  saved: boolean;
  done: boolean;
  recipients?: readonly string[];
  mailBody?: string;
}

export interface HandleDirectoryEntry {
  handle: string;
  name: string;
  role: string;
}

export interface HandleMailNotification {
  id: string;
  recipients: string[];
  subject: string;
  body: string;
  reason: NotificationReason;
  reasonLabel: string;
  metric: string;
  actionLabel: string;
  thumbnail: string;
  projectTitle: string;
  status: "sent" | "draft";
  timestampLabel: string;
}

export const HANDLE_DIRECTORY: readonly HandleDirectoryEntry[] = [
  { handle: "@rhea.mehta", name: "Rhea Mehta", role: "Market Economist" },
  { handle: "@aarav.mehta", name: "Aarav Mehta", role: "Coastal Advisory" },
  { handle: "@lodha.luxury", name: "Lodha Luxury", role: "Developer Desk" },
  { handle: "@studio.ardete", name: "Studio Ardete", role: "Principal Architect" },
  { handle: "@mira.shah", name: "Mira Shah", role: "Retail & Commercial" },
  { handle: "@arjun.realty", name: "Arjun Kulkarni", role: "Verified Buyer" },
] as const;

export const INITIAL_NOTIFICATIONS: readonly NotificationItem[] = [
  {
    id: "notif-1",
    source: "The Reserve · Alibaug",
    sourceMeta: "Lodha Group",
    title: "2 new coastal residences released below benchmark comp",
    summary: "Updated phase inventory & verified architectural walkthrough added.",
    reason: "opportunity",
    reasonLabel: "Verified Deal",
    metric: "-8% vs Comp",
    actionLabel: "View Deal",
    thumbnail: IMAGES.discover03,
    hasVideo: true,
    group: "Today",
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
    metric: "12m Video",
    actionLabel: "Play Briefing",
    thumbnail: IMAGES.lounge,
    hasVideo: true,
    group: "Today",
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
    metric: "4K HDR",
    actionLabel: "Watch Tour",
    thumbnail: IMAGES.tower,
    hasVideo: true,
    group: "Today",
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
    metric: "OC & NOC",
    actionLabel: "Open Dossier",
    thumbnail: IMAGES.interior,
    hasVideo: false,
    group: "Today",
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
    metric: "6d Window",
    actionLabel: "Inspect Deal",
    thumbnail: IMAGES.skyline,
    hasVideo: false,
    group: "Earlier",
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
    metric: "Q2 Handover",
    actionLabel: "View Project",
    thumbnail: IMAGES.discover04,
    hasVideo: true,
    group: "Earlier",
    time: "2d ago",
    unread: false,
    saved: false,
    done: true,
  },
];

const INITIAL_DISPATCHED_MAILS: readonly HandleMailNotification[] = [
  {
    id: "mail-1",
    recipients: ["@rhea.mehta", "@aarav.mehta"],
    subject: "The Reserve · Alibaug phase inventory release",
    body: "2 new corner coastal villas unlocked 8% below benchmark comp with private drone walkthrough and floorplan dossier attached.",
    reason: "opportunity",
    reasonLabel: "Verified Deal",
    metric: "-8% vs Comp",
    actionLabel: "View Deal",
    thumbnail: IMAGES.discover03,
    projectTitle: "The Reserve Coastal Villas",
    status: "sent",
    timestampLabel: "Sent · Today",
  },
  {
    id: "mail-2",
    recipients: ["@lodha.luxury", "@mira.shah"],
    subject: "Aurelia Worli sky residence 4K film briefing",
    body: "Full seafront drone pass and podium amenity deck walkthrough published for client circulation across connected handles.",
    reason: "project",
    reasonLabel: "New Film",
    metric: "4K HDR",
    actionLabel: "Watch Tour",
    thumbnail: IMAGES.tower,
    projectTitle: "Aurelia Sky Residences",
    status: "sent",
    timestampLabel: "Sent · Yesterday",
  },
];

const INBOX_STORAGE_KEY = "rv-notifications-inbox-v1";
const MAIL_STORAGE_KEY = "rv-notifications-mail-v1";
const QUEUED_COMPOSE_HANDLE_KEY = "rv-notifications-compose-handle";
const STORE_EVENT = "rv-notifications-store-updated";

export function queueComposeForHandle(handle: string) {
  if (typeof window === "undefined") return;
  const cleaned = handle.trim();
  if (!cleaned) return;
  try {
    window.sessionStorage.setItem(
      QUEUED_COMPOSE_HANDLE_KEY,
      cleaned.startsWith("@") ? cleaned.toLowerCase() : `@${cleaned.toLowerCase()}`,
    );
  } catch {
    return;
  }
}

export function consumeQueuedComposeHandle(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const val = window.sessionStorage.getItem(QUEUED_COMPOSE_HANDLE_KEY);
    if (!val) return null;
    window.sessionStorage.removeItem(QUEUED_COMPOSE_HANDLE_KEY);
    return val;
  } catch {
    return null;
  }
}

function readStorage<T>(key: string, fallback: readonly T[]): T[] {
  if (typeof window === "undefined") return [...fallback];
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [...fallback];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [...fallback];
  } catch {
    return [...fallback];
  }
}

function writeStorage<T>(key: string, list: readonly T[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(list));
  } catch {
    return;
  }
  window.dispatchEvent(new CustomEvent(STORE_EVENT));
}

export function loadInboxNotifications(): NotificationItem[] {
  return readStorage<NotificationItem>(INBOX_STORAGE_KEY, INITIAL_NOTIFICATIONS);
}

export function countUnreadNotifications(
  items: readonly NotificationItem[],
  mutedSources?: ReadonlySet<string>,
): number {
  return items.filter((item) => !item.done && item.unread && !mutedSources?.has(item.source)).length;
}

export function saveInboxNotifications(items: readonly NotificationItem[]) {
  writeStorage(INBOX_STORAGE_KEY, items);
}

export function loadDispatchedMails(): HandleMailNotification[] {
  return readStorage<HandleMailNotification>(MAIL_STORAGE_KEY, INITIAL_DISPATCHED_MAILS);
}

export function upsertDispatchedMail(mail: HandleMailNotification) {
  const existing = loadDispatchedMails();
  const next = existing.some((m) => m.id === mail.id)
    ? existing.map((m) => (m.id === mail.id ? mail : m))
    : [mail, ...existing];
  writeStorage(MAIL_STORAGE_KEY, next);

  if (mail.status === "sent") {
    const currentInbox = loadInboxNotifications();
    const inboxId = `sent-${mail.id}`;
    const targetHandles = mail.recipients.join(", ");
    const generated: NotificationItem = {
      id: inboxId,
      source: mail.projectTitle || "Realty Vids Dispatch",
      sourceMeta: `To ${targetHandles}`,
      title: mail.subject,
      summary: mail.body,
      reason: mail.reason,
      reasonLabel: mail.reasonLabel,
      metric: mail.metric || "Mail Alert",
      actionLabel: mail.actionLabel || "Open Brief",
      thumbnail: mail.thumbnail || IMAGES.discover03,
      hasVideo: mail.reason === "project" || mail.reason === "insight",
      group: "Today",
      time: "Just now",
      unread: true,
      saved: false,
      done: false,
      recipients: mail.recipients,
      mailBody: mail.body,
    };
    const nextInbox = currentInbox.some((n) => n.id === inboxId)
      ? currentInbox.map((n) => (n.id === inboxId ? generated : n))
      : [generated, ...currentInbox];
    saveInboxNotifications(nextInbox);
  }
}

export function removeDispatchedMail(id: string) {
  const next = loadDispatchedMails().filter((m) => m.id !== id);
  writeStorage(MAIL_STORAGE_KEY, next);
}

export function useDispatchedMailsStore() {
  const [mails, setMails] = useState<HandleMailNotification[]>(() => loadDispatchedMails());

  useEffect(() => {
    const sync = () => setMails(loadDispatchedMails());
    window.addEventListener(STORE_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(STORE_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return mails;
}

export function useInboxNotificationsStore(): [
  NotificationItem[],
  (updater: (prev: NotificationItem[]) => NotificationItem[]) => void,
] {
  const [items, setItemsState] = useState<NotificationItem[]>(() => loadInboxNotifications());
  const itemsRef = useRef(items);

  useEffect(() => {
    const sync = () => {
      const next = loadInboxNotifications();
      itemsRef.current = next;
      setItemsState(next);
    };
    window.addEventListener(STORE_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(STORE_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const setItems = (updater: (prev: NotificationItem[]) => NotificationItem[]) => {
    const next = updater(itemsRef.current);
    itemsRef.current = next;
    setItemsState(next);
    saveInboxNotifications(next);
  };

  return [items, setItems];
}
