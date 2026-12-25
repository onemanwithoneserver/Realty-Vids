import { AnimatePresence, m } from "framer-motion";
import BookmarkRemoveRoundedIcon from "@mui/icons-material/BookmarkRemoveRounded";
import BookmarkRoundedIcon from "@mui/icons-material/BookmarkRounded";
import ChatBubbleOutlineRoundedIcon from "@mui/icons-material/ChatBubbleOutlineRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import GraphicEqRoundedIcon from "@mui/icons-material/GraphicEqRounded";
import HistoryRoundedIcon from "@mui/icons-material/HistoryRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import PollRoundedIcon from "@mui/icons-material/PollRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import { Icon, RV_EASE, RV_SPRING } from "../../../components/common";
import {
  ActivitySkeletonGrid,
  HistoryMoreMenu,
  ShortsShelfCarousel,
  SOURCE_FILTER_TABS,
  useSettingsActivityController,
  type SettingsActivityProps,
} from "./data";

export function MobileSettingsActivity(props: SettingsActivityProps) {
  const s = useSettingsActivityController(props);

  return (
    <div className="space-y-3.5">
      {props.sectionMode !== "polls" && (
        <div
          role="tablist"
          aria-label="Filter by source section"
          className="flex items-center p-1 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] border border-[var(--border-subtle)] overflow-x-auto no-scrollbar gap-0.5"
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
                className={`relative isolate flex-1 min-w-0 h-8 px-2.5 rounded-full text-[11px] font-medium inline-flex items-center justify-center border-0 bg-transparent whitespace-nowrap transition ${
                  active ? "text-white" : "text-[var(--text-secondary)]"
                }`}
              >
                {active && (
                  <m.span
                    layoutId={`mobile-source-tab-${props.sectionMode}`}
                    transition={RV_SPRING}
                    className="absolute inset-0 z-0 rounded-full bg-[#c81e32]"
                  />
                )}
                <span className="relative z-10 truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>
      )}

      <AnimatePresence mode="wait">
        {s.tabLoading ? (
          <m.div
            key={`mob-skel-${props.sectionMode}-${s.sourceTab}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
          >
            <ActivitySkeletonGrid variant={props.sectionMode} />
          </m.div>
        ) : props.sectionMode === "saved" ? (
          <m.div
            key={`mobile-saved-${s.sourceTab}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: RV_EASE }}
            className="space-y-5"
          >
            {s.savedShorts.length === 0 && s.savedMonthGroups.length === 0 ? (
              <div className="p-7 rounded-[8px] border border-dashed border-[var(--border-strong)] bg-[#f8fafc] dark:bg-white/[0.02] text-center space-y-1.5">
                <span className="w-10 h-10 rounded-full bg-[#c81e32]/10 text-[#c81e32] mx-auto grid place-items-center">
                  <BookmarkRoundedIcon sx={{ fontSize: 20 }} />
                </span>
                <strong className="block text-[13.5px] font-bold text-[var(--text-primary)]">
                  No saved items in {s.sourceTab === "all" ? "Saved" : s.sourceTab}
                </strong>
              </div>
            ) : (
              <div className="space-y-5">
                {s.savedShorts.length > 0 && (
                  <ShortsShelfCarousel compact itemsCount={s.savedShorts.length}>
                    {s.savedShorts.map((shortItem) => (
                      <article
                        key={shortItem.id}
                        onClick={() => s.navigateFullscreenVideo(shortItem)}
                        className="w-[114px] shrink-0 space-y-1.5"
                      >
                        <div className="relative aspect-[9/16] rounded-[8px] overflow-hidden bg-black border border-[var(--border-subtle)]">
                          <img
                            src={shortItem.poster}
                            alt={shortItem.title}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              s.handleUnsave(shortItem);
                            }}
                            aria-label={`Remove ${shortItem.title}`}
                            className="absolute top-1 right-1 w-6 h-6 rounded-full bg-black/65 text-white grid place-items-center"
                          >
                            <BookmarkRemoveRoundedIcon sx={{ fontSize: 12 }} />
                          </button>
                        </div>
                        <strong className="block text-[11.5px] font-bold text-[var(--text-primary)] line-clamp-2 leading-tight">
                          {shortItem.title}
                        </strong>
                        <span className="block text-[10px] text-[var(--text-tertiary)] truncate">
                          {shortItem.creator} · {shortItem.savedMonth}
                        </span>
                      </article>
                    ))}
                  </ShortsShelfCarousel>
                )}

                {s.savedMonthGroups.map((group) => (
                  <section key={group.month} className="space-y-2.5">
                    <h3 className="text-[13px] font-bold text-[var(--text-primary)]">
                      {group.month}
                    </h3>

                    <div className="space-y-3">
                      {group.items.map((item) => (
                        <article
                          key={item.id}
                          onClick={() => s.navigateFullscreenVideo(item)}
                          className="flex items-start gap-2.5"
                        >
                          <div className="relative w-[138px] shrink-0 aspect-video rounded-[8px] overflow-hidden bg-black">
                            <img
                              src={item.poster}
                              alt={item.title}
                              loading="lazy"
                              className="w-full h-full object-cover"
                            />
                            <span className="absolute bottom-1.5 right-1 px-1 rounded-[2px] bg-black/85 text-white text-[9px] font-bold tabular">
                              {item.duration}
                            </span>
                          </div>

                          <div className="flex-1 min-w-0 space-y-0.5">
                            <div className="flex items-start justify-between gap-1">
                              <strong className="text-[12.5px] font-bold text-[var(--text-primary)] line-clamp-2 leading-snug">
                                {item.title}
                              </strong>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  s.handleUnsave(item);
                                }}
                                aria-label={`Remove ${item.title}`}
                                className="w-6 h-6 rounded-full text-[var(--text-tertiary)] grid place-items-center shrink-0"
                              >
                                <BookmarkRemoveRoundedIcon sx={{ fontSize: 13 }} />
                              </button>
                            </div>
                            <div className="flex items-center gap-1 text-[10.5px] text-[var(--text-secondary)] truncate">
                              <span>{item.creator}</span>
                              <Icon name="verified" size={10} className="text-[#0d7a3e]" />
                              <span>· {item.viewsCountLabel || item.sourceSection}</span>
                            </div>
                            <p className="text-[11px] text-[var(--text-tertiary)] line-clamp-1">
                              {item.description || item.subtitle}
                            </p>
                          </div>
                        </article>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            )}
          </m.div>
        ) : props.sectionMode === "history" ? (
          <m.div
            key={`mobile-history-${s.sourceTab}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: RV_EASE }}
            className="space-y-4"
          >
            {(s.sourceScopedHistory.length > 0 || s.lastClearedHistory) && (
              <div className="flex items-center justify-end">
                {s.lastClearedHistory && s.sourceScopedHistory.length === 0 ? (
                  <button
                    type="button"
                    onClick={s.handleRestoreHistory}
                    className="h-7.5 px-3 rounded-full bg-[#0d7a3e] text-white text-[11px] font-bold shrink-0"
                  >
                    Undo Clear
                  </button>
                ) : (
                  s.sourceScopedHistory.length > 0 && (
                    <button
                      type="button"
                      onClick={s.handleClearAllHistory}
                      className="h-7.5 px-3 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[#c81e32] text-[11px] font-bold inline-flex items-center gap-1 shrink-0"
                    >
                      <DeleteOutlineRoundedIcon sx={{ fontSize: 13 }} />
                      <span>Clear watch history</span>
                    </button>
                  )
                )}
              </div>
            )}

            {s.historyShorts.length === 0 && s.historyVideoGroups.length === 0 ? (
              <div className="p-7 rounded-[8px] border border-dashed border-[var(--border-strong)] bg-[#f8fafc] dark:bg-white/[0.02] text-center space-y-1.5">
                <span className="w-10 h-10 rounded-full bg-[#c81e32]/10 text-[#c81e32] mx-auto grid place-items-center">
                  <HistoryRoundedIcon sx={{ fontSize: 20 }} />
                </span>
                <strong className="block text-[13.5px] font-bold text-[var(--text-primary)]">
                  No watch history in {s.sourceTab === "all" ? "Watch History" : s.sourceTab}
                </strong>
              </div>
            ) : (
              <div className="space-y-5">
                {s.historyShorts.length > 0 && (
                  <ShortsShelfCarousel compact itemsCount={s.historyShorts.length}>
                    {s.historyShorts.map((shortItem) => (
                      <article
                        key={shortItem.id}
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
                        className="w-[114px] shrink-0 space-y-1.5"
                      >
                        <div className="relative aspect-[9/16] rounded-[8px] overflow-hidden bg-black border border-[var(--border-subtle)]">
                          <img
                            src={shortItem.poster}
                            alt={shortItem.title}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute top-1 right-1 z-10">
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
                        <strong className="block text-[11.5px] font-bold text-[var(--text-primary)] line-clamp-2 leading-tight">
                          {shortItem.title}
                        </strong>
                        <span className="block text-[10px] text-[var(--text-tertiary)] truncate">
                          {shortItem.creator}
                        </span>
                      </article>
                    ))}
                  </ShortsShelfCarousel>
                )}

                {s.historyVideoGroups.map((group) => (
                  <section key={group.label} className="space-y-2.5">
                    <h3 className="text-[13px] font-bold text-[var(--text-primary)]">{group.label}</h3>

                    <div className="space-y-3">
                      <AnimatePresence initial={false}>
                        {group.items.map((item) => (
                          <m.div
                            key={item.id}
                            layout
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.18, ease: RV_EASE }}
                            className="relative overflow-hidden rounded-[8px]"
                          >
                            <div className="absolute inset-y-0 right-0 w-28 bg-[#c81e32] text-white flex items-center justify-end pr-4 gap-1 text-[11.5px] font-bold rounded-[8px]">
                              <DeleteOutlineRoundedIcon sx={{ fontSize: 16 }} />
                              <span>Delete</span>
                            </div>

                            <m.article
                              drag="x"
                              dragConstraints={{ left: -104, right: 0 }}
                              dragElastic={0.08}
                              dragSnapToOrigin
                              onDragEnd={(_, info) => {
                                if (info.offset.x < -66 || info.velocity.x < -360) {
                                  s.handleRemoveHistoryItem(item.id, item.title);
                                }
                              }}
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
                                  kind:
                                    item.sourceSection === "Opportunities" ? "opportunity" : "property",
                                  insightSlug: item.insightSlug,
                                })
                              }
                              className="relative z-10 flex items-start gap-2.5 bg-white dark:bg-[#141724] touch-pan-y"
                            >
                              <div className="relative w-[138px] shrink-0 aspect-video rounded-[8px] overflow-hidden bg-black">
                                <img
                                  src={item.poster}
                                  alt={item.title}
                                  className="w-full h-full object-cover"
                                />
                                <span className="absolute bottom-1.5 right-1 px-1 rounded-[2px] bg-black/85 text-white text-[9px] font-bold tabular">
                                  {item.duration}
                                </span>
                                <div className="absolute inset-x-0 bottom-0 h-[2.5px] bg-white/25">
                                  <div
                                    style={{ width: `${item.progressPct}%` }}
                                    className="h-full bg-[#c81e32]"
                                  />
                                </div>
                              </div>

                              <div className="flex-1 min-w-0 space-y-0.5 py-0.5">
                                <div className="flex items-start justify-between gap-1">
                                  <strong className="text-[12.5px] font-bold text-[var(--text-primary)] line-clamp-2 leading-snug">
                                    {item.title}
                                  </strong>
                                  <HistoryMoreMenu
                                    compact
                                    isSaved={s.isTargetSaved(item.targetId)}
                                    onSave={() => s.handleToggleHistorySave(item)}
                                    onShare={() => s.handleShareHistoryItem(item)}
                                    onRemove={() => s.handleRemoveHistoryItem(item.id, item.title)}
                                  />
                                </div>
                                <div className="flex items-center gap-1 text-[10.5px] text-[var(--text-secondary)] truncate">
                                  <span>{item.creator}</span>
                                  <Icon name="verified" size={10} className="text-[#0d7a3e]" />
                                  <span>· {item.viewsCountLabel || item.sourceSection}</span>
                                </div>
                                <p className="text-[11px] text-[var(--text-tertiary)] line-clamp-1">
                                  {item.description || item.locationOrMeta}
                                </p>
                              </div>
                            </m.article>
                          </m.div>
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
            key={`mobile-polls-${s.sourceTab}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: RV_EASE }}
            className="space-y-3"
          >
            <div className="flex items-center gap-1.5 flex-wrap text-[11px]">
              <span className="h-6.5 px-2.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[var(--text-primary)] font-bold inline-flex items-center gap-1 tabular">
                <PollRoundedIcon sx={{ fontSize: 13 }} className="text-[#c81e32]" />
                <span>{s.pollsSummary.totalPolls} Polls</span>
              </span>
              <span className="h-6.5 px-2.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[var(--text-secondary)] font-medium inline-flex items-center tabular">
                {s.pollsSummary.totalVotes.toLocaleString()} Votes
              </span>
              <span className="h-6.5 px-2.5 rounded-full bg-[#0d7a3e]/10 text-[#0d7a3e] dark:text-[#34d399] font-bold inline-flex items-center gap-1 tabular">
                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                <span>{s.pollsSummary.livePolls} Live</span>
              </span>
            </div>

            <div className="relative">
              <SearchRoundedIcon
                sx={{ fontSize: 15 }}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] pointer-events-none"
              />
              <input
                value={s.pollSearch}
                onChange={(e) => s.setPollSearch(e.target.value)}
                placeholder="Search polls or videos..."
                aria-label="Search polls"
                className="w-full h-9 pl-8.5 pr-8 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[12px] text-[var(--text-primary)] focus:outline-none"
              />
            </div>

            {s.filteredPolls.length === 0 ? (
              <div className="p-7 rounded-[8px] border border-dashed border-[var(--border-strong)] bg-[#f8fafc] dark:bg-white/[0.02] text-center space-y-1.5">
                <span className="w-10 h-10 rounded-full bg-[#c81e32]/10 text-[#c81e32] mx-auto grid place-items-center">
                  <PollRoundedIcon sx={{ fontSize: 20 }} />
                </span>
                <strong className="block text-[13.5px] font-bold text-[var(--text-primary)]">
                  No Opportunities polls found
                </strong>
              </div>
            ) : (
              <div className="space-y-3">
                {s.filteredPolls.map((poll) => (
                  <article
                    key={poll.id}
                    className="rounded-[8px] border border-[var(--border-subtle)] bg-white dark:bg-[#141724] p-3 space-y-2.5"
                  >
                    <button
                      type="button"
                      onClick={() => s.navigateToPollVideo(poll)}
                      className="w-full flex items-center gap-2.5 pb-2.5 border-b border-[var(--border-subtle)] text-left"
                    >
                      <div
                        className={`relative shrink-0 rounded-[4px] overflow-hidden bg-black ${
                          poll.targetFormat === "portrait" ? "w-10 aspect-[9/14]" : "w-16 aspect-video"
                        }`}
                      >
                        <img
                          src={poll.targetPoster}
                          alt={poll.targetTitle}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute bottom-0.5 right-0.5 px-1 rounded-[2px] bg-black/80 text-white text-[8.5px] font-bold tabular">
                          {poll.targetDuration}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="block text-[10px] font-bold text-[#c81e32]">
                          {poll.targetFormat === "portrait" ? "Short" : "Video"} · {poll.sourceSection}
                        </span>
                        <strong className="block text-[12px] font-bold text-[var(--text-primary)] truncate">
                          {poll.targetTitle}
                        </strong>
                        <span className="block text-[10.5px] text-[var(--text-tertiary)] truncate">
                          {poll.targetCreator} · {poll.targetSubtitle}
                        </span>
                      </div>
                      <PlayArrowRoundedIcon
                        sx={{ fontSize: 18 }}
                        className="text-[var(--text-tertiary)] shrink-0"
                      />
                    </button>

                    <strong className="block text-[13px] font-bold text-[var(--text-primary)] leading-snug">
                      {poll.question}
                    </strong>

                    <div className="space-y-1.5">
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
                            className={`relative w-full overflow-hidden rounded-[6px] border px-2.5 py-2 text-left transition ${
                              isVoted
                                ? "border-[#c81e32]/65 bg-[#c81e32]/[0.03]"
                                : "border-[var(--border-subtle)] bg-[#f8fafc]/70 dark:bg-white/[0.02]"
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
                            <div className="relative z-10 flex items-center justify-between gap-2">
                              <div className="flex items-center gap-1.5 min-w-0">
                                {isVoted ? (
                                  <CheckCircleRoundedIcon
                                    sx={{ fontSize: 14 }}
                                    className="text-[#c81e32] shrink-0"
                                  />
                                ) : (
                                  <span className="w-3 h-3 rounded-full border border-[var(--border-strong)] shrink-0" />
                                )}
                                <span
                                  className={`text-[11.5px] truncate ${
                                    isVoted || isLeading
                                      ? "font-bold text-[var(--text-primary)]"
                                      : "font-medium text-[var(--text-secondary)]"
                                  }`}
                                >
                                  {opt.label}
                                </span>
                              </div>
                              <span
                                className={`text-[11px] font-bold shrink-0 tabular ${
                                  isVoted ? "text-[#c81e32]" : "text-[var(--text-primary)]"
                                }`}
                              >
                                {pct}%
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-1 text-[10.5px] text-[var(--text-tertiary)]">
                      <div className="flex items-center gap-1.5 flex-wrap tabular">
                        <span
                          className={`px-1.5 py-0.5 rounded-[3px] font-bold ${
                            poll.status === "Live"
                              ? "bg-[#0d7a3e]/10 text-[#0d7a3e] dark:text-[#34d399]"
                              : "bg-[#e2e8f0]/70 dark:bg-white/[0.08] text-[var(--text-tertiary)]"
                          }`}
                        >
                          {poll.status}
                        </span>
                        <span>{poll.totalVotes} votes</span>
                        <span>· {poll.createdAt}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => s.handleDeletePoll(poll)}
                        className="h-6.5 px-2 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] text-[10.5px] font-bold text-[#c81e32] inline-flex items-center gap-1 border-0"
                      >
                        <DeleteOutlineRoundedIcon sx={{ fontSize: 12 }} />
                        <span>Delete</span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </m.div>
        ) : (
          <m.div
            key={`mobile-comments-${s.sourceTab}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: RV_EASE }}
            className="space-y-3"
          >
            <div className="relative">
              <SearchRoundedIcon
                sx={{ fontSize: 15 }}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] pointer-events-none"
              />
              <input
                value={s.commentSearch}
                onChange={(e) => s.setCommentSearch(e.target.value)}
                placeholder="Search comments..."
                aria-label="Search comments"
                className="w-full h-9 pl-8.5 pr-8 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[12px] text-[var(--text-primary)] focus:outline-none"
              />
            </div>

            {s.filteredComments.length === 0 ? (
              <div className="p-7 rounded-[8px] border border-dashed border-[var(--border-strong)] bg-[#f8fafc] dark:bg-white/[0.02] text-center space-y-1.5">
                <span className="w-10 h-10 rounded-full bg-[#c81e32]/10 text-[#c81e32] mx-auto grid place-items-center">
                  <ChatBubbleOutlineRoundedIcon sx={{ fontSize: 20 }} />
                </span>
                <strong className="block text-[13.5px] font-bold text-[var(--text-primary)]">
                  No comments found in {s.sourceTab === "all" ? "Comments" : s.sourceTab}
                </strong>
              </div>
            ) : (
              <div className="space-y-2.5">
                {s.filteredComments.map((cmt) => {
                  const isVoice = Boolean(cmt.audioUrl || cmt.audioDurationSec);

                  return (
                    <article
                      key={cmt.id}
                      onClick={() => s.navigateToCommentSection(cmt)}
                      className="rounded-[8px] border border-[var(--border-subtle)] bg-white dark:bg-[#141724] p-3 space-y-2.5"
                    >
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
                        className="w-full flex items-center gap-2.5 pb-2 border-b border-[var(--border-subtle)] text-left"
                      >
                        <div
                          className={`relative shrink-0 rounded-[4px] overflow-hidden bg-black ${
                            cmt.targetFormat === "portrait" ? "w-9 aspect-[9/14]" : "w-14 aspect-video"
                          }`}
                        >
                          <img
                            src={cmt.targetPoster}
                            alt={cmt.targetTitle}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="block text-[10px] font-bold text-[#c81e32]">
                            {cmt.targetFormat === "portrait" ? "Short" : "Video"} · {cmt.sourceSection}
                          </span>
                          <strong className="block text-[12px] font-bold text-[var(--text-primary)] truncate">
                            {cmt.targetTitle}
                          </strong>
                        </div>
                        <PlayArrowRoundedIcon sx={{ fontSize: 18 }} className="text-[var(--text-tertiary)] shrink-0" />
                      </button>

                      {cmt.text && (
                        <p className="border-l-2 border-[#c81e32] pl-2.5 text-[12.5px] font-medium text-[var(--text-primary)] leading-relaxed">
                          {cmt.text}
                        </p>
                      )}
                      {isVoice && (
                        <div className="border-l-2 border-[#0d7a3e] pl-2.5 space-y-1">
                          <div className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0d7a3e]">
                            <GraphicEqRoundedIcon sx={{ fontSize: 14 }} />
                            <span>Voice Note</span>
                          </div>
                          {cmt.transcript && (
                            <p className="text-[12px] text-[var(--text-secondary)]">{cmt.transcript}</p>
                          )}
                        </div>
                      )}

                      <div
                        className="flex items-center justify-between gap-2 pt-1 text-[11px] text-[var(--text-tertiary)]"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <span>{cmt.createdAt}</span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => s.navigateToCommentSection(cmt, true)}
                            className="h-6.5 px-2 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] text-[10.5px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1"
                          >
                            <EditRoundedIcon sx={{ fontSize: 12 }} />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => s.handleDeleteComment(cmt)}
                            className="h-6.5 px-2 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] text-[10.5px] font-bold text-[#c81e32] inline-flex items-center gap-1"
                          >
                            <DeleteOutlineRoundedIcon sx={{ fontSize: 12 }} />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>
                    </article>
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
