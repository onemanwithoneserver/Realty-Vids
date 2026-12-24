import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import ClosedCaptionRoundedIcon from "@mui/icons-material/ClosedCaptionRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import GraphicEqRoundedIcon from "@mui/icons-material/GraphicEqRounded";
import MicOffRoundedIcon from "@mui/icons-material/MicOffRounded";
import MicRoundedIcon from "@mui/icons-material/MicRounded";
import PauseRoundedIcon from "@mui/icons-material/PauseRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import StopCircleRoundedIcon from "@mui/icons-material/StopCircleRounded";
import ThumbUpAltRoundedIcon from "@mui/icons-material/ThumbUpAltRounded";
import ThumbUpOffAltRoundedIcon from "@mui/icons-material/ThumbUpOffAltRounded";
import { Icon, RV_EASE, RV_SPRING } from "../../../components/common";
import { AVATARS } from "../../../lib/assets";
import {
  addInsightMessage,
  buildWaveformBars,
  createInsightPoll,
  createPlayableVoiceDataUrl,
  formatAudioClock,
  getUserPollsForArticle,
  toggleInsightMessageLike,
  useInsightsEngagementStore,
  useVoiceRecorder,
  useVoiceToText,
  voteInsightPoll,
  type InsightMessage,
  type InsightPoll,
} from "../../../lib/insights-engagement-store";

export type EngagementPanelTab = "comments" | "polls";

export interface InsightEngagementHubProps {
  articleId: string;
  articleTitle: string;
  authorName: string;
  authorRole: string;
  authorAvatar: string;
  onFeedbackToast?: (msg: string) => void;
  initialTab?: EngagementPanelTab;
  compact?: boolean;
  embedded?: boolean;
  layoutPrefix?: string;
}

export interface InsightSidebarPulseProps {
  articleId: string;
  onOpenEngagement: (tab: EngagementPanelTab) => void;
  onFeedbackToast?: (msg: string) => void;
}

export interface InsightEngagementDialogProps {
  open: boolean;
  initialTab: EngagementPanelTab;
  articleId: string;
  articleTitle: string;
  authorName: string;
  authorRole: string;
  authorAvatar: string;
  onClose: () => void;
  onFeedbackToast?: (msg: string) => void;
}

export interface CommentThreadGroup {
  root: InsightMessage;
  replies: InsightMessage[];
}

export const LONG_COMMENT_CHAR_LIMIT = 155;

export function formatHandle(name: string): string {
  return `@${name.toLowerCase().replace(/[^a-z0-9]+/g, ".")}`;
}

export function groupCommentThreads(messages: readonly InsightMessage[]): CommentThreadGroup[] {
  const roots: InsightMessage[] = [];
  const repliesByParent = new Map<string, InsightMessage[]>();

  for (const msg of messages) {
    if (!msg.parentId) {
      roots.push(msg);
    } else {
      const list = repliesByParent.get(msg.parentId) ?? [];
      list.push(msg);
      repliesByParent.set(msg.parentId, list);
    }
  }

  return roots.map((root) => ({
    root,
    replies: repliesByParent.get(root.id) ?? [],
  }));
}

export function AudioMessagePlayer({
  audioUrl,
  durationSec = 6,
  waveform,
  transcript,
  seed = 1,
  compact = false,
}: {
  audioUrl?: string;
  durationSec?: number;
  waveform?: number[];
  transcript?: string;
  seed?: number;
  compact?: boolean;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [speed, setSpeed] = useState<1 | 1.5>(1);
  const [showTranscript, setShowTranscript] = useState(false);

  const resolvedSrc = useMemo(
    () => audioUrl || createPlayableVoiceDataUrl(durationSec, seed),
    [audioUrl, durationSec, seed],
  );
  const bars = useMemo(
    () => (waveform && waveform.length > 0 ? waveform : buildWaveformBars(seed, 22)),
    [seed, waveform],
  );

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    el.playbackRate = speed;
  }, [speed]);

  const togglePlay = () => {
    const el = audioRef.current;
    if (!el) return;
    if (playing) {
      el.pause();
    } else {
      void el.play().catch(() => {});
    }
  };

  const seekByIndex = (idx: number) => {
    const el = audioRef.current;
    if (!el || !el.duration || !Number.isFinite(el.duration)) return;
    const ratio = (idx + 0.5) / bars.length;
    el.currentTime = ratio * el.duration;
    setProgress(ratio * 100);
  };

  return (
    <div className="space-y-1.5 max-w-[400px]">
      <div
        className={`rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] border border-[var(--border-subtle)] flex items-center gap-2 ${
          compact ? "px-2 py-1" : "px-2.5 py-1.5"
        }`}
      >
        <audio
          ref={audioRef}
          src={resolvedSrc}
          preload="metadata"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => {
            setPlaying(false);
            setProgress(0);
            setCurrentTime(0);
          }}
          onTimeUpdate={(e) => {
            const el = e.currentTarget;
            if (el.duration > 0) {
              setProgress((el.currentTime / el.duration) * 100);
              setCurrentTime(el.currentTime);
            }
          }}
        />

        <m.button
          type="button"
          whileTap={{ scale: 0.9 }}
          onClick={togglePlay}
          aria-label={playing ? "Pause audio message" : "Play audio message"}
          className="w-7 h-7 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white grid place-items-center shrink-0 cursor-pointer transition"
        >
          {playing ? (
            <PauseRoundedIcon sx={{ fontSize: 15 }} />
          ) : (
            <PlayArrowRoundedIcon sx={{ fontSize: 16 }} />
          )}
        </m.button>

        <div className="flex-1 min-w-0 flex items-center gap-[2px] h-6">
          {bars.map((height, idx) => {
            const pct = ((idx + 1) / bars.length) * 100;
            const active = pct <= progress;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => seekByIndex(idx)}
                aria-label={`Seek audio to ${Math.round(pct)}%`}
                className="flex-1 h-full flex items-center justify-center bg-transparent border-0 p-0 cursor-pointer"
              >
                <span
                  style={{ height: `${Math.max(22, height)}%` }}
                  className={`w-full max-w-[3px] rounded-full transition-all duration-150 ${
                    active
                      ? "bg-[#c81e32]"
                      : playing
                        ? "bg-[#94a3b8] dark:bg-white/35"
                        : "bg-[#cbd5e1] dark:bg-white/25"
                  }`}
                />
              </button>
            );
          })}
        </div>

        <span className="text-[10.5px] font-bold text-[var(--text-secondary)] tabular shrink-0">
          {playing ? formatAudioClock(currentTime) : formatAudioClock(durationSec)}
        </span>

        <button
          type="button"
          onClick={() => setSpeed((prev) => (prev === 1 ? 1.5 : 1))}
          aria-label="Toggle playback speed"
          className="h-5.5 px-1.5 rounded-full bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] text-[10px] font-bold text-[var(--text-primary)] tabular shrink-0 cursor-pointer"
        >
          {speed}x
        </button>

        {transcript && (
          <button
            type="button"
            onClick={() => setShowTranscript((v) => !v)}
            aria-label={showTranscript ? "Hide transcript" : "Show transcript"}
            title={showTranscript ? "Hide transcript" : "Show transcript"}
            className={`w-6 h-6 rounded-full grid place-items-center shrink-0 cursor-pointer transition ${
              showTranscript
                ? "bg-[#c81e32]/12 text-[#c81e32]"
                : "text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
            }`}
          >
            <ClosedCaptionRoundedIcon sx={{ fontSize: 14 }} />
          </button>
        )}
      </div>

      <AnimatePresence initial={false}>
        {transcript && showTranscript && (
          <m.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18, ease: RV_EASE }}
            className="overflow-hidden border-l-2 border-[#c81e32] pl-2.5 py-0.5 text-[11.5px] text-[var(--text-secondary)] leading-relaxed"
          >
            <strong className="font-bold text-[var(--text-primary)] mr-1">Transcript:</strong>
            {transcript}
          </m.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export function AnimatedPollCard({
  poll,
  compact = false,
  hideVoteCount = false,
  hideMeta = false,
  showLeadingBadge = !compact,
  onVoted,
}: {
  poll: InsightPoll;
  compact?: boolean;
  hideVoteCount?: boolean;
  hideMeta?: boolean;
  showLeadingBadge?: boolean;
  onVoted?: () => void;
}) {
  const reduceMotion = useReducedMotion();
  const totalVotes = poll.options.reduce((sum, opt) => sum + opt.votes, 0);
  const maxVotes = Math.max(...poll.options.map((opt) => opt.votes), 0);
  const hasVoted = poll.votedOptionId !== null;

  return (
    <div className={compact ? "space-y-2.5" : "space-y-3"}>
      <div className="flex items-start justify-between gap-2.5">
        <strong
          className={`font-bold text-[var(--text-primary)] leading-snug ${
            compact ? "text-[13.5px]" : "text-[14.5px]"
          }`}
        >
          {poll.question}
        </strong>
        {!hideVoteCount && (
          <span className="px-2 py-0.5 rounded-full bg-[#c81e32]/10 text-[#c81e32] text-[10px] font-bold tabular shrink-0">
            {totalVotes} votes
          </span>
        )}
      </div>

      <div className="space-y-2">
        {poll.options.map((opt, idx) => {
          const selected = poll.votedOptionId === opt.id;
          const pct = totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0;
          const isLeader = hasVoted && maxVotes > 0 && opt.votes === maxVotes;

          return (
              <m.button
              key={opt.id}
              type="button"
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: idx * 0.035, ease: RV_EASE }}
              whileHover={reduceMotion ? undefined : { x: 2 }}
              whileTap={reduceMotion ? undefined : { scale: 0.99 }}
              onClick={() => {
                voteInsightPoll(poll.id, opt.id);
                onVoted?.();
              }}
              className={`group relative w-full overflow-hidden rounded-[4px] border text-left transition-colors cursor-pointer ${
                selected
                  ? "border-[#c81e32]/75 bg-[#c81e32]/[0.05] dark:bg-[#c81e32]/12 shadow-[0_4px_14px_rgba(200,30,50,0.1)]"
                  : isLeader
                    ? "border-[#0d7a3e]/45 bg-[#0d7a3e]/[0.04] dark:bg-[#0d7a3e]/10"
                    : "border-[var(--border-subtle)] bg-transparent hover:border-[var(--border-strong)] hover:bg-[#f8fafc]/80 dark:hover:bg-white/[0.03]"
              }`}
            >
              {hasVoted && (
                <m.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: Math.max(pct, 2) / 100 }}
                  transition={RV_SPRING}
                  style={{ originX: 0 }}
                  className={`absolute inset-0 pointer-events-none ${
                    selected
                      ? "bg-[#c81e32]/16"
                      : isLeader
                        ? "bg-[#0d7a3e]/14"
                        : "bg-[#cbd5e1]/28 dark:bg-white/[0.06]"
                  }`}
                />
              )}

              <span className="relative z-[1] px-3 py-2.5 flex items-center justify-between gap-2.5 text-[12.5px]">
                <span className="flex items-center gap-2 min-w-0">
                  {selected ? (
                    <m.span
                      initial={{ scale: 0.4, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={RV_SPRING}
                      className="text-[#c81e32] inline-flex shrink-0"
                    >
                      <CheckCircleRoundedIcon sx={{ fontSize: 16 }} />
                    </m.span>
                  ) : (
                    <span className="w-4 h-4 rounded-full border border-[var(--border-strong)] group-hover:border-[#c81e32] shrink-0 transition-colors" />
                  )}
                  <span
                    className={`truncate ${
                      selected
                        ? "font-bold text-[#c81e32]"
                        : isLeader
                          ? "font-bold text-[var(--text-primary)]"
                          : "font-medium text-[var(--text-primary)]"
                    }`}
                  >
                    {opt.label}
                  </span>
                </span>

                {hasVoted && (
                  <m.span
                    initial={{ opacity: 0, x: 6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2, ease: RV_EASE }}
                    className="flex items-center gap-1.5 shrink-0"
                  >
                    {isLeader && showLeadingBadge && (
                      <span className="px-1.5 py-0.5 rounded-[2px] bg-[#0d7a3e]/12 text-[#0d7a3e] dark:text-[#34d399] text-[9.5px] font-bold uppercase">
                        Leading
                      </span>
                    )}
                    <span
                      className={`text-[12px] font-bold tabular ${
                        selected
                          ? "text-[#c81e32]"
                          : isLeader
                            ? "text-[#0d7a3e] dark:text-[#34d399]"
                            : "text-[var(--text-secondary)]"
                      }`}
                    >
                      {pct}%
                    </span>
                  </m.span>
                )}
              </span>
            </m.button>
          );
        })}
      </div>

      {!hideMeta && (
        <div className="flex items-center justify-between gap-2 text-[10.5px] text-[var(--text-tertiary)]">
          <span>By {poll.createdBy} · {poll.createdAt}</span>
          <span>{hasVoted ? "Tap any option to switch vote" : "Tap an option to vote"}</span>
        </div>
      )}
    </div>
  );
}

export function InlineReplyComposer({
  replyToName,
  onSubmit,
  onCancel,
  compact = false,
}: {
  replyToName: string;
  onSubmit: (payload: {
    text: string;
    audioUrl?: string;
    audioDurationSec?: number;
    waveform?: number[];
    transcript?: string;
  }) => void;
  onCancel: () => void;
  compact?: boolean;
}) {
  const [text, setText] = useState("");
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const voiceToText = useVoiceToText((chunk) => {
    setText((prev) => (prev ? `${prev} ${chunk}` : chunk));
  });
  const recorder = useVoiceRecorder();

  const submit = () => {
    const clean = text.trim();
    if (!clean && !recorder.clip) return;
    onSubmit({
      text: clean,
      audioUrl: recorder.clip?.audioUrl,
      audioDurationSec: recorder.clip?.durationSec,
      waveform: recorder.clip?.waveform,
      transcript: recorder.clip?.transcript,
    });
    setText("");
    recorder.clearClip();
  };

  return (
    <m.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.18, ease: RV_EASE }}
      className="overflow-hidden pt-2"
    >
      <div className="flex items-start gap-2.5">
        <img
          src={AVATARS.arjunKapoor}
          alt="Your avatar"
          className={`${
            compact ? "w-6.5 h-6.5" : "w-7 h-7"
          } rounded-full object-cover border border-[var(--border-subtle)] shrink-0 mt-0.5`}
        />

        <div className="flex-1 min-w-0 space-y-2">
          {recorder.recording ? (
            <div className="px-2.5 py-2 rounded-[4px] bg-[#c81e32]/10 border border-[#c81e32]/30 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-2 h-2 rounded-full bg-[#c81e32] animate-pulse shrink-0" />
                <span className="text-[11.5px] font-bold text-[#c81e32] tabular">
                  Recording {formatAudioClock(recorder.elapsedSec)}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={recorder.cancelRecording}
                  className="h-7 px-2.5 rounded-full bg-white dark:bg-[#141724] border border-[var(--border-subtle)] text-[11px] font-bold text-[var(--text-secondary)] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => recorder.stopRecording(text)}
                  className="h-7 px-2.5 rounded-full bg-[#c81e32] text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <StopCircleRoundedIcon sx={{ fontSize: 13 }} />
                  <span>Stop</span>
                </button>
              </div>
            </div>
          ) : (
            <textarea
              ref={inputRef}
              rows={1}
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  submit();
                }
                if (e.key === "Escape") onCancel();
              }}
              placeholder={`Add a reply to ${formatHandle(replyToName)}...`}
              className="w-full py-1 px-0 bg-transparent border-0 border-b border-[var(--border-strong)] focus:border-[#c81e32] text-[12.5px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none resize-none transition-colors"
            />
          )}

          {voiceToText.listening && (
            <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-[#c81e32]">
              <span className="truncate">
                {voiceToText.interimText || "Listening for reply..."}
              </span>
              <button
                type="button"
                onClick={voiceToText.stop}
                className="underline bg-transparent border-0 p-0 text-current cursor-pointer shrink-0"
              >
                Stop
              </button>
            </div>
          )}

          {recorder.clip && (
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[10px] font-bold text-[#0d7a3e]">
                <span>Voice reply ready</span>
                <button
                  type="button"
                  onClick={recorder.clearClip}
                  className="text-[#c81e32] bg-transparent border-0 cursor-pointer"
                >
                  Remove
                </button>
              </div>
              <AudioMessagePlayer
                audioUrl={recorder.clip.audioUrl}
                durationSec={recorder.clip.durationSec}
                waveform={recorder.clip.waveform}
                transcript={recorder.clip.transcript}
                compact
              />
            </div>
          )}

          {!recorder.recording && (
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={voiceToText.toggle}
                  title="Voice to text"
                  aria-label="Voice to text"
                  className={`w-7 h-7 rounded-full border grid place-items-center cursor-pointer transition ${
                    voiceToText.listening
                      ? "bg-[#c81e32] border-[#c81e32] text-white"
                      : "bg-transparent border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[#c81e32]"
                  }`}
                >
                  {voiceToText.listening ? (
                    <MicOffRoundedIcon sx={{ fontSize: 14 }} />
                  ) : (
                    <MicRoundedIcon sx={{ fontSize: 14 }} />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => void recorder.startRecording()}
                  title="Record voice reply"
                  aria-label="Record voice reply"
                  className="w-7 h-7 rounded-full bg-transparent border border-[var(--border-subtle)] text-[#0d7a3e] hover:border-[#0d7a3e]/50 grid place-items-center cursor-pointer transition"
                >
                  <GraphicEqRoundedIcon sx={{ fontSize: 14 }} />
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    voiceToText.stop();
                    recorder.cancelRecording();
                    onCancel();
                  }}
                  className="h-7 px-2.5 rounded-full bg-transparent hover:bg-[#f1f5f9] dark:hover:bg-white/[0.08] text-[11.5px] font-bold text-[var(--text-secondary)] cursor-pointer transition"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={submit}
                  disabled={!text.trim() && !recorder.clip}
                  className="h-7 px-3 rounded-full bg-[#c81e32] hover:bg-[#ad1729] disabled:bg-[#f1f5f9] dark:disabled:bg-white/[0.08] disabled:text-[var(--text-tertiary)] text-white text-[11.5px] font-bold cursor-pointer disabled:cursor-not-allowed transition rv-pressable"
                >
                  Reply
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </m.div>
  );
}

function SingleCommentRow({
  msg,
  seed,
  isReply = false,
  compact = false,
  isReplyingHere,
  onStartReply,
  onCancelReply,
  onSubmitReply,
}: {
  msg: InsightMessage;
  seed: number;
  isReply?: boolean;
  compact?: boolean;
  isReplyingHere: boolean;
  onStartReply: () => void;
  onCancelReply: () => void;
  onSubmitReply: (payload: {
    text: string;
    audioUrl?: string;
    audioDurationSec?: number;
    waveform?: number[];
    transcript?: string;
  }) => void;
}) {
  const [expandedText, setExpandedText] = useState(false);
  const hasVoice = Boolean(msg.kind === "voice" || msg.audioUrl || msg.audioDurationSec);
  const isLong = msg.text.length > LONG_COMMENT_CHAR_LIMIT;
  const displayText =
    isLong && !expandedText
      ? `${msg.text.slice(0, LONG_COMMENT_CHAR_LIMIT).trimEnd()}...`
      : msg.text;

  return (
    <div className="flex items-start gap-2.5 sm:gap-3">
      <img
        src={msg.authorAvatar}
        alt={msg.authorName}
        className={`${
          isReply ? (compact ? "w-6.5 h-6.5" : "w-7 h-7") : compact ? "w-8 h-8" : "w-9 h-9"
        } rounded-full object-cover border border-[var(--border-subtle)] shrink-0 mt-0.5`}
      />

      <div className="flex-1 min-w-0 space-y-1">
        <div className="flex items-center gap-1.5 flex-wrap text-[12px]">
          <strong className="font-bold text-[var(--text-primary)]">
            {formatHandle(msg.authorName)}
          </strong>
          {msg.verified && (
            <Icon name="verified" size={12} className="text-[#0d7a3e] dark:text-[#34d399]" />
          )}
          <span className="text-[11px] text-[var(--text-tertiary)]">{msg.createdAt}</span>
        </div>

        {displayText && (
          <div className="space-y-0.5">
            <p className="text-[13px] text-[var(--text-primary)] leading-[1.48]">
              {msg.replyToAuthor && (
                <span className="font-bold text-[#1d4ed8] dark:text-[#60a5fa] mr-1.5">
                  {formatHandle(msg.replyToAuthor)}
                </span>
              )}
              {displayText}
            </p>
            {isLong && (
              <button
                type="button"
                onClick={() => setExpandedText((v) => !v)}
                className="text-[11.5px] font-bold text-[var(--text-tertiary)] hover:text-[var(--text-primary)] bg-transparent border-0 p-0 cursor-pointer transition"
              >
                {expandedText ? "Show less" : "Read more"}
              </button>
            )}
          </div>
        )}

        {hasVoice && (
          <div className="pt-1">
            {!displayText && msg.replyToAuthor && (
              <span className="block text-[11.5px] font-bold text-[#1d4ed8] dark:text-[#60a5fa] mb-1">
                {formatHandle(msg.replyToAuthor)}
              </span>
            )}
            <AudioMessagePlayer
              audioUrl={msg.audioUrl}
              durationSec={msg.audioDurationSec ?? 6}
              waveform={msg.waveform}
              transcript={msg.transcript}
              seed={seed}
              compact
            />
          </div>
        )}

        <div className="flex items-center gap-2 pt-0.5">
          <m.button
            type="button"
            whileTap={{ scale: 1.24 }}
            transition={RV_SPRING}
            onClick={() => toggleInsightMessageLike(msg.id)}
            aria-label="Like comment"
            className={`h-7 px-1.5 rounded-full hover:bg-[#f1f5f9] dark:hover:bg-white/[0.08] inline-flex items-center gap-1 text-[11.5px] font-medium bg-transparent border-0 cursor-pointer transition ${
              msg.likedByMe ? "text-[#c81e32] font-bold" : "text-[var(--text-secondary)]"
            }`}
          >
            {msg.likedByMe ? (
              <ThumbUpAltRoundedIcon sx={{ fontSize: 15 }} />
            ) : (
              <ThumbUpOffAltRoundedIcon sx={{ fontSize: 15 }} />
            )}
            {msg.likes > 0 && <span className="tabular">{msg.likes}</span>}
          </m.button>

          <button
            type="button"
            onClick={onStartReply}
            className="h-7 px-2.5 rounded-full hover:bg-[#f1f5f9] dark:hover:bg-white/[0.08] text-[11.5px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] bg-transparent border-0 cursor-pointer transition"
          >
            Reply
          </button>
        </div>

        <AnimatePresence initial={false}>
          {isReplyingHere && (
            <InlineReplyComposer
              replyToName={msg.authorName}
              onSubmit={onSubmitReply}
              onCancel={onCancelReply}
              compact={compact}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export function CommentThreadView({
  group,
  groupIndex,
  compact = false,
  activeReplyId,
  expandedThread,
  onToggleThread,
  onSetReplyId,
  onSubmitReply,
}: {
  group: CommentThreadGroup;
  groupIndex: number;
  compact?: boolean;
  activeReplyId: string | null;
  expandedThread: boolean;
  onToggleThread: () => void;
  onSetReplyId: (messageId: string | null) => void;
  onSubmitReply: (
    parentId: string,
    replyToAuthor: string,
    payload: {
      text: string;
      audioUrl?: string;
      audioDurationSec?: number;
      waveform?: number[];
      transcript?: string;
    },
  ) => void;
}) {
  const { root, replies } = group;
  const shouldCollapseByDefault = replies.length > 2;
  const showReplies = !shouldCollapseByDefault || expandedThread;

  return (
    <m.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: RV_EASE }}
      className="space-y-2.5"
    >
      <SingleCommentRow
        msg={root}
        seed={groupIndex * 7 + 3}
        compact={compact}
        isReplyingHere={activeReplyId === root.id}
        onStartReply={() => onSetReplyId(activeReplyId === root.id ? null : root.id)}
        onCancelReply={() => onSetReplyId(null)}
        onSubmitReply={(payload) => onSubmitReply(root.id, root.authorName, payload)}
      />

      {replies.length > 0 && (
        <div className={compact ? "ml-10 space-y-2" : "ml-12 space-y-2"}>
          {shouldCollapseByDefault && (
            <button
              type="button"
              onClick={onToggleThread}
              aria-expanded={showReplies}
              className="h-7.5 px-3 -ml-1.5 rounded-full hover:bg-[#eff6ff] dark:hover:bg-[#3b82f6]/15 text-[#1d4ed8] dark:text-[#60a5fa] text-[12px] font-bold inline-flex items-center gap-1 bg-transparent border-0 cursor-pointer transition"
            >
              <Icon
                name="expand"
                size={16}
                className={`transition-transform duration-200 ${showReplies ? "rotate-180" : ""}`}
              />
              <span>
                {showReplies
                  ? `Hide ${replies.length} replies`
                  : `View ${replies.length} replies`}
              </span>
            </button>
          )}

          <AnimatePresence initial={false}>
            {showReplies && (
              <m.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.22, ease: RV_EASE }}
                className="overflow-hidden"
              >
                <div className="border-l-2 border-[var(--border-subtle)] pl-3 sm:pl-3.5 space-y-3 py-0.5">
                  {replies.map((reply, rIdx) => (
                    <SingleCommentRow
                      key={reply.id}
                      msg={reply}
                      seed={groupIndex * 11 + rIdx + 9}
                      isReply
                      compact={compact}
                      isReplyingHere={activeReplyId === reply.id}
                      onStartReply={() =>
                        onSetReplyId(activeReplyId === reply.id ? null : reply.id)
                      }
                      onCancelReply={() => onSetReplyId(null)}
                      onSubmitReply={(payload) =>
                        onSubmitReply(root.id, reply.authorName, payload)
                      }
                    />
                  ))}
                </div>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </m.div>
  );
}

export function useEngagementController({
  articleId,
  articleTitle,
  authorName,
  authorRole,
  authorAvatar,
  initialTab = "comments",
  onFeedbackToast,
}: InsightEngagementHubProps) {
  const store = useInsightsEngagementStore();
  const [activeTab, setActiveTab] = useState<EngagementPanelTab>(initialTab);
  const [composerFocused, setComposerFocused] = useState(false);
  const [draftText, setDraftText] = useState("");
  const [activeReplyId, setActiveReplyId] = useState<string | null>(null);
  const [expandedThreads, setExpandedThreads] = useState<Set<string>>(() => new Set());
  const [typingParentId, setTypingParentId] = useState<string | null>(null);

  const [creatingPoll, setCreatingPoll] = useState(false);
  const [pollQuestion, setPollQuestion] = useState("");
  const [pollOptions, setPollOptions] = useState<string[]>(["", ""]);

  const replyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab, articleId]);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current !== null) {
        window.clearTimeout(replyTimerRef.current);
      }
    };
  }, []);

  const voiceToText = useVoiceToText((chunk) => {
    setComposerFocused(true);
    setDraftText((prev) => (prev ? `${prev} ${chunk}` : chunk));
  });

  const voiceRecorder = useVoiceRecorder();

  const relevantPolls = useMemo(
    () => getUserPollsForArticle(store.polls, articleId),
    [articleId, store.polls],
  );

  const allArticleComments = useMemo(
    () =>
      store.messages.filter(
        (msg) => msg.articleId === articleId || msg.articleId === "global",
      ),
    [articleId, store.messages],
  );

  const commentThreads = useMemo(
    () => groupCommentThreads(allArticleComments),
    [allArticleComments],
  );

  const toggleThread = (rootId: string) => {
    setExpandedThreads((prev) => {
      const next = new Set(prev);
      if (next.has(rootId)) next.delete(rootId);
      else next.add(rootId);
      return next;
    });
  };

  const expandThread = (rootId: string) => {
    setExpandedThreads((prev) => {
      if (prev.has(rootId)) return prev;
      const next = new Set(prev);
      next.add(rootId);
      return next;
    });
  };

  const triggerLiveDeskReply = (parentId: string, topicSeed: string, wasVoice: boolean) => {
    if (replyTimerRef.current !== null) {
      window.clearTimeout(replyTimerRef.current);
    }
    setTypingParentId(parentId);
    replyTimerRef.current = window.setTimeout(() => {
      setTypingParentId(null);
      addInsightMessage({
        articleId,
        parentId,
        authorName,
        authorRole,
        authorAvatar,
        verified: true,
        kind: wasVoice ? "voice" : "opinion",
        text: wasVoice
          ? ""
          : `Good note on "${topicSeed.slice(0, 52)}${topicSeed.length > 52 ? "..." : ""}". Verify the wing-level RERA annexure and sub-registrar deed before finalizing.`,
        audioDurationSec: wasVoice ? 5 : undefined,
        waveform: wasVoice ? buildWaveformBars(Date.now() % 97) : undefined,
        transcript: wasVoice
          ? `Thanks for your voice note on ${articleTitle}. Always confirm wing-level occupancy clearance before final tranche release.`
          : undefined,
        replyToAuthor: "You",
      });
      expandThread(parentId);
      replyTimerRef.current = null;
    }, 1050);
  };

  const handleSendComment = () => {
    const cleanText = draftText.trim();
    const attachedClip = voiceRecorder.clip;
    if (!cleanText && !attachedClip) return;

    const created = addInsightMessage({
      articleId,
      authorName: "You",
      authorRole: "Community Member",
      authorAvatar: AVATARS.arjunKapoor,
      verified: false,
      kind: attachedClip ? "voice" : "opinion",
      text: cleanText,
      audioUrl: attachedClip?.audioUrl,
      audioDurationSec: attachedClip?.durationSec,
      waveform: attachedClip?.waveform,
      transcript: attachedClip?.transcript,
    });

    const seedText = cleanText || attachedClip?.transcript || articleTitle;
    const isQuestion = cleanText.includes("?") || Boolean(attachedClip);

    setDraftText("");
    setComposerFocused(false);
    voiceRecorder.clearClip();
    onFeedbackToast?.(attachedClip ? "Voice comment posted." : "Comment posted.");

    if (isQuestion) {
      triggerLiveDeskReply(created.id, seedText, Boolean(attachedClip));
    }
  };

  const handleSubmitReply = (
    parentId: string,
    replyToAuthor: string,
    payload: {
      text: string;
      audioUrl?: string;
      audioDurationSec?: number;
      waveform?: number[];
      transcript?: string;
    },
  ) => {
    addInsightMessage({
      articleId,
      parentId,
      authorName: "You",
      authorRole: "Community Member",
      authorAvatar: AVATARS.arjunKapoor,
      verified: false,
      kind: payload.audioUrl ? "voice" : "opinion",
      text: payload.text,
      audioUrl: payload.audioUrl,
      audioDurationSec: payload.audioDurationSec,
      waveform: payload.waveform,
      transcript: payload.transcript,
      replyToAuthor,
    });
    setActiveReplyId(null);
    expandThread(parentId);
    onFeedbackToast?.(payload.audioUrl ? "Voice reply added." : "Reply added.");
  };

  const handleCancelComment = () => {
    setDraftText("");
    setComposerFocused(false);
    voiceToText.stop();
    voiceRecorder.clearClip();
  };

  const handleCreatePoll = () => {
    const created = createInsightPoll(articleId, pollQuestion, pollOptions, "user");
    if (!created) {
      onFeedbackToast?.("Enter a question and at least two options.");
      return;
    }
    setPollQuestion("");
    setPollOptions(["", ""]);
    setCreatingPoll(false);
    onFeedbackToast?.("Interactive poll published.");
  };

  const composerActionsOpen =
    composerFocused ||
    draftText.trim().length > 0 ||
    voiceToText.listening ||
    voiceRecorder.recording ||
    Boolean(voiceRecorder.clip);

  return {
    activeTab,
    setActiveTab,
    composerFocused,
    setComposerFocused,
    composerActionsOpen,
    draftText,
    setDraftText,
    activeReplyId,
    setActiveReplyId,
    expandedThreads,
    toggleThread,
    typingParentId,
    creatingPoll,
    setCreatingPoll,
    pollQuestion,
    setPollQuestion,
    pollOptions,
    setPollOptions,
    voiceToText,
    voiceRecorder,
    relevantPolls,
    totalCommentCount: allArticleComments.length,
    commentThreads,
    handleSendComment,
    handleSubmitReply,
    handleCancelComment,
    handleCreatePoll,
  };
}
