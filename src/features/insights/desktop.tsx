import { useMemo, useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import { GlassReveal, Icon, PlayButton, RV_EASE, RV_SPRING } from "../../components/common";
import {
  INSIGHT_CATEGORIES,
  INSIGHT_CONTRIBUTORS,
  INSIGHT_LESSONS,
  type InsightsProps,
} from "./data";

export function DesktopInsights({ saved, toggle, onVideo, onExpert }: InsightsProps) {
  const reduceMotion = useReducedMotion();
  const [topic, setTopic] = useState("All");

  const filteredLessons = useMemo(() => {
    if (topic === "All") return INSIGHT_LESSONS;
    const matches = INSIGHT_LESSONS.filter((l) => l.topic === topic);
    return matches.length > 0 ? matches : INSIGHT_LESSONS;
  }, [topic]);

  const filterTabs = ["All", ...INSIGHT_CATEGORIES.map((c) => c.label)];

  return (
    <section className="rv-page">
      <div className="ios-card p-6 lg:p-7 mb-6 flex flex-wrap items-center justify-between gap-5">
        <div>
          <span className="ios-eyebrow">Editorial Intelligence & Buyer Academy</span>
          <h1 className="ios-large-title text-[38px] xl:text-[44px] mt-1">Insights Journal</h1>
          <p className="mt-1.5 ios-meta max-w-xl">
            Independent economic briefings, RERA checklists, and corridor analysis from market
            researchers.
          </p>
        </div>

        <button
          type="button"
          onClick={onExpert}
          className="p-2.5 pr-4 rounded-full rv-glass-pill inline-flex items-center gap-3 text-left rv-pressable shrink-0"
        >
          <span className="w-9 h-9 rounded-full rv-accent-fill text-white font-extrabold text-[12px] grid place-items-center">
            RM
          </span>
          <div>
            <strong className="block text-[13px] font-bold text-[var(--text-primary)]">
              Rhea Mehta
            </strong>
            <small className="block text-[11px] text-[var(--text-tertiary)]">
              Meet Lead Economist
            </small>
          </div>
          <Icon name="arrow" size={16} className="text-[var(--accent)] ml-1" />
        </button>
      </div>

      <div className="flex items-center justify-between gap-3 mb-5 flex-wrap">
        <div
          className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 max-w-full"
          role="tablist"
          aria-label="Insight topics"
        >
          {filterTabs.map((tab) => {
            const active = topic === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTopic(tab)}
                className={`relative isolate h-9 px-4 rounded-full text-[13px] font-semibold inline-flex items-center gap-1.5 transition shrink-0 rv-pressable cursor-pointer ${
                  active
                    ? "text-white font-bold border-0"
                    : "rv-glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {active && (
                  <m.span
                    layoutId="insights-desktop-topic"
                    transition={RV_SPRING}
                    className="absolute inset-0 z-0 pointer-events-none rounded-full rv-accent-fill"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  {active && (
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.85)]"
                      aria-hidden="true"
                    />
                  )}
                  {tab}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <GlassReveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 rv-stagger">
        {filteredLessons.map((lesson) => {
          const isSaved = saved.has(lesson.id);
          return (
            <m.article
              key={lesson.id}
              whileHover={reduceMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.22, ease: RV_EASE }}
              className="group ios-card ios-card-interactive overflow-hidden flex flex-col justify-between"
            >
              <div>
                <button
                  type="button"
                  onClick={() =>
                    onVideo("education", "landscape", {
                      title: lesson.title,
                      creator: lesson.speaker,
                      creatorMeta: `${lesson.topic} · ${lesson.speakerRole}`,
                      poster: lesson.image,
                      eyebrow: `${lesson.moduleCode} · ${lesson.duration}`,
                      videoSrc: lesson.videoSrc,
                    })
                  }
                  className="relative w-full aspect-[16/9] bg-black overflow-hidden p-0 border-0 block text-left cursor-pointer"
                >
                  <img
                    src={lesson.image}
                    alt={lesson.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />
                  <span className="rv-badge-glass absolute top-3 left-3">{lesson.moduleCode}</span>
                  <span className="rv-badge-glass absolute bottom-3 right-3 tabular">
                    {lesson.duration}
                  </span>
                  <span className="absolute inset-0 grid place-items-center">
                    <PlayButton small />
                  </span>
                </button>

                <div className="p-5">
                  <span className="ios-eyebrow">{lesson.topic}</span>
                  <h3 className="mt-1 font-extrabold text-[17px] leading-snug text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                    {lesson.title}
                  </h3>
                  <p className="mt-2 text-[12px] text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                    {lesson.takeaway}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-4 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={onExpert}
                  className="text-left bg-transparent border-0 p-0 min-w-0 cursor-pointer"
                >
                  <strong className="block text-[12px] font-bold text-[var(--text-primary)] truncate">
                    {lesson.speaker}
                  </strong>
                  <span className="block text-[11px] text-[var(--text-tertiary)] truncate">
                    {lesson.speakerRole}
                  </span>
                </button>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => toggle(lesson.id)}
                    aria-label={isSaved ? "Unsave module" : "Save module"}
                    className={`rv-save-pill w-8 h-8 rounded-full grid place-items-center rv-pressable ${
                      isSaved ? "is-saved" : ""
                    }`}
                  >
                    <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onVideo("education", "landscape", {
                        title: lesson.title,
                        creator: lesson.speaker,
                        creatorMeta: `${lesson.topic} · ${lesson.speakerRole}`,
                        poster: lesson.image,
                        eyebrow: `${lesson.moduleCode} · ${lesson.duration}`,
                        videoSrc: lesson.videoSrc,
                      })
                    }
                    className="h-8 px-3 rounded-[4px] rv-glass-tile hover:bg-[var(--accent)] hover:border-transparent text-[var(--text-primary)] hover:text-white text-[12px] font-bold inline-flex items-center gap-1 transition cursor-pointer"
                  >
                    <span>Watch</span>
                    <Icon name="arrow" size={14} />
                  </button>
                </div>
              </div>
            </m.article>
          );
        })}
      </GlassReveal>

      <GlassReveal className="mt-8 ios-card p-6">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div>
            <span className="ios-eyebrow">Verified Contributors</span>
            <h2 className="ios-section-title text-[20px] mt-0.5">Independent Market Voices</h2>
          </div>
          <button
            type="button"
            onClick={onExpert}
            className="h-9 px-3.5 rounded-full rv-glass-pill text-[12px] font-bold text-[var(--accent)] inline-flex items-center gap-1.5 rv-pressable"
          >
            <span>All Contributors</span>
            <Icon name="arrow" size={15} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {INSIGHT_CONTRIBUTORS.map((person) => (
            <button
              key={person.name}
              type="button"
              onClick={onExpert}
              className="group p-4 rounded-[8px] rv-glass-tile hover:border-[var(--accent-border)] flex items-center gap-3.5 text-left transition rv-pressable"
            >
              <span className="w-11 h-11 rounded-full rv-accent-fill text-white font-extrabold text-[13px] grid place-items-center shrink-0">
                {person.initials}
              </span>
              <div className="min-w-0 flex-1">
                <strong className="block text-[14px] font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors truncate">
                  {person.name}
                </strong>
                <span className="block text-[11px] font-semibold text-[var(--text-secondary)] truncate">
                  {person.role}
                </span>
                <small className="block text-[10px] text-[var(--text-tertiary)] truncate mt-0.5">
                  {person.focus}
                </small>
              </div>
              <Icon name="chevron" size={16} className="text-[var(--text-tertiary)] shrink-0" />
            </button>
          ))}
        </div>
      </GlassReveal>
    </section>
  );
}
