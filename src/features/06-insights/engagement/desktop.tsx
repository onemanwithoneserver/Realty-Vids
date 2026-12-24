import { useEffect, useMemo } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import ChatBubbleOutlineRoundedIcon from "@mui/icons-material/ChatBubbleOutlineRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import GraphicEqRoundedIcon from "@mui/icons-material/GraphicEqRounded";
import MicOffRoundedIcon from "@mui/icons-material/MicOffRounded";
import MicRoundedIcon from "@mui/icons-material/MicRounded";
import PollRoundedIcon from "@mui/icons-material/PollRounded";
import StopCircleRoundedIcon from "@mui/icons-material/StopCircleRounded";
import { Icon, RV_EASE, RV_SPRING } from "../../../components/common";
import { AVATARS } from "../../../lib/assets";
import {
  formatAudioClock,
  getAdminPollsForArticle,
  useInsightsEngagementStore,
} from "../../../lib/insights-engagement-store";
import {
  AnimatedPollCard,
  AudioMessagePlayer,
  CommentThreadView,
  useEngagementController,
  type EngagementPanelTab,
  type InsightEngagementDialogProps,
  type InsightEngagementHubProps,
  type InsightSidebarPulseProps,
} from "./data";

const TABS: readonly { id: EngagementPanelTab; label: string }[] = [
  { id: "comments", label: "Comments" },
  { id: "polls", label: "Polls" },
];

export function DesktopEngagementHub(props: InsightEngagementHubProps) {
  const { embedded = false, layoutPrefix = "desktop-eng" } = props;
  const reduceMotion = useReducedMotion();
  const c = useEngagementController(props);

  const totalPollVotes = useMemo(
    () =>
      c.relevantPolls.reduce(
        (sum, poll) => sum + poll.options.reduce((acc, opt) => acc + opt.votes, 0),
        0,
      ),
    [c.relevantPolls],
  );

  return (
    <section
      className={
        embedded
          ? "space-y-4"
          : "bg-white dark:bg-[var(--bg-elevated)] rounded-[8px] border border-[var(--border-subtle)] shadow-[var(--shadow-xs)] p-4 sm:p-5 space-y-4"
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-2.5 border-b border-[var(--border-subtle)]">
        <div className="flex items-center gap-2.5 min-w-0">
          <h2 className="text-[16px] font-bold tracking-[-0.015em] text-[var(--text-primary)] truncate">
            {c.activeTab === "comments"
              ? `${c.totalCommentCount} Comments`
              : `${c.relevantPolls.length} Live Polls`}
          </h2>
          {c.activeTab === "polls" && (
            <span className="px-2 py-0.5 rounded-full bg-[#0d7a3e]/10 text-[#0d7a3e] dark:text-[#34d399] text-[10.5px] font-bold tabular shrink-0">
              {totalPollVotes} total votes
            </span>
          )}
        </div>

        <div
          className="inline-flex items-center p-0.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] border border-[var(--border-subtle)]"
          role="tablist"
          aria-label="Comments and Polls tabs"
        >
          {TABS.map((tab) => {
            const active = c.activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => c.setActiveTab(tab.id)}
                className={`relative isolate h-8 px-3.5 rounded-full text-[12px] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer border-0 transition ${active
                    ? "text-white font-bold"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-medium"
                  }`}
              >
                {active && (
                  <m.span
                    layoutId={`${layoutPrefix}-pill`}
                    transition={RV_SPRING}
                    className="absolute inset-0 z-0 rounded-full bg-[#c81e32] shadow-[0_3px_10px_rgba(200,30,50,0.28)]"
                  />
                )}
                <span className="relative z-10 inline-flex items-center">
                  {tab.id === "comments" ? (
                    <ChatBubbleOutlineRoundedIcon sx={{ fontSize: 15 }} />
                  ) : (
                    <PollRoundedIcon sx={{ fontSize: 15 }} />
                  )}
                </span>
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {c.activeTab === "comments" ? (
          <m.div
            key="desktop-eng-comments"
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: RV_EASE }}
            className="space-y-5"
          >
            <div className="flex items-start gap-3">
              <img
                src={AVATARS.arjunKapoor}
                alt="Your avatar"
                className="w-9 h-9 rounded-full object-cover border border-[var(--border-subtle)] shrink-0 mt-0.5"
              />

              <div className="flex-1 min-w-0 space-y-2.5">
                {c.voiceRecorder.recording ? (
                  <div className="px-3 py-2 rounded-[4px] bg-[#c81e32]/10 border border-[#c81e32]/35 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0 flex-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#c81e32] animate-pulse shrink-0" />
                      <span className="text-[12px] font-bold text-[#c81e32] tabular shrink-0">
                        Recording {formatAudioClock(c.voiceRecorder.elapsedSec)}
                      </span>
                      <div className="flex items-center gap-0.5 h-5 flex-1 max-w-[180px]">
                        {c.voiceRecorder.liveBars.map((h, i) => (
                          <span
                            key={i}
                            style={{ height: `${Math.max(25, h)}%` }}
                            className="flex-1 rounded-full bg-[#c81e32]/75 transition-all"
                          />
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={c.voiceRecorder.cancelRecording}
                        className="h-7.5 px-3 rounded-full bg-white dark:bg-[#141724] border border-[var(--border-subtle)] text-[11.5px] font-bold text-[var(--text-secondary)] cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => c.voiceRecorder.stopRecording(c.draftText)}
                        className="h-7.5 px-3 rounded-full bg-[#c81e32] text-white text-[11.5px] font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <StopCircleRoundedIcon sx={{ fontSize: 14 }} />
                        <span>Stop</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <textarea
                    rows={c.composerActionsOpen ? 2 : 1}
                    value={c.draftText}
                    onFocus={() => c.setComposerFocused(true)}
                    onChange={(e) => c.setDraftText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        c.handleSendComment();
                      }
                    }}
                    placeholder="Add a comment..."
                    className="w-full py-1.5 px-0 bg-transparent border-0 border-b border-[var(--border-strong)] focus:border-[#11131a] dark:focus:border-white text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none resize-none transition-colors"
                  />
                )}

                {c.voiceToText.listening && (
                  <div className="flex items-center justify-between gap-2 text-[11.5px]">
                    <span className="text-[#c81e32] font-bold truncate">
                      {c.voiceToText.interimText
                        ? `Transcribing: "${c.voiceToText.interimText}"`
                        : c.voiceToText.simulated
                          ? "Listening (voice-to-text preview)..."
                          : "Listening to microphone..."}
                    </span>
                    <button
                      type="button"
                      onClick={c.voiceToText.stop}
                      className="text-[11px] font-bold text-[#c81e32] underline cursor-pointer shrink-0 bg-transparent border-0"
                    >
                      Stop
                    </button>
                  </div>
                )}

                {c.voiceRecorder.clip && (
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#0d7a3e] dark:text-[#34d399]">
                        Voice Comment Ready
                      </span>
                      <button
                        type="button"
                        onClick={c.voiceRecorder.clearClip}
                        aria-label="Remove recorded audio"
                        className="text-[11px] font-bold text-[#c81e32] inline-flex items-center gap-0.5 cursor-pointer bg-transparent border-0"
                      >
                        <DeleteOutlineRoundedIcon sx={{ fontSize: 14 }} />
                        <span>Remove</span>
                      </button>
                    </div>
                    <AudioMessagePlayer
                      audioUrl={c.voiceRecorder.clip.audioUrl}
                      durationSec={c.voiceRecorder.clip.durationSec}
                      waveform={c.voiceRecorder.clip.waveform}
                      transcript={c.voiceRecorder.clip.transcript}
                      compact
                    />
                  </div>
                )}

                {!c.voiceRecorder.recording && (
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={c.voiceToText.toggle}
                        className={`h-7.5 px-2.5 rounded-full border text-[11.5px] font-bold inline-flex items-center gap-1 cursor-pointer transition rv-pressable ${c.voiceToText.listening
                            ? "bg-[#c81e32] border-[#c81e32] text-white"
                            : "bg-transparent border-[var(--border-subtle)] hover:border-[#c81e32]/50 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                          }`}
                      >
                        {c.voiceToText.listening ? (
                          <MicOffRoundedIcon sx={{ fontSize: 14 }} />
                        ) : (
                          <MicRoundedIcon sx={{ fontSize: 14 }} />
                        )}
                        <span>{c.voiceToText.listening ? "Stop Mic" : "Voice to Text"}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          c.setComposerFocused(true);
                          void c.voiceRecorder.startRecording();
                        }}
                        className="h-7.5 px-2.5 rounded-full bg-transparent border border-[var(--border-subtle)] hover:border-[#0d7a3e]/50 text-[11.5px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1 cursor-pointer transition rv-pressable"
                      >
                        <GraphicEqRoundedIcon sx={{ fontSize: 14 }} className="text-[#0d7a3e]" />
                        <span>Audio</span>
                      </button>
                    </div>

                    <AnimatePresence initial={false}>
                      {c.composerActionsOpen && (
                        <m.div
                          initial={{ opacity: 0, x: 8 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 6 }}
                          transition={{ duration: 0.16 }}
                          className="flex items-center gap-2 shrink-0"
                        >
                          <button
                            type="button"
                            onClick={c.handleCancelComment}
                            className="h-8 px-3 rounded-full bg-transparent hover:bg-[#f1f5f9] dark:hover:bg-white/[0.08] text-[12px] font-bold text-[var(--text-secondary)] cursor-pointer transition"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            onClick={c.handleSendComment}
                            disabled={!c.draftText.trim() && !c.voiceRecorder.clip}
                            className="h-8 px-4 rounded-full bg-[#c81e32] hover:bg-[#ad1729] disabled:bg-[#f1f5f9] dark:disabled:bg-white/[0.08] disabled:text-[var(--text-tertiary)] text-white text-[12px] font-bold cursor-pointer disabled:cursor-not-allowed transition rv-pressable"
                          >
                            Comment
                          </button>
                        </m.div>
                      )}
                    </AnimatePresence>
                  </div>
                )}
              </div>
            </div>

            {c.typingParentId && (
              <div className="flex items-center gap-2 text-[11.5px] text-[var(--text-secondary)]">
                <span className="w-2 h-2 rounded-full bg-[#0d7a3e] animate-pulse" />
                <span>
                  <strong className="font-bold text-[var(--text-primary)]">
                    {props.authorName}
                  </strong>{" "}
                  is replying in thread...
                </span>
              </div>
            )}

            <div className="space-y-5 max-h-[460px] overflow-y-auto no-scrollbar pr-1">
              {c.commentThreads.map((group, idx) => (
                <CommentThreadView
                  key={group.root.id}
                  group={group}
                  groupIndex={idx}
                  activeReplyId={c.activeReplyId}
                  expandedThread={c.expandedThreads.has(group.root.id)}
                  onToggleThread={() => c.toggleThread(group.root.id)}
                  onSetReplyId={c.setActiveReplyId}
                  onSubmitReply={c.handleSubmitReply}
                />
              ))}
            </div>
          </m.div>
        ) : (
          <m.div
            key="desktop-eng-polls"
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: RV_EASE }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[12.5px] font-medium text-[var(--text-secondary)]">
                Vote to reveal real-time community breakdown
              </span>
              <button
                type="button"
                onClick={() => c.setCreatingPoll((v) => !v)}
                className="h-8 px-3.5 rounded-full bg-transparent border border-[var(--border-subtle)] hover:border-[#c81e32]/50 text-[12px] font-bold text-[#c81e32] inline-flex items-center gap-1 cursor-pointer transition rv-pressable"
              >
                <Icon name={c.creatingPoll ? "close" : "plus"} size={12} />
                <span>{c.creatingPoll ? "Cancel" : "Create Poll"}</span>
              </button>
            </div>

            <AnimatePresence initial={false}>
              {c.creatingPoll && (
                <m.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.22, ease: RV_EASE }}
                  className="overflow-hidden"
                >
                  <div className="pb-4 border-b border-[var(--border-subtle)] space-y-2.5">
                    <input
                      value={c.pollQuestion}
                      onChange={(e) => c.setPollQuestion(e.target.value)}
                      placeholder="Ask the real estate community a poll question..."
                      className="w-full h-9.5 px-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] focus:border-[#c81e32] text-[13px] text-[var(--text-primary)] focus:outline-none"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {c.pollOptions.map((opt, idx) => (
                        <div key={idx} className="flex items-center gap-1.5">
                          <input
                            value={opt}
                            onChange={(e) =>
                              c.setPollOptions((prev) =>
                                prev.map((val, i) => (i === idx ? e.target.value : val)),
                              )
                            }
                            placeholder={`Option ${idx + 1}`}
                            className="flex-1 h-9 px-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] focus:border-[#c81e32] text-[12.5px] text-[var(--text-primary)] focus:outline-none"
                          />
                          {c.pollOptions.length > 2 && (
                            <button
                              type="button"
                              onClick={() =>
                                c.setPollOptions((prev) => prev.filter((_, i) => i !== idx))
                              }
                              aria-label="Remove poll option"
                              className="w-8 h-8 rounded-[4px] bg-transparent border border-[var(--border-subtle)] text-[var(--text-tertiary)] hover:text-[#c81e32] grid place-items-center cursor-pointer shrink-0"
                            >
                              <Icon name="close" size={12} />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center justify-between gap-2 pt-1">
                      {c.pollOptions.length < 4 ? (
                        <button
                          type="button"
                          onClick={() => c.setPollOptions((prev) => [...prev, ""])}
                          className="text-[12px] font-bold text-[var(--text-secondary)] hover:text-[#c81e32] inline-flex items-center gap-1 bg-transparent border-0 p-0 cursor-pointer"
                        >
                          <Icon name="plus" size={13} />
                          <span>Add Option</span>
                        </button>
                      ) : (
                        <span />
                      )}
                      <button
                        type="button"
                        onClick={c.handleCreatePoll}
                        className="h-8 px-4 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white text-[12px] font-bold cursor-pointer rv-pressable"
                      >
                        Publish Poll
                      </button>
                    </div>
                  </div>
                </m.div>
              )}
            </AnimatePresence>

            <div className="divide-y divide-[var(--border-subtle)]">
              {c.relevantPolls.map((poll) => (
                <div key={poll.id} className="py-4 first:pt-0 last:pb-0">
                  <AnimatedPollCard
                    poll={poll}
                    onVoted={() => props.onFeedbackToast?.("Vote recorded.")}
                  />
                </div>
              ))}
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export function DesktopSidebarPulse({
  articleId,
  onOpenEngagement,
  onFeedbackToast,
}: InsightSidebarPulseProps) {
  const store = useInsightsEngagementStore();
  const adminPolls = useMemo(
    () => getAdminPollsForArticle(store.polls, articleId),
    [articleId, store.polls],
  );

  return (
    <div className="bg-white dark:bg-[var(--bg-elevated)] rounded-[8px] border border-[var(--border-subtle)] p-3.5 shadow-[var(--shadow-xs)] space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2 h-2 rounded-full bg-[#0d7a3e] shrink-0" />
          <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--text-tertiary)] truncate">
            Live Poll &amp; Comments
          </span>
        </div>
        <button
          type="button"
          onClick={() => onOpenEngagement("comments")}
          className="text-[11px] font-bold text-[#c81e32] hover:underline bg-transparent border-0 p-0 cursor-pointer shrink-0"
        >
          View Comments
        </button>
      </div>

      {adminPolls.length > 0 ? (
        <div className="divide-y divide-[var(--border-subtle)]">
          {adminPolls.map((poll) => (
            <div key={poll.id} className="py-2.5 first:pt-0 last:pb-0">
              <AnimatedPollCard
                poll={poll}
                compact
                onVoted={() => onFeedbackToast?.("Poll vote saved.")}
              />
            </div>
          ))}
        </div>
      ) : (
        <p className="text-[12px] text-[var(--text-secondary)]">
          No admin poll active for this insight yet.
        </p>
      )}

    </div>
  );
}

export function DesktopEngagementDialog({
  open,
  initialTab,
  articleId,
  articleTitle,
  authorName,
  authorRole,
  authorAvatar,
  onClose,
  onFeedbackToast,
}: InsightEngagementDialogProps) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <m.div
          role="dialog"
          aria-modal="true"
          aria-label="Insights Comments and Polls"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[220] bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-5"
        >
          <m.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.22, ease: RV_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[660px] max-h-[88vh] flex flex-col bg-white dark:bg-[#141724] rounded-[8px] border border-[var(--border-subtle)] shadow-[0_24px_60px_rgba(15,23,42,0.42)] overflow-hidden"
          >
            <div className="px-5 py-3 bg-[#f8fafc] dark:bg-white/[0.03] border-b border-[var(--border-subtle)] flex items-center justify-between gap-3 shrink-0">
              <div className="min-w-0">
                <strong className="block text-[14.5px] font-bold text-[var(--text-primary)] truncate">
                  Insights · Comments &amp; Polls
                </strong>
                <span className="block text-[11px] text-[var(--text-tertiary)] truncate">
                  {articleTitle}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close comments and polls dialog"
                className="w-8 h-8 rounded-full bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[#c81e32] grid place-items-center cursor-pointer shrink-0 transition"
              >
                <Icon name="close" size={14} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              <DesktopEngagementHub
                embedded
                articleId={articleId}
                articleTitle={articleTitle}
                authorName={authorName}
                authorRole={authorRole}
                authorAvatar={authorAvatar}
                initialTab={initialTab}
                onFeedbackToast={onFeedbackToast}
                layoutPrefix="desktop-dialog-eng"
              />
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
