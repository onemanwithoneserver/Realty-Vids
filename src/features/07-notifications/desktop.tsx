import { AnimatePresence, m } from "framer-motion";
import { useEffect, useState } from "react";
import { Icon, Modern3DTabIcon, RV_EASE, RV_SPRING, useBriefSkeleton } from "../../components/common";
import {
  CHANNEL_OPTIONS,
  DIGEST_FREQUENCIES,
  getNotificationPreviewContent,
  REASON_FILTER_OPTIONS,
  REASON_META,
  useNotificationsInbox,
  type NotificationReason,
  type NotificationsPageProps,
} from "./data";

export function DesktopNotifications(props: NotificationsPageProps) {
  const { onVideo } = props;
  const state = useNotificationsInbox(props);
  const isFiltering = useBriefSkeleton(
    `${state.box}-${state.reasonFilter}-${state.sourceFilter}-${state.onlyUnread}-${state.activeFilterId ?? ""}`,
    130,
  );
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
      if (state.previewItem) state.closePreview();
      else if (moreMenuId) setMoreMenuId(null);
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
      <div className="flex items-center justify-between gap-4 mb-5 flex-wrap">
        <div className="flex items-center gap-3">
          <h1 className="text-[24px] xl:text-[28px] font-bold tracking-[-0.02em] text-[var(--text-primary)] leading-tight">
            Notifications
          </h1>
          {state.counts.unread > 0 && (
            <span className="px-2.5 py-0.5 rounded-full bg-[#fef2f2] dark:bg-[#c81e32]/15 border border-[#c81e32]/25 text-[#c81e32] dark:text-[#ff7a85] text-[11.5px] font-bold tabular">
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
              className={`h-9 px-3.5 rounded-[4px] flex items-center gap-2 text-[12.5px] font-medium border transition rv-pressable cursor-pointer ${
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
                        className="w-full h-9 px-2.5 rounded-[4px] flex items-center gap-2.5 text-[13px] font-medium border-0 transition hover:bg-[var(--bg-glass-tile)] rv-pressable"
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
                  <div className="h-px bg-[var(--border-subtle)] mx-1.5 my-1" />
                  <button
                    type="button"
                    onClick={() => {
                      setTypeOpen(false);
                      state.setCustomiseOpen(true);
                    }}
                    className="w-full h-9 px-2.5 rounded-[4px] text-left text-[13px] font-medium text-[var(--text-primary)] border-0 transition hover:bg-[var(--bg-glass-tile)] rv-pressable"
                  >
                    Notification settings
                  </button>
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
              className={`h-9 px-3.5 rounded-[4px] flex items-center gap-2 text-[12.5px] font-medium border transition rv-pressable cursor-pointer ${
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
                    className="w-full h-9 px-2.5 rounded-[4px] flex items-center gap-2.5 text-[13px] font-medium border-0 transition hover:bg-[var(--bg-glass-tile)] rv-pressable"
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
                        className={`w-full h-9 px-2.5 rounded-[4px] flex items-center gap-2.5 text-[12px] font-medium border-0 transition hover:bg-[var(--bg-glass-tile)] rv-pressable ${muted ? "opacity-40" : ""}`}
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
            className={`h-9 px-3.5 rounded-[4px] flex items-center gap-2 text-[12.5px] font-medium border transition rv-pressable cursor-pointer ${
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

          {state.hasActiveFilters && (
            <button
              type="button"
              onClick={state.resetAllFilters}
              className="h-9 px-3 rounded-[4px] text-[12px] font-medium text-[var(--accent)] border border-[var(--accent-border)] bg-[var(--accent-soft)] rv-pressable cursor-pointer"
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
                className="w-full max-w-xl rounded-[4px] bg-white dark:bg-[#141724] border border-[var(--border-subtle)] p-0 overflow-hidden pointer-events-auto shadow-[var(--shadow-lg)]"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border-subtle)]">
                  <h2 className="text-[16px] font-bold tracking-[-0.015em] text-[var(--text-primary)]">
                    Notification Settings
                  </h2>
                  <button
                    type="button"
                    onClick={() => state.setCustomiseOpen(false)}
                    aria-label="Close"
                    className="w-8 h-8 rounded-full bg-[#f4f6f9] dark:bg-white/[0.08] grid place-items-center border-0 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition cursor-pointer rv-pressable"
                  >
                    <Icon name="close" size={15} />
                  </button>
                </div>

                <div className="p-5 space-y-5 max-h-[75vh] overflow-y-auto no-scrollbar">
                  <div className="flex items-center justify-between gap-4 flex-wrap p-3.5 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)]">
                    <span className="text-[13px] font-bold text-[var(--text-primary)]">
                      Digest Frequency
                    </span>
                    <div className="inline-flex items-center p-1 rounded-[4px] bg-white dark:bg-[#141724] border border-[var(--border-subtle)]">
                      {DIGEST_FREQUENCIES.map((freq) => (
                        <button
                          key={freq}
                          type="button"
                          onClick={() => state.setDigest(freq)}
                          className={`h-7 px-3 rounded-[4px] text-[12px] font-medium border-0 transition cursor-pointer ${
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
                    <span className="block text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
                      Alert Channels
                    </span>
                    <div className="grid grid-cols-1 gap-2">
                      {CHANNEL_OPTIONS.map((ch) => {
                        const active = state.channels.has(ch.id);
                        return (
                          <button
                            key={ch.id}
                            type="button"
                            onClick={() => state.toggleChannel(ch.id, ch.label)}
                            className={`p-3.5 rounded-[8px] flex items-center gap-3.5 text-left rv-pressable border transition cursor-pointer ${
                              active
                                ? "bg-[#f8fafc] dark:bg-white/[0.05] border-[var(--border-strong)]"
                                : "bg-white dark:bg-white/[0.02] border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                            }`}
                          >
                            <span
                              className={`w-9 h-9 rounded-[4px] grid place-items-center shrink-0 transition ${
                                active
                                  ? "rv-accent-fill text-white shadow-[0_3px_10px_rgba(200,30,50,0.2)]"
                                  : "bg-[#f1f5f9] dark:bg-white/[0.06] text-[var(--text-tertiary)]"
                              }`}
                            >
                              <Icon name={ch.icon} size={17} />
                            </span>
                            <div className="flex-1 min-w-0">
                              <strong className="block text-[13px] font-bold text-[var(--text-primary)]">
                                {ch.label}
                              </strong>
                              <span className="block text-[11.5px] text-[var(--text-secondary)] mt-0.5">
                                {ch.detail}
                              </span>
                            </div>
                            <span
                              className={`w-11 h-6 p-0.5 rounded-full flex items-center transition shrink-0 ${
                                active
                                  ? "bg-[var(--emerald)] justify-end"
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

                  {state.mutedSources.size > 0 && (
                    <div className="space-y-2.5 pt-2 border-t border-[var(--border-subtle)]">
                      <div className="flex items-center justify-between gap-2">
                        <span className="block text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
                          Muted Sources ({state.mutedSources.size})
                        </span>
                        <button
                          type="button"
                          onClick={state.clearMutedSources}
                          className="text-[12px] font-medium text-[var(--accent)] hover:underline bg-transparent border-0 p-0 cursor-pointer"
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
                            className="h-7 px-2.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[11.5px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer rv-pressable"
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
                className="w-full max-w-md ios-card p-0 overflow-hidden pointer-events-auto shadow-[var(--shadow-lg)]"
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
                            className={`flex-1 h-10 px-3 text-left text-[13px] font-medium bg-transparent border-0 truncate ${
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
                        className="h-10 px-3 rounded-[4px] rv-glass-tile text-[12.5px] font-medium text-[var(--text-primary)] flex items-center gap-2 border border-transparent hover:border-[var(--border-subtle)] transition rv-pressable shrink-0"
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
                                    className="w-full h-8 px-2.5 rounded-[4px] flex items-center gap-2 text-[12px] font-medium border-0 transition hover:bg-[var(--bg-glass-tile)] rv-pressable text-left"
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

      <div className="space-y-5">
        <div className="sticky top-0 z-10 px-4 py-3 flex flex-wrap items-center justify-between gap-3 backdrop-blur-md ">
          <div className="flex items-center gap-3">
            <label className="inline-flex items-center gap-2 text-[13px] font-medium text-[var(--text-primary)] cursor-pointer">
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
                  className="h-8 px-3 rounded-full rv-glass-pill text-[12px] font-medium text-[var(--text-primary)] cursor-pointer rv-pressable"
                >
                  Mark Read
                </button>
                <button
                  type="button"
                  onClick={() => state.applyBulk("save")}
                  className="h-8 px-3 rounded-full rv-save-fill text-white text-[12px] font-medium border-0 cursor-pointer rv-pressable"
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
                  className={`h-8 px-3 rounded-full text-[12px] font-medium border transition cursor-pointer rv-pressable inline-flex items-center gap-1.5 ${
                    state.onlyUnread
                      ? "bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)] font-bold"
                      : "rv-glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span>Unread</span>
                  {state.counts.unread > 0 && (
                    <span className="tabular opacity-80">{state.counts.unread}</span>
                  )}
                </button>
                {state.counts.unread > 0 && (
                  <button
                    type="button"
                    onClick={state.markAllRead}
                    className="h-8 px-3 rounded-full rv-glass-pill text-[12px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer rv-pressable transition"
                  >
                    Mark all read
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <div className="flex items-center gap-1 p-1 rounded-[8px] bg-[#f4f6f9] dark:bg-white/[0.06] border border-[var(--border-subtle)]">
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
                    className={`relative isolate h-7.5 px-2.5 rounded-[4px] flex items-center gap-1.5 text-[12px] font-medium border-0 transition rv-pressable cursor-pointer ${
                      active
                        ? "text-white"
                        : "bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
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
                          ? "bg-white/25 text-white"
                          : "bg-white dark:bg-white/[0.08] text-[var(--text-secondary)]"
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

        {isFiltering ? (
          <div className="space-y-2.5" aria-busy="true" aria-label="Loading notifications">
            {[0, 1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="rounded-[4px] bg-white dark:bg-[#141724] border border-[var(--border-subtle)] p-3.5 flex items-center gap-3.5"
              >
                <div className="w-4 h-4 rounded-[2px] rv-skeleton shrink-0" />
                <div className="w-24 h-16 rounded-[4px] rv-skeleton shrink-0" />
                <div className="flex-1 space-y-2 min-w-0">
                  <div className="h-3.5 w-3/5 rv-skeleton" />
                  <div className="h-3 w-4/5 rv-skeleton" />
                  <div className="h-2.5 w-1/3 rv-skeleton" />
                </div>
                <div className="h-7 w-16 rounded-full rv-skeleton shrink-0" />
              </div>
            ))}
          </div>
        ) : state.visibleItems.length === 0 ? (
          <div className="rounded-[8px] bg-white dark:bg-[#141724] border border-[var(--border-subtle)] py-16 px-6 text-center space-y-3">
            <div className="w-16 h-16 mx-auto rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] grid place-items-center">
              <Modern3DTabIcon name="settingsNotifications" active size={32} />
            </div>
            <h3 className="text-[18px] font-bold text-[var(--text-primary)]">All caught up</h3>
            {state.hasActiveFilters && (
              <button
                type="button"
                onClick={state.resetAllFilters}
                className="h-9 px-4 rounded-full bg-[#f4f6f9] dark:bg-white/[0.08] text-[12.5px] font-bold text-[var(--text-primary)] mx-auto inline-flex items-center cursor-pointer"
              >
                Clear filters
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            {state.groupedItems.map((group) => (
              <div key={group.label} className="space-y-2.5">
                <div className="flex items-center gap-2.5 px-1">
                  <span className="text-[10.5px] font-medium uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
                    {group.label}
                  </span>
                  <div className="flex-1 h-px bg-[var(--border-subtle)]" />
                  <span className="text-[10.5px] font-medium text-[var(--text-tertiary)] tabular">
                    {group.items.length}
                  </span>
                </div>
                <div className="space-y-2.5">
                  {group.items.map((item) => {
                    const checked = state.selectedIds.has(item.id);
                    const meta = REASON_META[item.reason];
                    return (
                      <m.article
                        key={item.id}
                        layout
                        transition={RV_SPRING}
                        className={`group rounded-[8px] bg-white dark:bg-[#141724] border px-4 py-3.5 flex items-center gap-4 transition ${
                          item.unread
                            ? "border-[#c81e32]/35 bg-[#c81e32]/[0.015] shadow-[0_4px_16px_rgba(200,30,50,0.06)] hover:border-[#c81e32]/55"
                            : "border-[var(--border-subtle)] shadow-[0_2px_10px_rgba(15,23,42,0.04)] hover:border-[var(--border-strong)]"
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
                          onClick={() => state.openPreview(item)}
                          aria-label={`Preview ${item.title}`}
                          className="relative w-20 h-16 rounded-[8px] overflow-hidden border border-[var(--border-subtle)] shrink-0 bg-black/10 p-0 cursor-pointer group/thumb shadow-xs"
                        >
                          <img
                            src={item.thumbnail}
                            alt={item.source}
                            className="w-full h-full object-cover group-hover/thumb:scale-105 transition duration-300"
                          />
                          {item.hasVideo && (
                            <span className="absolute bottom-1 right-1 w-5.5 h-5.5 rounded-full bg-black/70 border border-white/25 backdrop-blur-sm grid place-items-center">
                              <Icon name="playTriangle" size={9} className="text-white" />
                            </span>
                          )}
                        </button>

                        <div className="flex-1 min-w-0 space-y-1.5">
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2 min-w-0">
                              {item.unread && (
                                <span
                                  className="w-2 h-2 rounded-full bg-[#c81e32] shrink-0"
                                  aria-label="Unread"
                                />
                              )}
                              <span className="text-[12px] font-bold text-[var(--text-secondary)] truncate">
                                {item.source}
                              </span>
                              <span
                                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${meta.pillClass}`}
                              >
                                {item.reasonLabel}
                              </span>
                              <span className="px-2 py-0.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[10px] font-medium text-[var(--text-secondary)] shrink-0 tabular">
                                {item.metric}
                              </span>
                            </div>
                            <span className="text-[11px] tabular text-[var(--text-tertiary)] shrink-0">
                              {item.time}
                            </span>
                          </div>

                          <div className="flex items-center justify-between gap-4">
                            <button
                              type="button"
                              onClick={() => state.openPreview(item)}
                              className="flex-1 min-w-0 text-left bg-transparent border-0 p-0 group/btn cursor-pointer"
                            >
                              <strong
                                className={`block text-[14.5px] leading-snug truncate transition-colors group-hover/btn:text-[#c81e32] ${
                                  item.unread
                                    ? "font-bold text-[var(--text-primary)]"
                                    : "font-medium text-[var(--text-secondary)]"
                                }`}
                              >
                                {item.title}
                              </strong>
                              <span className="block text-[12px] text-[var(--text-secondary)] truncate mt-0.5">
                                {item.summary}
                              </span>
                            </button>

                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() => state.openNotificationTarget(item)}
                                className="hidden xl:inline-flex h-8.5 px-3.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] hover:bg-[#c81e32] hover:text-white text-[var(--text-primary)] text-[11.5px] font-bold items-center gap-1 transition cursor-pointer rv-pressable"
                              >
                                <span>{item.actionLabel}</span>
                                <Icon name="arrow" size={11} />
                              </button>

                              <button
                                type="button"
                                onClick={() => state.toggleSave(item.id)}
                                aria-label={item.saved ? "Remove saved" : "Save"}
                                title={item.saved ? "Saved" : "Save"}
                                className={`rv-save-pill w-8.5 h-8.5 rounded-full grid place-items-center rv-pressable cursor-pointer ${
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
                                  className={`w-8.5 h-8.5 rounded-full grid place-items-center transition rv-pressable cursor-pointer ${
                                    moreMenuId === item.id
                                      ? "rv-accent-fill text-white"
                                      : "bg-[#f4f6f9] dark:bg-white/[0.06] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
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
                                    className={`absolute right-0 z-30 w-44 rounded-[8px] bg-white dark:bg-[#141724] p-1.5 shadow-xl border border-[var(--border-subtle)] ${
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
                                        className="w-full h-8 px-2.5 rounded-[4px] flex items-center gap-2.5 text-[12.5px] font-medium text-[var(--text-primary)] border-0 transition hover:bg-[#f4f6f9] dark:hover:bg-white/[0.06] rv-pressable text-left"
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
                                      className="w-full h-8 px-2.5 rounded-[4px] flex items-center gap-2.5 text-[12.5px] font-medium text-[var(--text-primary)] border-0 transition hover:bg-[#f4f6f9] dark:hover:bg-white/[0.06] rv-pressable text-left"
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
                                      className="w-full h-8 px-2.5 rounded-[4px] flex items-center gap-2.5 text-[12.5px] font-medium text-[var(--text-primary)] border-0 transition hover:bg-[#f4f6f9] dark:hover:bg-white/[0.06] rv-pressable text-left"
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
                                      className="w-full h-8 px-2.5 rounded-[4px] flex items-center gap-2.5 text-[12.5px] font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] border-0 transition hover:bg-[#f4f6f9] dark:hover:bg-white/[0.06] rv-pressable text-left cursor-pointer"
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
      </div>

      <AnimatePresence>
        {state.previewItem && (() => {
          const preview = state.previewItem;
          const previewMeta = REASON_META[preview.reason];
          const previewContent = getNotificationPreviewContent(preview);
          return (
            <>
              <m.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="fixed inset-0 z-40 bg-black/45 backdrop-blur-[2px]"
                onClick={state.closePreview}
              />
              <m.div
                initial={{ opacity: 0, scale: 0.96, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 12 }}
                transition={{ duration: 0.2, ease: RV_EASE }}
                className="fixed inset-0 z-50 flex items-center justify-center p-6 pointer-events-none"
              >
                <div
                  role="dialog"
                  aria-modal="true"
                  aria-label={preview.title}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-lg rounded-[4px] bg-white dark:bg-[#141724] border border-[var(--border-subtle)] overflow-hidden pointer-events-auto shadow-[var(--shadow-lg)]"
                >
                  <div className="relative h-52 bg-black/10 overflow-hidden">
                    <img
                      src={preview.thumbnail}
                      alt={preview.source}
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={state.closePreview}
                      aria-label="Close preview"
                      className="absolute top-3.5 right-3.5 w-8.5 h-8.5 rounded-full bg-black/55 hover:bg-black/75 text-white backdrop-blur-sm grid place-items-center transition cursor-pointer"
                    >
                      <Icon name="close" size={15} />
                    </button>
                  </div>

                  <div className="p-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10.5px] font-bold ${previewMeta.pillClass}`}
                        >
                          <Icon name={previewMeta.icon} size={10} />
                          {preview.reasonLabel}
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[var(--text-secondary)] text-[10.5px] font-medium tabular">
                          {preview.metric}
                        </span>
                      </div>
                      <span className="text-[11px] text-[var(--text-tertiary)] tabular shrink-0">
                        {preview.time}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <span className="block text-[12px] font-bold text-[#c81e32] truncate">
                        {preview.source} · {preview.sourceMeta}
                      </span>
                      <h2 className="text-[17px] font-bold tracking-[-0.015em] text-[var(--text-primary)] leading-snug">
                        {preview.title}
                      </h2>
                      <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed">
                        {preview.summary}
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      {previewContent.facts.map((fact) => (
                        <div
                          key={fact.label}
                          className="px-3 py-2.5 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)]"
                        >
                          <span className="block text-[9.5px] font-medium uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
                            {fact.label}
                          </span>
                          <strong className="block text-[12.5px] font-bold text-[var(--text-primary)] truncate mt-0.5 tabular">
                            {fact.value}
                          </strong>
                        </div>
                      ))}
                    </div>

                    <ul className="space-y-2">
                      {previewContent.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-[12.5px] text-[var(--text-secondary)] leading-snug"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#c81e32] mt-1.5 shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2.5">
                      <div className="flex items-center gap-1.5">
                        {preview.hasVideo && (
                          <button
                            type="button"
                            onClick={() => {
                              state.closePreview();
                              onVideo();
                            }}
                            className="h-9 px-3 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[#c81e32] text-[12px] font-bold inline-flex items-center gap-1.5 transition cursor-pointer"
                          >
                            <Icon name="playTriangle" size={10} />
                            <span>Watch Film</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => state.toggleSave(preview.id)}
                          className={`h-9 px-3 rounded-full border text-[12px] font-medium inline-flex items-center gap-1.5 transition cursor-pointer ${
                            preview.saved
                              ? "bg-[#eff6ff] dark:bg-[#2563eb]/15 border-[#2563eb]/30 text-[#2563eb] dark:text-[#60a5fa]"
                              : "bg-[#f4f6f9] dark:bg-white/[0.06] border-transparent text-[var(--text-primary)]"
                          }`}
                        >
                          <Icon
                            name={preview.saved ? "bookmarkFilled" : "bookmark"}
                            size={14}
                          />
                          <span>{preview.saved ? "Saved" : "Save"}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => state.toggleDone(preview.id)}
                          className="h-9 px-3 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[12px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 transition cursor-pointer"
                        >
                          <Icon name="check" size={13} />
                          <span>{preview.done ? "Restore" : "Done"}</span>
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => state.openNotificationTarget(preview)}
                        className="h-9 px-4.5 rounded-full bg-[#c81e32] hover:bg-[#b0182b] text-white text-[12.5px] font-bold inline-flex items-center gap-1.5 shadow-[0_4px_12px_rgba(200,30,50,0.24)] transition cursor-pointer rv-pressable"
                      >
                        <span>{preview.actionLabel}</span>
                        <Icon name="arrow" size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              </m.div>
            </>
          );
        })()}
      </AnimatePresence>
    </section>
  );
}
