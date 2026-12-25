import { useMemo, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import {
  Icon,
  Modern3DTabIcon,
  RV_EASE,
  SmoothImage,
  useHorizontalScrollArrows,
} from "../../components/common";
import { useInfiniteFeedItems } from "../../lib/feed-utils";
import type { ProjectWalkthroughVideo, RealEstateProject } from "../../lib/project-catalog";
import type { SelectedVideo } from "../../lib/types";
import type { ProjectDetailController } from "./sections/data";

interface RelatedFeedVideoEntry {
  id: string;
  vid: ProjectWalkthroughVideo;
  project: RealEstateProject;
}

function buildProjectVideoList(project: RealEstateProject): ProjectWalkthroughVideo[] {
  const list: ProjectWalkthroughVideo[] = [...project.videos];
  const existingTitles = new Set(list.map((v) => v.title));

  const extras: {
    suffix: string;
    title: string;
    category: string;
    duration: string;
    summary: string;
    image: string;
  }[] = [
    {
      suffix: "extra-walkthrough",
      title: `${project.title} · Site Tour`,
      category: "Site Tour",
      duration: "03:18",
      summary: `Approach roads, entry gate, and exterior elevation walkthrough at ${project.location}.`,
      image: project.gallery[0]?.image || project.thumbnail,
    },
    {
      suffix: "extra-specs",
      title: `${project.title} · Interiors`,
      category: "Specifications",
      duration: "02:54",
      summary: `Closer look at build quality, layout efficiency, and key ${project.propertyTypeLabel.toLowerCase()} specifications.`,
      image: project.gallery[1]?.image || project.thumbnail,
    },
    {
      suffix: "extra-amenities",
      title: `${project.title} · Amenities`,
      category: "Amenities",
      duration: "02:26",
      summary: `Clubhouse, landscaped zones, and lifestyle amenities overview.`,
      image: project.gallery[2]?.image || project.thumbnail,
    },
    {
      suffix: "extra-locality",
      title: `${project.title} · Locality`,
      category: "Connectivity",
      duration: "02:14",
      summary: `Key connectivity highlights and surrounding corridor infrastructure.`,
      image: project.gallery[3]?.image || project.thumbnail,
    },
    {
      suffix: "extra-progress",
      title: `${project.title} · Progress`,
      category: "Update",
      duration: "01:58",
      summary: `Latest on-ground milestone status and construction progress.`,
      image: project.gallery[4]?.image || project.gallery[0]?.image || project.thumbnail,
    },
    {
      suffix: "extra-aerial",
      title: `${project.title} · Aerial View`,
      category: "Aerial",
      duration: "02:42",
      summary: `Drone overview of the master layout and surrounding neighborhood.`,
      image: project.gallery[5]?.image || project.gallery[1]?.image || project.thumbnail,
    },
  ];

  for (const extra of extras) {
    if (list.length >= 7) break;
    if (existingTitles.has(extra.title)) continue;
    list.push({
      id: `${project.id}-${extra.suffix}`,
      title: extra.title,
      category: extra.category,
      duration: extra.duration,
      summary: extra.summary,
      image: extra.image,
      videoSrc: project.videoSrc,
    });
  }

  return list;
}

export function ProjectVideosSection({
  ctrl,
  saved,
  toggle,
  compact = false,
}: {
  ctrl: ProjectDetailController;
  saved: Set<string>;
  toggle: (id: string) => void;
  onVideo?: (selected?: SelectedVideo) => void;
  compact?: boolean;
}) {
  const { project } = ctrl;
  const reduceMotion = useReducedMotion();
  const projectVideos = useMemo(() => buildProjectVideoList(project), [project]);

  const activeHeroId = ctrl.selectedHeroVideo?.id ?? projectVideos[0]?.id;
  const visibleProjectVideos = useMemo(
    () => projectVideos.filter((v) => v.id !== activeHeroId),
    [projectVideos, activeHeroId],
  );

  const rail = useHorizontalScrollArrows(
    0.75,
    220,
    `${project.id}-${visibleProjectVideos.length}`,
  );

  if (visibleProjectVideos.length === 0) return null;

  return (
    <section className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Modern3DTabIcon name="projectVideos" active size={compact ? 18 : 21} />
          <h2
            className={`${
              compact ? "text-[15px]" : "text-[16.5px]"
            } font-bold tracking-[-0.02em] text-[var(--text-primary)] truncate`}
          >
            Project Videos
          </h2>
        </div>
      </div>

      <div className="relative">
        <div
          ref={rail.railRef}
          className="flex items-stretch gap-3 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-1"
        >
          {visibleProjectVideos.map((vid, idx) => {
            const playKey = `proj-vid-${project.id}-${vid.id}`;
            const saveKey = `${project.id}-${vid.id}`;
            const isSaved = saved.has(saveKey);

            const handleSelectVideo = () => {
              ctrl.playProjectVideoInHero({
                id: vid.id,
                title: vid.title,
                videoSrc: vid.videoSrc,
                poster: vid.image,
                duration: vid.duration,
              });
            };

            return (
              <m.article
                key={playKey}
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: Math.min(idx * 0.03, 0.14), ease: RV_EASE }}
                onClick={handleSelectVideo}
                className={`group ios-card rounded-[8px] overflow-hidden flex flex-col justify-between hover:border-[var(--accent-border)] hover:shadow-[var(--shadow-md)] transition-all duration-200 cursor-pointer shrink-0 snap-center ${
                  compact
                    ? visibleProjectVideos.length > 1
                      ? "w-[58%]"
                      : "w-full"
                    : "w-[calc(50%-6px)] md:w-[calc(33.333%-8px)] lg:w-[calc(33.333%-8px)] xl:w-[calc(25%-9px)]"
                }`}
              >
                <div className="relative aspect-[16/9] bg-black overflow-hidden">
                  <SmoothImage
                    src={vid.image}
                    alt={vid.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-500"
                  />
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-black/45 transition-colors duration-300" />

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggle(saveKey);
                    }}
                    aria-label={isSaved ? "Remove saved video" : "Save video"}
                    className={`absolute top-1.5 right-1.5 z-10 w-6.5 h-6.5 rounded-full backdrop-blur-md border grid place-items-center cursor-pointer transition rv-pressable ${
                      isSaved
                        ? "rv-save-fill border-white/60 text-white"
                        : "bg-black/40 border-white/25 text-white hover:bg-black/75"
                    }`}
                  >
                    <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={12} />
                  </button>

                  <span className="absolute inset-0 grid place-items-center pointer-events-none">
                    <span className="w-7.5 h-7.5 rounded-full bg-white/88 text-[#11131a] group-hover:bg-[#c81e32] group-hover:text-white border border-white/40 group-hover:border-[#ff7a85]/45 backdrop-blur-md shadow-[0_4px_12px_rgba(0,0,0,0.22)] group-hover:shadow-[0_6px_16px_rgba(200,30,50,0.45)] grid place-items-center transition-all duration-200">
                      <PlayArrowRoundedIcon sx={{ fontSize: 16 }} />
                    </span>
                  </span>

                  <span
                    className={`pointer-events-none absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded-[4px] bg-black/80 text-white text-[9.5px] font-bold tabular transition-opacity duration-200 ${
                      compact ? "opacity-95" : "opacity-0 group-hover:opacity-100"
                    }`}
                  >
                    {vid.duration}
                  </span>
                </div>

                <div className="px-2.5 py-2 flex items-center justify-between gap-2">
                  <strong className="text-[12px] font-bold text-[var(--text-primary)] truncate min-w-0">
                    {vid.title}
                  </strong>
                </div>
              </m.article>
            );
          })}
        </div>

        <AnimatePresence>
          {rail.canScrollLeft && (
            <m.button
              key="project-videos-left"
              type="button"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.16, ease: RV_EASE }}
              onClick={(e) => {
                e.stopPropagation();
                rail.scrollByStep(-1);
              }}
              aria-label="Scroll project videos left"
              className="absolute left-0 top-[38%] -translate-y-1/2 z-20 w-7.5 h-7.5 rounded-full inline-flex items-center justify-center bg-white dark:bg-[#161a29] border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[#c81e32] hover:text-[#c81e32] shadow-[0_2px_10px_rgba(15,23,42,0.14)] transition cursor-pointer rv-pressable"
            >
              <ChevronLeftRoundedIcon sx={{ fontSize: 16 }} />
            </m.button>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {rail.canScrollRight && (
            <m.button
              key="project-videos-right"
              type="button"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.16, ease: RV_EASE }}
              onClick={(e) => {
                e.stopPropagation();
                rail.scrollByStep(1);
              }}
              aria-label="Scroll project videos right"
              className="absolute right-0 top-[38%] -translate-y-1/2 z-20 w-7.5 h-7.5 rounded-full inline-flex items-center justify-center bg-white dark:bg-[#161a29] border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[#c81e32] hover:text-[#c81e32] shadow-[0_2px_10px_rgba(15,23,42,0.14)] transition cursor-pointer rv-pressable"
            >
              <ChevronRightRoundedIcon sx={{ fontSize: 16 }} />
            </m.button>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

export function RelatedVideosInfiniteFeed({
  ctrl,
  saved,
  toggle,
  onOpenProfile,
  compact = false,
}: {
  ctrl: ProjectDetailController;
  saved: Set<string>;
  toggle: (id: string) => void;
  onEnquire?: () => void;
  onVideo?: (selected?: SelectedVideo) => void;
  onOpenProfile?: (author: { name: string; role?: string; avatar?: string }) => void;
  compact?: boolean;
}) {
  const { project, allProjects } = ctrl;
  const reduceMotion = useReducedMotion();
  const [playingRenderKey, setPlayingRenderKey] = useState<string | null>(null);

  const relatedPool = useMemo<RelatedFeedVideoEntry[]>(() => {
    const others = allProjects.filter((p) => p.id !== project.id);
    const sameType = others.filter((p) => p.propertyType === project.propertyType);
    const otherTypes = others.filter((p) => p.propertyType !== project.propertyType);
    const ordered = [...sameType, ...otherTypes];

    return ordered.flatMap((proj) =>
      proj.videos.map((vid) => ({
        id: `${proj.id}-${vid.id}`,
        vid,
        project: proj,
      })),
    );
  }, [allProjects, project.id, project.propertyType]);

  const { entries, loadingMore, sentinelRef, loadMore } = useInfiniteFeedItems(
    relatedPool,
    project.id,
    9,
    6,
  );

  if (relatedPool.length === 0) return null;

  return (
    <section className="space-y-3.5 pt-2">
      <div className="flex items-center gap-2.5">
        <Modern3DTabIcon name="relatedVideos" active size={compact ? 20 : 23} />
        <h2
          className={`${
            compact ? "text-[16px]" : "text-[18px]"
          } font-bold tracking-[-0.02em] text-[var(--text-primary)] truncate`}
        >
          Related Videos
        </h2>
      </div>

      <div
        className={
          compact
            ? "grid grid-cols-1 gap-3"
            : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        }
      >
        {entries.map(({ item: entry, renderKey }) => {
          const isPlaying = playingRenderKey === renderKey;
          const isSaved = saved.has(entry.id);

          return (
            <m.article
              key={renderKey}
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: RV_EASE }}
              onClick={() => ctrl.selectProject(entry.project.id)}
              className="group ios-card rounded-[8px] overflow-hidden flex flex-col justify-between hover:border-[var(--accent-border)] hover:shadow-[var(--shadow-md)] transition-all duration-200 cursor-pointer"
            >
              <div>
                <div className="relative aspect-[16/10] bg-black overflow-hidden">
                  {isPlaying ? (
                    <div
                      onClick={(e) => e.stopPropagation()}
                      className="relative w-full h-full bg-black"
                    >
                      <video
                        src={entry.vid.videoSrc}
                        poster={entry.vid.image}
                        autoPlay
                        controls
                        playsInline
                        className="w-full h-full object-contain bg-black"
                      />
                      <button
                        type="button"
                        onClick={() => setPlayingRenderKey(null)}
                        aria-label="Close video"
                        className="absolute top-2 right-2 z-10 w-7 h-7 rounded-full bg-black/75 hover:bg-[#c81e32] text-white grid place-items-center cursor-pointer transition"
                      >
                        <Icon name="close" size={12} />
                      </button>
                    </div>
                  ) : (
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={(e) => {
                        e.stopPropagation();
                        setPlayingRenderKey(renderKey);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          e.stopPropagation();
                          setPlayingRenderKey(renderKey);
                        }
                      }}
                      className="relative w-full h-full cursor-pointer"
                    >
                      <SmoothImage
                        src={entry.vid.image}
                        alt={entry.vid.title}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-500"
                      />
                      <div className="absolute inset-0 bg-black/5 group-hover:bg-black/45 transition-colors duration-300" />

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggle(entry.id);
                        }}
                        aria-label={isSaved ? "Remove saved video" : "Save video"}
                        className={`absolute top-2 right-2 z-10 w-7 h-7 rounded-full backdrop-blur-md border grid place-items-center cursor-pointer transition rv-pressable ${
                          isSaved
                            ? "rv-save-fill border-white/60 text-white"
                            : "bg-black/40 border-white/25 text-white hover:bg-black/75"
                        }`}
                      >
                        <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={13} />
                      </button>

                      <span className="absolute inset-0 grid place-items-center pointer-events-none">
                        <span className="w-8.5 h-8.5 rounded-full bg-white/88 text-[#11131a] group-hover:bg-[#c81e32] group-hover:text-white border border-white/40 group-hover:border-[#ff7a85]/45 backdrop-blur-md shadow-[0_4px_14px_rgba(0,0,0,0.22)] group-hover:shadow-[0_6px_18px_rgba(200,30,50,0.45)] grid place-items-center transition-all duration-200">
                          <PlayArrowRoundedIcon sx={{ fontSize: 18 }} />
                        </span>
                      </span>

                      <span
                        className={`pointer-events-none absolute bottom-2 right-2 px-1.5 py-0.5 rounded-[4px] bg-black/80 text-white text-[10px] font-bold tabular transition-opacity duration-200 ${
                          compact ? "opacity-95" : "opacity-0 group-hover:opacity-100"
                        }`}
                      >
                        {entry.vid.duration}
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-3 pb-2 space-y-0.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-bold text-[13.5px] text-[var(--text-primary)] truncate">
                      {entry.vid.title}
                    </h3>
                    <strong className="text-[13px] font-bold text-[var(--accent)] tabular shrink-0">
                      {entry.project.price}
                    </strong>
                  </div>
                  {entry.project.location && (
                    <p className="text-[11.5px] text-[var(--text-secondary)] truncate">
                      {entry.project.location}
                    </p>
                  )}
                </div>
              </div>

              <div className="px-3 pb-2.5 pt-2 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)]">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenProfile?.({
                      name: entry.project.builderName,
                      role: entry.project.agent.role || "Verified Developer & Advisory Desk",
                      avatar: entry.project.agent.avatar,
                    });
                  }}
                  aria-label={`View profile of ${entry.project.builderName}`}
                  className="group/profile flex items-center gap-2 min-w-0 bg-transparent border-0 p-0 text-left cursor-pointer rounded-[4px] focus:outline-none"
                >
                  <img
                    src={entry.project.agent.avatar}
                    alt={entry.project.builderName}
                    className="w-6.5 h-6.5 rounded-full object-cover object-top shrink-0 ring-1 ring-black/10 dark:ring-white/15 group-hover/profile:ring-[#c81e32] transition"
                  />
                  <span className="text-[11.5px] font-medium text-[var(--text-secondary)] group-hover/profile:text-[#c81e32] group-hover/profile:underline truncate transition">
                    {entry.project.builderName}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    ctrl.selectProject(entry.project.id);
                  }}
                  className="!w-auto btn-ios-primary !min-h-[28px] h-7 px-3 rounded-full text-[11px] font-bold inline-flex items-center justify-center gap-1 shrink-0 cursor-pointer"
                >
                  <span>View Details</span>
                  <Icon name="arrow" size={12} />
                </button>
              </div>
            </m.article>
          );
        })}
      </div>

      <div ref={sentinelRef} className="py-4 flex items-center justify-center">
        {loadingMore ? (
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white dark:bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[12px] font-medium text-[var(--text-secondary)]">
            <span className="w-2 h-2 rounded-full bg-[#c81e32] animate-pulse" />
            <span>Loading more videos...</span>
          </div>
        ) : (
          <button
            type="button"
            onClick={loadMore}
            className="h-8.5 px-4 rounded-full bg-white dark:bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[#c81e32]/50 text-[12px] font-bold text-[var(--text-secondary)] hover:text-[#c81e32] cursor-pointer transition"
          >
            Load More Related Videos
          </button>
        )}
      </div>
    </section>
  );
}
