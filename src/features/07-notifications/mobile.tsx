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

export function MobileNotifications(props: NotificationsPageProps) {
  const { onVideo } = props;
  const state = useNotificationsInbox(props);
  const isFiltering = useBriefSkeleton(
    `${state.box}-${state.reasonFilter}-${state.sourceFilter}-${state.onlyUnread}-${state.activeFilterId ?? ""}`,
    130,
  );
  const [moreMenuId, setMoreMenuId] = useState<string | null>(null);
  const [moreMenuPlacement, setMoreMenuPlacement] = useState<"top" | "bottom">("top");
  const [filterDropdownOpen, setFilterDropdownOpen] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && state.previewItem) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [state.previewItem?.id]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (state.previewItem) state.closePreview();
      else if (moreMenuId) setMoreMenuId(null);
      else if (filterDropdownOpen) setFilterDropdownOpen(false);
      else if (state.customiseOpen) state.setCustomiseOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [filterDropdownOpen, moreMenuId, state]);

  if (state.previewItem) {
    const preview = state.previewItem;
    const previewMeta = REASON_META[preview.reason];
    const previewContent = getNotificationPreviewContent(preview);
    return (
      <section className="rv-page-mobile !pt-0 !px-0 !pb-[calc(var(--mobile-tabbar-h)/2+10px)] min-h-full bg-white dark:bg-[var(--bg-elevated)]">
        <header className="rv-mobile-sticky-tabs px-2.5 py-2 bg-white/95 dark:bg-[var(--bg-elevated)]/95 backdrop-blur-md flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={state.closePreview}
            aria-label="Back to notifications"
            className="w-8 h-8 rounded-full bg-[#f4f6f9] dark:bg-white/[0.08] text-[var(--text-primary)] grid place-items-center shrink-0 active:scale-95 transition"
          >
            <Icon name="back" size={14} />
          </button>

          <button
            type="button"
            onClick={() => state.toggleSave(preview.id)}
            aria-label={preview.saved ? "Unsave" : "Save"}
            className={`rv-save-pill w-8 h-8 rounded-full grid place-items-center shrink-0 rv-pressable ${
              preview.saved ? "is-saved" : ""
            }`}
          >
            <Icon name={preview.saved ? "bookmarkFilled" : "bookmark"} size={15} />
          </button>
        </header>

        <m.div
          key={`mobile-preview-${preview.id}`}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2, ease: RV_EASE }}
        >
          <div className="aspect-[16/9] w-full bg-black/10 overflow-hidden">
            <img
              src={preview.thumbnail}
              alt={preview.source}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="px-3 py-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${previewMeta.pillClass}`}
                >
                  <Icon name={previewMeta.icon} size={9} />
                  {preview.reasonLabel}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[10px] font-medium text-[var(--text-secondary)] tabular">
                  {preview.metric}
                </span>
              </div>
              <span className="text-[11px] text-[var(--text-tertiary)] tabular shrink-0">
                {preview.time}
              </span>
            </div>

            <div className="space-y-1.5">
              <span className="block text-[11.5px] font-bold text-[#c81e32] truncate">
                {preview.source} · {preview.sourceMeta}
              </span>
              <h2 className="text-[17px] font-bold text-[var(--text-primary)] leading-snug">
                {preview.title}
              </h2>
              <p className="text-[12.5px] text-[var(--text-secondary)] leading-relaxed">
                {preview.summary}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {previewContent.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="px-2.5 py-2 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)]"
                >
                  <span className="block text-[9px] font-medium uppercase tracking-[0.05em] text-[var(--text-tertiary)] truncate">
                    {fact.label}
                  </span>
                  <strong className="block text-[12px] font-bold text-[var(--text-primary)] truncate mt-0.5 tabular">
                    {fact.value}
                  </strong>
                </div>
              ))}
            </div>

            <ul className="space-y-2 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.03] border border-[var(--border-subtle)] p-3.5">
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

            <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                {preview.hasVideo && (
                  <button
                    type="button"
                    onClick={() => {
                      state.closePreview();
                      onVideo();
                    }}
                    className="h-9 px-3 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[#c81e32] text-[12px] font-bold inline-flex items-center gap-1.5"
                  >
                    <Icon name="playTriangle" size={10} />
                    <span>Watch Film</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => state.toggleDone(preview.id)}
                  className="h-9 px-3 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[12px] font-medium text-[var(--text-secondary)] inline-flex items-center gap-1"
                >
                  <Icon name="check" size={12} />
                  <span>{preview.done ? "Restore" : "Done"}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => state.openNotificationTarget(preview)}
                className="h-9 px-4.5 rounded-full bg-[#c81e32] text-white text-[12.5px] font-bold inline-flex items-center gap-1.5 shadow-[0_4px_12px_rgba(200,30,50,0.22)] rv-pressable"
              >
                <span>{preview.actionLabel}</span>
                <Icon name="arrow" size={11} />
              </button>
            </div>
          </div>
        </m.div>
      </section>
    );
  }

  const activeFilterCount =
    (state.onlyUnread ? 1 : 0) +
    (state.reasonFilter !== "all" ? 1 : 0) +
    (state.activeFilterId ? 1 : 0);

  const activeFilterLabel = state.activeFilterId
    ? (state.customFilters.find((f) => f.id === state.activeFilterId)?.label ?? "Filtered")
    : state.reasonFilter !== "all"
      ? (REASON_META[state.reasonFilter]?.label ?? "Filter")
      : state.onlyUnread
        ? `Unread (${state.counts.unread})`
        : "Filter";

  return (
    <section className="rv-page-mobile !px-1.5">
      <div className="px-1.5 flex items-center justify-between gap-2 mb-3.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <h1 className="text-[22px] font-bold tracking-[-0.02em] text-[var(--text-primary)] truncate">
            Notifications
          </h1>
          {state.counts.unread > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-[#fef2f2] dark:bg-[#c81e32]/15 border border-[#c81e32]/25 text-[#c81e32] dark:text-[#ff7a85] text-[10.5px] font-bold tabular shrink-0">
              {state.counts.unread} unread
            </span>
          )}
        </div>
      </div>

      <AnimatePresence initial={false}>
        {state.customiseOpen && (
          <m.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.2, ease: RV_EASE }}
            className="mx-1.5 rounded-[8px] bg-white dark:bg-[#141724] border border-[var(--border-subtle)] shadow-[0_8px_24px_rgba(15,23,42,0.07)] p-3.5 mb-3.5 space-y-3.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10.5px] font-medium uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
                Alert Channels
              </span>
              <div className="inline-flex p-0.5 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] border border-[var(--border-subtle)]">
                {DIGEST_FREQUENCIES.map((freq) => (
                  <button
                    key={freq}
                    type="button"
                    onClick={() => state.setDigest(freq)}
                    className={`h-7 px-2.5 rounded-[4px] text-[11px] font-medium border-0 transition ${
                      state.digest === freq
                        ? "rv-accent-fill text-white shadow-xs"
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
                    className={`w-full p-3 rounded-[8px] border flex items-center gap-3 text-left rv-pressable transition ${
                      active
                        ? "bg-[#f8fafc] dark:bg-white/[0.05] border-[var(--border-strong)]"
                        : "bg-white dark:bg-white/[0.02] border-[var(--border-subtle)]"
                    }`}
                  >
                    <span
                      className={`w-8.5 h-8.5 rounded-[4px] grid place-items-center shrink-0 transition ${
                        active
                          ? "rv-accent-fill text-white shadow-[0_3px_8px_rgba(200,30,50,0.2)]"
                          : "bg-[#f1f5f9] dark:bg-white/[0.06] text-[var(--text-tertiary)]"
                      }`}
                    >
                      <Icon name={ch.icon} size={15} />
                    </span>
                    <div className="flex-1 min-w-0">
                      <strong className="block text-[12.5px] font-bold text-[var(--text-primary)]">
                        {ch.label}
                      </strong>
                      <span className="block text-[11px] text-[var(--text-secondary)]">
                        {ch.detail}
                      </span>
                    </div>
                    <span
                      className={`w-10 h-6 p-0.5 rounded-full flex items-center transition shrink-0 ${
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

            <div className="flex items-center gap-2 pt-2 border-t border-[var(--border-subtle)]">
              <input
                value={state.newFilterName}
                onChange={(e) => state.setNewFilterName(e.target.value)}
                placeholder="New custom filter name…"
                className="flex-1 h-9 px-3 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] border border-transparent focus:border-[#c81e32] text-[12.5px] text-[var(--text-primary)] focus:outline-none transition"
              />
              <button
                type="button"
                onClick={state.addCustomFilter}
                className="h-9 px-3.5 rounded-[4px] bg-[#c81e32] text-white text-[12px] font-bold inline-flex items-center gap-1 shrink-0 rv-pressable"
              >
                <Icon name="plus" size={14} />
                <span>Add</span>
              </button>
            </div>

            {state.mutedSources.size > 0 && (
              <div className="pt-2 border-t border-[var(--border-subtle)] space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10.5px] font-medium uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
                    Muted Sources ({state.mutedSources.size})
                  </span>
                  <button
                    type="button"
                    onClick={state.clearMutedSources}
                    className="text-[11px] font-bold text-[var(--accent)] bg-transparent border-0 p-0"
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
                      className="h-7 px-2.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[11px] font-medium text-[var(--text-secondary)] inline-flex items-center gap-1"
                    >
                      <span>{src}</span>
                      <Icon name="close" size={10} />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </m.div>
        )}
      </AnimatePresence>

      <div className="px-1.5">
        <div className="relative grid grid-cols-3 p-1 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] border border-[var(--border-subtle)] gap-1 mb-3">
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
                className={`relative isolate h-9 rounded-[4px] text-[12px] font-bold border-0 transition tabular rv-pressable ${
                  active ? "text-white" : "bg-transparent text-[var(--text-secondary)]"
                }`}
              >
                {active && (
                  <m.span
                    layoutId="notif-mobile-box"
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
                <span className="relative z-10">{item.label}</span>
                {item.count > 0 && (
                  <span
                    className={`relative z-10 ml-1 inline-flex items-center justify-center min-w-[16px] h-4 px-1 rounded-full text-[10px] font-bold tabular ${
                      active
                        ? "bg-white/25 text-white"
                        : "bg-white dark:bg-white/[0.08] text-[var(--text-tertiary)]"
                    }`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 mb-3.5">
          <div className="flex-1 min-w-0 h-10 px-3.5 rounded-full rv-glass-pill flex items-center gap-2">
            <Icon name="search" size={16} className="text-[var(--text-tertiary)] shrink-0" />
            <input
              value={state.search}
              onChange={(e) => state.setSearch(e.target.value)}
              placeholder="Filter inbox…"
              className="flex-1 min-w-0 bg-transparent border-0 focus:outline-none text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]"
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

          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => setFilterDropdownOpen((v) => !v)}
              aria-expanded={filterDropdownOpen}
              aria-label="Filter notifications"
              className={`h-10 px-3 rounded-full text-[12px] font-bold inline-flex items-center gap-1.5 border transition rv-pressable ${
                activeFilterCount > 0
                  ? "rv-accent-fill text-white border-transparent shadow-[var(--accent-glow)]"
                  : "rv-glass-pill text-[var(--text-primary)]"
              }`}
            >
              <Icon name="filter" size={14} />
              <span className="max-w-[84px] truncate">{activeFilterLabel}</span>
              <Icon
                name="expand"
                size={13}
                className={`transition-transform ${filterDropdownOpen ? "rotate-180" : ""}`}
              />
            </button>

            <AnimatePresence>
              {filterDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-20"
                    onClick={() => setFilterDropdownOpen(false)}
                  />
                  <m.div
                    initial={{ opacity: 0, y: -6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.97 }}
                    transition={{ duration: 0.15, ease: RV_EASE }}
                    className="absolute right-0 top-full mt-1.5 z-30 w-60 ios-card p-1.5 shadow-xl border border-[var(--border-subtle)] space-y-1 max-h-[65vh] overflow-y-auto no-scrollbar"
                  >
                    {state.counts.unread > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          state.markAllRead();
                          setFilterDropdownOpen(false);
                        }}
                        className="w-full h-9 px-2.5 rounded-[4px] flex items-center gap-2.5 text-[12.5px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-glass-tile)] transition"
                      >
                        <Icon name="check" size={14} />
                        <span>Read All</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        state.setCustomiseOpen((open) => !open);
                        setFilterDropdownOpen(false);
                      }}
                      className="w-full h-9 px-2.5 rounded-[4px] flex items-center gap-2.5 text-[12.5px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-glass-tile)] transition"
                    >
                      {state.customiseOpen ? "Close notification settings" : "Notification settings"}
                    </button>
                    <div className="h-px bg-[var(--border-subtle)] mx-1.5" />
                    <button
                      type="button"
                      onClick={() => state.setOnlyUnread((v) => !v)}
                      className="w-full h-9 px-2.5 rounded-[4px] flex items-center gap-2.5 text-[12.5px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-glass-tile)] transition"
                    >
                      <span
                        className={`w-4 h-4 rounded-[4px] border-2 grid place-items-center shrink-0 transition ${
                          state.onlyUnread
                            ? "rv-accent-fill border-transparent"
                            : "border-[var(--border-strong)] bg-transparent"
                        }`}
                      >
                        {state.onlyUnread && <Icon name="check" size={10} className="text-white" />}
                      </span>
                      <span className="flex-1 text-left">Unread only</span>
                      <span className="ios-caption tabular">{state.counts.unread}</span>
                    </button>

                    <div className="h-px bg-[var(--border-subtle)] mx-1.5" />

                    <span className="block px-2.5 pt-1 text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                      Type
                    </span>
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
                            setFilterDropdownOpen(false);
                          }}
                          className="w-full h-9 px-2.5 rounded-[4px] flex items-center gap-2.5 text-[12.5px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-glass-tile)] transition"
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
                              size={13}
                              className="text-[var(--text-secondary)]"
                            />
                          )}
                          <span className="flex-1 text-left">{opt.label}</span>
                        </button>
                      );
                    })}

                    {state.customFilters.length > 0 && (
                      <>
                        <div className="h-px bg-[var(--border-subtle)] mx-1.5" />
                        <span className="block px-2.5 pt-1 text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                          Custom Filters
                        </span>
                        {state.customFilters.map((filter) => {
                          const checked = state.activeFilterId === filter.id;
                          return (
                            <button
                              key={filter.id}
                              type="button"
                              onClick={() => {
                                state.setBox("inbox");
                                state.setActiveFilterId(checked ? null : filter.id);
                                setFilterDropdownOpen(false);
                              }}
                              className="w-full h-9 px-2.5 rounded-[4px] flex items-center gap-2.5 text-[12.5px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-glass-tile)] transition"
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
                              <span className="flex-1 text-left truncate">{filter.label}</span>
                            </button>
                          );
                        })}
                      </>
                    )}
                  </m.div>
                </>
              )}
            </AnimatePresence>
          </div>

        </div>

        {state.hasActiveFilters && state.visibleItems.length > 0 && (
          <button
            type="button"
            onClick={state.resetAllFilters}
            className="mb-3 h-8 px-3 inline-flex items-center rounded-full text-[12px] font-medium text-[var(--accent)] border border-[var(--accent-border)] bg-[var(--accent-soft)] rv-pressable"
          >
            Clear all filters
          </button>
        )}
      </div>

      {isFiltering ? (
        <div className="px-1.5 space-y-2.5" aria-busy="true" aria-label="Loading notifications">
          {[0, 1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="rounded-[4px] bg-white dark:bg-[#141724] border border-[var(--border-subtle)] p-3 flex items-start gap-3"
            >
              <div className="w-18 h-18 rounded-[4px] rv-skeleton shrink-0" />
              <div className="flex-1 space-y-2 min-w-0 pt-0.5">
                <div className="h-3.5 w-4/5 rv-skeleton" />
                <div className="h-3 w-full rv-skeleton" />
                <div className="h-2.5 w-1/2 rv-skeleton" />
              </div>
            </div>
          ))}
        </div>
      ) : state.visibleItems.length === 0 ? (
        <div className="mx-1.5 rounded-[8px] bg-white dark:bg-[#141724] border border-[var(--border-subtle)] p-8 text-center space-y-2.5">
          <div className="w-14 h-14 mx-auto rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] grid place-items-center">
            <Modern3DTabIcon name="settingsNotifications" active size={28} />
          </div>
          <h3 className="text-[16px] font-bold text-[var(--text-primary)]">All caught up</h3>
          {state.hasActiveFilters && (
            <button
              type="button"
              onClick={state.resetAllFilters}
              className="mt-2 h-8.5 px-4 rounded-full bg-[#f4f6f9] dark:bg-white/[0.08] text-[12px] font-bold text-[var(--text-primary)] mx-auto inline-flex items-center"
            >
              Clear filters
            </button>
          )}
        </div>
      ) : (
        <div className="px-1.5 space-y-4">
          {state.groupedItems.map((group) => (
            <div key={group.label} className="space-y-2.5">
              <div className="flex items-center gap-2 px-0.5">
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
                  const meta = REASON_META[item.reason];
                  return (
                    <m.article
                      key={item.id}
                      layout
                      transition={RV_SPRING}
                      className={`rounded-[4px] bg-white dark:bg-[#141724] border p-3 transition ${
                        item.unread
                          ? "border-[#c81e32]/30 bg-[#c81e32]/[0.015]"
                          : "border-[var(--border-subtle)]"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <button
                          type="button"
                          onClick={() => state.openPreview(item)}
                          aria-label={`Preview ${item.title}`}
                          className="relative w-18 h-18 rounded-[8px] overflow-hidden border border-[var(--border-subtle)] shrink-0 bg-black/10 p-0"
                        >
                          <img
                            src={item.thumbnail}
                            alt={item.source}
                            className="w-full h-full object-cover"
                          />
                          {item.hasVideo && (
                            <span className="absolute bottom-1 right-1 w-5.5 h-5.5 rounded-full bg-black/65 border border-white/25 backdrop-blur-sm grid place-items-center">
                              <Icon name="playTriangle" size={9} className="text-white" />
                            </span>
                          )}
                        </button>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <div className="flex items-center gap-1.5 min-w-0">
                              {item.unread && (
                                <span
                                  className="w-2 h-2 rounded-full bg-[#c81e32] shrink-0"
                                  aria-label="Unread"
                                />
                              )}
                              <span className="text-[11px] font-bold text-[var(--text-secondary)] truncate">
                                {item.source}
                              </span>
                            </div>
                            <span className="text-[10.5px] text-[var(--text-tertiary)] tabular shrink-0">
                              {item.time}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => state.openPreview(item)}
                            className="w-full text-left bg-transparent border-0 p-0"
                          >
                            <strong
                              className={`block text-[13.5px] leading-snug line-clamp-2 ${
                                item.unread
                                  ? "font-bold text-[var(--text-primary)]"
                                  : "font-medium text-[var(--text-secondary)]"
                              }`}
                            >
                              {item.title}
                            </strong>
                          </button>

                          <div className="flex flex-wrap items-center gap-1.5 mt-2">
                            <span
                              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9.5px] font-bold ${meta.pillClass}`}
                            >
                              <Icon name={meta.icon} size={9} />
                              {item.reasonLabel}
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[9.5px] font-medium text-[var(--text-secondary)] tabular">
                              {item.metric}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 mt-2.5 pt-2.5 border-t border-[var(--border-subtle)]">
                        <button
                          type="button"
                          onClick={() => state.openNotificationTarget(item)}
                          className="h-8 px-3 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[11px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1 rv-pressable"
                        >
                          <span>{item.actionLabel}</span>
                          <Icon name="arrow" size={11} />
                        </button>
                        <div className="flex items-center gap-1.5 shrink-0">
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
                                  : "bg-[#f4f6f9] dark:bg-white/[0.06] text-[var(--text-secondary)]"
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
                                        className="w-full h-8 px-2.5 rounded-[4px] flex items-center gap-2 text-[12px] font-medium text-[var(--text-primary)] border-0 transition hover:bg-[#f4f6f9] dark:hover:bg-white/[0.06] rv-pressable text-left"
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
                                      className="w-full h-8 px-2.5 rounded-[4px] flex items-center gap-2 text-[12px] font-medium text-[var(--text-primary)] border-0 transition hover:bg-[#f4f6f9] dark:hover:bg-white/[0.06] rv-pressable text-left"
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
                                      className="w-full h-8 px-2.5 rounded-[4px] flex items-center gap-2 text-[12px] font-medium text-[var(--text-primary)] border-0 transition hover:bg-[#f4f6f9] dark:hover:bg-white/[0.06] rv-pressable text-left"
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
                                    <div className="h-px bg-[var(--border-subtle)] my-1 mx-1.5" />
                                    <button
                                      type="button"
                                      onClick={() => {
                                        state.toggleMuteSource(item.source);
                                        setMoreMenuId(null);
                                      }}
                                      className="w-full h-8 px-2.5 rounded-[4px] flex items-center gap-2 text-[12px] font-medium text-[var(--text-secondary)] border-0 transition hover:bg-[#f4f6f9] dark:hover:bg-white/[0.06] rv-pressable text-left"
                                    >
                                      <Icon name="bell" size={14} />
                                      <span className="truncate">Mute source</span>
                                    </button>
                                  </m.div>
                                </>
                              )}
                            </AnimatePresence>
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
