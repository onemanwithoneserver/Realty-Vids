import { useMemo, useState } from "react";
import { m } from "framer-motion";
import { Icon, PlayButton, RV_SPRING } from "../../components/common";
import {
  INSIGHT_CATEGORIES,
  INSIGHT_CONTRIBUTORS,
  INSIGHT_LESSONS,
  type InsightsProps,
} from "./data";

export function MobileInsights({ saved, toggle, onVideo, onExpert }: InsightsProps) {
  const [topic, setTopic] = useState("All");

  const filteredLessons = useMemo(() => {
    if (topic === "All") return INSIGHT_LESSONS;
    const matches = INSIGHT_LESSONS.filter((l) => l.topic === topic);
    return matches.length > 0 ? matches : INSIGHT_LESSONS;
  }, [topic]);

  const filterTabs = ["All", ...INSIGHT_CATEGORIES.map((c) => c.label)];
  const featured = filteredLessons[0] ?? INSIGHT_LESSONS[0];

  return (
    <section className="rv-page-mobile">
      <div className="ios-card p-4 mb-3.5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="ios-eyebrow">Editorial Journal</span>
            <h1 className="ios-large-title text-[30px] mt-0.5">Insights</h1>
          </div>
          <button
            type="button"
            onClick={onExpert}
            className="h-9 px-3 rounded-full rv-glass-pill inline-flex items-center gap-1.5 text-[12px] font-bold text-[var(--text-primary)] shrink-0 rv-pressable"
          >
            <Icon name="user" size={15} className="text-[var(--accent)]" />
            <span>Economist</span>
          </button>
        </div>
      </div>

      <div
        onClick={() =>
          onVideo("education", "landscape", {
            title: featured.title,
            creator: featured.speaker,
            creatorMeta: `${featured.topic} · ${featured.speakerRole}`,
            poster: featured.image,
            eyebrow: `FEATURED · ${featured.moduleCode} · ${featured.duration}`,
            videoSrc: featured.videoSrc,
          })
        }
        className="relative aspect-[16/10] rounded-[8px] overflow-hidden bg-black border border-white/20 shadow-[var(--shadow-md)] mb-3.5 cursor-pointer"
      >
        <img src={featured.image} alt={featured.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/25 to-black/25" />
        <span className="rv-badge-glass absolute top-2.5 left-2.5 inline-flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#34d399]" />
          Featured · {featured.duration}
        </span>
        <span className="absolute inset-0 grid place-items-center">
          <PlayButton small />
        </span>
        <div className="absolute inset-x-3 bottom-3 p-2.5 rounded-[8px] bg-black/45 backdrop-blur-xl border border-white/20">
          <span className="text-[9.5px] font-bold uppercase tracking-wider text-[#ffa3aa]">
            {featured.moduleCode} · {featured.topic}
          </span>
          <h2 className="mt-0.5 font-extrabold text-[15px] text-white leading-snug line-clamp-2">
            {featured.title}
          </h2>
        </div>
      </div>

      <div
        className="-mx-5 px-5 py-1 mb-3.5 flex items-center gap-2 overflow-x-auto no-scrollbar"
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
              className={`relative isolate min-h-[34px] px-3.5 rounded-full text-[12px] font-semibold shrink-0 transition rv-pressable ${
                active
                  ? "text-white font-bold border-0"
                  : "rv-glass-pill text-[var(--text-secondary)]"
              }`}
            >
              {active && (
                <m.span
                  layoutId="insights-mobile-topic"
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

      <div className="space-y-3.5">
        {filteredLessons.map((lesson) => {
          const isSaved = saved.has(lesson.id);
          return (
            <article key={lesson.id} className="group ios-card p-3.5 space-y-2.5">
              <div className="flex items-start gap-3">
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
                  className="relative w-24 aspect-[16/10] rounded-[8px] overflow-hidden bg-black shrink-0 p-0 border-0 cursor-pointer"
                >
                  <img
                    src={lesson.image}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className="absolute inset-0 bg-black/30 grid place-items-center">
                    <span className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md border border-white/40 group-hover:bg-[var(--accent-fill)] group-hover:border-white/75 group-hover:scale-110 group-hover:shadow-[var(--accent-glow)] text-white grid place-items-center transition-all duration-200">
                      <Icon name="playTriangle" size={16} />
                    </span>
                  </span>
                </button>
                <div className="min-w-0 flex-1">
                  <span className="ios-eyebrow">
                    {lesson.moduleCode} · {lesson.duration}
                  </span>
                  <h3 className="mt-0.5 font-bold text-[14px] text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors leading-snug">
                    {lesson.title}
                  </h3>
                  <p className="mt-1 text-[11px] text-[var(--text-secondary)] line-clamp-2">
                    {lesson.takeaway}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--border-subtle)]">
                <button
                  type="button"
                  onClick={onExpert}
                  className="text-[11px] font-bold text-[var(--text-secondary)] bg-transparent border-0 p-0"
                >
                  {lesson.speaker}
                </button>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => toggle(lesson.id)}
                    className={`rv-save-pill w-8 h-8 rounded-full grid place-items-center ${
                      isSaved ? "is-saved" : ""
                    }`}
                  >
                    <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={14} />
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
                    className="h-8 px-3 rounded-[4px] rv-glass-tile group-hover:bg-[var(--accent)] group-hover:border-transparent text-[var(--text-primary)] group-hover:text-white group-hover:shadow-[var(--accent-glow)] text-[11px] font-bold inline-flex items-center gap-1 transition-all duration-200 cursor-pointer"
                  >
                    <span>Watch</span>
                    <Icon name="arrow" size={13} />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-5 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="ios-eyebrow">Verified Contributors</span>
          <button
            type="button"
            onClick={onExpert}
            className="text-[11.5px] font-bold text-[var(--accent)] bg-transparent border-0 p-0"
          >
            View All
          </button>
        </div>
        <div className="-mx-3 px-3 flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1">
          {INSIGHT_CONTRIBUTORS.map((person) => (
            <button
              key={person.name}
              type="button"
              onClick={onExpert}
              className="ios-card p-3 min-w-[210px] shrink-0 flex items-center gap-2.5 text-left rv-pressable"
            >
              <span className="w-9 h-9 rounded-full rv-accent-fill text-white font-extrabold text-[11px] grid place-items-center shrink-0">
                {person.initials}
              </span>
              <div className="min-w-0 flex-1">
                <strong className="block text-[12.5px] font-bold text-[var(--text-primary)] truncate">
                  {person.name}
                </strong>
                <span className="block text-[10.5px] text-[var(--text-secondary)] truncate">
                  {person.role}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
