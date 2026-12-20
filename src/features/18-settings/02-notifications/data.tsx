import { useEffect, useMemo, useState } from "react";
import { IMAGES } from "../../../lib/assets";
import {
  consumeQueuedComposeHandle,
  HANDLE_DIRECTORY,
  removeDispatchedMail,
  upsertDispatchedMail,
  useDispatchedMailsStore,
  type HandleMailNotification,
  type NotificationReason,
} from "../../../lib/notifications-store";
import { useProjectsCatalog, type RealEstateProject } from "../../../lib/project-catalog";

export const NOTIFICATION_CONTROLS = [
  {
    id: "rera",
    group: "Market & RERA",
    label: "MahaRERA & OC filings",
    detail: "Instant alerts when tracked projects publish quarterly construction or OC updates.",
  },
  {
    id: "price-gap",
    group: "Market & RERA",
    label: "Sub-registrar price gaps",
    detail: "Notify when audited resale comps drop below locality benchmark.",
  },
  {
    id: "walkthroughs",
    group: "Reels & Tours",
    label: "New walkthrough drops",
    detail: "Alerts when connected advisors or developers post new reels & tours.",
  },
  {
    id: "enquiries",
    group: "Direct Activity",
    label: "Advisor replies & site visit slots",
    detail: "Push alerts for incoming messages and scheduled property tours.",
  },
  {
    id: "quiet",
    group: "Direct Activity",
    label: "Quiet hours (10 PM – 8 AM IST)",
    detail: "Pause non-urgent property feed alerts overnight.",
  },
] as const;

export const NOTIFICATION_GROUPS = ["Market & RERA", "Reels & Tours", "Direct Activity"] as const;

export const REASON_OPTIONS: readonly {
  id: NotificationReason;
  label: string;
  reasonLabel: string;
  defaultAction: string;
}[] = [
  { id: "opportunity", label: "Deals", reasonLabel: "Verified Deal", defaultAction: "View Deal" },
  { id: "project", label: "Projects", reasonLabel: "New Film", defaultAction: "Watch Tour" },
  { id: "property", label: "Resale", reasonLabel: "Doc Verified", defaultAction: "Open Dossier" },
  { id: "insight", label: "Insights", reasonLabel: "Expert Briefing", defaultAction: "Play Briefing" },
] as const;

export interface SettingsNotificationsProps {
  onFeedback: (msg: string) => void;
  backHandlerRef?: { current: (() => boolean) | null };
  headerAddRef?: { current: (() => void) | null };
  onBrowseModeChange?: (showAdd: boolean) => void;
}

export function createEmptyMailDraft(): HandleMailNotification {
  return {
    id: `mail-${Date.now()}`,
    recipients: ["@rhea.mehta"],
    subject: "",
    body: "",
    reason: "opportunity",
    reasonLabel: "Verified Deal",
    metric: "Priority Alert",
    actionLabel: "View Deal",
    thumbnail: IMAGES.discover03,
    projectTitle: "",
    status: "draft",
    timestampLabel: "Draft",
  };
}

export function normalizeHandleInput(raw: string): string {
  const cleaned = raw.trim().replace(/,+$/, "").replace(/\s+/g, "");
  if (!cleaned) return "";
  return cleaned.startsWith("@") ? cleaned.toLowerCase() : `@${cleaned.toLowerCase()}`;
}

export function useSettingsNotificationsState(onFeedback: (msg: string) => void) {
  const [enabled, setEnabled] = useState<Set<string>>(
    () => new Set(["rera", "price-gap", "enquiries"]),
  );
  const [sectionTab, setSectionTab] = useState<"compose" | "preferences">("compose");
  const [viewMode, setViewMode] = useState<"browse" | "editor">("browse");
  const [cardsLayout, setCardsLayout] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "sent" | "draft">("all");
  const [reasonFilter, setReasonFilter] = useState<"all" | NotificationReason>("all");
  const [draft, setDraft] = useState<HandleMailNotification | null>(null);
  const [editingIsNew, setEditingIsNew] = useState(false);
  const [handleInput, setHandleInput] = useState("");

  const mails = useDispatchedMailsStore();
  const { projects } = useProjectsCatalog();

  useEffect(() => {
    const queuedHandle = consumeQueuedComposeHandle();
    if (!queuedHandle) return;
    setDraft({
      ...createEmptyMailDraft(),
      recipients: [queuedHandle],
    });
    setEditingIsNew(true);
    setHandleInput("");
    setSectionTab("compose");
    setViewMode("editor");
  }, []);

  const toggle = (id: string, label: string) => {
    setEnabled((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        onFeedback(`${label} paused`);
      } else {
        next.add(id);
        onFeedback(`${label} enabled`);
      }
      return next;
    });
  };

  const filteredMails = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return mails.filter((mail) => {
      if (statusFilter !== "all" && mail.status !== statusFilter) return false;
      if (reasonFilter !== "all" && mail.reason !== reasonFilter) return false;
      if (!q) return true;
      const hay = `${mail.subject} ${mail.body} ${mail.recipients.join(" ")} ${mail.projectTitle} ${mail.metric}`.toLowerCase();
      return hay.includes(q);
    });
  }, [mails, reasonFilter, searchQuery, statusFilter]);

  const startCreate = () => {
    setDraft(createEmptyMailDraft());
    setEditingIsNew(true);
    setHandleInput("");
    setSectionTab("compose");
    setViewMode("editor");
  };

  const startEdit = (mail: HandleMailNotification) => {
    setDraft({ ...mail, recipients: [...mail.recipients] });
    setEditingIsNew(false);
    setHandleInput("");
    setSectionTab("compose");
    setViewMode("editor");
  };

  const closeEditor = () => {
    setDraft(null);
    setHandleInput("");
    setViewMode("browse");
  };

  const updateDraft = (
    updater: (prev: HandleMailNotification) => HandleMailNotification,
  ) => {
    setDraft((prev) => (prev ? updater(prev) : prev));
  };

  const addRecipientHandle = (rawHandle: string) => {
    const normalized = normalizeHandleInput(rawHandle);
    if (!normalized) return;
    updateDraft((prev) => {
      if (prev.recipients.includes(normalized)) return prev;
      return { ...prev, recipients: [...prev.recipients, normalized] };
    });
    setHandleInput("");
  };

  const removeRecipientHandle = (handle: string) => {
    updateDraft((prev) => ({
      ...prev,
      recipients: prev.recipients.filter((h) => h !== handle),
    }));
  };

  const addAllDirectoryHandles = () => {
    updateDraft((prev) => {
      const merged = new Set([...prev.recipients, ...HANDLE_DIRECTORY.map((d) => d.handle)]);
      return { ...prev, recipients: Array.from(merged) };
    });
    onFeedback("Added all connected network handles");
  };

  const attachProject = (projectTitle: string) => {
    if (!projectTitle || projectTitle === "None (General Update)") {
      updateDraft((prev) => ({ ...prev, projectTitle: "" }));
      return;
    }
    const found: RealEstateProject | undefined = projects.find(
      (p: RealEstateProject) => p.title === projectTitle,
    );
    if (!found) return;
    updateDraft((prev) => ({
      ...prev,
      projectTitle: found.title,
      thumbnail: found.thumbnail,
      metric: prev.metric === "Priority Alert" ? found.price : prev.metric,
      subject: prev.subject.trim() ? prev.subject : `${found.title} · ${found.location}`,
    }));
  };

  const saveMail = (status: "sent" | "draft") => {
    if (!draft) return;
    const pendingHandle = normalizeHandleInput(handleInput);
    const recipients = pendingHandle && !draft.recipients.includes(pendingHandle)
      ? [...draft.recipients, pendingHandle]
      : draft.recipients;

    if (status === "sent" && recipients.length === 0) {
      onFeedback("Add at least one @handle recipient before sending");
      return;
    }
    const cleanSubject = draft.subject.trim();
    if (!cleanSubject) {
      onFeedback("Enter a notification subject");
      return;
    }
    const cleanBody = draft.body.trim();
    if (status === "sent" && !cleanBody) {
      onFeedback("Enter a message body before sending");
      return;
    }

    const nextMail: HandleMailNotification = {
      ...draft,
      recipients,
      subject: cleanSubject,
      body: cleanBody || cleanSubject,
      status,
      timestampLabel: status === "sent" ? "Sent · Just now" : "Draft",
    };

    upsertDispatchedMail(nextMail);
    setHandleInput("");
    setDraft(null);
    setViewMode("browse");
    onFeedback(
      status === "sent"
        ? `Sent notification to ${recipients.join(", ")}`
        : "Saved notification draft",
    );
  };

  const resendMail = (mail: HandleMailNotification) => {
    const dispatched: HandleMailNotification = {
      ...mail,
      status: "sent",
      timestampLabel: "Sent · Just now",
    };
    upsertDispatchedMail(dispatched);
    onFeedback(`Sent notification to ${mail.recipients.join(", ")}`);
  };

  const deleteMail = (mail: HandleMailNotification) => {
    removeDispatchedMail(mail.id);
    onFeedback(`Deleted "${mail.subject}"`);
  };

  return {
    enabled,
    toggle,
    sectionTab,
    setSectionTab,
    viewMode,
    cardsLayout,
    setCardsLayout,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    reasonFilter,
    setReasonFilter,
    filteredMails,
    projects,
    draft,
    editingIsNew,
    handleInput,
    setHandleInput,
    startCreate,
    startEdit,
    closeEditor,
    updateDraft,
    addRecipientHandle,
    removeRecipientHandle,
    addAllDirectoryHandles,
    attachProject,
    saveMail,
    resendMail,
    deleteMail,
  };
}
