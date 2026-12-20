import { useMemo, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import {
  Icon,
  MobileCardGridSkeleton,
  Modern3DTabIcon,
  RV_EASE,
  RV_SPRING,
  RV_VIEWPORT,
  SmoothImage,
  useBriefSkeleton,
} from "../../components/common";
import { useInfiniteFeedItems } from "../../lib/feed-utils";
import {
  INSIGHT_CATEGORIES,
  INSIGHT_CONTENT_FORMATS,
  INSIGHT_COPY,
  INSIGHT_EXPERT_SPOTLIGHT,
  INSIGHT_LESSONS,
  type InsightContentFormat,
  type InsightsProps,
} from "./data";

export function MobileInsights({ saved, toggle, onVideo, onExpert }: InsightsProps) {
  const [activeCategory, setActiveCategory] = useState("Learn");
  const [filterByCategory, setFilterByCategory] = useState(false);
  const [contentFormat, setContentFormat] = useState<InsightContentFormat>("All Formats");
  const [searchQuery, setSearchQuery] = useState("");
  const [savedOnly, setSavedOnly] = useState(false);
  const filterKey = `${activeCategory}-${filterByCategory}-${contentFormat}-${savedOnly}`;
  const isFiltering = useBriefSkeleton(filterKey);

  const selectedHub =
    INSIGHT_CATEGORIES.find((c) => c.label === activeCategory) ?? INSIGHT_CATEGORIES[0];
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

  const { entries: infiniteLessons, loadingMore, sentinelRef, loadMore } = useInfiniteFeedItems(
    filteredLessons,
    `${activeCategory}-${filterByCategory}-${contentFormat}-${savedOnly}-${searchQuery}`,
    6,
    6,
  );

  return (
    <section className="rv-page-mobile space-y-3.5">
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <h1 className="ios-large-title text-[24px] leading-tight">Insights</h1>
          <button
            type="button"
            onClick={() => setSavedOnly((v) => !v)}
            className={`h-8 px-3 rounded-full text-[11px] font-bold inline-flex items-center gap-1.5 shrink-0 ${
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
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] pointer-events-none"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search RERA, tax, guides..."
            aria-label="Search insights"
            className="w-full h-9 pl-9 pr-3 rounded-full rv-glass-tile border border-[var(--border-subtle)] text-[12px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] outline-none"
          />
        </div>
      </div>

      <div className="-mx-3 px-3 flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
        {INSIGHT_CATEGORIES.map((cat) => {
          const active = activeCategory === cat.label;
          return (
            <button
              key={cat.label}
              type="button"
              onClick={() => {
                setActiveCategory(cat.label);
                setFilterByCategory(true);
              }}
              className={`h-9 px-3 rounded-[4px] inline-flex items-center gap-1.5 text-[12px] whitespace-nowrap shrink-0 border transition rv-pressable ${
                active
                  ? "bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)] font-bold"
                  : "rv-glass-tile border-[var(--border-subtle)] text-[var(--text-secondary)] font-medium"
              }`}
            >
              <Modern3DTabIcon name={cat.icon} active={active} size={17} />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      <div className="space-y-3">
        <div
          onClick={() =>
            onVideo("education", "landscape", {
              title: hero.title,
              creator: hero.creator,
              creatorMeta: `${activeCategory} · Realty Vids Learning`,
              poster: hero.poster,
              eyebrow: `${hero.badge} · ${hero.duration}`,
              videoSrc: hero.videoSrc,
            })
          }
          className="relative h-[196px] rounded-[4px] overflow-hidden bg-black border border-[var(--border-subtle)] shadow-[var(--shadow-sm)]"
        >
          <img src={hero.poster} alt={hero.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/45" />
          <div className="absolute top-0 left-0 right-0 flex items-start justify-between gap-2">
            <span className="px-2.5 py-1 rounded-br-[4px] rv-accent-fill text-[9.5px] font-bold tracking-wider uppercase text-white">
              Knowledge Bank
            </span>
            <span className="px-2.5 py-1 rounded-bl-[4px] bg-black/70 backdrop-blur-md border-b border-l border-white/15 text-[9.5px] font-bold uppercase text-white tabular truncate">
              {hero.badge} · {hero.duration}
            </span>
          </div>
          <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2.5">
            <div className="min-w-0 flex-1 space-y-0.5">
              <span className="block text-[9.5px] font-bold uppercase tracking-wider text-[#ffa3aa] truncate">
                {hero.eyebrow}
              </span>
              <strong className="block text-[15px] font-bold text-white leading-tight truncate">
                {hero.title}
              </strong>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onExpert();
              }}
              className="btn-ios-primary !w-auto !min-h-[30px] h-[30px] px-3 rounded-[4px] text-[11px] font-bold inline-flex items-center gap-1 shrink-0"
            >
              <span>Expert</span>
              <Icon name="arrow" size={12} />
            </button>
          </div>
        </div>

        <div className="bg-white p-3 rounded-[4px] border border-black/[0.08] shadow-[var(--shadow-sm)] text-[#111116] flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-9 h-9 rounded-[4px] bg-[#f8fafc] border border-black/[0.07] grid place-items-center shrink-0">
              <Modern3DTabIcon name={selectedHub.icon} active size={20} />
            </span>
            <div className="min-w-0">
              <strong className="block text-[13.5px] font-bold text-[#111116] truncate">
                {selectedHub.label} · {selectedHub.signalMetric}
              </strong>
              <span className="block text-[10.5px] text-[#5d5f6e] truncate">
                Your real estate knowledge bank.
              </span>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-[#0d7a3e]/10 text-[#0d7a3e] text-[10px] font-bold shrink-0">
            {selectedHub.badge}
          </span>
        </div>

        <div
          onClick={onExpert}
          className="bg-white p-3 rounded-[4px] border border-black/[0.08] shadow-[var(--shadow-sm)] text-[#111116] flex items-center gap-3"
        >
          <img
            src={INSIGHT_EXPERT_SPOTLIGHT.image}
            alt={INSIGHT_EXPERT_SPOTLIGHT.title}
            className="w-16 h-16 rounded-[4px] object-cover border border-black/10 shrink-0"
          />
          <div className="min-w-0 flex-1 space-y-0.5">
            <div className="flex items-center gap-1.5">
              <span className="px-1.5 py-0.5 rounded-[2px] bg-white border border-[#c81e32]/35 text-[#c81e32] text-[8.5px] font-bold tracking-wider uppercase shrink-0">
                {INSIGHT_EXPERT_SPOTLIGHT.badge}
              </span>
              <span className="text-[10px] font-medium text-[#5d5f6e] truncate">
                {INSIGHT_EXPERT_SPOTLIGHT.subtitle}
              </span>
            </div>
            <strong className="block text-[13.5px] font-bold text-[#111116] truncate">
              {INSIGHT_EXPERT_SPOTLIGHT.title}
            </strong>
          </div>
        </div>
      </div>

      <nav
        aria-label="Knowledge content formats"
        className="-mx-3 px-3 py-0.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar"
      >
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
              className={`relative isolate h-8 px-3 rounded-full text-[11.5px] font-medium shrink-0 transition rv-pressable ${
                active ? "text-white font-bold" : "rv-glass-pill text-[var(--text-secondary)]"
              }`}
            >
              {active && (
                <m.span
                  layoutId="insights-mobile-fmt-pill"
                  transition={RV_SPRING}
                  className="absolute inset-0 z-0 pointer-events-none rounded-full rv-accent-fill"
                />
              )}
              <span className="relative z-10">{fmt}</span>
            </button>
          );
        })}
      </nav>

      <AnimatePresence mode="wait">
        {isFiltering ? (
          <m.div
            key="insights-mobile-skeleton"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
          >
            <MobileCardGridSkeleton count={3} />
          </m.div>
        ) : (
          <m.div
            key={`insights-mobile-${filterKey}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="space-y-3.5"
          >
            {infiniteLessons.map(({ item: lesson, renderKey }, idx) => {
              const isSaved = saved.has(lesson.id);
              const openLesson = () =>
                onVideo("education", "landscape", {
                  title: lesson.title,
                  creator: lesson.speaker,
                  creatorMeta: `${lesson.contentType} · ${lesson.speakerRole}`,
                  poster: lesson.image,
                  eyebrow: `${lesson.moduleCode} · ${lesson.duration}`,
                  videoSrc: lesson.videoSrc,
                });

              return (
                <m.article
                  key={renderKey}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={RV_VIEWPORT}
                  transition={{ duration: 0.24, delay: Math.min((idx % 4) * 0.03, 0.12), ease: RV_EASE }}
                  onClick={openLesson}
                  className="group ios-card overflow-hidden"
                >
                  <div className="relative aspect-[16/10] bg-black">
                    <SmoothImage
                      src={lesson.image}
                      alt={lesson.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/45" />
                    <span className="absolute top-0 left-0 px-2.5 py-1 rounded-br-[8px] bg-black/70 backdrop-blur-md border-b border-r border-white/15 text-[10px] font-bold text-white uppercase">
                      {lesson.moduleCode}
                    </span>
                    <m.button
                      type="button"
                      whileTap={{ scale: 0.86 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggle(lesson.id);
                      }}
                      aria-label="Bookmark"
                      className={`absolute top-1.5 right-1.5 w-8 h-8 rounded-full grid place-items-center backdrop-blur-md border transition ${
                        isSaved
                          ? "rv-save-fill border-white/60 text-white"
                          : "bg-black/55 border-white/30 text-white"
                      }`}
                    >
                      <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={15} />
                    </m.button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openLesson();
                      }}
                      className="absolute bottom-1.5 left-1.5 h-7 pl-1.5 pr-2.5 rounded-full bg-black/75 backdrop-blur-md border border-white/25 text-white text-[10.5px] font-medium inline-flex items-center gap-1.5 tabular"
                    >
                      <span className="w-4 h-4 rounded-full bg-[#c81e32] grid place-items-center shrink-0">
                        <Icon name="playTriangle" size={10} className="text-white" />
                      </span>
                      <span>Watch · {lesson.duration}</span>
                    </button>
                  </div>

                  <div className="p-3.5 space-y-1">
                    <div className="flex items-center justify-between gap-2 text-[10.5px] font-medium text-[var(--text-tertiary)] uppercase tracking-wider">
                      <span className="truncate">{lesson.contentType}</span>
                      <span className="shrink-0">{lesson.topic}</span>
                    </div>
                    <h2 className="font-bold text-[15px] text-[var(--text-primary)] line-clamp-2 leading-snug">
                      {lesson.title}
                    </h2>
                    <p className="text-[12px] text-[var(--text-secondary)] truncate">
                      {lesson.speaker} · {lesson.speakerRole}
                    </p>

                    <div className="flex items-center gap-2 pt-2.5 mt-2 border-t border-[var(--border-subtle)]">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onExpert();
                        }}
                        className="flex-1 h-8 rounded-[4px] bg-[var(--emerald-soft)] border border-[var(--emerald)]/35 text-[var(--emerald)] text-[12px] font-bold rv-pressable"
                      >
                        Meet Expert
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openLesson();
                        }}
                        className="flex-1 btn-ios-primary !min-h-[32px] h-8 rounded-[4px] text-[12px] font-bold inline-flex items-center justify-center gap-1"
                      >
                        <span>Watch Video</span>
                        <Icon name="arrow" size={14} />
                      </button>
                    </div>
                  </div>
                </m.article>
              );
            })}
          </m.div>
        )}
      </AnimatePresence>

      {loadingMore && <MobileCardGridSkeleton count={1} />}

      <div ref={sentinelRef} className="py-3 flex items-center justify-center">
        {!loadingMore && (
          <button
            type="button"
            onClick={loadMore}
            className="h-8 px-4 rounded-full rv-glass-pill text-[11.5px] font-bold text-[var(--text-secondary)] rv-pressable"
          >
            Load More
          </button>
        )}
      </div>
    </section>
  );
}
