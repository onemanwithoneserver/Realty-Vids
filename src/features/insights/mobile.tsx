import { useMemo, useState } from "react";
import { m } from "framer-motion";
import { FeaturedVideoBanner, Icon, RV_SPRING } from "../../components/common";
import {
  INSIGHT_CATEGORIES,
  INSIGHT_CONTENT_FORMATS,
  INSIGHT_CONTRIBUTORS,
  INSIGHT_COPY,
  INSIGHT_LESSONS,
  INSIGHT_SIGNALS,
  LEARNING_PATHS,
  type InsightContentFormat,
  type InsightsProps,
} from "./data";

export function MobileInsights({
  saved,
  toggle,
  onVideo,
  onExpert,
  previewPaused,
}: InsightsProps) {
  const [activeCategory, setActiveCategory] = useState("Learn");
  const [filterByCategory, setFilterByCategory] = useState(false);
  const [contentFormat, setContentFormat] = useState<InsightContentFormat>("All Formats");
  const [searchQuery, setSearchQuery] = useState("");
  const [savedOnly, setSavedOnly] = useState(false);

  const hero = INSIGHT_COPY[activeCategory] ?? INSIGHT_COPY.Learn;

  const savedLessonsCount = useMemo(
    () => INSIGHT_LESSONS.filter((l) => saved.has(l.id)).length,
    [saved],
  );

  const filteredLessons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return INSIGHT_LESSONS.filter((lesson) => {
      if (savedOnly && !saved.has(lesson.id)) return false;
      if (filterByCategory && lesson.topic !== activeCategory) return false;
      if (contentFormat !== "All Formats" && lesson.contentType !== contentFormat) return false;
      if (
        q &&
        !`${lesson.title} ${lesson.takeaway} ${lesson.topic} ${lesson.contentType} ${lesson.speaker}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [activeCategory, contentFormat, filterByCategory, saved, savedOnly, searchQuery]);

  return (
    <section className="rv-page-mobile">
      {/* Horizontal 6 Category Cards */}
      <div className="-mx-4 px-4 pb-2 mb-3 flex items-stretch gap-2.5 overflow-x-auto no-scrollbar">
        {INSIGHT_CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.label;
          return (
            <button
              key={cat.label}
              type="button"
              onClick={() => {
                setActiveCategory(cat.label);
                setFilterByCategory(true);
              }}
              className={`relative min-w-[126px] h-[86px] p-3 rounded-[4px] border text-left flex flex-col justify-between shrink-0 overflow-hidden transition rv-pressable ${
                isActive
                  ? "bg-gradient-to-br from-[#8f0d1e] via-[#c81e32] to-[#e11d48] text-white border-[#ff7a85]/40 shadow-[var(--accent-glow)]"
                  : "ios-card"
              }`}
            >
              <svg
                viewBox="0 0 120 120"
                aria-hidden="true"
                className={`pointer-events-none absolute -right-5 -bottom-5 w-20 h-20 ${
                  isActive ? "text-white/25" : "text-[var(--text-tertiary)]/18"
                }`}
              >
                <circle cx="68" cy="68" r="46" fill="none" stroke="currentColor" strokeWidth="1.4" />
              </svg>
              <span
                className={`relative z-10 w-7 h-7 rounded-full grid place-items-center ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "rv-glass-tile text-[var(--text-primary)]"
                }`}
              >
                <Icon name={cat.icon} size={15} />
              </span>
              <strong
                className={`relative z-10 block text-[12px] font-extrabold leading-tight ${
                  isActive ? "text-white" : "text-[var(--text-primary)]"
                }`}
              >
                {cat.label}
              </strong>
            </button>
          );
        })}
      </div>

      {/* Featured Video Banner */}
      <div className="mb-4">
        <FeaturedVideoBanner
          image={hero.poster}
          videoSrc={hero.videoSrc}
          eyebrow={hero.eyebrow}
          title={hero.title}
          creator={hero.creator}
          category={activeCategory}
          duration={hero.duration}
          summary={hero.description}
          badge={hero.badge}
          previewPaused={previewPaused}
          onWatch={() =>
            onVideo("education", "landscape", {
              title: hero.title.replace("\n", " "),
              creator: hero.creator,
              creatorMeta: `${activeCategory} · Realty Vids Learning`,
              poster: hero.poster,
              eyebrow: `${hero.badge} · ${hero.duration}`,
              videoSrc: hero.videoSrc,
            })
          }
          onDetails={onExpert}
          detailsLabel="Meet Expert"
        />
      </div>

      {/* Tagline + Search + Bookmarks */}
      <div className="ios-card p-3.5 mb-3.5 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="ios-eyebrow">Insights Hub</span>
            <h1 className="font-extrabold text-[17px] text-[var(--text-primary)] leading-tight">
              Your real estate knowledge bank.
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setSavedOnly((v) => !v)}
            className={`h-8 px-2.5 rounded-full text-[11px] font-bold inline-flex items-center gap-1 shrink-0 ${
              savedOnly
                ? "rv-save-fill text-white border-0"
                : "rv-glass-pill text-[var(--text-primary)]"
            }`}
          >
            <Icon name={savedOnly ? "bookmarkFilled" : "bookmark"} size={14} />
            <span>Saved ({savedLessonsCount})</span>
          </button>
        </div>

        <div className="relative">
          <Icon
            name="search"
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] pointer-events-none"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search RERA, tax, guides, localities..."
            aria-label="Search insights"
            className="w-full h-9 pl-9 pr-3 rounded-full rv-glass-pill text-[12px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] outline-none"
          />
        </div>
      </div>

      {/* Content Format Filter Pills */}
      <div className="-mx-4 px-4 py-1 mb-3.5 flex items-center gap-2 overflow-x-auto no-scrollbar">
        {INSIGHT_CONTENT_FORMATS.map((fmt) => {
          const active = contentFormat === fmt;
          return (
            <button
              key={fmt}
              type="button"
              onClick={() => {
                setContentFormat(fmt);
                setFilterByCategory(false);
              }}
              className={`relative isolate min-h-[32px] px-3 rounded-full text-[11.5px] font-semibold shrink-0 transition rv-pressable ${
                active
                  ? "text-white font-bold border-0"
                  : "rv-glass-pill text-[var(--text-secondary)]"
              }`}
            >
              {active && (
                <m.span
                  layoutId="insights-mobile-format"
                  transition={RV_SPRING}
                  className="absolute inset-0 z-0 pointer-events-none rounded-full rv-accent-fill"
                />
              )}
              <span className="relative z-10">{fmt}</span>
            </button>
          );
        })}
      </div>

      {/* Featured Video Lessons List */}
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#c81e32] dark:text-[#ff7a85]">
          {savedOnly ? "Saved Resources" : "Build your property fluency"}
        </span>
        {(filterByCategory || contentFormat !== "All Formats" || savedOnly || searchQuery) && (
          <button
            type="button"
            onClick={() => {
              setFilterByCategory(false);
              setContentFormat("All Formats");
              setSavedOnly(false);
              setSearchQuery("");
            }}
            className="text-[11px] font-bold text-[var(--accent)] bg-transparent border-0 p-0"
          >
            Reset
          </button>
        )}
      </div>

      <div className="space-y-3 mb-5">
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
                      creatorMeta: `${lesson.contentType} · ${lesson.speakerRole}`,
                      poster: lesson.image,
                      eyebrow: `${lesson.moduleCode} · ${lesson.duration}`,
                      videoSrc: lesson.videoSrc,
                    })
                  }
                  className="relative w-26 aspect-[16/10] rounded-[4px] overflow-hidden bg-black shrink-0 p-0 border-0 cursor-pointer"
                >
                  <img src={lesson.image} alt="" className="w-full h-full object-cover" />
                  <span className="absolute inset-0 bg-black/30 grid place-items-center">
                    <span className="w-8 h-8 rounded-full bg-[#c81e32]/90 border border-white/40 text-white grid place-items-center">
                      <Icon name="playTriangle" size={16} />
                    </span>
                  </span>
                  <span className="absolute bottom-1 right-1 px-1 py-0.5 rounded-[2px] bg-black/75 text-[9px] font-bold text-white tabular">
                    {lesson.duration}
                  </span>
                </button>
                <div className="min-w-0 flex-1">
                  <span className="ios-eyebrow">{lesson.contentType}</span>
                  <h3 className="mt-0.5 font-extrabold text-[14px] text-[var(--text-primary)] leading-snug">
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
                        creatorMeta: `${lesson.contentType} · ${lesson.speakerRole}`,
                        poster: lesson.image,
                        eyebrow: `${lesson.moduleCode} · ${lesson.duration}`,
                        videoSrc: lesson.videoSrc,
                      })
                    }
                    className="h-8 px-3 rounded-[4px] rv-accent-fill text-white text-[11px] font-bold inline-flex items-center gap-1"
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

      {/* Learning Paths Rail */}
      <div className="mb-5 space-y-2">
        <span className="ios-eyebrow">Learning Paths</span>
        <div className="-mx-4 px-4 flex gap-3 overflow-x-auto no-scrollbar pb-1">
          {LEARNING_PATHS.map((path) => (
            <article
              key={path.id}
              onClick={() =>
                onVideo("education", "landscape", {
                  title: path.title,
                  creator: "Realty Vids Academy",
                  creatorMeta: `${path.lessonCount} Modules · ${path.totalDuration}`,
                  poster: path.image,
                  eyebrow: path.level,
                  videoSrc: path.videoSrc,
                })
              }
              className="ios-card p-3.5 min-w-[250px] shrink-0 space-y-2 cursor-pointer"
            >
              <span className="ios-eyebrow">{path.lessonCount} Videos · {path.totalDuration}</span>
              <h3 className="font-extrabold text-[14.5px] text-[var(--text-primary)] leading-snug">
                {path.title}
              </h3>
              <p className="text-[11px] text-[var(--text-secondary)] line-clamp-2">
                {path.description}
              </p>
              <div className="h-1.5 rounded-full bg-[var(--bg-chip)] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#10b981]"
                  style={{ width: `${path.progressPct}%` }}
                />
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Market Intelligence Dashboard (Compact Mobile Grid) */}
      <div className="mb-5 space-y-2">
        <span className="ios-eyebrow">Market Intelligence Dashboard</span>
        <div className="grid grid-cols-2 gap-2.5">
          {INSIGHT_SIGNALS.map((signal) => (
            <button
              key={signal.num}
              type="button"
              onClick={() =>
                onVideo("education", "landscape", {
                  title: signal.title,
                  creator: "Realty Vids Market Desk",
                  creatorMeta: `${signal.tag} · ${signal.metric}`,
                  poster: signal.image,
                  eyebrow: `BRIEF ${signal.num} · ${signal.duration}`,
                  videoSrc: signal.videoSrc,
                })
              }
              className="ios-card p-3 text-left space-y-1 rv-pressable"
            >
              <span className="block text-[9.5px] font-extrabold text-[var(--accent)]">
                {signal.tag}
              </span>
              <strong className="block text-[16px] font-extrabold text-[var(--text-primary)] tabular">
                {signal.metric}
              </strong>
              <span className="block text-[11px] font-semibold text-[var(--text-secondary)] line-clamp-2 leading-snug">
                {signal.title}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Contributors */}
      <div className="space-y-2.5">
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
        <div className="-mx-4 px-4 flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1">
          {INSIGHT_CONTRIBUTORS.map((person) => (
            <button
              key={person.name}
              type="button"
              onClick={onExpert}
              className="ios-card p-3 min-w-[205px] shrink-0 flex items-center gap-2.5 text-left rv-pressable"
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
