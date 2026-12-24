import { useEffect, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import ApartmentRoundedIcon from "@mui/icons-material/ApartmentRounded";
import PauseRoundedIcon from "@mui/icons-material/PauseRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import { Icon, RV_EASE } from "../../components/common";
import {
  getPollOfDayItems,
  useInsightsEngagementStore,
} from "../../lib/insights-engagement-store";
import { AnimatedPollCard } from "./engagement";

const AUTO_SCROLL_MS = 4600;

export function PollOfTheDayCarousel({
  compact = false,
  onVoted,
}: {
  compact?: boolean;
  onVoted?: () => void;
}) {
  const store = useInsightsEngagementStore();
  const reduceMotion = useReducedMotion();
  const dailyPolls = getPollOfDayItems(store.polls);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);

  const safeIndex = dailyPolls.length > 0 ? activeIndex % dailyPolls.length : 0;
  const activePoll = dailyPolls[safeIndex] ?? null;
  const isPlaying = !paused && !hoverPaused && dailyPolls.length > 1 && !reduceMotion;

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % dailyPolls.length);
    }, AUTO_SCROLL_MS);
    return () => window.clearInterval(timer);
  }, [isPlaying, dailyPolls.length]);

  if (!activePoll) return null;

  const isPerson = activePoll.subjectType === "person";

  return (
    <div
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
      className="h-full flex flex-col justify-between gap-3"
    >
      <div className="flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2 h-2 rounded-full bg-[#c81e32] shrink-0" />
          <h2
            className={`${
              compact ? "text-[12px]" : "text-[12.5px]"
            } font-bold uppercase tracking-[0.08em] text-[var(--text-primary)] truncate`}
          >
            Poll of the Day
          </h2>
          <span className="px-2 py-0.5 rounded-full bg-[#c81e32]/10 text-[#c81e32] text-[10px] font-bold tabular shrink-0">
            {safeIndex + 1} / {dailyPolls.length}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setPaused((v) => !v)}
          aria-label={paused ? "Resume poll auto-scroll" : "Pause poll auto-scroll"}
          aria-pressed={paused}
          className={`h-7 px-2.5 rounded-full border text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer transition rv-pressable shrink-0 ${
            paused
              ? "bg-[#c81e32] border-[#c81e32] text-white"
              : "bg-white dark:bg-[#141724] border-[var(--border-strong)] hover:border-[#c81e32] text-[var(--text-primary)]"
          }`}
        >
          {paused ? (
            <PlayArrowRoundedIcon sx={{ fontSize: 14 }} />
          ) : (
            <PauseRoundedIcon sx={{ fontSize: 14 }} />
          )}
          <span>{paused ? "Play" : "Pause"}</span>
        </button>
      </div>

      <div className="flex-1 flex flex-col justify-between rounded-[8px] bg-white dark:bg-[#141724] border border-[var(--border-subtle)] shadow-[0_2px_12px_rgba(15,23,42,0.05)] dark:shadow-[0_4px_16px_rgba(0,0,0,0.28)] overflow-hidden">
        <AnimatePresence mode="wait">
          <m.div
            key={activePoll.id}
            initial={reduceMotion ? false : { opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, x: -18 }}
            transition={{ duration: 0.22, ease: RV_EASE }}
            className={`${compact ? "p-3.5" : "p-4"} flex-1 flex flex-col justify-between gap-3.5`}
          >
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]">
              <div className="flex items-center gap-2.5 min-w-0">
                {activePoll.subjectImage && (
                  <img
                    src={activePoll.subjectImage}
                    alt={activePoll.subjectName || "Poll subject"}
                    className={
                      isPerson
                        ? "w-10 h-10 rounded-full object-cover border border-[var(--border-subtle)] shrink-0"
                        : "w-13 h-10 rounded-[4px] object-cover border border-[var(--border-subtle)] shrink-0"
                    }
                  />
                )}
                <div className="min-w-0">
                  <div className="flex items-center gap-1 min-w-0">
                    <strong className="text-[13px] font-bold text-[var(--text-primary)] truncate">
                      {activePoll.subjectName || activePoll.createdBy}
                    </strong>
                    {isPerson && (
                      <Icon
                        name="verified"
                        size={12}
                        className="text-[#0d7a3e] dark:text-[#34d399] shrink-0"
                      />
                    )}
                  </div>
                  <span className="block text-[11px] text-[var(--text-tertiary)] truncate">
                    {activePoll.subjectSubtitle || "Real Estate Insights"}
                  </span>
                </div>
              </div>

              <span
                className={`h-6 px-2.5 rounded-[4px] text-[10px] font-bold inline-flex items-center gap-1 shrink-0 ${
                  isPerson
                    ? "bg-[#1d4ed8]/10 text-[#1d4ed8] dark:text-[#60a5fa]"
                    : "bg-[#0d7a3e]/10 text-[#0d7a3e] dark:text-[#34d399]"
                }`}
              >
                {isPerson ? (
                  <PersonRoundedIcon sx={{ fontSize: 13 }} />
                ) : (
                  <ApartmentRoundedIcon sx={{ fontSize: 13 }} />
                )}
                <span>{isPerson ? "Person" : "Build"}</span>
              </span>
            </div>

            <div className="flex-1 flex flex-col justify-center">
              <AnimatedPollCard
                poll={activePoll}
                compact
                onVoted={() => {
                  setPaused(true);
                  onVoted?.();
                }}
              />
            </div>
          </m.div>
        </AnimatePresence>

        <div className="px-4 py-2.5 border-t border-[var(--border-subtle)] bg-[#f8fafc] dark:bg-white/[0.02] flex items-center justify-between gap-3">
          <div role="tablist" aria-label="Poll of the day slides" className="flex items-center gap-1.5">
            {dailyPolls.map((poll, idx) => {
              const selected = idx === safeIndex;
              return (
                <button
                  key={poll.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-label={`View poll ${idx + 1}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative h-2 rounded-full overflow-hidden cursor-pointer border-0 transition-all duration-300 ${
                    selected
                      ? "w-7 bg-[#c81e32]/20"
                      : "w-2 bg-[#cbd5e1] dark:bg-white/20 hover:bg-[#c81e32]/55"
                  }`}
                >
                  {selected && (
                    <m.span
                      key={`${poll.id}-${isPlaying ? "run" : "stop"}`}
                      initial={{ scaleX: isPlaying ? 0 : 1 }}
                      animate={{ scaleX: 1 }}
                      transition={
                        isPlaying
                          ? { duration: AUTO_SCROLL_MS / 1000, ease: "linear" }
                          : { duration: 0.2 }
                      }
                      style={{ originX: 0 }}
                      className="absolute inset-0 rounded-full bg-[#c81e32]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-[10.5px] font-medium text-[var(--text-tertiary)] mr-1">
              {paused ? "Paused" : hoverPaused ? "Hover pause" : "Auto-scrolling"}
            </span>
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev - 1 + dailyPolls.length) % dailyPolls.length)
              }
              aria-label="Previous poll"
              className="w-6.5 h-6.5 rounded-full bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] hover:border-[#c81e32] text-[var(--text-primary)] grid place-items-center cursor-pointer transition"
            >
              <Icon name="back" size={11} />
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev + 1) % dailyPolls.length)}
              aria-label="Next poll"
              className="w-6.5 h-6.5 rounded-full bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] hover:border-[#c81e32] text-[var(--text-primary)] grid place-items-center cursor-pointer transition"
            >
              <Icon name="chevron" size={11} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
