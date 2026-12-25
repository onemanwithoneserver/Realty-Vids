import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import BookmarkRemoveRoundedIcon from "@mui/icons-material/BookmarkRemoveRounded";
import BookmarkRoundedIcon from "@mui/icons-material/BookmarkRounded";
import ChatBubbleOutlineRoundedIcon from "@mui/icons-material/ChatBubbleOutlineRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import GraphicEqRoundedIcon from "@mui/icons-material/GraphicEqRounded";
import HistoryRoundedIcon from "@mui/icons-material/HistoryRounded";
import OpenInNewRoundedIcon from "@mui/icons-material/OpenInNewRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import PollRoundedIcon from "@mui/icons-material/PollRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import { Icon, RV_EASE, RV_SPRING } from "../../../components/common";
import {
  ActivitySkeletonGrid,
  HistoryMoreMenu,
  SECTION_TITLES,
  ShortsShelfCarousel,
  SOURCE_FILTER_TABS,
  useSettingsActivityController,
  type SettingsActivityProps,
} from "./data";

export function DesktopSettingsActivity(props: SettingsActivityProps) {
  const s = useSettingsActivityController(props);
  const reduceMotion = useReducedMotion();

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
          {SECTION_TITLES[props.sectionMode]}
        </h2>

        {props.sectionMode !== "polls" && (
          <div
            role="tablist"
            aria-label="Filter by source section"
            className="inline-flex items-center p-1 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] border border-[var(--border-subtle)]"
          >
            {SOURCE_FILTER_TABS.map((tab) => {
              const active = s.sourceTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => s.selectSourceTab(tab.id)}
                  className={`relative isolate h-8 px-4 rounded-full text-[12px] font-medium inline-flex items-center justify-center cursor-pointer border-0 bg-transparent transition ${
                    active
                      ? "text-white"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {active && (
                    <m.span
                      layoutId={`desktop-source-tab-${props.sectionMode}`}
                      transition={RV_SPRING}
                      className="absolute inset-0 z-0 rounded-full bg-[#c81e32] shadow-[0_4px_14px_rgba(200,30,50,0.28)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <AnimatePresence mode="wait">
        {s.tabLoading ? (
          <m.div
            key={`skeleton-${props.sectionMode}-${s.sourceTab}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
          >
            <ActivitySkeletonGrid variant={props.sectionMode} />
          </m.div>
        ) : props.sectionMode === "saved" ? (
          <m.div
            key={`desktop-saved-${s.sourceTab}`}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: RV_EASE }}
            className="space-y-7"
          >
            {s.savedShorts.length === 0 && s.savedMonthGroups.length === 0 ? (
              <div className="p-10 rounded-[8px] border border-dashed border-[var(--border-strong)] bg-[#f8fafc] dark:bg-white/[0.02] text-center space-y-2">
                <span className="w-11 h-11 rounded-full bg-[#c81e32]/10 text-[#c81e32] mx-auto grid place-items-center">
                  <BookmarkRoundedIcon sx={{ fontSize: 22 }} />
                </span>
                <strong className="block text-[14.5px] font-bold text-[var(--text-primary)]">
                  No saved videos or shorts in {s.sourceTab === "all" ? "Saved" : s.sourceTab}
                </strong>
              </div>
            ) : (
              <div className="space-y-7">
                {s.savedShorts.length > 0 && (
                  <ShortsShelfCarousel itemsCount={s.savedShorts.length}>
                    <AnimatePresence initial={false}>
                      {s.savedShorts.map((shortItem) => (
                        <m.article
                          key={shortItem.id}
                          layout
                          initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.92 }}
                          transition={{ duration: 0.18, ease: RV_EASE }}
                          whileHover={reduceMotion ? undefined : { y: -2 }}
                          onClick={() => s.navigateFullscreenVideo(shortItem)}
                          className="group w-[136px] sm:w-[148px] shrink-0 space-y-2 cursor-pointer"
                        >
                          <div className="relative aspect-[9/16] rounded-[8px] overflow-hidden bg-black border border-[var(--border-subtle)] shadow-[0_4px_14px_rgba(15,23,42,0.12)]">
                            <img
                              src={shortItem.poster}
                              alt={shortItem.title}
                              loading="lazy"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div
                              aria-hidden="true"
                              className="absolute inset-0 bg-black/10 group-hover:bg-black/25 transition-colors"
                            />
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                s.handleUnsave(shortItem);
                              }}
                              aria-label={`Remove ${shortItem.title} from saved`}
                              title="Remove from Saved"
                              className="absolute top-1.5 right-1.5 z-10 w-6.5 h-6.5 rounded-full bg-black/65 hover:bg-[#c81e32] text-white opacity-0 group-hover:opacity-100 focus:opacity-100 grid place-items-center cursor-pointer transition"
                            >
                              <BookmarkRemoveRoundedIcon sx={{ fontSize: 13 }} />
                            </button>
                          </div>

                          <div className="space-y-0.5 px-0.5">
                            <strong className="block text-[12.5px] font-bold text-[var(--text-primary)] line-clamp-2 leading-snug group-hover:text-[#c81e32] transition-colors">
                              {shortItem.title}
                            </strong>
                            <span className="block text-[11px] text-[var(--text-tertiary)] truncate">
                              {shortItem.creator} · {shortItem.savedMonth}
                            </span>
                          </div>
                        </m.article>
                      ))}
                    </AnimatePresence>
                  </ShortsShelfCarousel>
                )}

                {s.savedMonthGroups.map((group) => (
                  <section key={group.month} className="space-y-3">
                    <h3 className="text-[14px] font-bold tracking-[-0.01em] text-[var(--text-primary)]">
                      {group.month}
                    </h3>

                    <div className="space-y-3.5">
                      <AnimatePresence initial={false}>
                        {group.items.map((item) => (
                          <m.article
                            key={item.id}
                            layout
                            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.18, ease: RV_EASE }}
                            onClick={() => s.navigateFullscreenVideo(item)}
                            className="group flex items-start gap-4 cursor-pointer rounded-[8px] p-1.5 -mx-1.5 hover:bg-[#f8fafc] dark:hover:bg-white/[0.03] transition-colors"
                          >
                            <div className="relative w-[196px] sm:w-[228px] shrink-0 aspect-video rounded-[8px] overflow-hidden bg-black">
                              <img
                                src={item.poster}
                                alt={item.title}
                                loading="lazy"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                              <span className="absolute inset-0 grid place-items-center bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity">
                                <span className="w-9 h-9 rounded-full bg-[#c81e32] text-white grid place-items-center shadow-md">
                                  <PlayArrowRoundedIcon sx={{ fontSize: 20 }} />
                                </span>
                              </span>
                              <span className="absolute bottom-2 right-1.5 px-1.5 py-0.5 rounded-[2px] bg-black/85 text-white text-[10px] font-bold tabular">
                                {item.duration}
                              </span>
                            </div>

                            <div className="flex-1 min-w-0 space-y-1.5 pt-0.5">
                              <div className="flex items-start justify-between gap-2">
                                <strong className="text-[15.5px] font-bold text-[var(--text-primary)] line-clamp-2 leading-snug group-hover:text-[#c81e32] transition-colors">
                                  {item.title}
                                </strong>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    s.handleUnsave(item);
                                  }}
                                  aria-label={`Remove ${item.title} from saved`}
                                  title="Remove from Saved"
                                  className="w-7.5 h-7.5 rounded-full hover:bg-[#fef2f2] dark:hover:bg-[#c81e32]/15 text-[var(--text-tertiary)] hover:text-[#c81e32] opacity-0 group-hover:opacity-100 focus:opacity-100 grid place-items-center shrink-0 cursor-pointer transition"
                                >
                                  <BookmarkRemoveRoundedIcon sx={{ fontSize: 16 }} />
                                </button>
                              </div>

                              <div className="flex items-center gap-1.5 flex-wrap text-[12px] text-[var(--text-secondary)]">
                                <span className="font-medium text-[var(--text-primary)]">
                                  {item.creator}
                                </span>
                                <Icon name="verified" size={12} className="text-[#0d7a3e] dark:text-[#34d399]" />
                                <span className="text-[var(--text-tertiary)]">·</span>
                                <span>{item.viewsCountLabel || item.subtitle}</span>
                                <span className="text-[var(--text-tertiary)]">·</span>
                                <span className="px-1.5 py-0.5 rounded-[2px] bg-[#f4f6f9] dark:bg-white/[0.08] text-[10.5px] font-bold text-[var(--text-secondary)]">
                                  {item.sourceSection}
                                </span>
                              </div>

                              <p className="text-[12.5px] text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                                {item.description || item.subtitle}
                              </p>
                            </div>
                          </m.article>
                        ))}
                      </AnimatePresence>
                    </div>
                  </section>
                ))}
              </div>
            )}
          </m.div>
        ) : props.sectionMode === "history" ? (
          <m.div
            key={`desktop-history-${s.sourceTab}`}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: RV_EASE }}
            className="space-y-6"
          >
            {(s.sourceScopedHistory.length > 0 || s.lastClearedHistory) && (
              <div className="flex items-center justify-end gap-2">
                {s.lastClearedHistory && s.sourceScopedHistory.length === 0 && (
                  <button
                    type="button"
                    onClick={s.handleRestoreHistory}
                    className="h-8 px-3.5 rounded-full bg-[#0d7a3e] text-white text-[12px] font-bold cursor-pointer transition rv-pressable"
                  >
                    Undo Clear
                  </button>
                )}
                {s.sourceScopedHistory.length > 0 && (
                  <button
                    type="button"
                    onClick={s.handleClearAllHistory}
                    className="h-8 px-3.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] hover:bg-[#fef2f2] dark:hover:bg-[#c81e32]/15 border border-[var(--border-subtle)] hover:border-[#c81e32]/40 text-[#c81e32] text-[12px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition"
                  >
                    <DeleteOutlineRoundedIcon sx={{ fontSize: 15 }} />
                    <span>Clear all watch history</span>
                  </button>
                )}
              </div>
            )}

            {s.historyShorts.length === 0 && s.historyVideoGroups.length === 0 ? (
              <div className="p-10 rounded-[8px] border border-dashed border-[var(--border-strong)] bg-[#f8fafc] dark:bg-white/[0.02] text-center space-y-2">
                <span className="w-11 h-11 rounded-full bg-[#c81e32]/10 text-[#c81e32] mx-auto grid place-items-center">
                  <HistoryRoundedIcon sx={{ fontSize: 22 }} />
                </span>
                <strong className="block text-[14.5px] font-bold text-[var(--text-primary)]">
                  No watch history in {s.sourceTab === "all" ? "Watch History" : s.sourceTab}
                </strong>
              </div>
            ) : (
              <div className="space-y-7">
                {s.historyShorts.length > 0 && (
                  <ShortsShelfCarousel itemsCount={s.historyShorts.length}>
                    <AnimatePresence initial={false}>
                      {s.historyShorts.map((shortItem) => (
                        <m.article
                          key={shortItem.id}
                          layout
                          initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.92 }}
                          transition={{ duration: 0.18, ease: RV_EASE }}
                          whileHover={reduceMotion ? undefined : { y: -2 }}
                          onClick={() =>
                            s.navigateFullscreenVideo({
                              id: shortItem.targetId,
                              title: shortItem.title,
                              creator: shortItem.creator,
                              subtitle: shortItem.locationOrMeta,
                              poster: shortItem.poster,
                              videoSrc: shortItem.videoSrc,
                              duration: shortItem.duration,
                              format: "portrait",
                              kind: "project",
                              insightSlug: shortItem.insightSlug,
                            })
                          }
                          className="group w-[136px] sm:w-[148px] shrink-0 space-y-2 cursor-pointer"
                        >
                          <div className="relative aspect-[9/16] rounded-[8px] overflow-hidden bg-black border border-[var(--border-subtle)] shadow-[0_4px_14px_rgba(15,23,42,0.12)]">
                            <img
                              src={shortItem.poster}
                              alt={shortItem.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div
                              aria-hidden="true"
                              className="absolute inset-0 bg-black/10 group-hover:bg-black/25 transition-colors"
                            />
                            <div className="absolute top-1.5 right-1.5 z-10">
                              <HistoryMoreMenu
                                overlay
                                compact
                                isSaved={s.isTargetSaved(shortItem.targetId)}
                                onSave={() => s.handleToggleHistorySave(shortItem)}
                                onShare={() => s.handleShareHistoryItem(shortItem)}
                                onRemove={() =>
                                  s.handleRemoveHistoryItem(shortItem.id, shortItem.title)
                                }
                              />
                            </div>
                          </div>

                          <div className="space-y-0.5 px-0.5">
                            <strong className="block text-[12.5px] font-bold text-[var(--text-primary)] line-clamp-2 leading-snug group-hover:text-[#c81e32] transition-colors">
                              {shortItem.title}
                            </strong>
                            <span className="block text-[11px] text-[var(--text-tertiary)] truncate">
                              {shortItem.creator} · {shortItem.viewsCountLabel || shortItem.sourceSection}
                            </span>
                          </div>
                        </m.article>
                      ))}
                    </AnimatePresence>
                  </ShortsShelfCarousel>
                )}

                {s.historyVideoGroups.map((group) => (
                  <section key={group.label} className="space-y-3">
                    <h3 className="text-[14px] font-bold tracking-[-0.01em] text-[var(--text-primary)]">
                      {group.label}
                    </h3>

                    <div className="space-y-3.5">
                      <AnimatePresence initial={false}>
                        {group.items.map((item) => (
                          <m.article
                            key={item.id}
                            layout
                            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.18, ease: RV_EASE }}
                            onClick={() =>
                              s.navigateFullscreenVideo({
                                id: item.targetId,
                                title: item.title,
                                creator: item.creator,
                                subtitle: item.locationOrMeta,
                                poster: item.poster,
                                videoSrc: item.videoSrc,
                                duration: item.duration,
                                format: "landscape",
                                kind: item.sourceSection === "Opportunities" ? "opportunity" : "property",
                                insightSlug: item.insightSlug,
                              })
                            }
                            className="group flex items-start gap-4 cursor-pointer rounded-[8px] p-1.5 -mx-1.5 hover:bg-[#f8fafc] dark:hover:bg-white/[0.03] transition-colors"
                          >
                            <div className="relative w-[196px] sm:w-[228px] shrink-0 aspect-video rounded-[8px] overflow-hidden bg-black">
                              <img
                                src={item.poster}
                                alt={item.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                              <span className="absolute inset-0 grid place-items-center bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity">
                                <span className="w-9 h-9 rounded-full bg-[#c81e32] text-white grid place-items-center shadow-md">
                                  <PlayArrowRoundedIcon sx={{ fontSize: 20 }} />
                                </span>
                              </span>
                              <span className="absolute bottom-2 right-1.5 px-1.5 py-0.5 rounded-[2px] bg-black/85 text-white text-[10px] font-bold tabular">
                                {item.duration}
                              </span>
                              <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/25">
                                <div
                                  style={{ width: `${item.progressPct}%` }}
                                  className="h-full bg-[#c81e32]"
                                />
                              </div>
                            </div>

                            <div className="flex-1 min-w-0 space-y-1.5 pt-0.5">
                              <div className="flex items-start justify-between gap-2">
                                <strong className="text-[15.5px] font-bold text-[var(--text-primary)] line-clamp-2 leading-snug group-hover:text-[#c81e32] transition-colors">
                                  {item.title}
                                </strong>
                                <HistoryMoreMenu
                                  isSaved={s.isTargetSaved(item.targetId)}
                                  onSave={() => s.handleToggleHistorySave(item)}
                                  onShare={() => s.handleShareHistoryItem(item)}
                                  onRemove={() => s.handleRemoveHistoryItem(item.id, item.title)}
                                />
                              </div>

                              <div className="flex items-center gap-1.5 flex-wrap text-[12px] text-[var(--text-secondary)]">
                                <span className="font-medium text-[var(--text-primary)]">
                                  {item.creator}
                                </span>
                                <Icon name="verified" size={12} className="text-[#0d7a3e] dark:text-[#34d399]" />
                                <span className="text-[var(--text-tertiary)]">·</span>
                                <span>{item.viewsCountLabel || "Watched"}</span>
                                <span className="text-[var(--text-tertiary)]">·</span>
                                <span className="px-1.5 py-0.5 rounded-[2px] bg-[#f4f6f9] dark:bg-white/[0.08] text-[10.5px] font-bold text-[var(--text-secondary)]">
                                  {item.sourceSection}
                                </span>
                                <span className="text-[var(--text-tertiary)]">·</span>
                                <span className="text-[var(--text-tertiary)]">{item.viewedAtLabel}</span>
                              </div>

                              <p className="text-[12.5px] text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                                {item.description || item.locationOrMeta}
                              </p>
                            </div>
                          </m.article>
                        ))}
                      </AnimatePresence>
                    </div>
                  </section>
                ))}
              </div>
            )}
          </m.div>
        ) : props.sectionMode === "polls" ? (
          <m.div
            key={`desktop-polls-${s.sourceTab}`}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: RV_EASE }}
            className="space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 flex-wrap text-[12px]">
                <span className="h-7 px-3 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[var(--text-primary)] font-bold inline-flex items-center gap-1.5 tabular">
                  <PollRoundedIcon sx={{ fontSize: 14 }} className="text-[#c81e32]" />
                  <span>{s.pollsSummary.totalPolls} Polls</span>
                </span>
                <span className="h-7 px-3 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[var(--text-secondary)] font-medium inline-flex items-center tabular">
                  {s.pollsSummary.totalVotes.toLocaleString()} Total Votes
                </span>
                <span className="h-7 px-3 rounded-full bg-[#0d7a3e]/10 text-[#0d7a3e] dark:text-[#34d399] font-bold inline-flex items-center gap-1.5 tabular">
                  <span className="w-1.5 h-1.5 rounded-full bg-current" />
                  <span>{s.pollsSummary.livePolls} Live</span>
                </span>
              </div>

              <div className="relative w-full sm:w-[250px]">
                <SearchRoundedIcon
                  sx={{ fontSize: 16 }}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] pointer-events-none"
                />
                <input
                  value={s.pollSearch}
                  onChange={(e) => s.setPollSearch(e.target.value)}
                  placeholder="Filter polls or videos..."
                  aria-label="Filter polls"
                  className="w-full h-8.5 pl-8.5 pr-7 rounded-full bg-white dark:bg-[#141724] border border-[var(--border-subtle)] focus:border-[#c81e32] text-[12px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none transition"
                />
                {s.pollSearch && (
                  <button
                    type="button"
                    onClick={() => s.setPollSearch("")}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    <CloseRoundedIcon sx={{ fontSize: 14 }} />
                  </button>
                )}
              </div>
            </div>

            {s.filteredPolls.length === 0 ? (
              <div className="p-10 rounded-[8px] border border-dashed border-[var(--border-strong)] bg-[#f8fafc] dark:bg-white/[0.02] text-center space-y-2">
                <span className="w-11 h-11 rounded-full bg-[#c81e32]/10 text-[#c81e32] mx-auto grid place-items-center">
                  <PollRoundedIcon sx={{ fontSize: 22 }} />
                </span>
                <strong className="block text-[14.5px] font-bold text-[var(--text-primary)]">
                  No Opportunities polls found
                </strong>
                <p className="text-[12.5px] text-[var(--text-secondary)]">
                  Polls you create across Opportunities videos &amp; shorts will appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-3.5">
                <AnimatePresence initial={false}>
                  {s.filteredPolls.map((poll, idx) => (
                    <m.article
                      key={poll.id}
                      layout
                      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.2, delay: idx * 0.03, ease: RV_EASE }}
                      className="group rounded-[8px] border border-[var(--border-subtle)] hover:border-[#c81e32]/45 bg-white dark:bg-[#141724] hover:shadow-[0_10px_28px_rgba(15,23,42,0.06)] p-4 transition-all"
                    >
                      <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                        <div className="flex-1 min-w-0 space-y-3">
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="px-2 py-0.5 rounded-[4px] bg-[#c81e32]/10 text-[#c81e32] text-[10.5px] font-bold">
                                {poll.targetFormat === "portrait" ? "Short" : "Video"}
                              </span>
                              <span className="px-2 py-0.5 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] text-[10.5px] font-bold text-[var(--text-secondary)]">
                                {poll.sourceSection}
                              </span>
                              <span
                                className={`px-2 py-0.5 rounded-[4px] text-[10.5px] font-bold inline-flex items-center gap-1 ${
                                  poll.status === "Live"
                                    ? "bg-[#0d7a3e]/10 text-[#0d7a3e] dark:text-[#34d399]"
                                    : "bg-[#e2e8f0]/70 dark:bg-white/[0.08] text-[var(--text-tertiary)]"
                                }`}
                              >
                                {poll.status === "Live" && (
                                  <span className="w-1.5 h-1.5 rounded-full bg-current" />
                                )}
                                <span>{poll.status}</span>
                              </span>
                              <span className="text-[11px] font-medium text-[var(--text-tertiary)] tabular">
                                {poll.totalVotes.toLocaleString()} votes · {poll.createdAt}
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={() => s.handleDeletePoll(poll)}
                              aria-label="Delete poll"
                              className="h-7 px-2.5 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] hover:bg-[#fef2f2] dark:hover:bg-[#c81e32]/15 text-[11px] font-bold text-[#c81e32] inline-flex items-center gap-1 cursor-pointer transition border-0"
                            >
                              <DeleteOutlineRoundedIcon sx={{ fontSize: 13 }} />
                              <span>Delete</span>
                            </button>
                          </div>

                          <h3 className="text-[14.5px] font-bold text-[var(--text-primary)] leading-snug">
                            {poll.question}
                          </h3>

                          <div className="space-y-2">
                            {poll.options.map((opt) => {
                              const pct =
                                poll.totalVotes > 0
                                  ? Math.round((opt.votes / poll.totalVotes) * 100)
                                  : 0;
                              const isVoted = poll.votedOptionId === opt.id;
                              const isLeading =
                                poll.leadingOptionId === opt.id && poll.totalVotes > 0;

                              return (
                                <button
                                  key={opt.id}
                                  type="button"
                                  onClick={() => s.handleVotePoll(poll, opt.id)}
                                  className={`relative w-full overflow-hidden rounded-[6px] border px-3 py-2 text-left transition cursor-pointer ${
                                    isVoted
                                      ? "border-[#c81e32]/65 bg-[#c81e32]/[0.03]"
                                      : "border-[var(--border-subtle)] hover:border-[var(--border-strong)] bg-[#f8fafc]/70 dark:bg-white/[0.02]"
                                  }`}
                                >
                                  <span
                                    aria-hidden="true"
                                    style={{ width: `${pct}%` }}
                                    className={`absolute inset-y-0 left-0 transition-all duration-300 ${
                                      isVoted
                                        ? "bg-[#c81e32]/14"
                                        : isLeading
                                          ? "bg-[#0d7a3e]/10"
                                          : "bg-[#e2e8f0]/55 dark:bg-white/[0.06]"
                                    }`}
                                  />
                                  <div className="relative z-10 flex items-center justify-between gap-3">
                                    <div className="flex items-center gap-2 min-w-0">
                                      {isVoted ? (
                                        <CheckCircleRoundedIcon
                                          sx={{ fontSize: 15 }}
                                          className="text-[#c81e32] shrink-0"
                                        />
                                      ) : (
                                        <span className="w-3.5 h-3.5 rounded-full border border-[var(--border-strong)] shrink-0" />
                                      )}
                                      <span
                                        className={`text-[12.5px] truncate ${
                                          isVoted || isLeading
                                            ? "font-bold text-[var(--text-primary)]"
                                            : "font-medium text-[var(--text-secondary)]"
                                        }`}
                                      >
                                        {opt.label}
                                      </span>
                                      {isLeading && (
                                        <span className="px-1.5 py-0.5 rounded-[3px] bg-[#0d7a3e]/12 text-[#0d7a3e] dark:text-[#34d399] text-[9.5px] font-bold shrink-0">
                                          Leading
                                        </span>
                                      )}
                                    </div>

                                    <div className="flex items-center gap-2 shrink-0 tabular">
                                      <span className="text-[11px] text-[var(--text-tertiary)]">
                                        {opt.votes}
                                      </span>
                                      <span
                                        className={`text-[12px] font-bold w-9 text-right ${
                                          isVoted
                                            ? "text-[#c81e32]"
                                            : "text-[var(--text-primary)]"
                                        }`}
                                      >
                                        {pct}%
                                      </span>
                                    </div>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => s.navigateToPollVideo(poll)}
                          className="group/media lg:w-[244px] shrink-0 rounded-[6px] overflow-hidden bg-[#f8fafc] dark:bg-white/[0.04] hover:bg-[#f1f5f9] dark:hover:bg-white/[0.08] border border-[var(--border-subtle)] hover:border-[#c81e32]/45 text-left cursor-pointer transition"
                        >
                          <div className="relative aspect-[16/10] bg-black overflow-hidden">
                            <img
                              src={poll.targetPoster}
                              alt={poll.targetTitle}
                              className="w-full h-full object-cover group-hover/media:scale-105 transition-transform duration-300"
                            />
                            <div className="absolute inset-0 bg-black/15 group-hover/media:bg-black/40 transition-colors" />
                            <span className="absolute inset-0 grid place-items-center">
                              <span className="w-8 h-8 rounded-full bg-white/88 text-[#11131a] group-hover/media:bg-[#c81e32] group-hover/media:text-white grid place-items-center shadow-md transition-colors">
                                <PlayArrowRoundedIcon sx={{ fontSize: 17 }} />
                              </span>
                            </span>
                            <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded-[3px] bg-black/80 text-white text-[9.5px] font-bold tabular">
                              {poll.targetDuration}
                            </span>
                          </div>

                          <div className="p-2.5 space-y-1">
                            <strong className="block text-[12px] font-bold text-[var(--text-primary)] group-hover/media:text-[#c81e32] line-clamp-2 leading-snug transition-colors">
                              {poll.targetTitle}
                            </strong>
                            <div className="flex items-center gap-1 text-[11px] text-[var(--text-secondary)] truncate">
                              <span className="font-medium truncate">{poll.targetCreator}</span>
                              <Icon
                                name="verified"
                                size={11}
                                className="text-[#0d7a3e] dark:text-[#34d399] shrink-0"
                              />
                            </div>
                            <span className="block text-[10.5px] text-[var(--text-tertiary)] truncate">
                              {poll.targetSubtitle}
                            </span>
                          </div>
                        </button>
                      </div>
                    </m.article>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </m.div>
        ) : (
          <m.div
            key={`desktop-comments-${s.sourceTab}`}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: RV_EASE }}
            className="space-y-4"
          >
            <div className="flex justify-end">
              <div className="relative w-full sm:w-[250px]">
                <SearchRoundedIcon
                  sx={{ fontSize: 16 }}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] pointer-events-none"
                />
                <input
                  value={s.commentSearch}
                  onChange={(e) => s.setCommentSearch(e.target.value)}
                  placeholder="Filter comments..."
                  aria-label="Filter comments"
                  className="w-full h-8.5 pl-8.5 pr-7 rounded-full bg-white dark:bg-[#141724] border border-[var(--border-subtle)] focus:border-[#c81e32] text-[12px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none transition"
                />
                {s.commentSearch && (
                  <button
                    type="button"
                    onClick={() => s.setCommentSearch("")}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    <CloseRoundedIcon sx={{ fontSize: 14 }} />
                  </button>
                )}
              </div>
            </div>

            {s.filteredComments.length === 0 ? (
              <div className="p-10 rounded-[8px] border border-dashed border-[var(--border-strong)] bg-[#f8fafc] dark:bg-white/[0.02] text-center space-y-2">
                <span className="w-11 h-11 rounded-full bg-[#c81e32]/10 text-[#c81e32] mx-auto grid place-items-center">
                  <ChatBubbleOutlineRoundedIcon sx={{ fontSize: 22 }} />
                </span>
                <strong className="block text-[14.5px] font-bold text-[var(--text-primary)]">
                  No comments found in {s.sourceTab === "all" ? "Comments" : s.sourceTab}
                </strong>
              </div>
            ) : (
              <div className="space-y-3">
                <AnimatePresence initial={false}>
                  {s.filteredComments.map((cmt, idx) => {
                    const isVoice = Boolean(cmt.audioUrl || cmt.audioDurationSec);

                    return (
                      <m.article
                        key={cmt.id}
                        layout
                        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.97 }}
                        transition={{ duration: 0.2, delay: idx * 0.03, ease: RV_EASE }}
                        whileHover={reduceMotion ? undefined : { y: -1 }}
                        onClick={() => s.navigateToCommentSection(cmt)}
                        className="group rounded-[8px] border border-[var(--border-subtle)] hover:border-[#c81e32]/45 bg-white dark:bg-[#141724] hover:shadow-[0_10px_28px_rgba(15,23,42,0.06)] p-4 cursor-pointer transition-all"
                      >
                        <div className="flex flex-col md:flex-row md:items-center gap-4">
                          <div className="flex-1 min-w-0 space-y-2.5">
                            <div className="flex items-center justify-between gap-2 flex-wrap">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="px-2 py-0.5 rounded-[4px] bg-[#c81e32]/10 text-[#c81e32] text-[10.5px] font-bold">
                                  {cmt.targetFormat === "portrait" ? "Short" : "Video"}
                                </span>
                                <span className="px-2 py-0.5 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] text-[10.5px] font-bold text-[var(--text-secondary)]">
                                  {cmt.sourceSection}
                                </span>
                                <span className="text-[11px] text-[var(--text-tertiary)] inline-flex items-center gap-1">
                                  <span>{cmt.createdAt}</span>
                                  <OpenInNewRoundedIcon
                                    sx={{ fontSize: 12 }}
                                    className="opacity-0 group-hover:opacity-100 text-[#c81e32] transition-opacity"
                                  />
                                </span>
                              </div>

                              <div
                                className="flex items-center gap-1.5"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <button
                                  type="button"
                                  onClick={() => s.navigateToCommentSection(cmt, true)}
                                  className="h-7 px-2.5 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] hover:bg-[#e2e8f0] dark:hover:bg-white/[0.12] text-[11px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1 cursor-pointer transition"
                                >
                                  <EditRoundedIcon sx={{ fontSize: 13 }} />
                                  <span>Edit</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => s.handleDeleteComment(cmt)}
                                  className="h-7 px-2.5 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] hover:bg-[#fef2f2] dark:hover:bg-[#c81e32]/15 text-[11px] font-bold text-[#c81e32] inline-flex items-center gap-1 cursor-pointer transition"
                                >
                                  <DeleteOutlineRoundedIcon sx={{ fontSize: 13 }} />
                                  <span>Delete</span>
                                </button>
                              </div>
                            </div>

                            {cmt.text && (
                              <p className="border-l-2 border-[#c81e32] pl-3.5 py-0.5 text-[13.5px] font-medium text-[var(--text-primary)] leading-relaxed">
                                {cmt.text}
                              </p>
                            )}
                            {isVoice && (
                              <div className="border-l-2 border-[#0d7a3e] pl-3.5 py-0.5 space-y-1">
                                <div className="inline-flex items-center gap-1.5 text-[11.5px] font-bold text-[#0d7a3e] dark:text-[#34d399]">
                                  <GraphicEqRoundedIcon sx={{ fontSize: 15 }} />
                                  <span>Voice Comment</span>
                                </div>
                                {cmt.transcript && (
                                  <p className="text-[12.5px] text-[var(--text-secondary)] leading-relaxed">
                                    {cmt.transcript}
                                  </p>
                                )}
                              </div>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              s.navigateFullscreenVideo({
                                id: cmt.targetId,
                                title: cmt.targetTitle,
                                creator: cmt.targetCreator,
                                subtitle: cmt.sourceSection,
                                poster: cmt.targetPoster,
                                videoSrc: "",
                                duration: cmt.targetDuration,
                                format: cmt.targetFormat,
                                kind:
                                  cmt.sourceSection === "Opportunities"
                                    ? "opportunity"
                                    : cmt.sourceSection === "Insights"
                                      ? "education"
                                      : "project",
                                insightSlug: cmt.insightSlug,
                              });
                            }}
                            className="group/media md:w-[236px] shrink-0 flex items-center gap-2.5 p-2 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] hover:bg-[#f1f5f9] dark:hover:bg-white/[0.08] border border-[var(--border-subtle)] hover:border-[#c81e32]/40 text-left cursor-pointer transition"
                          >
                            <div
                              className={`relative shrink-0 rounded-[4px] overflow-hidden bg-black ${
                                cmt.targetFormat === "portrait" ? "w-10 aspect-[9/14]" : "w-17 aspect-video"
                              }`}
                            >
                              <img
                                src={cmt.targetPoster}
                                alt={cmt.targetTitle}
                                className="w-full h-full object-cover group-hover/media:scale-105 transition-transform duration-300"
                              />
                              <span className="absolute inset-0 grid place-items-center bg-black/25 opacity-0 group-hover/media:opacity-100 transition-opacity">
                                <PlayArrowRoundedIcon sx={{ fontSize: 16 }} className="text-white" />
                              </span>
                            </div>
                            <div className="min-w-0">
                              <strong className="block text-[12px] font-bold text-[var(--text-primary)] line-clamp-2 group-hover/media:text-[#c81e32] transition-colors leading-snug">
                                {cmt.targetTitle}
                              </strong>
                              <span className="block text-[10.5px] text-[var(--text-tertiary)] truncate mt-0.5 tabular">
                                {cmt.targetCreator} · {cmt.targetDuration}
                              </span>
                            </div>
                          </button>
                        </div>
                      </m.article>
                    );
                  })}
                </AnimatePresence>
              </div>
            )}
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
