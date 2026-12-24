import { useEffect, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import PauseRoundedIcon from "@mui/icons-material/PauseRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import { Icon, Modern3DTabIcon, RV_EASE } from "../../components/common";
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
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);

  const safeIndex = dailyPolls.length > 0 ? activeIndex % dailyPolls.length : 0;
  const activePoll = dailyPolls[safeIndex] ?? null;
  const isPlaying = !paused && !hoverPaused && dailyPolls.length > 1 && !reduceMotion;

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % dailyPolls.length);
    }, AUTO_SCROLL_MS);
    return () => window.clearInterval(timer);
  }, [isPlaying, dailyPolls.length]);

  if (!activePoll) return null;

  const isPerson = activePoll.subjectType === "person";

  const goTo = (nextIndex: number) => {
    const normalized = (nextIndex + dailyPolls.length) % dailyPolls.length;
    setDirection(normalized >= safeIndex ? 1 : -1);
    setActiveIndex(normalized);
  };

  const stepPrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + dailyPolls.length) % dailyPolls.length);
  };

  const stepNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % dailyPolls.length);
  };

  return (
    <section
      aria-label="Poll of the Day"
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
      className="h-full flex flex-col justify-between rounded-[8px] bg-white/95 dark:bg-[#161a29]/95 backdrop-blur-md border border-[var(--border-subtle)] shadow-[0_14px_38px_rgba(15,23,42,0.06)] dark:shadow-[0_18px_44px_rgba(0,0,0,0.4)] overflow-hidden"
    >
      <header
        className={`${
          compact ? "px-4 py-3" : "px-5 py-3.5"
        } border-b border-[var(--border-subtle)] flex items-center justify-between gap-2 shrink-0`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <Modern3DTabIcon name="settingsInsights" size={20} active />
          <h2
            className={`${
              compact ? "text-[13px]" : "text-[14px]"
            } font-bold tracking-[-0.01em] text-[var(--text-primary)] truncate`}
          >
            Poll of the Day
          </h2>
        </div>
        <span className="relative flex h-2 w-2 shrink-0">
          {isPlaying && (
            <m.span
              animate={{ scale: [1, 1.9, 1], opacity: [0.55, 0, 0.55] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inline-flex h-full w-full rounded-full bg-[#c81e32]"
            />
          )}
          <span
            className={`relative inline-flex h-2 w-2 rounded-full transition-colors ${
              paused ? "bg-[var(--text-tertiary)]" : "bg-[#c81e32]"
            }`}
          />
        </span>
      </header>

      <div className="flex-1 flex flex-col overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={activePoll.id}
            initial={reduceMotion ? false : { opacity: 0, x: direction * 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, x: direction * -20 }}
            transition={{ duration: 0.24, ease: RV_EASE }}
            className={`${compact ? "p-4 gap-3.5" : "p-5 gap-4"} flex-1 flex flex-col justify-between`}
          >
            <div className="flex items-center gap-3">
              {activePoll.subjectImage && (
                <img
                  src={activePoll.subjectImage}
                  alt={activePoll.subjectName || "Poll subject"}
                  className={
                    isPerson
                      ? "w-10 h-10 rounded-full object-cover ring-1 ring-[var(--border-subtle)] shrink-0"
                      : "w-14 h-10 rounded-[4px] object-cover ring-1 ring-[var(--border-subtle)] shrink-0"
                  }
                />
              )}
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 min-w-0">
                  <strong
                    className={`${
                      compact ? "text-[13px]" : "text-[13.5px]"
                    } font-bold text-[var(--text-primary)] truncate`}
                  >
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
                {activePoll.subjectSubtitle && (
                  <span className="block text-[11.5px] text-[var(--text-secondary)] truncate">
                    {activePoll.subjectSubtitle}
                  </span>
                )}
              </div>
            </div>

            <div className="flex-1 flex flex-col justify-center">
              <AnimatedPollCard
                poll={activePoll}
                compact={compact}
                hideVoteCount
                hideMeta
                showLeadingBadge={false}
                onVoted={() => {
                  setPaused(true);
                  onVoted?.();
                }}
              />
            </div>
          </m.div>
        </AnimatePresence>
      </div>

      <footer
        className={`${
          compact ? "px-4 py-2.5" : "px-5 py-3"
        } border-t border-[var(--border-subtle)] flex items-center justify-between gap-3 shrink-0`}
      >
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
                onClick={() => goTo(idx)}
                className={`relative h-1.5 rounded-full overflow-hidden cursor-pointer border-0 p-0 transition-all duration-300 ${
                  selected
                    ? "w-8 bg-[#c81e32]/20"
                    : "w-1.5 bg-[#cbd5e1] dark:bg-white/20 hover:bg-[#c81e32]/55"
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
          <button
            type="button"
            onClick={() => setPaused((v) => !v)}
            aria-label={paused ? "Resume poll auto-scroll" : "Pause poll auto-scroll"}
            aria-pressed={paused}
            title={paused ? "Resume" : "Pause"}
            className={`w-7 h-7 rounded-full border grid place-items-center cursor-pointer transition rv-pressable ${
              paused
                ? "bg-[#c81e32] border-[#c81e32] text-white"
                : "bg-transparent border-[var(--border-subtle)] hover:border-[#c81e32] text-[var(--text-primary)]"
            }`}
          >
            {paused ? (
              <PlayArrowRoundedIcon sx={{ fontSize: 15 }} />
            ) : (
              <PauseRoundedIcon sx={{ fontSize: 14 }} />
            )}
          </button>

          <button
            type="button"
            onClick={stepPrev}
            aria-label="Previous poll"
            title="Previous poll"
            className="w-7 h-7 rounded-full bg-transparent border border-[var(--border-subtle)] hover:border-[#c81e32] text-[var(--text-primary)] grid place-items-center cursor-pointer transition rv-pressable"
          >
            <Icon name="back" size={11} />
          </button>

          <button
            type="button"
            onClick={stepNext}
            aria-label="Next poll"
            title="Next poll"
            className="w-7 h-7 rounded-full bg-transparent border border-[var(--border-subtle)] hover:border-[#c81e32] text-[var(--text-primary)] grid place-items-center cursor-pointer transition rv-pressable"
          >
            <Icon name="chevron" size={11} />
          </button>
        </div>
      </footer>
    </section>
  );
}
