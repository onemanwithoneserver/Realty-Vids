import { AnimatePresence, m } from "framer-motion";
import { Icon, RV_EASE } from "../../components/common";
import {
  CHANNEL_OPTIONS,
  DIGEST_FREQUENCIES,
  useNotificationsInbox,
  type NotificationReason,
  type NotificationsPageProps,
} from "./data";

function reasonTone(reason: NotificationReason) {
  if (reason === "opportunity") return "bg-[var(--emerald-soft)] text-[var(--emerald)]";
  if (reason === "insight") return "bg-[var(--save-soft)] text-[var(--save)]";
  if (reason === "property") return "bg-[var(--amber-soft)] text-[var(--amber)]";
  return "bg-[var(--accent-soft)] text-[var(--accent)]";
}

export function MobileNotifications(props: NotificationsPageProps) {
  const state = useNotificationsInbox(props);

  return (
    <section className="rv-page-mobile">
      <div className="ios-card p-4 mb-3 flex items-center justify-between gap-2">
        <div>
          <span className="ios-eyebrow">Activity Stream</span>
          <h1 className="ios-large-title text-[28px] mt-0.5">Notifications</h1>
        </div>
        <button
          type="button"
          onClick={() => state.setCustomiseOpen((v) => !v)}
          className={`h-9 px-3.5 rounded-full inline-flex items-center gap-1.5 text-[12px] font-bold border shrink-0 rv-pressable ${
            state.customiseOpen
              ? "rv-accent-fill border-transparent text-white"
              : "rv-glass-pill text-[var(--text-primary)]"
          }`}
        >
          <Icon name="tune" size={16} />
          <span>Customise</span>
        </button>
      </div>

      <AnimatePresence initial={false}>
        {state.customiseOpen && (
          <m.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: RV_EASE }}
            className="ios-card p-4 mt-3 space-y-4 border-[var(--accent-border)]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="ios-eyebrow">Alert Channels</span>
              <div className="inline-flex p-0.5 rounded-full rv-glass-pill">
                {DIGEST_FREQUENCIES.map((freq) => (
                  <button
                    key={freq}
                    type="button"
                    onClick={() => state.setDigest(freq)}
                    className={`h-7 px-2.5 rounded-full text-[11px] font-semibold border-0 ${
                      state.digest === freq
                        ? "rv-accent-fill text-white"
                        : "bg-transparent text-[var(--text-secondary)]"
                    }`}
                  >
                    {freq}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              {CHANNEL_OPTIONS.map((ch) => {
                const active = state.channels.has(ch.id);
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => state.toggleChannel(ch.id, ch.label)}
                    className="w-full p-2.5 rounded-[8px] rv-glass-tile flex items-center justify-between text-left rv-pressable"
                  >
                    <div>
                      <strong className="block text-[13px] font-bold text-[var(--text-primary)]">
                        {ch.label}
                      </strong>
                      <small className="ios-caption">{ch.detail}</small>
                    </div>
                    <span
                      className={`w-10 h-6 p-0.5 rounded-full flex items-center transition ${
                        active
                          ? "bg-[var(--emerald)] justify-end"
                          : "bg-[var(--border-strong)] justify-start"
                      }`}
                    >
                      <span className="w-5 h-5 rounded-full bg-white shadow-xs" />
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <input
                value={state.newFilterName}
                onChange={(e) => state.setNewFilterName(e.target.value)}
                placeholder="New custom filter name…"
                className="flex-1 h-9 px-3 rounded-[8px] rv-glass-tile text-[13px] text-[var(--text-primary)]"
              />
              <button
                type="button"
                onClick={state.addCustomFilter}
                className="btn-ios-primary !min-h-[36px] !px-3.5 !text-[12px] shrink-0"
              >
                Add
              </button>
            </div>
          </m.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-3 p-1 rounded-[8px] rv-glass-tile mt-3.5 gap-1">
        {(
          [
            { id: "inbox", label: "Inbox", count: state.counts.inbox },
            { id: "saved", label: "Saved", count: state.counts.saved },
            { id: "done", label: "Done", count: state.counts.done },
          ] as const
        ).map((item) => {
          const active = state.box === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                state.setBox(item.id);
                state.setActiveFilterId(null);
              }}
              className={`h-9 rounded-[4px] text-[12px] font-bold border-0 transition tabular rv-pressable ${
                active
                  ? item.id === "saved"
                    ? "rv-save-fill text-white shadow-xs"
                    : item.id === "done"
                      ? "rv-emerald-fill text-white shadow-xs"
                      : "rv-accent-fill text-white shadow-xs"
                  : "bg-transparent text-[var(--text-secondary)]"
              }`}
            >
              {item.label} ({item.count})
            </button>
          );
        })}
      </div>

      <div className="-mx-5 px-5 scroll-px-5 flex items-center gap-2 overflow-x-auto no-scrollbar my-3.5 py-1">
        <button
          type="button"
          onClick={() => state.setOnlyUnread((v) => !v)}
          className={`h-8 px-3 rounded-full text-[12px] font-semibold border shrink-0 tabular rv-pressable ${
            state.onlyUnread
              ? "rv-accent-fill border-transparent text-white"
              : "rv-glass-pill text-[var(--text-secondary)]"
          }`}
        >
          Unread ({state.counts.unread})
        </button>
        {state.customFilters.map((filter) => {
          const active = state.activeFilterId === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              onClick={() => {
                state.setBox("inbox");
                state.setActiveFilterId(active ? null : filter.id);
              }}
              className={`h-8 px-3 rounded-full text-[12px] font-semibold border shrink-0 rv-pressable ${
                active
                  ? "rv-accent-fill border-transparent text-white"
                  : "rv-glass-pill text-[var(--text-secondary)]"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-2 mb-4">
        <div className="flex-1 h-10 px-3 rounded-[8px] rv-glass-tile flex items-center gap-2">
          <Icon name="search" size={17} className="text-[var(--text-tertiary)]" />
          <input
            value={state.search}
            onChange={(e) => state.setSearch(e.target.value)}
            placeholder="Filter inbox…"
            className="flex-1 bg-transparent border-0 focus:outline-none text-[13px] text-[var(--text-primary)]"
          />
        </div>
        <button
          type="button"
          onClick={state.markAllRead}
          className="h-10 px-3 rounded-[8px] rv-glass-tile text-[12px] font-bold text-[var(--text-primary)] shrink-0 rv-pressable"
        >
          Read All
        </button>
      </div>

      {state.visibleItems.length === 0 ? (
        <div className="ios-card p-8 text-center">
          <h3 className="ios-section-title text-[18px]">All caught up</h3>
          <p className="mt-1 ios-meta">No notifications in this view.</p>
        </div>
      ) : (
        <div className="space-y-3 rv-stagger">
          {state.visibleItems.map((item) => (
            <article
              key={item.id}
              className={`ios-card p-3.5 space-y-2.5 ${
                item.unread ? "!border-[var(--accent-border)]" : ""
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 min-w-0">
                  {item.unread && (
                    <span className="w-2 h-2 rounded-full bg-[var(--accent)] shrink-0 shadow-[0_0_6px_var(--accent)]" />
                  )}
                  <span className="text-[12px] font-bold text-[var(--text-secondary)] truncate">
                    {item.source}
                  </span>
                </div>
                <span className="ios-caption tabular shrink-0">{item.time}</span>
              </div>

              <button
                type="button"
                onClick={() => state.openNotificationTarget(item)}
                className="w-full text-left bg-transparent border-0 p-0"
              >
                <strong className="block text-[14px] font-bold text-[var(--text-primary)] leading-snug">
                  {item.title}
                </strong>
                <p className="mt-1 ios-caption line-clamp-2">{item.summary}</p>
              </button>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--border-subtle)]">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${reasonTone(
                    item.reason,
                  )}`}
                >
                  {item.reasonLabel}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => state.toggleSave(item.id)}
                    aria-label={item.saved ? "Unsave" : "Save"}
                    className={`rv-save-pill w-8 h-8 rounded-full grid place-items-center rv-pressable ${
                      item.saved ? "is-saved" : ""
                    }`}
                  >
                    <Icon name={item.saved ? "bookmarkFilled" : "bookmark"} size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => state.toggleDone(item.id)}
                    aria-label={item.done ? "Restore" : "Done"}
                    className={`w-8 h-8 rounded-full grid place-items-center transition rv-pressable ${
                      item.done
                        ? "rv-emerald-fill border-transparent text-white"
                        : "rv-glass-pill text-[var(--text-secondary)]"
                    }`}
                  >
                    <Icon name="check" size={16} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
