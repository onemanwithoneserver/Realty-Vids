import { AnimatePresence, m } from "framer-motion";
import { useState } from "react";
import { Icon, RV_EASE, RV_SPRING } from "../../components/common";
import {
  CHANNEL_OPTIONS,
  DIGEST_FREQUENCIES,
  REASON_FILTER_OPTIONS,
  REASON_META,
  useNotificationsInbox,
  type NotificationReason,
  type NotificationsPageProps,
} from "./data";

export function MobileNotifications(props: NotificationsPageProps) {
  const { onVideo } = props;
  const state = useNotificationsInbox(props);
  const [moreMenuId, setMoreMenuId] = useState<string | null>(null);
  const [moreMenuPlacement, setMoreMenuPlacement] = useState<"top" | "bottom">("top");

  return (
    <section className="rv-page-mobile">
      <div className="flex items-center justify-between gap-2 mb-4">
        <div>
          <h1 className="ios-large-title text-[26px] mt-0.5">Notifications</h1>
        </div>
        <button
          type="button"
          onClick={() => state.setCustomiseOpen((v) => !v)}
          className={`w-9 h-9 rounded-full grid place-items-center border-0 shrink-0 rv-pressable transition ${
            state.customiseOpen
              ? "rv-accent-fill text-white"
              : "rv-glass-pill text-[var(--text-primary)]"
          }`}
          aria-label="Settings"
        >
          <Icon name="settings" size={18} />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {state.customiseOpen && (
          <m.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.2, ease: RV_EASE }}
            className="ios-card p-4 mb-4 space-y-4 border-[var(--accent-border)]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="ios-eyebrow">Alert Channels</span>
              <div className="inline-flex p-0.5 rounded-full rv-glass-pill">
                {DIGEST_FREQUENCIES.map((freq) => (
                  <button
                    key={freq}
                    type="button"
                    onClick={() => state.setDigest(freq)}
                    className={`h-7 px-2.5 rounded-full text-[11px] font-semibold border-0 transition ${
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
                    className="w-full p-3 rounded-[8px] rv-glass-tile flex items-center gap-3 text-left rv-pressable"
                  >
                    <span
                      className={`w-8 h-8 rounded-[8px] grid place-items-center shrink-0 transition ${
                        active
                          ? "rv-accent-fill text-white"
                          : "bg-[var(--bg-glass-heavy)] text-[var(--text-tertiary)]"
                      }`}
                    >
                      <Icon name={ch.icon} size={16} />
                    </span>
                    <div className="flex-1 min-w-0">
                      <strong className="block text-[13px] font-bold text-[var(--text-primary)]">
                        {ch.label}
                      </strong>
                      <small className="ios-caption">{ch.detail}</small>
                    </div>
                    <span
                      className={`w-10 h-6 p-0.5 rounded-full flex items-center transition shrink-0 ${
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

            <div className="flex items-center gap-2 pt-2 border-t border-[var(--border-subtle)]">
              <input
                value={state.newFilterName}
                onChange={(e) => state.setNewFilterName(e.target.value)}
                placeholder="New custom filter name…"
                className="flex-1 h-9 px-3 rounded-[8px] rv-glass-tile text-[13px] text-[var(--text-primary)] focus:outline-none"
              />
              <button
                type="button"
                onClick={state.addCustomFilter}
                className="btn-ios-primary !min-h-[36px] !px-3.5 !text-[12px] shrink-0"
              >
                <Icon name="plus" size={15} />
                <span>Add</span>
              </button>
            </div>
          </m.div>
        )}
      </AnimatePresence>

      <div className="relative grid grid-cols-3 p-1 rounded-[8px] rv-glass-tile gap-1 mb-3.5">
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
              className={`relative h-9 rounded-[4px] text-[12px] font-bold border-0 transition tabular rv-pressable ${
                active
                  ? item.id === "saved"
                    ? "rv-save-fill text-white shadow-xs"
                    : item.id === "done"
                      ? "rv-emerald-fill text-white shadow-xs"
                      : "rv-accent-fill text-white shadow-xs"
                  : "bg-transparent text-[var(--text-secondary)]"
              }`}
            >
              {item.label}
              {item.count > 0 && (
                <span
                  className={`ml-1 inline-flex items-center justify-center min-w-[16px] h-4 px-1 rounded-full text-[10px] font-bold tabular ${
                    active ? "bg-white/30 text-white" : "rv-glass-tile text-[var(--text-tertiary)]"
                  }`}
                >
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="-mx-3 px-3 scroll-px-3 flex items-center gap-2 overflow-x-auto no-scrollbar mb-3 py-1">
        <button
          type="button"
          onClick={() => state.setOnlyUnread((v) => !v)}
          className={`h-8 px-3 rounded-full text-[12px] font-semibold border shrink-0 tabular rv-pressable transition ${
            state.onlyUnread
              ? "rv-accent-fill border-transparent text-white"
              : "rv-glass-pill text-[var(--text-secondary)]"
          }`}
        >
          Unread ({state.counts.unread})
        </button>
        {REASON_FILTER_OPTIONS.filter((o) => o.id !== "all").map((opt) => {
          const active = state.reasonFilter === opt.id;
          const meta = REASON_META[opt.id as NotificationReason];
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => state.setReasonFilter(active ? "all" : (opt.id as NotificationReason))}
              className={`h-8 px-3 rounded-full text-[12px] font-semibold border shrink-0 rv-pressable transition inline-flex items-center gap-1.5 ${
                active
                  ? `${meta.pillClass} border-transparent`
                  : "rv-glass-pill text-[var(--text-secondary)]"
              }`}
            >
              <Icon name={meta.icon} size={12} />
              {opt.label}
            </button>
          );
        })}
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
              className={`h-8 px-3 rounded-full text-[12px] font-semibold border shrink-0 rv-pressable transition ${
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
        <div className="flex-1 h-10 px-3.5 rounded-full rv-glass-pill flex items-center gap-2">
          <Icon name="search" size={16} className="text-[var(--text-tertiary)] shrink-0" />
          <input
            value={state.search}
            onChange={(e) => state.setSearch(e.target.value)}
            placeholder="Filter inbox…"
            className="flex-1 bg-transparent border-0 focus:outline-none text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]"
          />
          {state.search && (
            <button
              type="button"
              onClick={() => state.setSearch("")}
              aria-label="Clear"
              className="bg-transparent border-0 text-[var(--text-tertiary)] p-0"
            >
              <Icon name="close" size={13} />
            </button>
          )}
        </div>
        <button
          type="button"
          onClick={state.markAllRead}
          className="h-10 px-3.5 rounded-full rv-glass-pill text-[12px] font-bold text-[var(--text-primary)] shrink-0 rv-pressable"
        >
          Read All
        </button>
      </div>

      {state.hasActiveFilters && (
        <button
          type="button"
          onClick={state.resetAllFilters}
          className="mb-3 w-full h-8 rounded-full text-[12px] font-semibold text-[var(--accent)] border border-[var(--accent-border)] bg-[var(--accent-soft)] rv-pressable"
        >
          Clear all filters
        </button>
      )}

      {state.visibleItems.length === 0 ? (
        <div className="ios-card p-10 text-center">
          <div className="w-14 h-14 mx-auto rounded-full rv-glass-tile text-[var(--text-tertiary)] grid place-items-center mb-3 ring-1 ring-[var(--border-subtle)]">
            <Icon name="bell" size={24} />
          </div>
          <h3 className="ios-section-title text-[18px]">All caught up</h3>
          <p className="mt-1.5 ios-meta">No notifications in this view.</p>
          {state.hasActiveFilters && (
            <button
              type="button"
              onClick={state.resetAllFilters}
              className="mt-4 btn-ios-secondary !min-h-[36px] !text-[12px] mx-auto"
            >
              Clear filters
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-5">
          {state.groupedItems.map((group) => (
            <div key={group.label} className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="ios-eyebrow text-[10px]">{group.label}</span>
                <div className="flex-1 h-px bg-[var(--border-subtle)]" />
              </div>
              <div className="space-y-3">
                {group.items.map((item) => {
                  const meta = REASON_META[item.reason];
                  return (
                    <m.article
                      key={item.id}
                      layout
                      transition={RV_SPRING}
                      className={`ios-card p-0 ${
                        item.unread ? "ring-1 ring-[var(--accent-border)]" : ""
                      }`}
                    >
                      <div className="relative h-[90px] w-full overflow-hidden rounded-t-[inherit]">
                        <img
                          src={item.thumbnail}
                          alt={item.source}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                        <div className="absolute bottom-2 left-3 right-3 flex items-end justify-between gap-2">
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold backdrop-blur-sm ${meta.pillClass}`}
                          >
                            <Icon name={meta.icon} size={10} />
                            {item.reasonLabel}
                          </span>
                          <div className="flex items-center gap-1.5">
                            {item.metric && (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-black/50 text-white backdrop-blur-sm">
                                {item.metric}
                              </span>
                            )}
                            {item.hasVideo && (
                              <span className="w-6 h-6 rounded-full bg-black/60 grid place-items-center backdrop-blur-sm">
                                <Icon name="playTriangle" size={10} className="text-white" />
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="p-3.5">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <div className="flex items-center gap-1.5 min-w-0">
                            {item.unread && (
                              <span
                                className={`w-2 h-2 rounded-full shrink-0 shadow-[0_0_6px_currentColor] ${meta.dotClass}`}
                              />
                            )}
                            <span className="text-[11px] font-bold text-[var(--text-secondary)] truncate">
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
                          <strong
                            className={`block text-[14px] leading-snug ${
                              item.unread
                                ? "font-bold text-[var(--text-primary)]"
                                : "font-semibold text-[var(--text-primary)]"
                            }`}
                          >
                            {item.title}
                          </strong>
                          <p className="mt-1 ios-caption line-clamp-2">{item.summary}</p>
                        </button>

                        <div className="flex items-center justify-between gap-2 mt-3 pt-2.5 border-t border-[var(--border-subtle)]">
                          <span className="ios-caption text-[var(--text-tertiary)]">
                            {item.sourceMeta}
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
                              <Icon name={item.saved ? "bookmarkFilled" : "bookmark"} size={15} />
                            </button>
                            <div className="relative">
                              <button
                                type="button"
                                onClick={(e) => {
                                  const rect = e.currentTarget.getBoundingClientRect();
                                  const spaceBelow = window.innerHeight - rect.bottom;
                                  setMoreMenuPlacement(spaceBelow < 150 ? "top" : "bottom");
                                  setMoreMenuId((cur) => (cur === item.id ? null : item.id));
                                }}
                                aria-label="More options"
                                className={`w-8 h-8 rounded-full grid place-items-center transition rv-pressable ${
                                  moreMenuId === item.id
                                    ? "rv-accent-fill text-white"
                                    : "rv-glass-pill text-[var(--text-secondary)]"
                                }`}
                              >
                                <Icon name="moreVert" size={15} />
                              </button>
                              <AnimatePresence>
                                {moreMenuId === item.id && (
                                  <>
                                    <div
                                      className="fixed inset-0 z-20"
                                      onClick={() => setMoreMenuId(null)}
                                    />
                                    <m.div
                                      initial={{
                                        opacity: 0,
                                        scale: 0.95,
                                        y: moreMenuPlacement === "top" ? 4 : -4,
                                      }}
                                      animate={{ opacity: 1, scale: 1, y: 0 }}
                                      exit={{
                                        opacity: 0,
                                        scale: 0.95,
                                        y: moreMenuPlacement === "top" ? 4 : -4,
                                      }}
                                      transition={{ duration: 0.15, ease: RV_EASE }}
                                      className={`absolute right-0 z-30 w-44 ios-card p-1 shadow-xl border border-[var(--border-subtle)] ${
                                        moreMenuPlacement === "top"
                                          ? "bottom-full mb-1.5"
                                          : "top-full mt-1.5"
                                      }`}
                                    >
                                      {item.hasVideo && (
                                        <button
                                          type="button"
                                          onClick={() => {
                                            onVideo();
                                            setMoreMenuId(null);
                                          }}
                                          className="w-full h-8 px-2.5 rounded-[4px] flex items-center gap-2 text-[12px] font-semibold text-[var(--text-primary)] border-0 transition hover:bg-[var(--bg-glass-tile)] rv-pressable text-left"
                                        >
                                          <Icon
                                            name="play"
                                            size={14}
                                            className="text-[var(--accent)]"
                                          />
                                          <span>Watch film</span>
                                        </button>
                                      )}
                                      <button
                                        type="button"
                                        onClick={() => {
                                          state.toggleUnread(item.id);
                                          setMoreMenuId(null);
                                        }}
                                        className="w-full h-8 px-2.5 rounded-[4px] flex items-center gap-2 text-[12px] font-semibold text-[var(--text-primary)] border-0 transition hover:bg-[var(--bg-glass-tile)] rv-pressable text-left"
                                      >
                                        <Icon
                                          name="clock"
                                          size={14}
                                          className="text-[var(--text-secondary)]"
                                        />
                                        <span>{item.unread ? "Mark read" : "Mark unread"}</span>
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          state.toggleDone(item.id);
                                          setMoreMenuId(null);
                                        }}
                                        className="w-full h-8 px-2.5 rounded-[4px] flex items-center gap-2 text-[12px] font-semibold text-[var(--text-primary)] border-0 transition hover:bg-[var(--bg-glass-tile)] rv-pressable text-left"
                                      >
                                        <Icon
                                          name="check"
                                          size={14}
                                          className={
                                            item.done
                                              ? "text-[var(--emerald)]"
                                              : "text-[var(--text-secondary)]"
                                          }
                                        />
                                        <span>{item.done ? "Restore" : "Done"}</span>
                                      </button>
                                    </m.div>
                                  </>
                                )}
                              </AnimatePresence>
                            </div>
                          </div>
                        </div>
                      </div>
                    </m.article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
