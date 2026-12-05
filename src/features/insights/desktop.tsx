import { useMemo, useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import {
  FeaturedVideoBanner,
  GlassReveal,
  Icon,
  RV_EASE,
  RV_SPRING,
} from "../../components/common";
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
    <section className="rv-page">
      {/* Top 6 Category Cards (Screenshot 3 inspired, current design system) */}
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
                className={`relative z-10 w-8 h-8 rounded-full grid place-items-center transition ${
                  isActive
                    ? "bg-white/20 text-white border border-white/30"
                    : "rv-glass-tile text-[var(--text-primary)] group-hover:text-[#c81e32] dark:group-hover:text-[#ff7a85]"
                }`}
              >
                <Icon name={cat.icon} size={17} />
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

      {/* Full-width Featured Learning Video Hero Banner */}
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

      {/* Tagline + Search + Saved Bookmarks + Knowledge Category Filter Bar */}
      <div className="ios-card p-5 lg:p-6 mb-7 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="ios-eyebrow">INSIGHTS · REAL ESTATE ECOSYSTEM HUB</span>
            <h1 className="ios-section-title text-[26px] lg:text-[28px] mt-0.5">
              Your real estate knowledge bank.
            </h1>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap w-full lg:w-auto">
            <div className="relative flex-1 lg:w-[300px]">
              <Icon
                name="search"
                size={17}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] pointer-events-none"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search RERA, tax, guides, localities..."
                aria-label="Search insights knowledge bank"
                className="w-full h-10 pl-10 pr-4 rounded-full rv-glass-pill text-[13px] font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] outline-none focus:border-[var(--accent-border)]"
              />
            </div>

            <button
              type="button"
              onClick={() => setSavedOnly((v) => !v)}
              className={`h-10 px-4 rounded-full text-[12.5px] font-bold inline-flex items-center gap-1.5 transition cursor-pointer rv-pressable shrink-0 ${
                savedOnly
                  ? "rv-save-fill text-white border-0 shadow-[var(--save-glow)]"
                  : "rv-glass-pill text-[var(--text-primary)] hover:border-[var(--save-border)]"
              }`}
            >
              <Icon name={savedOnly ? "bookmarkFilled" : "bookmark"} size={16} />
              <span>Saved ({savedLessonsCount})</span>
            </button>
          </div>
        </div>

        {/* Content Format & Knowledge Category Filter Strip */}
        <div
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-1"
          role="tablist"
          aria-label="Knowledge content formats"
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

      {/* Featured Videos Section Header (matching Screenshot 3: LEARN / Build your property fluency) */}
      <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#c81e32] dark:text-[#ff7a85]">
            {savedOnly
              ? "SAVED RESOURCES & BOOKMARKS"
              : filterByCategory
                ? activeCategory.toUpperCase()
                : contentFormat === "All Formats"
                  ? "LEARN · FEATURED VIDEOS"
                  : contentFormat.toUpperCase()}
          </span>
          <h2 className="ios-section-title text-[26px] mt-0.5">
            {savedOnly ? "Your bookmarked video lessons & guides" : "Build your property fluency"}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          {(filterByCategory || contentFormat !== "All Formats" || savedOnly || searchQuery) && (
            <button
              type="button"
              onClick={() => {
                setFilterByCategory(false);
                setContentFormat("All Formats");
                setSavedOnly(false);
                setSearchQuery("");
              }}
              className="h-8 px-3 rounded-full rv-glass-pill text-[11.5px] font-bold text-[var(--accent)] cursor-pointer"
            >
              Show All ({INSIGHT_LESSONS.length})
            </button>
          )}
          <span className="text-[12px] font-semibold text-[var(--text-secondary)] px-3 py-1 rounded-full rv-glass-pill tabular">
            {filteredLessons.length} video resources
          </span>
        </div>
      </div>

      {/* Featured Video Lessons Grid */}
      {filteredLessons.length === 0 ? (
        <div className="ios-card p-10 text-center mb-8">
          <p className="text-[15px] font-bold text-[var(--text-primary)]">
            {savedOnly
              ? "You haven't bookmarked any insights yet. Tap the bookmark icon on any video lesson."
              : "No insights match your current search or filter."}
          </p>
          <button
            type="button"
            onClick={() => {
              setFilterByCategory(false);
              setContentFormat("All Formats");
              setSavedOnly(false);
              setSearchQuery("");
            }}
            className="mt-3 h-9 px-4 rounded-full rv-accent-fill text-white text-[12.5px] font-bold cursor-pointer"
          >
            Browse All Insights
          </button>
        </div>
      ) : (
        <GlassReveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-9 rv-stagger">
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
                        creatorMeta: `${lesson.contentType} · ${lesson.speakerRole}`,
                        poster: lesson.image,
                        eyebrow: `${lesson.moduleCode} · ${lesson.duration}`,
                        videoSrc: lesson.videoSrc,
                      })
                    }
                    className="relative w-full aspect-[16/10] bg-black overflow-hidden p-0 border-0 block text-left cursor-pointer"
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
                    <span className="absolute inset-0 grid place-items-center pointer-events-none">
                      <span className="w-11 h-11 rounded-full bg-black/45 backdrop-blur-md border border-white/40 group-hover:bg-[#c81e32] group-hover:border-white/80 group-hover:scale-110 text-white grid place-items-center transition-all duration-200 shadow-lg">
                        <Icon name="playTriangle" size={22} />
                      </span>
                    </span>
                    <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-[2px] bg-black/75 border border-white/15 text-white text-[10.5px] font-bold tabular">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#c81e32]" />
                      {lesson.duration}
                    </span>
                  </button>

                  <div className="p-4">
                    <span className="ios-eyebrow">{lesson.contentType}</span>
                    <h3 className="mt-1 font-extrabold text-[15.5px] leading-snug text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors line-clamp-2">
                      {lesson.title}
                    </h3>
                    <p className="mt-1.5 text-[12px] text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                      {lesson.takeaway}
                    </p>
                  </div>
                </div>

                <div className="px-4 pb-3.5 pt-2.5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={onExpert}
                    className="text-left bg-transparent border-0 p-0 min-w-0 cursor-pointer"
                  >
                    <strong className="block text-[12px] font-bold text-[var(--text-primary)] truncate">
                      {lesson.speaker}
                    </strong>
                    <span className="block text-[10.5px] text-[var(--text-tertiary)] truncate">
                      {lesson.speakerRole}
                    </span>
                  </button>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => toggle(lesson.id)}
                      aria-label={isSaved ? "Remove bookmark" : "Bookmark insight"}
                      className={`rv-save-pill w-8 h-8 rounded-full grid place-items-center rv-pressable cursor-pointer ${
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
                          creatorMeta: `${lesson.contentType} · ${lesson.speakerRole}`,
                          poster: lesson.image,
                          eyebrow: `${lesson.moduleCode} · ${lesson.duration}`,
                          videoSrc: lesson.videoSrc,
                        })
                      }
                      className="h-8 px-2.5 rounded-[4px] rv-glass-tile group-hover:bg-[var(--accent)] group-hover:border-transparent text-[var(--text-primary)] group-hover:text-white text-[11.5px] font-bold inline-flex items-center gap-1 transition-all duration-200 cursor-pointer"
                    >
                      <span>Watch</span>
                      <Icon name="arrow" size={13} />
                    </button>
                  </div>
                </div>
              </m.article>
            );
          })}
        </GlassReveal>
      )}

      {/* Structured Learning Paths */}
      <GlassReveal className="mb-9">
        <div className="flex items-end justify-between gap-4 mb-4">
          <div>
            <span className="ios-eyebrow">CURATED VIDEO CURRICULUM</span>
            <h2 className="ios-section-title text-[22px] mt-0.5">Learning Paths</h2>
          </div>
          <span className="text-[12px] font-semibold text-[var(--text-secondary)]">
            Step-by-step video modules for buyers &amp; investors
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {LEARNING_PATHS.map((path) => (
            <article
              key={path.id}
              className="group ios-card ios-card-interactive p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="ios-eyebrow">{path.level}</span>
                  <span className="px-2 py-0.5 rounded-[2px] rv-glass-tile text-[11px] font-bold text-[var(--text-secondary)] tabular">
                    {path.lessonCount} Videos · {path.totalDuration}
                  </span>
                </div>

                <div>
                  <h3 className="font-extrabold text-[18px] text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors leading-snug">
                    {path.title}
                  </h3>
                  <p className="mt-1.5 text-[12.5px] text-[var(--text-secondary)] leading-relaxed">
                    {path.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {path.topics.map((topicTag) => (
                    <span
                      key={topicTag}
                      className="px-2 py-0.5 rounded-[2px] rv-glass-tile text-[11px] font-semibold text-[var(--text-secondary)]"
                    >
                      {topicTag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5 pt-3 border-t border-[var(--border-subtle)]">
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <span className="text-[var(--text-tertiary)]">Track Progress</span>
                  <span className="text-[var(--emerald)] tabular">{path.progressPct}% Complete</span>
                </div>
                <div className="h-1.5 rounded-full bg-[var(--bg-chip)] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#0d7a3e] to-[#10b981]"
                    style={{ width: `${path.progressPct}%` }}
                  />
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onVideo("education", "landscape", {
                      title: path.title,
                      creator: "Realty Vids Academy",
                      creatorMeta: `${path.lessonCount} Video Modules · ${path.totalDuration}`,
                      poster: path.image,
                      eyebrow: path.level,
                      videoSrc: path.videoSrc,
                    })
                  }
                  className="w-full h-9 rounded-[4px] rv-glass-tile group-hover:bg-[var(--accent)] group-hover:border-transparent text-[var(--text-primary)] group-hover:text-white text-[12.5px] font-bold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <Icon name="playTriangle" size={16} />
                  <span>Continue Video Track</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </GlassReveal>

      {/* Market Intelligence Dashboard */}
      <GlassReveal className="ios-card p-6 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <span className="ios-eyebrow">LIVE MACRO &amp; POLICY TELEMETRY</span>
            <h2 className="ios-section-title text-[22px] mt-0.5">Market Intelligence Dashboard</h2>
          </div>
          <span className="rv-badge-verified !py-1.5 !px-3.5 !text-[11.5px]">
            <Icon name="verified" size={15} />
            Updated Quarterly · Video Briefings Attached
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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
                  eyebrow: `MARKET BRIEF ${signal.num} · ${signal.duration}`,
                  videoSrc: signal.videoSrc,
                })
              }
              className="group p-4 rounded-[4px] rv-glass-tile hover:border-[var(--accent-border)] text-left flex flex-col justify-between gap-3 transition cursor-pointer rv-pressable"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-extrabold tracking-wider text-[var(--accent)]">
                    {signal.num} · {signal.tag}
                  </span>
                  <span className="px-1.5 py-0.5 rounded-[2px] bg-[var(--emerald-soft)] text-[var(--emerald)] text-[10px] font-bold">
                    {signal.delta}
                  </span>
                </div>
                <strong className="block mt-2 text-[22px] font-extrabold text-[var(--text-primary)] tracking-tight tabular">
                  {signal.metric}
                </strong>
                <h3 className="mt-1 text-[14px] font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors leading-snug">
                  {signal.title}
                </h3>
                <p className="mt-1 text-[11.5px] text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                  {signal.detail}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold text-[#c81e32] dark:text-[#ff7a85]">
                <Icon name="play" size={15} />
                <span>Watch {signal.duration} Brief</span>
              </span>
            </button>
          ))}
        </div>
      </GlassReveal>

      {/* Verified Contributors / Independent Market Voices */}
      <GlassReveal className="ios-card p-6">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div>
            <span className="ios-eyebrow">Verified Contributors</span>
            <h2 className="ios-section-title text-[20px] mt-0.5">Independent Market Voices</h2>
          </div>
          <button
            type="button"
            onClick={onExpert}
            className="h-9 px-3.5 rounded-full rv-glass-pill text-[12px] font-bold text-[var(--accent)] inline-flex items-center gap-1.5 rv-pressable cursor-pointer"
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
              className="group p-4 rounded-[4px] rv-glass-tile hover:border-[var(--accent-border)] flex items-center gap-3.5 text-left transition rv-pressable cursor-pointer"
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
