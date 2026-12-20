import { AnimatePresence, m } from "framer-motion";
import { Icon, RV_EASE, RV_SPRING } from "../../../components/common";
import { HANDLE_DIRECTORY, type NotificationReason } from "../../../lib/notifications-store";
import { MEDIA_IMAGE_PRESETS, ModernSelectDropdown } from "../07-project-configuration/data";
import {
  NOTIFICATION_CONTROLS,
  NOTIFICATION_GROUPS,
  REASON_OPTIONS,
  useSettingsNotificationsState,
  type SettingsNotificationsProps,
} from "./data";

function GridViewIcon({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
  );
}

function ListViewIcon({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="8" y1="6" x2="21" y2="6" />
      <line x1="8" y1="12" x2="21" y2="12" />
      <line x1="8" y1="18" x2="21" y2="18" />
      <circle cx="4" cy="6" r="1" fill="currentColor" />
      <circle cx="4" cy="12" r="1" fill="currentColor" />
      <circle cx="4" cy="18" r="1" fill="currentColor" />
    </svg>
  );
}

const inputCls =
  "w-full h-10 px-3.5 rounded-[10px] bg-[#f4f6f9] dark:bg-white/[0.06] border border-transparent focus:bg-white dark:focus:bg-[#141724] focus:border-[#c81e32] text-[13px] font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none transition";

const labelCls =
  "block text-[10.5px] font-medium uppercase tracking-[0.06em] text-[var(--text-tertiary)] mb-1.5";

export function DesktopSettingsNotifications({ onFeedback }: SettingsNotificationsProps) {
  const s = useSettingsNotificationsState(onFeedback);

  const selectedReasonLabel =
    REASON_OPTIONS.find((r) => r.id === s.draft?.reason)?.label ?? REASON_OPTIONS[0].label;

  const selectedMediaLabel =
    MEDIA_IMAGE_PRESETS.find((mItem) => mItem.src === s.draft?.thumbnail)?.label ??
    MEDIA_IMAGE_PRESETS[0].label;

  const statusFilterLabel =
    s.statusFilter === "sent" ? "Sent" : s.statusFilter === "draft" ? "Drafts" : "All Status";

  const reasonFilterLabel =
    s.reasonFilter === "all"
      ? "All Types"
      : (REASON_OPTIONS.find((r) => r.id === s.reasonFilter)?.label ?? "All Types");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-[20px] font-bold tracking-[-0.015em] text-[var(--text-primary)]">
          Notifications
        </h2>

        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="inline-flex items-center p-1 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] border border-[var(--border-subtle)]">
            {(
              [
                { id: "compose", label: "Send to Handles" },
                { id: "preferences", label: "Alert Preferences" },
              ] as const
            ).map((tab) => {
              const active = s.sectionTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    s.setSectionTab(tab.id);
                    if (tab.id === "preferences" && s.viewMode === "editor") {
                      s.closeEditor();
                    }
                  }}
                  className={`relative isolate h-8 px-3.5 rounded-full text-[12px] font-medium border-0 transition cursor-pointer ${
                    active ? "text-white" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {active && (
                    <m.span
                      layoutId="desktop-settings-notif-mode"
                      transition={RV_SPRING}
                      className="absolute inset-0 z-0 rounded-full bg-[#c81e32]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {s.sectionTab === "compose" && s.viewMode === "browse" && (
            <button
              type="button"
              onClick={s.startCreate}
              className="h-9 px-4 rounded-full bg-[#c81e32] hover:bg-[#b0182b] text-white text-[12.5px] font-bold inline-flex items-center gap-1.5 shadow-[0_4px_14px_rgba(200,30,50,0.24)] cursor-pointer transition rv-pressable"
            >
              <Icon name="plus" size={14} />
              <span>Create</span>
            </button>
          )}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {s.sectionTab === "preferences" ? (
          <m.div
            key="notif-preferences"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: RV_EASE }}
            className="max-w-[640px] space-y-5"
          >
            {NOTIFICATION_GROUPS.map((group) => {
              const items = NOTIFICATION_CONTROLS.filter((c) => c.group === group);
              return (
                <div key={group} className="space-y-2">
                  <span className="block px-1 text-[10.5px] font-medium uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
                    {group}
                  </span>
                  <div className="divide-y divide-[var(--border-subtle)] rounded-[12px] border border-[var(--border-subtle)] bg-white dark:bg-[#141724] shadow-[0_2px_10px_rgba(15,23,42,0.03)] overflow-hidden">
                    {items.map((item) => {
                      const active = s.enabled.has(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => s.toggle(item.id, item.label)}
                          className="w-full px-4 py-3.5 flex items-center justify-between gap-4 text-left hover:bg-[#f8fafc] dark:hover:bg-white/[0.03] cursor-pointer transition"
                        >
                          <div className="min-w-0">
                            <strong className="block text-[13.5px] font-bold text-[var(--text-primary)]">
                              {item.label}
                            </strong>
                            <span className="block text-[12px] text-[var(--text-secondary)] mt-0.5">
                              {item.detail}
                            </span>
                          </div>
                          <span
                            className={`w-11 h-6 rounded-full p-0.5 transition shrink-0 flex items-center ${
                              active
                                ? "bg-[#c81e32] justify-end"
                                : "bg-[#cbd5e1] dark:bg-white/20 justify-start"
                            }`}
                          >
                            <m.span
                              layout
                              transition={RV_SPRING}
                              className="w-5 h-5 rounded-full bg-white shadow-xs"
                            />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </m.div>
        ) : s.viewMode === "editor" && s.draft ? (
          <m.div
            key="notif-composer"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: RV_EASE }}
            className="w-full max-w-[840px] mx-auto space-y-4"
          >
            <div className="relative flex items-center justify-center min-h-[34px]">
              <button
                type="button"
                onClick={s.closeEditor}
                aria-label="Back to notifications list"
                className="absolute left-0 w-8.5 h-8.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.08] border border-[var(--border-subtle)] text-[var(--text-primary)] grid place-items-center shrink-0 cursor-pointer hover:border-[#c81e32]/40 transition"
              >
                <Icon name="back" size={14} />
              </button>
              <h3 className="px-11 text-center text-[16px] font-medium tracking-[-0.01em] text-[var(--text-primary)] truncate">
                {s.editingIsNew ? "New Handle Notification" : s.draft.subject || "Edit Notification"}
              </h3>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <label className="text-[10.5px] font-medium uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
                    To (Handles) *
                  </label>
                  <button
                    type="button"
                    onClick={s.addAllDirectoryHandles}
                    className="text-[11px] font-bold text-[#c81e32] hover:underline bg-transparent border-0 p-0 cursor-pointer"
                  >
                    + Add All Connected Handles
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    value={s.handleInput}
                    onChange={(e) => s.setHandleInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === ",") {
                        e.preventDefault();
                        s.addRecipientHandle(s.handleInput);
                      }
                    }}
                    placeholder="Type @handle (e.g. @rhea.mehta) and press Enter…"
                    className={`${inputCls} flex-1`}
                  />
                  {s.handleInput.trim() && (
                    <button
                      type="button"
                      onClick={() => s.addRecipientHandle(s.handleInput)}
                      className="h-10 px-4 rounded-[10px] bg-[#c81e32] text-white text-[12px] font-bold cursor-pointer shrink-0"
                    >
                      Add
                    </button>
                  )}
                </div>

                {s.draft.recipients.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {s.draft.recipients.map((handle) => (
                      <span
                        key={handle}
                        className="h-7 pl-2.5 pr-1.5 rounded-full bg-[#fef2f2] dark:bg-[#c81e32]/15 border border-[#c81e32]/25 text-[12px] font-medium text-[#c81e32] dark:text-[#ff7a85] inline-flex items-center gap-1"
                      >
                        <span>{handle}</span>
                        <button
                          type="button"
                          onClick={() => s.removeRecipientHandle(handle)}
                          aria-label={`Remove ${handle}`}
                          className="w-4.5 h-4.5 rounded-full hover:bg-white/70 text-[#c81e32] dark:text-[#ff7a85] grid place-items-center cursor-pointer"
                        >
                          <Icon name="close" size={10} />
                        </button>
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap gap-1.5 mt-2">
                  {HANDLE_DIRECTORY.filter((d) => !s.draft?.recipients.includes(d.handle)).map(
                    (entry) => (
                      <button
                        key={entry.handle}
                        type="button"
                        onClick={() => s.addRecipientHandle(entry.handle)}
                        className="h-7 px-2.5 rounded-full bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] hover:border-[#c81e32]/40 text-[11px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1 cursor-pointer transition"
                      >
                        <Icon name="plus" size={10} className="text-[#c81e32]" />
                        <span>{entry.handle}</span>
                      </button>
                    ),
                  )}
                </div>
              </div>

              <div>
                <label className={labelCls}>Subject *</label>
                <input
                  value={s.draft.subject}
                  onChange={(e) =>
                    s.updateDraft((p) => ({ ...p, subject: e.target.value }))
                  }
                  placeholder="e.g. Exclusive coastal villa pricing released for Worli network"
                  className={inputCls}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                <div>
                  <label className={labelCls}>Category</label>
                  <ModernSelectDropdown
                    ariaLabel="Notification category"
                    value={selectedReasonLabel}
                    onChange={(label) => {
                      const opt = REASON_OPTIONS.find((r) => r.label === label) ?? REASON_OPTIONS[0];
                      s.updateDraft((p) => ({
                        ...p,
                        reason: opt.id,
                        reasonLabel: opt.reasonLabel,
                        actionLabel: opt.defaultAction,
                      }));
                    }}
                    options={REASON_OPTIONS.map((r) => r.label)}
                  />
                </div>

                <div>
                  <label className={labelCls}>Attach Project</label>
                  <ModernSelectDropdown
                    ariaLabel="Attach project"
                    value={s.draft.projectTitle || "None (General Update)"}
                    onChange={(val) => s.attachProject(val)}
                    options={[
                      "None (General Update)",
                      ...s.projects.map((p) => p.title),
                    ]}
                  />
                </div>

                <div>
                  <label className={labelCls}>Badge / Metric</label>
                  <input
                    value={s.draft.metric}
                    onChange={(e) =>
                      s.updateDraft((p) => ({ ...p, metric: e.target.value }))
                    }
                    placeholder="e.g. -8% vs Comp, 4K HDR"
                    className={inputCls}
                  />
                </div>

                <div>
                  <label className={labelCls}>Button Label</label>
                  <input
                    value={s.draft.actionLabel}
                    onChange={(e) =>
                      s.updateDraft((p) => ({ ...p, actionLabel: e.target.value }))
                    }
                    placeholder="e.g. View Deal"
                    className={inputCls}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-[1fr_140px] gap-3.5 items-end">
                <div>
                  <label className={labelCls}>Cover Media</label>
                  <ModernSelectDropdown
                    ariaLabel="Cover media preset"
                    value={selectedMediaLabel}
                    onChange={(label) => {
                      const preset =
                        MEDIA_IMAGE_PRESETS.find((mItem) => mItem.label === label) ??
                        MEDIA_IMAGE_PRESETS[0];
                      s.updateDraft((p) => ({ ...p, thumbnail: preset.src }));
                    }}
                    options={MEDIA_IMAGE_PRESETS.map((mItem) => mItem.label)}
                  />
                </div>
                <div className="h-16 rounded-[10px] overflow-hidden border border-[var(--border-subtle)] bg-black/5">
                  <img
                    src={s.draft.thumbnail}
                    alt={s.draft.subject || "Notification cover"}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div>
                <label className={labelCls}>Message Body *</label>
                <textarea
                  rows={5}
                  value={s.draft.body}
                  onChange={(e) =>
                    s.updateDraft((p) => ({ ...p, body: e.target.value }))
                  }
                  placeholder="Write the notification message, pricing details, and highlights for the selected handles…"
                  className="w-full min-h-[124px] p-3.5 rounded-[10px] bg-[#f4f6f9] dark:bg-white/[0.06] border border-transparent focus:bg-white dark:focus:bg-[#141724] focus:border-[#c81e32] text-[13px] text-[var(--text-primary)] leading-relaxed focus:outline-none resize-y transition"
                />
              </div>

              <div className="pt-2 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => s.saveMail("draft")}
                  className="h-9.5 px-4 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] hover:bg-[#e2e8f0] dark:hover:bg-white/[0.12] text-[12.5px] font-bold text-[var(--text-primary)] cursor-pointer transition"
                >
                  Save Draft
                </button>
                <button
                  type="button"
                  onClick={() => s.saveMail("sent")}
                  className="h-9.5 px-5 rounded-full bg-[#c81e32] hover:bg-[#b0182b] text-white text-[12.5px] font-bold inline-flex items-center gap-1.5 shadow-[0_4px_14px_rgba(200,30,50,0.24)] cursor-pointer transition rv-pressable"
                >
                  <Icon name="mail" size={13} />
                  <span>Send Notification</span>
                </button>
              </div>
            </div>
          </m.div>
        ) : (
          <m.div
            key="notif-browse"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: RV_EASE }}
            className="space-y-4"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative flex-1 min-w-[220px]">
                <Icon
                  name="search"
                  size={14}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] pointer-events-none"
                />
                <input
                  value={s.searchQuery}
                  onChange={(e) => s.setSearchQuery(e.target.value)}
                  placeholder="Search by @handle, subject or project…"
                  aria-label="Search sent notifications"
                  className="w-full h-10 pl-9 pr-8 rounded-[10px] bg-white dark:bg-[#141724] border border-[var(--border-subtle)] focus:border-[#c81e32] text-[13px] font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none shadow-[0_2px_8px_rgba(15,23,42,0.03)] transition"
                />
                {s.searchQuery && (
                  <button
                    type="button"
                    onClick={() => s.setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full text-[var(--text-tertiary)] hover:text-[var(--text-primary)] grid place-items-center cursor-pointer"
                  >
                    <Icon name="close" size={11} />
                  </button>
                )}
              </div>

              <div className="w-[140px]">
                <ModernSelectDropdown
                  ariaLabel="Filter by status"
                  value={statusFilterLabel}
                  onChange={(label) =>
                    s.setStatusFilter(
                      label === "Sent" ? "sent" : label === "Drafts" ? "draft" : "all",
                    )
                  }
                  options={["All Status", "Sent", "Drafts"]}
                />
              </div>

              <div className="w-[146px]">
                <ModernSelectDropdown
                  ariaLabel="Filter by category"
                  value={reasonFilterLabel}
                  onChange={(label) => {
                    const matched = REASON_OPTIONS.find((r) => r.label === label);
                    s.setReasonFilter(matched ? matched.id : ("all" as "all" | NotificationReason));
                  }}
                  options={["All Types", ...REASON_OPTIONS.map((r) => r.label)]}
                />
              </div>

              <div className="inline-flex items-center p-1 rounded-[10px] bg-[#f4f6f9] dark:bg-white/[0.06] border border-[var(--border-subtle)]">
                <button
                  type="button"
                  onClick={() => s.setCardsLayout("grid")}
                  aria-label="Grid view"
                  className={`w-8 h-8 rounded-[8px] grid place-items-center cursor-pointer transition ${
                    s.cardsLayout === "grid"
                      ? "bg-white dark:bg-[#141724] text-[#c81e32] shadow-xs"
                      : "text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <GridViewIcon size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => s.setCardsLayout("list")}
                  aria-label="List view"
                  className={`w-8 h-8 rounded-[8px] grid place-items-center cursor-pointer transition ${
                    s.cardsLayout === "list"
                      ? "bg-white dark:bg-[#141724] text-[#c81e32] shadow-xs"
                      : "text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <ListViewIcon size={14} />
                </button>
              </div>
            </div>

            {s.filteredMails.length === 0 ? (
              <div className="p-10 rounded-[12px] bg-[#f8fafc] dark:bg-white/[0.02] border border-dashed border-[var(--border-strong)] text-center space-y-3">
                <strong className="block text-[14px] font-bold text-[var(--text-primary)]">
                  No notifications created yet
                </strong>
                <button
                  type="button"
                  onClick={s.startCreate}
                  className="h-9 px-4 rounded-full bg-[#c81e32] text-white text-[12px] font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Icon name="plus" size={13} />
                  <span>Create Notification</span>
                </button>
              </div>
            ) : (
              <div
                className={
                  s.cardsLayout === "grid"
                    ? "grid grid-cols-1 md:grid-cols-2 gap-4"
                    : "space-y-3"
                }
              >
                {s.filteredMails.map((mail) => {
                  const isList = s.cardsLayout === "list";
                  return (
                    <m.article
                      key={mail.id}
                      layout
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, ease: RV_EASE }}
                      className={`group rounded-[12px] bg-white dark:bg-[#141724] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] shadow-[0_2px_12px_rgba(15,23,42,0.04)] hover:shadow-[0_12px_28px_rgba(15,23,42,0.09)] overflow-hidden transition ${
                        isList ? "flex flex-col sm:flex-row" : "flex flex-col"
                      }`}
                    >
                      <div
                        className={`relative overflow-hidden bg-black/5 shrink-0 ${
                          isList ? "sm:w-[210px] aspect-[16/10] sm:aspect-auto" : "aspect-[16/9]"
                        }`}
                      >
                        <img
                          src={mail.thumbnail}
                          alt={mail.subject}
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                        />
                        <span
                          className={`absolute top-0 left-0 h-6.5 px-3 rounded-br-[10px] text-[10.5px] font-bold text-white inline-flex items-center ${
                            mail.status === "sent" ? "bg-[#0d7a3e]" : "bg-[#475569]"
                          }`}
                        >
                          {mail.status === "sent" ? "Sent" : "Draft"}
                        </span>
                      </div>

                      <div className="p-4 flex-1 min-w-0 flex flex-col justify-between gap-3">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="px-2 py-0.5 rounded-full bg-[#fef2f2] dark:bg-[#c81e32]/15 text-[#c81e32] dark:text-[#ff7a85] text-[10px] font-bold">
                              {mail.reasonLabel}
                            </span>
                            <span className="text-[11px] text-[var(--text-tertiary)] tabular shrink-0">
                              {mail.timestampLabel}
                            </span>
                          </div>

                          <h3 className="text-[14.5px] font-bold text-[var(--text-primary)] leading-snug line-clamp-1">
                            {mail.subject}
                          </h3>

                          <p className="text-[12px] text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                            {mail.body}
                          </p>

                          <div className="flex flex-wrap items-center gap-1 pt-0.5">
                            {mail.recipients.slice(0, 3).map((handle) => (
                              <span
                                key={handle}
                                className="px-2 py-0.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[10.5px] font-medium text-[var(--text-primary)]"
                              >
                                {handle}
                              </span>
                            ))}
                            {mail.recipients.length > 3 && (
                              <span className="px-2 py-0.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[10.5px] font-medium text-[var(--text-tertiary)]">
                                +{mail.recipients.length - 3}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="pt-2.5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => s.deleteMail(mail)}
                            aria-label="Delete notification"
                            className="h-8.5 px-3 rounded-[8px] bg-white dark:bg-white/[0.04] hover:bg-[#fef2f2] border border-[var(--border-strong)] hover:border-[#c81e32]/50 text-[#c81e32] text-[12px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition rv-pressable"
                          >
                            <span>Delete</span>
                          </button>

                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => s.resendMail(mail)}
                              className="h-8.5 px-3 rounded-[8px] bg-[#f4f6f9] dark:bg-white/[0.06] hover:bg-[#e2e8f0] text-[var(--text-primary)] text-[12px] font-bold inline-flex items-center gap-1 cursor-pointer transition"
                            >
                              <span>{mail.status === "sent" ? "Resend" : "Send"}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => s.startEdit(mail)}
                              className="h-8.5 px-3.5 rounded-[8px] bg-[#c81e32] hover:bg-[#b0182b] text-white text-[12px] font-bold inline-flex items-center gap-1 cursor-pointer transition rv-pressable"
                            >
                              <span>Edit</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </m.article>
                  );
                })}
              </div>
            )}
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
