import { useEffect, useMemo } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m } from "framer-motion";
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

export function MobileEngagementHub(props: InsightEngagementHubProps) {
  const { embedded = false, layoutPrefix = "mobile-eng" } = props;
  const c = useEngagementController(props);

  return (
    <section
      className={
        embedded
          ? "space-y-3.5"
          : "bg-white dark:bg-[var(--bg-elevated)] rounded-[8px] border border-[var(--border-subtle)] shadow-[var(--shadow-xs)] p-3.5 space-y-3.5"
      }
    >
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]">
        <h2 className="text-[14.5px] font-bold tracking-[-0.015em] text-[var(--text-primary)] truncate">
          {c.activeTab === "comments"
            ? `${c.totalCommentCount} Comments`
            : `${c.relevantPolls.length} Live Polls`}
        </h2>

        <div
          className="inline-flex items-center p-0.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] border border-[var(--border-subtle)] shrink-0"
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
                className={`relative isolate h-7 px-2.5 rounded-full text-[11px] inline-flex items-center gap-1 whitespace-nowrap shrink-0 border-0 transition ${
                  active ? "text-white font-bold" : "text-[var(--text-secondary)] font-medium"
                }`}
              >
                {active && (
                  <m.span
                    layoutId={`${layoutPrefix}-pill`}
                    transition={RV_SPRING}
                    className="absolute inset-0 z-0 rounded-full bg-[#c81e32]"
                  />
                )}
                <span className="relative z-10 inline-flex items-center">
                  {tab.id === "comments" ? (
                    <ChatBubbleOutlineRoundedIcon sx={{ fontSize: 13 }} />
                  ) : (
                    <PollRoundedIcon sx={{ fontSize: 13 }} />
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
            key="mobile-eng-comments"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: RV_EASE }}
            className="space-y-4"
          >
            <div className="flex items-start gap-2.5">
              <img
                src={AVATARS.arjunKapoor}
                alt="Your avatar"
                className="w-8 h-8 rounded-full object-cover border border-[var(--border-subtle)] shrink-0 mt-0.5"
              />

              <div className="flex-1 min-w-0 space-y-2">
                {c.voiceRecorder.recording ? (
                  <div className="px-2.5 py-2 rounded-[4px] bg-[#c81e32]/10 border border-[#c81e32]/35 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-2 h-2 rounded-full bg-[#c81e32] animate-pulse shrink-0" />
                      <span className="text-[11.5px] font-bold text-[#c81e32] tabular">
                        {formatAudioClock(c.voiceRecorder.elapsedSec)}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={c.voiceRecorder.cancelRecording}
                        className="h-7 px-2.5 rounded-full bg-white dark:bg-[#141724] border border-[var(--border-subtle)] text-[11px] font-bold text-[var(--text-secondary)]"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => c.voiceRecorder.stopRecording(c.draftText)}
                        className="h-7 px-2.5 rounded-full bg-[#c81e32] text-white text-[11px] font-bold inline-flex items-center gap-1"
                      >
                        <StopCircleRoundedIcon sx={{ fontSize: 13 }} />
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
                    placeholder="Add a comment..."
                    className="w-full py-1 px-0 bg-transparent border-0 border-b border-[var(--border-strong)] focus:border-[#11131a] dark:focus:border-white text-[12.5px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none resize-none transition-colors"
                  />
                )}

                {c.voiceToText.listening && (
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-[#c81e32]">
                    <span className="truncate">
                      {c.voiceToText.interimText || "Listening..."}
                    </span>
                    <button
                      type="button"
                      onClick={c.voiceToText.stop}
                      className="underline bg-transparent border-0 p-0 text-current shrink-0"
                    >
                      Stop
                    </button>
                  </div>
                )}

                {c.voiceRecorder.clip && (
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-[10px] font-bold text-[#0d7a3e]">
                      <span>Voice Ready</span>
                      <button
                        type="button"
                        onClick={c.voiceRecorder.clearClip}
                        className="text-[#c81e32] inline-flex items-center gap-0.5 bg-transparent border-0 p-0"
                      >
                        <DeleteOutlineRoundedIcon sx={{ fontSize: 13 }} />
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
                  <div className="flex items-center justify-between gap-1.5">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={c.voiceToText.toggle}
                        className={`h-7 px-2 rounded-full border text-[10.5px] font-bold inline-flex items-center gap-1 transition ${
                          c.voiceToText.listening
                            ? "bg-[#c81e32] border-[#c81e32] text-white"
                            : "bg-transparent border-[var(--border-subtle)] text-[var(--text-secondary)]"
                        }`}
                      >
                        {c.voiceToText.listening ? (
                          <MicOffRoundedIcon sx={{ fontSize: 13 }} />
                        ) : (
                          <MicRoundedIcon sx={{ fontSize: 13 }} />
                        )}
                        <span>{c.voiceToText.listening ? "Stop" : "Voice"}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          c.setComposerFocused(true);
                          void c.voiceRecorder.startRecording();
                        }}
                        className="h-7 px-2 rounded-full bg-transparent border border-[var(--border-subtle)] text-[10.5px] font-bold text-[var(--text-secondary)] inline-flex items-center gap-1"
                      >
                        <GraphicEqRoundedIcon sx={{ fontSize: 13 }} className="text-[#0d7a3e]" />
                        <span>Audio</span>
                      </button>
                    </div>

                    {c.composerActionsOpen && (
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={c.handleCancelComment}
                          className="h-7 px-2.5 rounded-full bg-transparent text-[11px] font-bold text-[var(--text-secondary)]"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={c.handleSendComment}
                          disabled={!c.draftText.trim() && !c.voiceRecorder.clip}
                          className="h-7 px-3 rounded-full bg-[#c81e32] disabled:bg-[#f1f5f9] dark:disabled:bg-white/[0.08] disabled:text-[var(--text-tertiary)] text-white text-[11px] font-bold rv-pressable"
                        >
                          Comment
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {c.typingParentId && (
              <div className="flex items-center gap-2 text-[11px] text-[var(--text-secondary)]">
                <span className="w-2 h-2 rounded-full bg-[#0d7a3e] animate-pulse" />
                <span>
                  <strong className="font-bold text-[var(--text-primary)]">
                    {props.authorName}
                  </strong>{" "}
                  is replying...
                </span>
              </div>
            )}

            <div className="space-y-4">
              {c.commentThreads.map((group, idx) => (
                <CommentThreadView
                  key={group.root.id}
                  group={group}
                  groupIndex={idx}
                  compact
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
            key="mobile-eng-polls"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: RV_EASE }}
            className="space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11.5px] font-medium text-[var(--text-secondary)]">
                Vote to see live consensus
              </span>
              <button
                type="button"
                onClick={() => c.setCreatingPoll((v) => !v)}
                className="h-7 px-2.5 rounded-full bg-transparent border border-[var(--border-subtle)] text-[11px] font-bold text-[#c81e32] inline-flex items-center gap-1"
              >
                <Icon name={c.creatingPoll ? "close" : "plus"} size={11} />
                <span>{c.creatingPoll ? "Cancel" : "Create Poll"}</span>
              </button>
            </div>

            <AnimatePresence initial={false}>
              {c.creatingPoll && (
                <m.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2, ease: RV_EASE }}
                  className="overflow-hidden"
                >
                  <div className="pb-3 border-b border-[var(--border-subtle)] space-y-2">
                    <input
                      value={c.pollQuestion}
                      onChange={(e) => c.setPollQuestion(e.target.value)}
                      placeholder="Ask a poll question..."
                      className="w-full h-9 px-2.5 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] focus:border-[#c81e32] text-[12px] text-[var(--text-primary)] focus:outline-none"
                    />
                    <div className="space-y-1.5">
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
                            className="flex-1 h-8.5 px-2.5 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] focus:border-[#c81e32] text-[12px] text-[var(--text-primary)] focus:outline-none"
                          />
                          {c.pollOptions.length > 2 && (
                            <button
                              type="button"
                              onClick={() =>
                                c.setPollOptions((prev) => prev.filter((_, i) => i !== idx))
                              }
                              aria-label="Remove poll option"
                              className="w-8 h-8 rounded-[4px] border border-[var(--border-subtle)] text-[var(--text-tertiary)] grid place-items-center shrink-0"
                            >
                              <Icon name="close" size={12} />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center justify-between gap-2 pt-0.5">
                      {c.pollOptions.length < 4 ? (
                        <button
                          type="button"
                          onClick={() => c.setPollOptions((prev) => [...prev, ""])}
                          className="text-[11px] font-bold text-[var(--text-secondary)] inline-flex items-center gap-1 bg-transparent border-0 p-0"
                        >
                          <Icon name="plus" size={11} />
                          <span>Add Option</span>
                        </button>
                      ) : (
                        <span />
                      )}
                      <button
                        type="button"
                        onClick={c.handleCreatePoll}
                        className="h-7.5 px-3.5 rounded-full bg-[#c81e32] text-white text-[11px] font-bold"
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
                <div key={poll.id} className="py-3 first:pt-0 last:pb-0">
                  <AnimatedPollCard
                    poll={poll}
                    compact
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

export function MobileSidebarPulse({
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
    <div className="bg-white dark:bg-[var(--bg-elevated)] rounded-[8px] border border-[var(--border-subtle)] p-3.5 shadow-[var(--shadow-xs)] space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="w-2 h-2 rounded-full bg-[#0d7a3e] shrink-0" />
          <span className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[var(--text-tertiary)] truncate">
            Live Poll &amp; Comments
          </span>
        </div>
        <button
          type="button"
          onClick={() => onOpenEngagement("comments")}
          className="text-[11px] font-bold text-[#c81e32] bg-transparent border-0 p-0 shrink-0"
        >
          View Comments
        </button>
      </div>

      {adminPolls.length > 0 ? (
        <div className="divide-y divide-[var(--border-subtle)]">
          {adminPolls.map((poll) => (
            <div key={poll.id} className="py-2 first:pt-0 last:pb-0">
              <AnimatedPollCard
                poll={poll}
                compact
                onVoted={() => onFeedbackToast?.("Poll vote saved.")}
              />
            </div>
          ))}
        </div>
      ) : (
        <p className="text-[11.5px] text-[var(--text-secondary)]">
          No admin poll active for this insight yet.
        </p>
      )}

    </div>
  );
}

export function MobileEngagementDialog({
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
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[220] bg-slate-950/75 backdrop-blur-md flex items-end justify-center p-0"
        >
          <m.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.22, ease: RV_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-h-[86dvh] flex flex-col bg-white dark:bg-[#141724] rounded-t-[8px] border-t border-[var(--border-subtle)] shadow-[0_-16px_40px_rgba(15,23,42,0.35)] overflow-hidden"
          >
            <div className="px-3.5 py-3 bg-[#f8fafc] dark:bg-white/[0.03] border-b border-[var(--border-subtle)] flex items-center justify-between gap-2.5 shrink-0">
              <div className="min-w-0">
                <strong className="block text-[13.5px] font-bold text-[var(--text-primary)] truncate">
                  Insights · Comments &amp; Polls
                </strong>
                <span className="block text-[10.5px] text-[var(--text-tertiary)] truncate">
                  {articleTitle}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close comments and polls dialog"
                className="w-7.5 h-7.5 rounded-full bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] text-[var(--text-secondary)] grid place-items-center shrink-0"
              >
                <Icon name="close" size={14} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-3.5 pb-[max(20px,env(safe-area-inset-bottom))]">
              <MobileEngagementHub
                embedded
                articleId={articleId}
                articleTitle={articleTitle}
                authorName={authorName}
                authorRole={authorRole}
                authorAvatar={authorAvatar}
                initialTab={initialTab}
                onFeedbackToast={onFeedbackToast}
                layoutPrefix="mobile-dialog-eng"
              />
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
