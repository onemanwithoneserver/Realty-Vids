import { useMemo, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import {
  DesktopCardGridSkeleton,
  Icon,
  MobileCardGridSkeleton,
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

export function buildProjectVideoList(project: RealEstateProject): ProjectWalkthroughVideo[] {
  const list: ProjectWalkthroughVideo[] = [...project.videos];
  const existingTitles = new Set(list.map((v) => v.title));

  const extras: {
    suffix: string;
    title: string;
    category: string;
    duration: string;
    summary: string;
    image: string;
    videoFormat?: "landscape" | "portrait";
  }[] = [
    {
      suffix: "extra-walkthrough",
      title: `${project.title} · Site Tour`,
      category: "Site Tour",
      duration: "03:18",
      summary: `Approach roads, entry gate, and exterior elevation walkthrough at ${project.location}.`,
      image: project.gallery[0]?.image || project.thumbnail,
      videoFormat: "landscape",
    },
    {
      suffix: "extra-specs",
      title: `${project.title} · Interiors`,
      category: "Specifications",
      duration: "0:48",
      summary: `Closer look at build quality, layout efficiency, and key ${project.propertyTypeLabel.toLowerCase()} specifications.`,
      image: project.gallery[1]?.image || project.thumbnail,
      videoFormat: "portrait",
    },
    {
      suffix: "extra-amenities",
      title: `${project.title} · Amenities`,
      category: "Amenities",
      duration: "0:42",
      summary: `Clubhouse, landscaped zones, and lifestyle amenities overview.`,
      image: project.gallery[2]?.image || project.thumbnail,
      videoFormat: "portrait",
    },
    {
      suffix: "extra-locality",
      title: `${project.title} · Locality`,
      category: "Connectivity",
      duration: "02:14",
      summary: `Key connectivity highlights and surrounding corridor infrastructure.`,
      image: project.gallery[3]?.image || project.thumbnail,
      videoFormat: "landscape",
    },
    {
      suffix: "extra-progress",
      title: `${project.title} · Progress`,
      category: "Update",
      duration: "0:54",
      summary: `Latest on-ground milestone status and construction progress.`,
      image: project.gallery[4]?.image || project.gallery[0]?.image || project.thumbnail,
      videoFormat: "portrait",
    },
    {
      suffix: "extra-aerial",
      title: `${project.title} · Aerial View`,
      category: "Aerial",
      duration: "02:42",
      summary: `Drone overview of the master layout and surrounding neighborhood.`,
      image: project.gallery[5]?.image || project.gallery[1]?.image || project.thumbnail,
      videoFormat: "landscape",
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
      videoFormat: extra.videoFormat,
    });
  }

  return interleaveProjectVideos(list);
}

function interleaveProjectVideos<T extends { videoFormat?: "landscape" | "portrait" }>(
  items: readonly T[],
): T[] {
  const shorts = items.filter((item) => item.videoFormat === "portrait");
  const longs = items.filter((item) => item.videoFormat !== "portrait");
  if (shorts.length === 0 || longs.length === 0) return [...items];

  const mixed: T[] = [];
  const maxLen = Math.max(shorts.length, longs.length);
  for (let i = 0; i < maxLen; i += 1) {
    if (i < longs.length) mixed.push(longs[i]);
    if (i < shorts.length) mixed.push(shorts[i]);
  }
  return mixed;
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
          className="flex items-center gap-3 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory py-1"
        >
          {visibleProjectVideos.map((vid, idx) => {
            const playKey = `proj-vid-${project.id}-${vid.id}`;
            const saveKey = `${project.id}-${vid.id}`;
            const isSaved = saved.has(saveKey);
            const isShort = vid.videoFormat === "portrait";

            const handleSelectVideo = () => {
              ctrl.playProjectVideoInHero({
                id: vid.id,
                title: vid.title,
                videoSrc: vid.videoSrc,
                poster: vid.image,
                duration: vid.duration,
                videoFormat: vid.videoFormat ?? "landscape",
              });
            };

            return (
              <m.article
                key={playKey}
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: Math.min(idx * 0.03, 0.14), ease: RV_EASE }}
                onClick={handleSelectVideo}
                className={`group relative rounded-[8px] overflow-hidden bg-black border border-[var(--border-subtle)] hover:border-[var(--accent-border)] shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] transition-all duration-200 cursor-pointer shrink-0 snap-center ${
                  isShort
                    ? compact
                      ? "w-[122px] h-[192px]"
                      : "w-[132px] xl:w-[144px] h-[206px] xl:h-[224px]"
                    : compact
                      ? visibleProjectVideos.length > 1
                        ? "w-[210px] h-[130px]"
                        : "w-full aspect-[16/9]"
                      : "w-[232px] xl:w-[252px] h-[138px] xl:h-[150px]"
                }`}
              >
                <SmoothImage
                  src={vid.image}
                  alt={vid.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/15 group-hover:from-black/90 group-hover:via-black/35 group-hover:to-black/25 transition-colors duration-300 pointer-events-none" />

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggle(saveKey);
                  }}
                  aria-label={isSaved ? "Remove saved video" : "Save video"}
                  className={`absolute top-2 right-2 z-10 w-6.5 h-6.5 rounded-full backdrop-blur-md border grid place-items-center cursor-pointer transition rv-pressable ${
                    isSaved
                      ? "rv-save-fill border-white/60 text-white"
                      : "bg-black/45 border-white/25 text-white hover:bg-black/75"
                  }`}
                >
                  <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={12} />
                </button>

                <span className="absolute inset-0 z-[5] grid place-items-center pointer-events-none pb-4">
                  <span className="w-7.5 h-7.5 rounded-full bg-white/88 text-[#11131a] group-hover:bg-[#c81e32] group-hover:text-white border border-white/40 group-hover:border-[#ff7a85]/45 backdrop-blur-md shadow-[0_4px_12px_rgba(0,0,0,0.22)] group-hover:shadow-[0_6px_16px_rgba(200,30,50,0.45)] grid place-items-center transition-all duration-200">
                    <PlayArrowRoundedIcon sx={{ fontSize: 16 }} />
                  </span>
                </span>

                <div className="absolute inset-x-0 bottom-0 z-[6] p-2 flex items-end justify-between gap-1.5 pointer-events-none">
                  <div className="min-w-0 flex-1">
                    <span className="block text-[8.5px] font-bold uppercase tracking-wider text-white/75 truncate">
                      {vid.category}
                    </span>
                    <strong className="block text-[10.5px] font-bold text-white leading-tight line-clamp-2">
                      {vid.title}
                    </strong>
                  </div>
                  <span className="shrink-0 px-1 py-0.5 rounded-[4px] bg-black/75 text-white text-[8.5px] font-bold tabular">
                    {vid.duration}
                  </span>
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
              className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-7.5 h-7.5 rounded-full inline-flex items-center justify-center bg-white dark:bg-[#161a29] border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[#c81e32] hover:text-[#c81e32] shadow-[0_2px_10px_rgba(15,23,42,0.14)] transition cursor-pointer rv-pressable"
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
              className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-7.5 h-7.5 rounded-full inline-flex items-center justify-center bg-white dark:bg-[#161a29] border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[#c81e32] hover:text-[#c81e32] shadow-[0_2px_10px_rgba(15,23,42,0.14)] transition cursor-pointer rv-pressable"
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
    const shortDurations = ["0:45", "0:52", "0:38", "0:48", "0:54"];

    const flat = ordered.flatMap((proj, projIdx) =>
      proj.videos.map((vid, vidIdx) => {
        const makeShort = vid.videoFormat === "portrait" || (projIdx + vidIdx) % 2 === 1;
        return {
          id: `${proj.id}-${vid.id}`,
          vid: makeShort
            ? {
                ...vid,
                videoFormat: "portrait" as const,
                duration:
                  vid.videoFormat === "portrait"
                    ? vid.duration
                    : shortDurations[(projIdx + vidIdx) % shortDurations.length],
              }
            : vid,
          project: proj,
        };
      }),
    );

    const shorts = flat.filter((entry) => entry.vid.videoFormat === "portrait");
    const longs = flat.filter((entry) => entry.vid.videoFormat !== "portrait");
    if (shorts.length === 0 || longs.length === 0) return flat;

    const mixed: RelatedFeedVideoEntry[] = [];
    const maxLen = Math.max(shorts.length, longs.length);
    for (let i = 0; i < maxLen; i += 1) {
      if (i < longs.length) mixed.push(longs[i]);
      if (i < shorts.length) mixed.push(shorts[i]);
    }
    return mixed;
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
          const isShort = entry.vid.videoFormat === "portrait";

          if (isShort) {
            return (
              <m.article
                key={renderKey}
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, ease: RV_EASE }}
                onClick={() => ctrl.selectProject(entry.project.id)}
                className={`group ios-card rounded-[8px] overflow-hidden flex flex-row items-stretch h-full hover:border-[var(--accent-border)] hover:shadow-[var(--shadow-md)] transition-all duration-200 cursor-pointer ${
                  compact ? "min-h-[272px]" : "min-h-[304px] xl:min-h-[322px]"
                }`}
              >
                <div
                  className={`relative shrink-0 bg-[#0c0f17] overflow-hidden ${
                    compact ? "w-[45%] min-w-[138px] max-w-[162px]" : "w-[46%]"
                  }`}
                >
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
                        className="w-full h-full object-cover bg-black"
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
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-black/10 group-hover:from-black/75 group-hover:via-black/35 group-hover:to-black/25 transition-colors duration-300" />

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggle(entry.id);
                        }}
                        aria-label={isSaved ? "Remove saved video" : "Save video"}
                        className={`absolute top-2 right-2 z-10 w-7 h-7 rounded-full backdrop-blur-sm border grid place-items-center cursor-pointer transition rv-pressable ${
                          isSaved
                            ? "rv-save-fill border-white/60 text-white"
                            : "bg-black/45 border-white/25 text-white hover:bg-black/70"
                        }`}
                      >
                        <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={13} />
                      </button>

                      <span className="absolute inset-0 grid place-items-center pointer-events-none">
                        <span className="w-9 h-9 rounded-full bg-white/92 text-[#11131a] group-hover:bg-[#c81e32] group-hover:text-white group-hover:scale-105 border border-white/40 group-hover:border-transparent shadow-[0_4px_14px_rgba(0,0,0,0.24)] grid place-items-center transition-all duration-200">
                          <PlayArrowRoundedIcon sx={{ fontSize: 19 }} />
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

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className={`${compact ? "p-3 pb-2.5" : "p-3.5 pb-3"} flex-1 flex flex-col justify-between gap-2`}>
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                        <span className="text-[9.5px] font-bold uppercase tracking-[0.07em] text-[var(--text-tertiary)] truncate">
                          {entry.project.status}
                        </span>
                      </div>
                      <h3 className="font-bold text-[13.5px] leading-[1.3] tracking-[-0.015em] text-[var(--text-primary)] group-hover:text-[var(--accent)] line-clamp-2 transition-colors">
                        {entry.vid.title}
                      </h3>
                      {entry.project.location && (
                        <p className="flex items-center gap-1 text-[11.5px] font-medium text-[var(--text-secondary)] min-w-0">
                          <Icon name="pin" size={11} className="text-[var(--text-tertiary)] shrink-0" />
                          <span className="truncate">{entry.project.location}</span>
                        </p>
                      )}
                      <p className="text-[11px] text-[var(--text-tertiary)] truncate">
                        {entry.project.area}
                      </p>
                    </div>

                    <div className="pt-2 flex items-baseline justify-between gap-1.5">
                      <strong className="text-[15px] font-extrabold tracking-[-0.02em] text-[var(--accent)] tabular leading-none shrink-0">
                        {entry.project.price}
                      </strong>
                      <span className="text-[9.5px] font-bold text-[#0d7a3e] dark:text-[#34d399] truncate">
                        {entry.project.primaryApprovalBadge}
                      </span>
                    </div>
                  </div>

                  <div
                    className={`${
                      compact ? "px-2.5 h-[44px]" : "px-3 h-[46px]"
                    } shrink-0 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] bg-black/[0.015] dark:bg-white/[0.015]`}
                  >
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
                      className="group/profile flex items-center gap-1.5 min-w-0 bg-transparent border-0 p-0 text-left cursor-pointer rounded-[4px] focus:outline-none"
                    >
                      <img
                        src={entry.project.agent.avatar}
                        alt={entry.project.builderName}
                        className="w-6 h-6 rounded-full object-cover object-top shrink-0 ring-1 ring-black/10 dark:ring-white/15 group-hover/profile:ring-[#c81e32] transition"
                      />
                      <span className="text-[11.5px] font-semibold text-[var(--text-secondary)] group-hover/profile:text-[#c81e32] group-hover/profile:underline truncate transition">
                        {entry.project.builderName}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        ctrl.selectProject(entry.project.id);
                      }}
                      title="View Details"
                      aria-label={`View details for ${entry.project.title}`}
                      className="w-7 h-7 rounded-full bg-[#c81e32]/[0.08] text-[#c81e32] border border-[#c81e32]/20 group-hover:bg-[#c81e32] group-hover:text-white group-hover:border-[#c81e32] grid place-items-center shrink-0 transition-all duration-200 cursor-pointer rv-pressable"
                    >
                      <Icon
                        name="arrow"
                        size={13}
                        className="group-hover:translate-x-[1px] transition-transform"
                      />
                    </button>
                  </div>
                </div>
              </m.article>
            );
          }

          return (
            <m.article
              key={renderKey}
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: RV_EASE }}
              onClick={() => ctrl.selectProject(entry.project.id)}
              className="group ios-card rounded-[8px] overflow-hidden flex flex-col justify-between h-full hover:border-[var(--accent-border)] hover:shadow-[var(--shadow-md)] transition-all duration-200 cursor-pointer"
            >
              <div className="flex-1 flex flex-col">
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
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-black/10 group-hover:from-black/75 group-hover:via-black/35 group-hover:to-black/25 transition-colors duration-300" />

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggle(entry.id);
                        }}
                        aria-label={isSaved ? "Remove saved video" : "Save video"}
                        className={`absolute top-2 right-2 z-10 w-7 h-7 rounded-full backdrop-blur-sm border grid place-items-center cursor-pointer transition rv-pressable ${
                          isSaved
                            ? "rv-save-fill border-white/60 text-white"
                            : "bg-black/45 border-white/25 text-white hover:bg-black/70"
                        }`}
                      >
                        <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={13} />
                      </button>

                      <span className="absolute inset-0 grid place-items-center pointer-events-none">
                        <span className="w-9 h-9 rounded-full bg-white/92 text-[#11131a] group-hover:bg-[#c81e32] group-hover:text-white group-hover:scale-105 border border-white/40 group-hover:border-transparent shadow-[0_4px_14px_rgba(0,0,0,0.24)] grid place-items-center transition-all duration-200">
                          <PlayArrowRoundedIcon sx={{ fontSize: 19 }} />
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

                <div className={`${compact ? "p-3 pb-2.5" : "p-3.5 pb-3"} flex-1 flex flex-col justify-center space-y-1`}>
                  <div className="flex items-baseline justify-between gap-2.5">
                    <h3 className="font-bold text-[14px] tracking-[-0.015em] text-[var(--text-primary)] group-hover:text-[var(--accent)] truncate transition-colors">
                      {entry.vid.title}
                    </h3>
                    <strong className="text-[14px] font-extrabold tracking-[-0.015em] text-[var(--accent)] tabular shrink-0">
                      {entry.project.price}
                    </strong>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    {entry.project.location ? (
                      <p className="flex items-center gap-1 text-[11.5px] font-medium text-[var(--text-secondary)] min-w-0">
                        <Icon name="pin" size={11} className="text-[var(--text-tertiary)] shrink-0" />
                        <span className="truncate">{entry.project.location}</span>
                      </p>
                    ) : (
                      <span />
                    )}
                    <span className="text-[10.5px] font-semibold text-[var(--text-tertiary)] shrink-0 truncate max-w-[44%]">
                      {entry.project.status}
                    </span>
                  </div>
                </div>
              </div>

              <div
                className={`${
                  compact ? "px-3 h-[44px]" : "px-3.5 h-[46px]"
                } shrink-0 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] bg-black/[0.015] dark:bg-white/[0.015]`}
              >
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
                    className="w-6 h-6 rounded-full object-cover object-top shrink-0 ring-1 ring-black/10 dark:ring-white/15 group-hover/profile:ring-[#c81e32] transition"
                  />
                  <span className="text-[11.5px] font-semibold text-[var(--text-secondary)] group-hover/profile:text-[#c81e32] group-hover/profile:underline truncate transition">
                    {entry.project.builderName}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    ctrl.selectProject(entry.project.id);
                  }}
                  className="!w-auto h-7 px-3 rounded-full bg-[#c81e32]/[0.08] text-[#c81e32] border border-[#c81e32]/20 group-hover:bg-[#c81e32] group-hover:text-white group-hover:border-[#c81e32] text-[11px] font-bold inline-flex items-center justify-center gap-1 shrink-0 transition-all duration-200 cursor-pointer rv-pressable"
                >
                  <span>View Details</span>
                  <Icon
                    name="arrow"
                    size={12}
                    className="group-hover:translate-x-[1px] transition-transform"
                  />
                </button>
              </div>
            </m.article>
          );
        })}
      </div>

      {loadingMore && (
        <div className="pt-1">
          {compact ? (
            <MobileCardGridSkeleton count={1} />
          ) : (
            <DesktopCardGridSkeleton
              count={3}
              columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
            />
          )}
        </div>
      )}

      <div ref={sentinelRef} className="py-4 flex items-center justify-center">
        {!loadingMore && (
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
