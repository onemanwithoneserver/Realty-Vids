import { useMemo, useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import {
  FeaturedVideoBanner,
  GlassReveal,
  Icon,
  Modern3DTabIcon,
  RV_EASE,
  RV_SPRING,
} from "../../components/common";
import {
  INSIGHT_CATEGORIES,
  INSIGHT_CONTENT_FORMATS,
  INSIGHT_CONTRIBUTORS,
  INSIGHT_COPY,
  INSIGHT_LESSONS,
  type InsightContentFormat,
  type InsightsProps,
} from "./data";

export function DesktopInsights({
  saved,
  toggle,
  onVideo,
  onExpert,
  previewPaused,
}: InsightsProps) {
  const reduceMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<string>("Learn");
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
        !`${lesson.title} ${lesson.topic} ${lesson.contentType} ${lesson.speaker}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [activeCategory, contentFormat, filterByCategory, saved, savedOnly, searchQuery]);

  return (
    <section className="rv-page">
      <div
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6"
        role="tablist"
        aria-label="Insights knowledge hubs"
      >
        {INSIGHT_CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.label;
          return (
            <button
              key={cat.label}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setActiveCategory(cat.label);
                setFilterByCategory(true);
              }}
              className={`group relative h-[108px] p-3.5 rounded-[4px] border text-left flex flex-col justify-between overflow-hidden transition-all cursor-pointer rv-pressable ${
                isActive
                  ? "bg-gradient-to-br from-[#8f0d1e] via-[#c81e32] to-[#e11d48] text-white border-[#ff7a85]/40 shadow-[var(--accent-glow)]"
                  : "ios-card hover:border-[var(--accent-border)]"
              }`}
            >
              <svg
                viewBox="0 0 120 120"
                aria-hidden="true"
                className={`pointer-events-none absolute -right-6 -bottom-6 w-28 h-28 ${
                  isActive
                    ? "text-white/25"
                    : "text-[var(--text-tertiary)]/18 group-hover:text-[var(--accent)]/25"
                } transition-colors`}
              >
                <circle
                  cx="68"
                  cy="68"
                  r="48"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
              </svg>

              <span
                className={`relative z-10 w-9 h-9 rounded-[4px] grid place-items-center transition ${
                  isActive ? "bg-white/18 border border-white/30" : "rv-glass-tile"
                }`}
              >
                <Modern3DTabIcon name={cat.icon} active={isActive} size={23} />
              </span>

              <div className="relative z-10">
                <strong
                  className={`block text-[13.5px] font-extrabold leading-tight ${
                    isActive ? "text-white" : "text-[var(--text-primary)]"
                  }`}
                >
                  {cat.label}
                </strong>
                <span
                  className={`block mt-0.5 text-[10.5px] font-medium truncate ${
                    isActive ? "text-white/80" : "text-[var(--text-tertiary)]"
                  }`}
                >
                  {cat.detail}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mb-7">
        <FeaturedVideoBanner
          image={hero.poster}
          videoSrc={hero.videoSrc}
          eyebrow={hero.eyebrow}
          title={hero.title}
          creator={hero.creator}
          category={`${activeCategory} · Realty Vids Learning`}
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
          detailsLabel="Meet the Expert"
        />
      </div>

      <div className="space-y-4 mb-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#c81e32] dark:text-[#ff7a85]">
              {savedOnly ? "SAVED BOOKMARKS" : "YOUR REAL ESTATE KNOWLEDGE BANK"}
            </span>
            <h1 className="ios-section-title text-[26px] mt-0.5">
              {savedOnly ? "Your saved video lessons" : "Build your property fluency"}
            </h1>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap w-full lg:w-auto">
            <div className="relative flex-1 lg:w-[270px]">
              <Icon
                name="search"
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] pointer-events-none"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search RERA, tax, guides..."
                aria-label="Search insights"
                className="w-full h-9 pl-9 pr-4 rounded-full rv-glass-pill text-[12.5px] font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] outline-none focus:border-[var(--accent-border)]"
              />
            </div>

            <button
              type="button"
              onClick={() => setSavedOnly((v) => !v)}
              className={`h-9 px-3.5 rounded-full text-[12px] font-bold inline-flex items-center gap-1.5 transition cursor-pointer rv-pressable shrink-0 ${
                savedOnly
                  ? "rv-save-fill text-white border-0 shadow-[var(--save-glow)]"
                  : "rv-glass-pill text-[var(--text-primary)] hover:border-[var(--save-border)]"
              }`}
            >
              <Icon name={savedOnly ? "bookmarkFilled" : "bookmark"} size={15} />
              <span>Saved ({savedLessonsCount})</span>
            </button>
          </div>
        </div>

        <div
          className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5"
          role="tablist"
          aria-label="Knowledge categories"
        >
          {INSIGHT_CONTENT_FORMATS.map((fmt) => {
            const active = contentFormat === fmt;
            return (
              <button
                key={fmt}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setContentFormat(fmt);
                  setFilterByCategory(false);
                }}
                className={`relative isolate h-8 px-3.5 rounded-full text-[12px] font-semibold transition shrink-0 cursor-pointer rv-pressable ${
                  active
                    ? "text-white font-bold border-0"
                    : "rv-glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {active && (
                  <m.span
                    layoutId="insights-desktop-format"
                    transition={RV_SPRING}
                    className="absolute inset-0 z-0 pointer-events-none rounded-full rv-accent-fill"
                  />
                )}
                <span className="relative z-10">{fmt}</span>
              </button>
            );
          })}
        </div>
      </div>

      {filteredLessons.length === 0 ? (
        <div className="ios-card p-10 text-center mb-8">
          <p className="text-[14.5px] font-bold text-[var(--text-primary)]">
            No video insights match your current filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setFilterByCategory(false);
              setContentFormat("All Formats");
              setSavedOnly(false);
              setSearchQuery("");
            }}
            className="mt-3 h-9 px-4 rounded-full rv-accent-fill text-white text-[12px] font-bold cursor-pointer"
          >
            Show All Videos
          </button>
        </div>
      ) : (
        <GlassReveal className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8 rv-stagger">
          {filteredLessons.map((lesson) => {
            const isSaved = saved.has(lesson.id);
            return (
              <m.article
                key={lesson.id}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.2, ease: RV_EASE }}
                className="group ios-card ios-card-interactive overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div
                    onClick={() =>
                      onVideo("education", "landscape", {
                        title: lesson.title,
                        creator: lesson.speaker,
                        creatorMeta: lesson.contentType,
                        poster: lesson.image,
                        eyebrow: `${lesson.moduleCode} · ${lesson.duration}`,
                        videoSrc: lesson.videoSrc,
                      })
                    }
                    className="relative aspect-[16/10] bg-black overflow-hidden cursor-pointer"
                  >
                    <img
                      src={lesson.image}
                      alt={lesson.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/78 via-transparent to-black/28" />

                    <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-[2px] bg-black/68 backdrop-blur-md border border-white/18 text-white text-[10px] font-extrabold tracking-wider uppercase">
                      {lesson.moduleCode}
                    </span>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggle(lesson.id);
                      }}
                      aria-label={isSaved ? "Remove bookmark" : "Bookmark"}
                      className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full grid place-items-center backdrop-blur-md border transition cursor-pointer ${
                        isSaved
                          ? "rv-save-fill text-white border-white/60"
                          : "bg-black/50 border-white/25 text-white hover:bg-black/75"
                      }`}
                    >
                      <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={15} />
                    </button>

                    <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-[2px] bg-black/75 border border-white/15 text-white text-[10.5px] font-bold tabular">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#c81e32]" />
                      {lesson.duration}
                    </span>
                  </div>

                  <div className="p-3.5">
                    <span className="ios-eyebrow">{lesson.contentType}</span>
                    <h2
                      onClick={() =>
                        onVideo("education", "landscape", {
                          title: lesson.title,
                          creator: lesson.speaker,
                          creatorMeta: lesson.contentType,
                          poster: lesson.image,
                          eyebrow: `${lesson.moduleCode} · ${lesson.duration}`,
                          videoSrc: lesson.videoSrc,
                        })
                      }
                      className="mt-1 font-extrabold text-[15px] leading-snug text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors line-clamp-2 cursor-pointer"
                    >
                      {lesson.title}
                    </h2>
                  </div>
                </div>

                <div className="px-3.5 pb-3 pt-2.5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={onExpert}
                    className="text-left bg-transparent border-0 p-0 text-[12px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] truncate cursor-pointer"
                  >
                    {lesson.speaker}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onVideo("education", "landscape", {
                        title: lesson.title,
                        creator: lesson.speaker,
                        creatorMeta: lesson.contentType,
                        poster: lesson.image,
                        eyebrow: `${lesson.moduleCode} · ${lesson.duration}`,
                        videoSrc: lesson.videoSrc,
                      })
                    }
                    className="h-7 px-2.5 rounded-[4px] rv-glass-tile group-hover:bg-[var(--accent)] group-hover:border-transparent text-[var(--text-primary)] group-hover:text-white text-[11px] font-bold inline-flex items-center gap-1 transition-all cursor-pointer shrink-0"
                  >
                    <Icon name="playTriangle" size={13} />
                    <span>Watch</span>
                  </button>
                </div>
              </m.article>
            );
          })}
        </GlassReveal>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <span className="ios-eyebrow">Verified Experts</span>
        <div className="flex flex-wrap items-center gap-2.5">
          {INSIGHT_CONTRIBUTORS.map((person) => (
            <button
              key={person.name}
              type="button"
              onClick={onExpert}
              className="h-10 pl-1.5 pr-3.5 rounded-full rv-glass-pill hover:border-[var(--accent-border)] inline-flex items-center gap-2 transition cursor-pointer rv-pressable"
            >
              <span className="w-7 h-7 rounded-full rv-accent-fill text-white font-extrabold text-[10px] grid place-items-center">
                {person.initials}
              </span>
              <span className="text-[12px] font-bold text-[var(--text-primary)]">{person.name}</span>
              <span className="text-[11px] text-[var(--text-tertiary)] hidden sm:inline">
                · {person.role}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
