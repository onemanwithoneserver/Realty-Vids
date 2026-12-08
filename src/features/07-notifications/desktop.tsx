import { AnimatePresence, m } from "framer-motion";
import { useEffect, useState } from "react";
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

export function DesktopNotifications(props: NotificationsPageProps) {
  const { onVideo } = props;
  const state = useNotificationsInbox(props);
  const allSelected =
    state.visibleItems.length > 0 && state.visibleItems.every((i) => state.selectedIds.has(i.id));

  const [typeOpen, setTypeOpen] = useState(false);
  const [sourceOpen, setSourceOpen] = useState(false);
  const [filterDialogOpen, setFilterDialogOpen] = useState(false);
  const [newReasonOpen, setNewReasonOpen] = useState(false);
  const [moreMenuId, setMoreMenuId] = useState<string | null>(null);
  const [moreMenuPlacement, setMoreMenuPlacement] = useState<"top" | "bottom">("bottom");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (moreMenuId) setMoreMenuId(null);
      else if (newReasonOpen) setNewReasonOpen(false);
      else if (typeOpen) setTypeOpen(false);
      else if (sourceOpen) setSourceOpen(false);
      else if (filterDialogOpen) setFilterDialogOpen(false);
      else if (state.customiseOpen) state.setCustomiseOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [filterDialogOpen, moreMenuId, newReasonOpen, sourceOpen, state, typeOpen]);

  const activeTypeLabel =
    state.reasonFilter === "all"
      ? "All Types"
      : (REASON_META[state.reasonFilter]?.label ?? "All Types");

  const activeSourceLabel = state.sourceFilter === "All" ? "All Sources" : state.sourceFilter;

  return (
    <section className="rv-page">
      <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
        <div className="flex items-center gap-3">
          <h1 className="ios-large-title text-[30px] xl:text-[34px] leading-tight">
            Notifications
          </h1>
          {state.counts.unread > 0 && (
            <span className="px-2.5 py-0.5 rounded-full bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent)] text-[11.5px] font-bold tabular">
              {state.counts.unread} unread
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setTypeOpen((v) => !v);
                setSourceOpen(false);
              }}
              aria-expanded={typeOpen}
              className={`h-9 px-3.5 rounded-[4px] flex items-center gap-2 text-[12.5px] font-semibold border transition rv-pressable cursor-pointer ${
                state.reasonFilter !== "all"
                  ? "rv-accent-fill text-white border-transparent"
                  : "rv-glass-pill text-[var(--text-primary)]"
              }`}
            >
              <Icon name="filter" size={14} />
              <span>{activeTypeLabel}</span>
              <Icon
                name="expand"
                size={13}
                className={`transition-transform ${typeOpen ? "rotate-180" : ""} ${
                  state.reasonFilter !== "all" ? "text-white/80" : "text-[var(--text-tertiary)]"
                }`}
              />
            </button>
            <AnimatePresence>
              {typeOpen && (
                <m.div
                  initial={{ opacity: 0, y: -6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.98 }}
                  transition={{ duration: 0.15, ease: RV_EASE }}
                  className="absolute top-full mt-1.5 right-0 z-30 w-48 ios-card p-1.5 shadow-lg"
                >
                  {REASON_FILTER_OPTIONS.map((opt) => {
                    const checked = state.reasonFilter === opt.id;
                    const meta =
                      opt.id !== "all" ? REASON_META[opt.id as NotificationReason] : null;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          state.setReasonFilter(opt.id);
                          setTypeOpen(false);
                        }}
                        className="w-full h-9 px-2.5 rounded-[4px] flex items-center gap-2.5 text-[13px] font-semibold border-0 transition hover:bg-[var(--bg-glass-tile)] rv-pressable"
                      >
                        <span
                          className={`w-4 h-4 rounded-[4px] border-2 grid place-items-center shrink-0 transition ${
                            checked
                              ? "rv-accent-fill border-transparent"
                              : "border-[var(--border-strong)] bg-transparent"
                          }`}
                        >
                          {checked && <Icon name="check" size={10} className="text-white" />}
                        </span>
                        {meta && (
                          <Icon
                            name={meta.icon}
                            size={14}
                            className="text-[var(--text-secondary)]"
                          />
                        )}
                        <span className="text-[var(--text-primary)]">{opt.label}</span>
                      </button>
                    );
                  })}
                </m.div>
              )}
            </AnimatePresence>
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setSourceOpen((v) => !v);
                setTypeOpen(false);
              }}
              aria-expanded={sourceOpen}
              className={`h-9 px-3.5 rounded-[4px] flex items-center gap-2 text-[12.5px] font-semibold border transition rv-pressable cursor-pointer ${
                state.sourceFilter !== "All"
                  ? "rv-accent-fill text-white border-transparent"
                  : "rv-glass-pill text-[var(--text-primary)]"
              }`}
            >
              <Icon name="apartment" size={14} />
              <span className="max-w-[130px] truncate">{activeSourceLabel}</span>
              <Icon
                name="expand"
                size={13}
                className={`transition-transform ${sourceOpen ? "rotate-180" : ""} ${
                  state.sourceFilter !== "All" ? "text-white/80" : "text-[var(--text-tertiary)]"
                }`}
              />
            </button>
            <AnimatePresence>
              {sourceOpen && (
                <m.div
                  initial={{ opacity: 0, y: -6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.98 }}
                  transition={{ duration: 0.15, ease: RV_EASE }}
                  className="absolute top-full mt-1.5 right-0 z-30 w-64 ios-card p-1.5 shadow-lg"
                >
                  <button
                    type="button"
                    onClick={() => {
                      state.setSourceFilter("All");
                      setSourceOpen(false);
                    }}
                    className="w-full h-9 px-2.5 rounded-[4px] flex items-center gap-2.5 text-[13px] font-semibold border-0 transition hover:bg-[var(--bg-glass-tile)] rv-pressable"
                  >
                    <span
                      className={`w-4 h-4 rounded-[4px] border-2 grid place-items-center shrink-0 transition ${
                        state.sourceFilter === "All"
                          ? "rv-accent-fill border-transparent"
                          : "border-[var(--border-strong)] bg-transparent"
                      }`}
                    >
                      {state.sourceFilter === "All" && (
                        <Icon name="check" size={10} className="text-white" />
                      )}
                    </span>
                    <span className="text-[var(--text-primary)]">All Sources</span>
                    <span className="ml-auto ios-caption tabular">{state.counts.inbox}</span>
                  </button>
                  {state.sources.map(([src, count]) => {
                    const checked = state.sourceFilter === src;
                    const muted = state.mutedSources.has(src);
                    return (
                      <button
                        key={src}
                        type="button"
                        onClick={() => {
                          state.setSourceFilter(checked ? "All" : src);
                          setSourceOpen(false);
                        }}
                        className={`w-full h-9 px-2.5 rounded-[4px] flex items-center gap-2.5 text-[12px] font-semibold border-0 transition hover:bg-[var(--bg-glass-tile)] rv-pressable ${muted ? "opacity-40" : ""}`}
                      >
                        <span
                          className={`w-4 h-4 rounded-[4px] border-2 grid place-items-center shrink-0 transition ${
                            checked
                              ? "rv-accent-fill border-transparent"
                              : "border-[var(--border-strong)] bg-transparent"
                          }`}
                        >
                          {checked && <Icon name="check" size={10} className="text-white" />}
                        </span>
                        <span className="truncate flex-1 text-left text-[var(--text-primary)]">
                          {src}
                        </span>
                        <span className="ml-auto ios-caption tabular shrink-0">{count}</span>
                      </button>
                    );
                  })}
                </m.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={() => setFilterDialogOpen(true)}
            className={`h-9 px-3.5 rounded-[4px] flex items-center gap-2 text-[12.5px] font-semibold border transition rv-pressable cursor-pointer ${
              state.activeFilterId
                ? "rv-accent-fill text-white border-transparent"
                : "rv-glass-pill text-[var(--text-primary)]"
            }`}
          >
            <Icon name="list" size={14} />
            <span>
              {state.activeFilterId
                ? (state.customFilters.find((f) => f.id === state.activeFilterId)?.label ??
                  "Custom Filters")
                : "Custom Filters"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => state.setCustomiseOpen(true)}
            className={`h-9 px-3.5 rounded-[4px] flex items-center gap-2 text-[12.5px] font-semibold border transition rv-pressable cursor-pointer ${
              state.customiseOpen
                ? "rv-accent-fill text-white border-transparent"
                : "rv-glass-pill text-[var(--text-primary)]"
            }`}
          >
            <Icon name="settings" size={14} />
            <span>Settings</span>
          </button>

          {state.hasActiveFilters && (
            <button
              type="button"
              onClick={state.resetAllFilters}
              className="h-9 px-3 rounded-[4px] text-[12px] font-semibold text-[var(--accent)] border border-[var(--accent-border)] bg-[var(--accent-soft)] rv-pressable cursor-pointer"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {(typeOpen || sourceOpen) && (
        <div
          className="fixed inset-0 z-20"
          onClick={() => {
            setTypeOpen(false);
            setSourceOpen(false);
          }}
        />
      )}

      <AnimatePresence>
        {state.customiseOpen && (
          <>
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px]"
              onClick={() => state.setCustomiseOpen(false)}
            />
            <m.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.2, ease: RV_EASE }}
              className="fixed inset-0 z-50 flex items-center justify-center p-6 pointer-events-none"
            >
              <div
                className="w-full max-w-xl ios-card p-0 overflow-hidden pointer-events-auto shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between p-5 border-b border-[var(--border-subtle)]">
                  <div>
                    <h2 className="ios-section-title text-[17px]">Notification Settings</h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => state.setCustomiseOpen(false)}
                    aria-label="Close"
                    className="w-8 h-8 rounded-full rv-glass-tile grid place-items-center border-0 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition cursor-pointer rv-pressable"
                  >
                    <Icon name="close" size={15} />
                  </button>
                </div>

                <div className="p-5 space-y-5 max-h-[75vh] overflow-y-auto no-scrollbar">
                  <div className="flex items-center justify-between gap-4 flex-wrap">
                    <div>
                      <span className="block ios-label">Digest Frequency</span>
                      <small className="ios-caption">Cadence of summary digests</small>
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

                  <div className="space-y-2.5">
                    <span className="block ios-label">Alert Channels</span>
                    <div className="grid grid-cols-1 gap-2.5">
                      {CHANNEL_OPTIONS.map((ch) => {
                        const active = state.channels.has(ch.id);
                        return (
                          <button
                            key={ch.id}
                            type="button"
                            onClick={() => state.toggleChannel(ch.id, ch.label)}
                            className="p-3 rounded-[4px] rv-glass-tile flex items-center gap-3.5 text-left rv-pressable border border-transparent transition hover:border-[var(--border-subtle)]"
                          >
                            <span
                              className={`w-9 h-9 rounded-[4px] grid place-items-center shrink-0 ${
                                active
                                  ? "rv-accent-fill text-white"
                                  : "bg-[var(--bg-glass-heavy)] text-[var(--text-tertiary)]"
                              }`}
                            >
                              <Icon name={ch.icon} size={18} />
                            </span>
                            <div className="flex-1 min-w-0">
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

                  {state.mutedSources.size > 0 && (
                    <div className="space-y-2.5 pt-2 border-t border-[var(--border-subtle)]">
                      <div className="flex items-center justify-between gap-2">
                        <span className="block ios-label">
                          Muted Sources ({state.mutedSources.size})
                        </span>
                        <button
                          type="button"
                          onClick={state.clearMutedSources}
                          className="text-[12px] font-semibold text-[var(--accent)] hover:underline bg-transparent border-0 p-0 cursor-pointer"
                        >
                          Unmute all
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {Array.from(state.mutedSources).map((src) => (
                          <button
                            key={src}
                            type="button"
                            onClick={() => state.toggleMuteSource(src)}
                            className="h-7 px-2.5 rounded-full rv-glass-tile border border-[var(--border-subtle)] text-[11.5px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer rv-pressable"
                          >
                            <span>{src}</span>
                            <Icon name="close" size={11} />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </m.div>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {filterDialogOpen && (
          <>
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px]"
              onClick={() => setFilterDialogOpen(false)}
            />
            <m.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.2, ease: RV_EASE }}
              className="fixed inset-0 z-50 flex items-center justify-center p-6 pointer-events-none"
            >
              <div
                className="w-full max-w-md ios-card p-0 overflow-hidden pointer-events-auto shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between p-5 border-b border-[var(--border-subtle)]">
                  <div>
                    <h2 className="ios-section-title text-[17px] mt-0.5">Custom Filters</h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFilterDialogOpen(false)}
                    aria-label="Close"
                    className="w-8 h-8 rounded-full rv-glass-tile grid place-items-center border-0 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition cursor-pointer rv-pressable"
                  >
                    <Icon name="close" size={15} />
                  </button>
                </div>

                <div className="p-4 space-y-1 max-h-64 overflow-y-auto no-scrollbar">
                  {state.customFilters.length === 0 ? (
                    <p className="ios-caption text-center py-6">No custom filters yet.</p>
                  ) : (
                    state.customFilters.map((filter) => {
                      const active = state.activeFilterId === filter.id;
                      return (
                        <div
                          key={filter.id}
                          className={`rounded-[4px] flex items-center gap-1 pr-1.5 transition ${
                            active ? "bg-[var(--accent-soft)]" : "hover:bg-[var(--bg-glass-tile)]"
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              state.setBox("inbox");
                              state.setActiveFilterId(active ? null : filter.id);
                              setFilterDialogOpen(false);
                            }}
                            className={`flex-1 h-10 px-3 text-left text-[13px] font-semibold bg-transparent border-0 truncate ${
                              active
                                ? "text-[var(--accent)] font-bold"
                                : "text-[var(--text-secondary)]"
                            }`}
                          >
                            {filter.label}
                          </button>
                          <button
                            type="button"
                            onClick={() => state.removeCustomFilter(filter.id)}
                            aria-label={`Remove ${filter.label}`}
                            className="w-7 h-7 rounded-full bg-transparent text-[var(--text-tertiary)] hover:text-[var(--accent)] grid place-items-center border-0 shrink-0"
                          >
                            <Icon name="close" size={13} />
                          </button>
                        </div>
                      );
                    })
                  )}
                </div>

                <div className="p-4 border-t border-[var(--border-subtle)] space-y-2.5">
                  <span className="block ios-label">New Custom Filter</span>
                  <div className="flex items-center gap-2">
                    <input
                      value={state.newFilterName}
                      onChange={(e) => state.setNewFilterName(e.target.value)}
                      placeholder="e.g. Bandra Villa Launches"
                      className="flex-1 h-10 px-3.5 rounded-[4px] rv-glass-tile text-[13px] text-[var(--text-primary)] focus:outline-none"
                    />
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setNewReasonOpen((v) => !v)}
                        className="h-10 px-3 rounded-[4px] rv-glass-tile text-[12.5px] font-semibold text-[var(--text-primary)] flex items-center gap-2 border border-transparent hover:border-[var(--border-subtle)] transition rv-pressable shrink-0"
                      >
                        {state.newFilterReason !== "all" && REASON_META[state.newFilterReason] && (
                          <Icon
                            name={REASON_META[state.newFilterReason].icon}
                            size={14}
                            className="text-[var(--text-secondary)]"
                          />
                        )}
                        <span>
                          {state.newFilterReason === "all"
                            ? "All types"
                            : (REASON_META[state.newFilterReason]?.label ?? "All types")}
                        </span>
                        <Icon
                          name="expand"
                          size={13}
                          className={`text-[var(--text-tertiary)] transition-transform ${
                            newReasonOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <AnimatePresence>
                        {newReasonOpen && (
                          <>
                            <div
                              className="fixed inset-0 z-20"
                              onClick={() => setNewReasonOpen(false)}
                            />
                            <m.div
                              initial={{ opacity: 0, y: 4, scale: 0.98 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: 4, scale: 0.98 }}
                              transition={{ duration: 0.15, ease: RV_EASE }}
                              className="absolute bottom-full mb-1.5 right-0 z-30 w-44 ios-card p-1 shadow-xl border border-[var(--border-subtle)]"
                            >
                              {REASON_FILTER_OPTIONS.map((opt) => {
                                const checked = state.newFilterReason === opt.id;
                                const meta =
                                  opt.id !== "all"
                                    ? REASON_META[opt.id as NotificationReason]
                                    : null;
                                return (
                                  <button
                                    key={opt.id}
                                    type="button"
                                    onClick={() => {
                                      state.setNewFilterReason(opt.id);
                                      setNewReasonOpen(false);
                                    }}
                                    className="w-full h-8 px-2.5 rounded-[4px] flex items-center gap-2 text-[12px] font-semibold border-0 transition hover:bg-[var(--bg-glass-tile)] rv-pressable text-left"
                                  >
                                    <span
                                      className={`w-3.5 h-3.5 rounded-[4px] border grid place-items-center shrink-0 transition ${
                                        checked
                                          ? "rv-accent-fill border-transparent"
                                          : "border-[var(--border-strong)] bg-transparent"
                                      }`}
                                    >
                                      {checked && (
                                        <Icon name="check" size={9} className="text-white" />
                                      )}
                                    </span>
                                    {meta && (
                                      <Icon
                                        name={meta.icon}
                                        size={13}
                                        className="text-[var(--text-secondary)]"
                                      />
                                    )}
                                    <span className="text-[var(--text-primary)]">{opt.label}</span>
                                  </button>
                                );
                              })}
                            </m.div>
                          </>
                        )}
                      </AnimatePresence>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        state.addCustomFilter();
                      }}
                      className="btn-ios-primary !min-h-[40px] !px-4 !text-[13px] shrink-0"
                    >
                      <Icon name="plus" size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </m.div>
          </>
        )}
      </AnimatePresence>

      <div className="ios-card">
        <div className="sticky top-0 z-10 p-3.5 flex flex-wrap items-center justify-between gap-3 rv-liquid-bar rounded-t-[inherit]">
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
                  className="h-8 px-3 rounded-full rv-glass-pill text-[12px] font-semibold text-[var(--text-primary)] cursor-pointer rv-pressable"
                >
                  Mark Read
                </button>
                <button
                  type="button"
                  onClick={() => state.applyBulk("save")}
                  className="h-8 px-3 rounded-full rv-save-fill text-white text-[12px] font-semibold border-0 cursor-pointer rv-pressable"
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => state.applyBulk("done")}
                  className="h-8 px-3 rounded-full bg-[var(--emerald-soft)] text-[var(--emerald)] text-[12px] font-bold border border-[var(--emerald)]/30 cursor-pointer rv-pressable"
                >
                  Done
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => state.setOnlyUnread((v) => !v)}
                  aria-pressed={state.onlyUnread}
                  className={`h-8 px-3 rounded-full text-[12px] font-semibold border transition cursor-pointer rv-pressable inline-flex items-center gap-1.5 ${
                    state.onlyUnread
                      ? "bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)] font-bold"
                      : "rv-glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      state.onlyUnread ? "bg-[var(--accent)]" : "bg-[var(--text-tertiary)]"
                    }`}
                  />
                  <span>Unread</span>
                  {state.counts.unread > 0 && (
                    <span className="tabular opacity-80">{state.counts.unread}</span>
                  )}
                </button>
                {state.counts.unread > 0 && (
                  <button
                    type="button"
                    onClick={state.markAllRead}
                    className="h-8 px-3 rounded-full rv-glass-pill text-[12px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer rv-pressable transition"
                  >
                    Mark all read
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <div className="flex items-center gap-1 p-0.5 rounded-[4px] rv-glass-tile">
              {(
                [
                  { id: "inbox", label: "Inbox", icon: "bell", count: state.counts.inbox },
                  {
                    id: "saved",
                    label: "Saved",
                    icon: "bookmarkFilled",
                    count: state.counts.saved,
                  },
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
                    className={`relative isolate h-7 px-2.5 rounded-[4px] flex items-center gap-1.5 text-[12px] font-semibold border-0 transition rv-pressable cursor-pointer ${
                      active
                        ? "text-white"
                        : "bg-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-glass-heavy)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {active && (
                      <m.span
                        layoutId="notif-desktop-box"
                        transition={RV_SPRING}
                        className={`absolute inset-0 z-0 rounded-[4px] shadow-xs ${
                          item.id === "saved"
                            ? "rv-save-fill"
                            : item.id === "done"
                              ? "rv-emerald-fill"
                              : "rv-accent-fill"
                        }`}
                      />
                    )}
                    <Icon name={item.icon} size={13} className="relative z-10" />
                    <span className="relative z-10">{item.label}</span>
                    <span
                      className={`relative z-10 min-w-[16px] h-4 px-1 rounded-full text-[10px] font-bold grid place-items-center tabular ${
                        active
                          ? "bg-white/30 text-white"
                          : "rv-glass-tile text-[var(--text-secondary)]"
                      }`}
                    >
                      {item.count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="h-8 w-52 px-3 rounded-full rv-glass-pill flex items-center gap-2">
              <Icon name="search" size={14} className="text-[var(--text-tertiary)] shrink-0" />
              <input
                value={state.search}
                onChange={(e) => state.setSearch(e.target.value)}
                placeholder="Filter notifications…"
                className="flex-1 bg-transparent border-0 focus:outline-none text-[12.5px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]"
              />
              {state.search && (
                <button
                  type="button"
                  onClick={() => state.setSearch("")}
                  aria-label="Clear filter"
                  className="bg-transparent border-0 text-[var(--text-tertiary)] p-0"
                >
                  <Icon name="close" size={13} />
                </button>
              )}
            </div>
          </div>
        </div>

        {state.visibleItems.length === 0 ? (
          <div className="py-20 px-6 text-center max-w-xs mx-auto">
            <div className="w-16 h-16 mx-auto rounded-full rv-glass-tile text-[var(--text-tertiary)] grid place-items-center mb-4 ring-1 ring-[var(--border-subtle)]">
              <Icon name="bell" size={28} />
            </div>
            <h3 className="ios-section-title text-[20px]">All caught up</h3>
            <p className="mt-2 ios-meta">
              No notifications match this view. Adjust filters or check Done.
            </p>
            {state.hasActiveFilters && (
              <button
                type="button"
                onClick={state.resetAllFilters}
                className="mt-4 btn-ios-secondary !min-h-[38px] !text-[13px] mx-auto"
              >
                Clear filters
              </button>
            )}
          </div>
        ) : (
          <div className="divide-y divide-[var(--border-subtle)]">
            {state.groupedItems.map((group, groupIndex) => (
              <div
                key={group.label}
                className={
                  groupIndex === state.groupedItems.length - 1 ? "rounded-b-[inherit]" : ""
                }
              >
                <div className="px-5 py-2 bg-[var(--bg-glass-tile)]/60 border-b border-[var(--border-subtle)]">
                  <span className="ios-eyebrow text-[10px]">{group.label}</span>
                </div>
                <div className="divide-y divide-[var(--border-subtle)]">
                  {group.items.map((item, itemIndex) => {
                    const checked = state.selectedIds.has(item.id);
                    const meta = REASON_META[item.reason];
                    const isLast =
                      groupIndex === state.groupedItems.length - 1 &&
                      itemIndex === group.items.length - 1;
                    return (
                      <m.div
                        key={item.id}
                        layout
                        transition={RV_SPRING}
                        className={`group flex items-center gap-3.5 px-4 py-3 transition hover:bg-[var(--bg-glass-tile)] ${
                          isLast ? "rounded-b-[inherit]" : ""
                        } ${
                          item.unread
                            ? "bg-[var(--accent-soft)]/18 border-l-2 border-l-[var(--accent)]"
                            : "border-l-2 border-l-transparent"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => state.toggleSelect(item.id)}
                          aria-label={`Select ${item.title}`}
                          className="accent-[var(--accent)] w-4 h-4 rounded-[2px] shrink-0 cursor-pointer"
                        />

                        <button
                          type="button"
                          onClick={() =>
                            item.hasVideo ? onVideo() : state.openNotificationTarget(item)
                          }
                          aria-label={item.hasVideo ? `Play ${item.title}` : item.source}
                          className="relative w-14 h-14 rounded-[4px] overflow-hidden border border-black/[0.08] shrink-0 bg-black/10 p-0 cursor-pointer group/thumb"
                        >
                          <img
                            src={item.thumbnail}
                            alt={item.source}
                            className="w-full h-full object-cover group-hover/thumb:scale-105 transition duration-300"
                          />
                          {item.hasVideo && (
                            <span className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-black/70 border border-white/25 backdrop-blur-sm grid place-items-center">
                              <Icon name="playTriangle" size={9} className="text-white" />
                            </span>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => state.openNotificationTarget(item)}
                          className="flex-1 min-w-0 text-left bg-transparent border-0 p-0 group/btn cursor-pointer"
                        >
                          <div className="flex items-center gap-2 mb-0.5">
                            {item.unread && (
                              <span
                                className="w-2 h-2 rounded-full bg-[var(--accent)] shrink-0"
                                aria-label="Unread"
                              />
                            )}
                            <span className="text-[12px] font-bold text-[var(--text-secondary)] truncate">
                              {item.source}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${meta.pillClass}`}
                            >
                              {item.reasonLabel}
                            </span>
                            <span className="ios-caption tabular ml-auto text-[var(--text-tertiary)] shrink-0">
                              {item.time}
                            </span>
                          </div>
                          <strong
                            className={`block text-[14px] leading-snug truncate transition-colors group-hover/btn:text-[var(--accent)] ${
                              item.unread
                                ? "font-bold text-[var(--text-primary)]"
                                : "font-semibold text-[var(--text-secondary)]"
                            }`}
                          >
                            {item.title}
                          </strong>
                        </button>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => state.toggleSave(item.id)}
                            aria-label={item.saved ? "Remove saved" : "Save"}
                            title={item.saved ? "Saved" : "Save"}
                            className={`rv-save-pill w-8 h-8 rounded-full grid place-items-center rv-pressable cursor-pointer ${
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
                                setMoreMenuPlacement(spaceBelow < 180 ? "top" : "bottom");
                                setMoreMenuId((cur) => (cur === item.id ? null : item.id));
                              }}
                              aria-label="More options"
                              title="More options"
                              className={`w-8 h-8 rounded-full grid place-items-center transition rv-pressable cursor-pointer ${
                                moreMenuId === item.id
                                  ? "rv-accent-fill text-white"
                                  : "rv-glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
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
                                        className="w-full h-8 px-2.5 rounded-[4px] flex items-center gap-2.5 text-[12.5px] font-semibold text-[var(--text-primary)] border-0 transition hover:bg-[var(--bg-glass-tile)] rv-pressable text-left"
                                      >
                                        <Icon
                                          name="play"
                                          size={15}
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
                                      className="w-full h-8 px-2.5 rounded-[4px] flex items-center gap-2.5 text-[12.5px] font-semibold text-[var(--text-primary)] border-0 transition hover:bg-[var(--bg-glass-tile)] rv-pressable text-left"
                                    >
                                      <Icon
                                        name="clock"
                                        size={15}
                                        className="text-[var(--text-secondary)]"
                                      />
                                      <span>{item.unread ? "Mark as read" : "Mark as unread"}</span>
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        state.toggleDone(item.id);
                                        setMoreMenuId(null);
                                      }}
                                      className="w-full h-8 px-2.5 rounded-[4px] flex items-center gap-2.5 text-[12.5px] font-semibold text-[var(--text-primary)] border-0 transition hover:bg-[var(--bg-glass-tile)] rv-pressable text-left"
                                    >
                                      <Icon
                                        name="check"
                                        size={15}
                                        className={
                                          item.done
                                            ? "text-[var(--emerald)]"
                                            : "text-[var(--text-secondary)]"
                                        }
                                      />
                                      <span>{item.done ? "Move to inbox" : "Mark as done"}</span>
                                    </button>
                                    <div className="h-px bg-[var(--border-subtle)] my-1 mx-1.5" />
                                    <button
                                      type="button"
                                      onClick={() => {
                                        state.toggleMuteSource(item.source);
                                        setMoreMenuId(null);
                                      }}
                                      className="w-full h-8 px-2.5 rounded-[4px] flex items-center gap-2.5 text-[12.5px] font-semibold text-[var(--text-secondary)] hover:text-[var(--accent)] border-0 transition hover:bg-[var(--bg-glass-tile)] rv-pressable text-left cursor-pointer"
                                    >
                                      <Icon name="bell" size={15} />
                                      <span className="truncate">Mute source</span>
                                    </button>
                                  </m.div>
                                </>
                              )}
                            </AnimatePresence>
                          </div>
                        </div>
                      </m.div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
