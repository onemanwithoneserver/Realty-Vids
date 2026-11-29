import { AnimatePresence, m } from "framer-motion";
import { Icon, RV_EASE } from "../../components/common";
import {
  CHANNEL_OPTIONS,
  DIGEST_FREQUENCIES,
  SUBSCRIBED_SOURCES,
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

export function DesktopNotifications(props: NotificationsPageProps) {
  const { onVideo } = props;
  const state = useNotificationsInbox(props);
  const allSelected =
    state.visibleItems.length > 0 && state.visibleItems.every((i) => state.selectedIds.has(i.id));

  return (
    <section className="rv-page">
      <div className="ios-card p-6 lg:p-7 mb-6 flex flex-wrap items-end justify-between gap-6">
        <div>
          <span className="ios-eyebrow">Activity Stream</span>
          <h1 className="ios-large-title text-[40px] xl:text-[46px] mt-1.5">Notifications</h1>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            type="button"
            onClick={state.markAllRead}
            className="btn-ios-secondary !min-h-[42px]"
          >
            <Icon name="checkCircle" size={18} />
            <span>Mark All Read</span>
          </button>
          <button
            type="button"
            onClick={() => state.setCustomiseOpen((v) => !v)}
            className={
              state.customiseOpen
                ? "btn-ios-primary !min-h-[42px]"
                : "btn-ios-secondary !min-h-[42px]"
            }
          >
            <Icon name="tune" size={18} />
            <span>Customise</span>
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {state.customiseOpen && (
          <m.div
            initial={{ opacity: 0, y: -10, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.99 }}
            transition={{ duration: 0.22, ease: RV_EASE }}
            className="ios-card p-6 mb-6 space-y-5 border-[var(--accent-border)]"
          >
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[var(--border-subtle)] flex-wrap">
              <div>
                <span className="ios-eyebrow">Personalise Notifications</span>
                <h2 className="ios-section-title text-[20px] mt-0.5">
                  Channels, cadence & project subscriptions
                </h2>
              </div>
              <div className="ios-segmented">
                {DIGEST_FREQUENCIES.map((freq) => (
                  <button
                    key={freq}
                    type="button"
                    onClick={() => state.setDigest(freq)}
                    className={`h-8 px-3.5 rounded-full text-[12px] font-semibold border-0 transition ${
                      state.digest === freq
                        ? "rv-accent-fill text-white shadow-xs"
                        : "bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {freq}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {CHANNEL_OPTIONS.map((ch) => {
                const active = state.channels.has(ch.id);
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => state.toggleChannel(ch.id, ch.label)}
                    className="p-3.5 rounded-[8px] rv-glass-tile flex items-center justify-between gap-3 text-left rv-pressable"
                  >
                    <div>
                      <strong className="block text-[13px] font-bold text-[var(--text-primary)]">
                        {ch.label}
                      </strong>
                      <small className="ios-caption">{ch.detail}</small>
                    </div>
                    <span
                      className={`w-11 h-6 p-0.5 rounded-full flex items-center transition shrink-0 ${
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

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-2">
              <div className="lg:col-span-6 space-y-2">
                <span className="block ios-label">Add Custom Inbox Filter</span>
                <div className="flex items-center gap-2">
                  <input
                    value={state.newFilterName}
                    onChange={(e) => state.setNewFilterName(e.target.value)}
                    placeholder="e.g. Bandra Villa Launches"
                    className="flex-1 h-10 px-3.5 rounded-[8px] rv-glass-tile text-[13px] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)]"
                  />
                  <select
                    value={state.newFilterReason}
                    onChange={(e) =>
                      state.setNewFilterReason(e.target.value as NotificationReason | "all")
                    }
                    className="h-10 px-3 rounded-[8px] rv-glass-tile text-[13px] font-semibold text-[var(--text-primary)]"
                  >
                    <option value="all">All types</option>
                    <option value="opportunity">Deals</option>
                    <option value="project">Projects</option>
                    <option value="property">Resale</option>
                    <option value="insight">Insights</option>
                  </select>
                  <button
                    type="button"
                    onClick={state.addCustomFilter}
                    className="btn-ios-primary !min-h-[40px] !px-4 !text-[13px] shrink-0"
                  >
                    <Icon name="plus" size={17} />
                    <span>Add</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-2">
                <span className="block ios-label">Watched Projects & Creators</span>
                <div className="flex flex-wrap gap-2">
                  {SUBSCRIBED_SOURCES.map((src) => {
                    const muted = state.mutedSources.has(src);
                    return (
                      <button
                        key={src}
                        type="button"
                        onClick={() => state.toggleMuteSource(src)}
                        className={`h-8 px-3 rounded-full text-[12px] font-semibold border transition rv-pressable ${
                          muted
                            ? "rv-glass-tile text-[var(--text-tertiary)] line-through"
                            : "bg-[var(--save-soft)] border-[var(--save-border)] text-[var(--save)]"
                        }`}
                      >
                        {src}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-3 space-y-4">
          <div className="ios-card p-2.5 space-y-1">
            {(
              [
                { id: "inbox", label: "Inbox", icon: "bell", count: state.counts.inbox },
                { id: "saved", label: "Saved", icon: "bookmarkFilled", count: state.counts.saved },
                { id: "done", label: "Done", icon: "checkCircle", count: state.counts.done },
              ] as const
            ).map((item) => {
              const active = state.box === item.id && !state.activeFilterId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    state.setBox(item.id);
                    state.setActiveFilterId(null);
                  }}
                  className={`w-full h-11 px-3 rounded-[8px] flex items-center gap-3 text-left border-0 transition rv-pressable ${
                    active
                      ? item.id === "saved"
                        ? "rv-save-fill text-white font-bold"
                        : item.id === "done"
                          ? "rv-emerald-fill text-white font-bold"
                          : "rv-accent-fill text-white font-bold"
                      : "bg-transparent text-[var(--text-secondary)] font-semibold hover:bg-[var(--bg-glass-tile)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <Icon name={item.icon} size={19} />
                  <span className="flex-1 text-[14px]">{item.label}</span>
                  <span
                    className={`min-w-[24px] h-5 px-1.5 rounded-full text-[11px] font-bold grid place-items-center tabular ${
                      active
                        ? "bg-white/25 text-white"
                        : "rv-glass-tile text-[var(--text-secondary)]"
                    }`}
                  >
                    {item.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="ios-card p-3 space-y-1.5">
            <div className="flex items-center justify-between px-1.5 mb-1">
              <span className="ios-label">Filters</span>
              <button
                type="button"
                onClick={() => state.setCustomiseOpen(true)}
                className="text-[11px] font-bold text-[var(--accent)] bg-transparent border-0"
              >
                + Customise
              </button>
            </div>
            {state.customFilters.map((filter) => {
              const active = state.activeFilterId === filter.id;
              return (
                <div
                  key={filter.id}
                  className={`rounded-[8px] flex items-center gap-1 pr-1.5 transition ${
                    active ? "bg-[var(--accent-soft)]" : "hover:bg-[var(--bg-glass-tile)]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      state.setBox("inbox");
                      state.setActiveFilterId(active ? null : filter.id);
                    }}
                    className={`flex-1 h-9 px-2.5 text-left text-[13px] font-semibold bg-transparent border-0 truncate ${
                      active ? "text-[var(--accent)] font-bold" : "text-[var(--text-secondary)]"
                    }`}
                  >
                    {filter.label}
                  </button>
                  <button
                    type="button"
                    onClick={() => state.removeCustomFilter(filter.id)}
                    aria-label={`Remove ${filter.label}`}
                    className="w-6 h-6 rounded-full bg-transparent text-[var(--text-tertiary)] hover:text-[var(--accent)] grid place-items-center border-0"
                  >
                    <Icon name="close" size={14} />
                  </button>
                </div>
              );
            })}
          </div>

          <div className="ios-card p-3 space-y-1">
            <span className="ios-label px-1.5 block mb-1.5">Projects & Creators</span>
            <button
              type="button"
              onClick={() => state.setSourceFilter("All")}
              className={`w-full h-9 px-2.5 rounded-[8px] flex items-center justify-between text-[13px] border-0 transition ${
                state.sourceFilter === "All"
                  ? "rv-glass-tile font-bold text-[var(--text-primary)]"
                  : "bg-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-glass-tile)]"
              }`}
            >
              <span>All sources</span>
              <span className="ios-caption tabular">{state.counts.inbox}</span>
            </button>
            {state.sources.map(([src, count]) => {
              const active = state.sourceFilter === src;
              return (
                <button
                  key={src}
                  type="button"
                  onClick={() => state.setSourceFilter(active ? "All" : src)}
                  className={`w-full h-9 px-2.5 rounded-[8px] flex items-center justify-between gap-2 text-left text-[12px] border-0 transition ${
                    active
                      ? "bg-[var(--accent-soft)] font-bold text-[var(--accent)]"
                      : "bg-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-glass-tile)]"
                  }`}
                >
                  <span className="truncate">{src}</span>
                  <span className="ios-caption tabular shrink-0">{count}</span>
                </button>
              );
            })}
          </div>
        </aside>

        <div className="lg:col-span-9 ios-card overflow-hidden">
          <div className="p-4 border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3 ios-glass">
            <div className="flex items-center gap-3">
              <label className="inline-flex items-center gap-2 text-[13px] font-semibold text-[var(--text-primary)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={state.toggleSelectAll}
                  className="accent-[var(--accent)] w-4 h-4 rounded-[2px]"
                />
                <span>
                  {state.selectedIds.size > 0 ? `${state.selectedIds.size} selected` : "Select all"}
                </span>
              </label>

              {state.selectedIds.size > 0 ? (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => state.applyBulk("read")}
                    className="h-8 px-3 rounded-full rv-glass-pill text-[12px] font-semibold text-[var(--text-primary)]"
                  >
                    Mark Read
                  </button>
                  <button
                    type="button"
                    onClick={() => state.applyBulk("save")}
                    className="h-8 px-3 rounded-full rv-save-fill text-white text-[12px] font-semibold border-0"
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => state.applyBulk("done")}
                    className="h-8 px-3 rounded-full bg-[var(--emerald-soft)] text-[var(--emerald)] text-[12px] font-bold border border-[var(--emerald)]/30"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <div className="inline-flex items-center p-0.5 rounded-full rv-glass-pill">
                  <button
                    type="button"
                    onClick={() => state.setOnlyUnread(false)}
                    className={`h-7 px-3 rounded-full text-[12px] font-semibold border-0 transition ${
                      !state.onlyUnread
                        ? "bg-[var(--bg-glass-heavy)] text-[var(--text-primary)] shadow-xs"
                        : "bg-transparent text-[var(--text-secondary)]"
                    }`}
                  >
                    All
                  </button>
                  <button
                    type="button"
                    onClick={() => state.setOnlyUnread(true)}
                    className={`h-7 px-3 rounded-full text-[12px] font-semibold border-0 transition tabular ${
                      state.onlyUnread
                        ? "bg-[var(--bg-glass-heavy)] text-[var(--text-primary)] shadow-xs"
                        : "bg-transparent text-[var(--text-secondary)]"
                    }`}
                  >
                    Unread ({state.counts.unread})
                  </button>
                </div>
              )}
            </div>

            <div className="h-9 w-full sm:w-64 px-3 rounded-full rv-glass-pill flex items-center gap-2">
              <Icon name="search" size={16} className="text-[var(--text-tertiary)] shrink-0" />
              <input
                value={state.search}
                onChange={(e) => state.setSearch(e.target.value)}
                placeholder="Filter notifications…"
                className="flex-1 bg-transparent border-0 focus:outline-none text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]"
              />
              {state.search && (
                <button
                  type="button"
                  onClick={() => state.setSearch("")}
                  aria-label="Clear filter"
                  className="bg-transparent border-0 text-[var(--text-tertiary)] p-0"
                >
                  <Icon name="close" size={14} />
                </button>
              )}
            </div>
          </div>

          {state.visibleItems.length === 0 ? (
            <div className="py-16 px-6 text-center max-w-sm mx-auto">
              <div className="w-14 h-14 mx-auto rounded-[8px] rv-glass-tile text-[var(--text-tertiary)] grid place-items-center mb-3">
                <Icon name="bell" size={26} />
              </div>
              <h3 className="ios-section-title text-[20px]">All caught up</h3>
              <p className="mt-1.5 ios-meta">
                No notifications match this view. Adjust filters or check Done items.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[var(--border-subtle)] rv-stagger">
              {state.visibleItems.map((item) => {
                const checked = state.selectedIds.has(item.id);
                return (
                  <div
                    key={item.id}
                    className={`group p-4 flex items-start gap-3.5 transition hover:bg-[var(--bg-glass-tile)] ${
                      item.unread ? "bg-[var(--accent-soft)]/25" : ""
                    }`}
                  >
                    <div className="flex items-center gap-2.5 pt-1 shrink-0">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => state.toggleSelect(item.id)}
                        aria-label={`Select ${item.title}`}
                        className="accent-[var(--accent)] w-4 h-4 rounded-[2px]"
                      />
                      <span
                        className={`w-2 h-2 rounded-full ${
                          item.unread
                            ? "bg-[var(--accent)] shadow-[0_0_8px_var(--accent)]"
                            : "bg-transparent"
                        }`}
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => state.openNotificationTarget(item)}
                      className="flex-1 min-w-0 text-left bg-transparent border-0 p-0"
                    >
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[12px] font-bold text-[var(--text-secondary)]">
                          {item.source}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${reasonTone(
                            item.reason,
                          )}`}
                        >
                          {item.reasonLabel}
                        </span>
                        <span className="ios-caption tabular ml-auto">{item.time}</span>
                      </div>
                      <strong
                        className={`block mt-1 text-[15px] leading-snug group-hover:text-[var(--accent)] transition-colors ${
                          item.unread
                            ? "font-bold text-[var(--text-primary)]"
                            : "font-semibold text-[var(--text-primary)]"
                        }`}
                      >
                        {item.title}
                      </strong>
                      <p className="mt-0.5 ios-meta truncate">{item.summary}</p>
                    </button>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {item.reason === "project" || item.reason === "insight" ? (
                        <button
                          type="button"
                          onClick={onVideo}
                          aria-label="Watch film"
                          title="Watch film"
                          className="w-9 h-9 rounded-full rv-glass-pill text-[var(--text-secondary)] hover:text-[var(--accent)] grid place-items-center transition rv-pressable"
                        >
                          <Icon name="play" size={18} />
                        </button>
                      ) : null}
                      <button
                        type="button"
                        onClick={() => state.toggleSave(item.id)}
                        aria-label={item.saved ? "Remove saved notification" : "Save notification"}
                        title={item.saved ? "Saved" : "Save"}
                        className={`rv-save-pill w-9 h-9 rounded-full grid place-items-center rv-pressable ${
                          item.saved ? "is-saved" : ""
                        }`}
                      >
                        <Icon name={item.saved ? "bookmarkFilled" : "bookmark"} size={18} />
                      </button>
                      <button
                        type="button"
                        onClick={() => state.toggleUnread(item.id)}
                        aria-label={item.unread ? "Mark read" : "Mark unread"}
                        title={item.unread ? "Mark read" : "Mark unread"}
                        className="w-9 h-9 rounded-full rv-glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)] grid place-items-center transition rv-pressable"
                      >
                        <Icon name="clock" size={17} />
                      </button>
                      <button
                        type="button"
                        onClick={() => state.toggleDone(item.id)}
                        aria-label={item.done ? "Move back to inbox" : "Mark done"}
                        title={item.done ? "Restore to inbox" : "Done"}
                        className={`w-9 h-9 rounded-full grid place-items-center transition rv-pressable ${
                          item.done
                            ? "rv-emerald-fill border-transparent text-white"
                            : "rv-glass-pill text-[var(--text-secondary)] hover:bg-[var(--emerald-soft)] hover:text-[var(--emerald)]"
                        }`}
                      >
                        <Icon name="check" size={18} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
