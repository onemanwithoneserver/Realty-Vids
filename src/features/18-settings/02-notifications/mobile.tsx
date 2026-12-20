import { useEffect } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Icon, RV_EASE, RV_SPRING } from "../../../components/common";
import { HANDLE_DIRECTORY } from "../../../lib/notifications-store";
import { MEDIA_IMAGE_PRESETS, ModernSelectDropdown } from "../07-project-configuration/data";
import {
  NOTIFICATION_CONTROLS,
  NOTIFICATION_GROUPS,
  REASON_OPTIONS,
  useSettingsNotificationsState,
  type SettingsNotificationsProps,
} from "./data";

const inputCls =
  "w-full h-10 px-3 rounded-[10px] bg-[#f4f6f9] dark:bg-white/[0.06] border border-transparent focus:bg-white dark:focus:bg-[#141724] focus:border-[#c81e32] text-[13px] font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none transition";

const labelCls =
  "block text-[10px] font-medium uppercase tracking-[0.06em] text-[var(--text-tertiary)] mb-1";

export function MobileSettingsNotifications({
  onFeedback,
  backHandlerRef,
  headerAddRef,
  onBrowseModeChange,
}: SettingsNotificationsProps) {
  const s = useSettingsNotificationsState(onFeedback);

  const selectedReasonLabel =
    REASON_OPTIONS.find((r) => r.id === s.draft?.reason)?.label ?? REASON_OPTIONS[0].label;

  const selectedMediaLabel =
    MEDIA_IMAGE_PRESETS.find((mItem) => mItem.src === s.draft?.thumbnail)?.label ??
    MEDIA_IMAGE_PRESETS[0].label;

  const statusFilterLabel =
    s.statusFilter === "sent" ? "Sent" : s.statusFilter === "draft" ? "Drafts" : "All";

  useEffect(() => {
    if (!backHandlerRef) return;
    backHandlerRef.current = () => {
      if (s.viewMode === "editor") {
        s.closeEditor();
        return true;
      }
      return false;
    };
    return () => {
      backHandlerRef.current = null;
    };
  }, [backHandlerRef, s.viewMode]);

  useEffect(() => {
    if (!headerAddRef) return;
    headerAddRef.current = () => {
      s.startCreate();
    };
    return () => {
      headerAddRef.current = null;
    };
  }, [headerAddRef]);

  useEffect(() => {
    onBrowseModeChange?.(s.sectionTab === "compose" && s.viewMode === "browse");
    return () => {
      onBrowseModeChange?.(true);
    };
  }, [onBrowseModeChange, s.sectionTab, s.viewMode]);

  return (
    <div className="space-y-3.5">
      {s.viewMode === "browse" && (
        <div className="grid grid-cols-2 p-1 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] border border-[var(--border-subtle)] gap-1">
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
                onClick={() => s.setSectionTab(tab.id)}
                className={`relative isolate h-8 rounded-full text-[11.5px] font-medium border-0 transition ${
                  active ? "text-white" : "text-[var(--text-secondary)]"
                }`}
              >
                {active && (
                  <m.span
                    layoutId="mobile-settings-notif-mode"
                    transition={RV_SPRING}
                    className="absolute inset-0 z-0 rounded-full bg-[#c81e32]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      )}

      <AnimatePresence mode="wait">
        {s.sectionTab === "preferences" ? (
          <m.div
            key="mobile-notif-prefs"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: RV_EASE }}
            className="space-y-4"
          >
            {NOTIFICATION_GROUPS.map((group) => {
              const items = NOTIFICATION_CONTROLS.filter((c) => c.group === group);
              return (
                <div key={group} className="space-y-1.5">
                  <span className="block px-1 text-[10.5px] font-medium uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
                    {group}
                  </span>
                  <div className="divide-y divide-[var(--border-subtle)] rounded-[12px] border border-[var(--border-subtle)] bg-white dark:bg-[#141724] overflow-hidden">
                    {items.map((item) => {
                      const active = s.enabled.has(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => s.toggle(item.id, item.label)}
                          className="w-full px-3.5 py-3 flex items-center justify-between gap-3 text-left active:bg-[#f8fafc] dark:active:bg-white/[0.04] transition"
                        >
                          <div className="min-w-0">
                            <strong className="block text-[13px] font-bold text-[var(--text-primary)]">
                              {item.label}
                            </strong>
                            <span className="block text-[11.5px] text-[var(--text-secondary)] mt-0.5 leading-snug">
                              {item.detail}
                            </span>
                          </div>
                          <span
                            className={`w-10 h-6 rounded-full p-0.5 transition shrink-0 flex items-center ${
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
            key="mobile-notif-editor"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: RV_EASE }}
            className="space-y-3.5"
          >
            <h3 className="text-center text-[15px] font-medium text-[var(--text-primary)] truncate">
              {s.editingIsNew ? "New Handle Notification" : s.draft.subject || "Edit Notification"}
            </h3>

            <div className="space-y-3.5">
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <label className="text-[10px] font-medium uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
                    To (Handles) *
                  </label>
                  <button
                    type="button"
                    onClick={s.addAllDirectoryHandles}
                    className="text-[10.5px] font-bold text-[#c81e32] bg-transparent border-0 p-0"
                  >
                    + Add All
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <input
                    value={s.handleInput}
                    onChange={(e) => s.setHandleInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === ",") {
                        e.preventDefault();
                        s.addRecipientHandle(s.handleInput);
                      }
                    }}
                    placeholder="Add @handle…"
                    className={`${inputCls} flex-1`}
                  />
                  {s.handleInput.trim() && (
                    <button
                      type="button"
                      onClick={() => s.addRecipientHandle(s.handleInput)}
                      className="h-10 px-3.5 rounded-[10px] bg-[#c81e32] text-white text-[11.5px] font-bold shrink-0"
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
                        className="h-7 pl-2.5 pr-1.5 rounded-full bg-[#fef2f2] dark:bg-[#c81e32]/15 border border-[#c81e32]/25 text-[11.5px] font-medium text-[#c81e32] dark:text-[#ff7a85] inline-flex items-center gap-1"
                      >
                        <span>{handle}</span>
                        <button
                          type="button"
                          onClick={() => s.removeRecipientHandle(handle)}
                          aria-label={`Remove ${handle}`}
                          className="w-4 h-4 rounded-full text-[#c81e32] dark:text-[#ff7a85] grid place-items-center"
                        >
                          <Icon name="close" size={9} />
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
                        className="h-6.5 px-2 rounded-full bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] text-[10.5px] font-medium text-[var(--text-secondary)] inline-flex items-center gap-1"
                      >
                        <Icon name="plus" size={9} className="text-[#c81e32]" />
                        <span>{entry.handle}</span>
                      </button>
                    ),
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3">
                <div>
                  <label className={labelCls}>Subject *</label>
                  <input
                    value={s.draft.subject}
                    onChange={(e) =>
                      s.updateDraft((p) => ({ ...p, subject: e.target.value }))
                    }
                    placeholder="Notification subject…"
                    className={inputCls}
                  />
                </div>

                <div>
                  <label className={labelCls}>Category</label>
                  <ModernSelectDropdown
                    ariaLabel="Notification category"
                    compact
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
                    compact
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
                    placeholder="e.g. -8% vs Comp"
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

                <div>
                  <label className={labelCls}>Cover Media</label>
                  <ModernSelectDropdown
                    ariaLabel="Cover media preset"
                    compact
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

                <div>
                  <label className={labelCls}>Message Body *</label>
                  <textarea
                    rows={4}
                    value={s.draft.body}
                    onChange={(e) =>
                      s.updateDraft((p) => ({ ...p, body: e.target.value }))
                    }
                    placeholder="Write the notification message for these handles…"
                    className="w-full min-h-[112px] p-3 rounded-[10px] bg-[#f4f6f9] dark:bg-white/[0.06] border border-transparent focus:bg-white dark:focus:bg-[#141724] focus:border-[#c81e32] text-[12.5px] text-[var(--text-primary)] leading-relaxed focus:outline-none resize-y transition"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => s.saveMail("draft")}
                  className="h-9 px-3.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[12px] font-bold text-[var(--text-primary)]"
                >
                  Save Draft
                </button>
                <button
                  type="button"
                  onClick={() => s.saveMail("sent")}
                  className="h-9 px-4.5 rounded-full bg-[#c81e32] text-white text-[12px] font-bold inline-flex items-center gap-1.5 shadow-[0_4px_12px_rgba(200,30,50,0.22)] rv-pressable"
                >
                  <Icon name="mail" size={12} />
                  <span>Send Notification</span>
                </button>
              </div>
            </div>
          </m.div>
        ) : (
          <m.div
            key="mobile-notif-browse"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: RV_EASE }}
            className="space-y-3"
          >
            <div className="flex items-center gap-2">
              <div className="relative flex-1 min-w-0">
                <Icon
                  name="search"
                  size={13}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] pointer-events-none"
                />
                <input
                  value={s.searchQuery}
                  onChange={(e) => s.setSearchQuery(e.target.value)}
                  placeholder="Search @handle or subject…"
                  aria-label="Search notifications"
                  className="w-full h-9.5 pl-8.5 pr-7 rounded-[10px] bg-white dark:bg-[#141724] border border-[var(--border-subtle)] focus:border-[#c81e32] text-[12.5px] font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none transition"
                />
                {s.searchQuery && (
                  <button
                    type="button"
                    onClick={() => s.setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full text-[var(--text-tertiary)] grid place-items-center"
                  >
                    <Icon name="close" size={10} />
                  </button>
                )}
              </div>

              <div className="w-[106px] shrink-0">
                <ModernSelectDropdown
                  ariaLabel="Filter by status"
                  compact
                  value={statusFilterLabel}
                  onChange={(label) =>
                    s.setStatusFilter(
                      label === "Sent" ? "sent" : label === "Drafts" ? "draft" : "all",
                    )
                  }
                  options={["All", "Sent", "Drafts"]}
                />
              </div>
            </div>

            {s.filteredMails.length === 0 ? (
              <div className="p-6 rounded-[12px] bg-[#f8fafc] dark:bg-white/[0.02] border border-dashed border-[var(--border-strong)] text-center space-y-2.5">
                <strong className="block text-[13px] font-bold text-[var(--text-primary)]">
                  No notifications yet
                </strong>
                <button
                  type="button"
                  onClick={s.startCreate}
                  className="h-8.5 px-4 rounded-full bg-[#c81e32] text-white text-[12px] font-bold inline-flex items-center gap-1"
                >
                  <Icon name="plus" size={12} />
                  <span>Create</span>
                </button>
              </div>
            ) : (
              <div className="space-y-2.5">
                {s.filteredMails.map((mail) => (
                  <article
                    key={mail.id}
                    className="rounded-[12px] bg-white dark:bg-[#141724] border border-[var(--border-subtle)] overflow-hidden shadow-[0_2px_10px_rgba(15,23,42,0.04)]"
                  >
                    <div className="relative aspect-[16/9] bg-black/5">
                      <img
                        src={mail.thumbnail}
                        alt={mail.subject}
                        className="w-full h-full object-cover"
                      />
                      <span
                        className={`absolute top-0 left-0 h-5.5 px-2.5 rounded-br-[8px] text-[9.5px] font-bold text-white inline-flex items-center ${
                          mail.status === "sent" ? "bg-[#0d7a3e]" : "bg-[#475569]"
                        }`}
                      >
                        {mail.status === "sent" ? "Sent" : "Draft"}
                      </span>
                    </div>

                    <div className="p-3.5 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2 py-0.5 rounded-full bg-[#fef2f2] dark:bg-[#c81e32]/15 text-[#c81e32] dark:text-[#ff7a85] text-[9.5px] font-bold">
                          {mail.reasonLabel}
                        </span>
                        <span className="text-[10.5px] text-[var(--text-tertiary)] tabular shrink-0">
                          {mail.timestampLabel}
                        </span>
                      </div>

                      <strong className="block text-[14px] font-bold text-[var(--text-primary)] leading-snug line-clamp-1">
                        {mail.subject}
                      </strong>

                      <p className="text-[12px] text-[var(--text-secondary)] leading-snug line-clamp-2">
                        {mail.body}
                      </p>

                      <div className="flex flex-wrap gap-1">
                        {mail.recipients.slice(0, 3).map((handle) => (
                          <span
                            key={handle}
                            className="px-2 py-0.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[10px] font-medium text-[var(--text-primary)]"
                          >
                            {handle}
                          </span>
                        ))}
                        {mail.recipients.length > 3 && (
                          <span className="px-2 py-0.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[10px] font-medium text-[var(--text-tertiary)]">
                            +{mail.recipients.length - 3}
                          </span>
                        )}
                      </div>

                      <div className="pt-2.5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => s.deleteMail(mail)}
                          className="h-8 px-3 rounded-[8px] bg-white dark:bg-white/[0.04] border border-[var(--border-strong)] text-[#c81e32] text-[11.5px] font-bold"
                        >
                          Delete
                        </button>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => s.resendMail(mail)}
                            className="h-8 px-3 rounded-[8px] bg-[#f4f6f9] dark:bg-white/[0.06] text-[11.5px] font-bold text-[var(--text-primary)]"
                          >
                            {mail.status === "sent" ? "Resend" : "Send"}
                          </button>
                          <button
                            type="button"
                            onClick={() => s.startEdit(mail)}
                            className="h-8 px-3.5 rounded-[8px] bg-[#c81e32] text-white text-[11.5px] font-bold"
                          >
                            Edit
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
