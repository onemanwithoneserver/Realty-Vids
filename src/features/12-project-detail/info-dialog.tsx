import type { ReactNode, TouchEvent } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import {
  Icon,
  Modern3DTabIcon,
  PlayButton,
  RV_EASE,
  RV_SPRING,
  useHorizontalScrollArrows,
  type Tab3DIconId,
} from "../../components/common";
import { IMAGES } from "../../lib/assets";
import type { ProjectSectionConfig } from "../../lib/project-config-store";
import type { SelectedVideo } from "../../lib/types";
import {
  getTab3DIcon,
  type ProjectDetailController,
} from "./sections/data";
import { DesktopProjectSectionRenderer } from "./sections/desktop";
import { MobileProjectSectionRenderer } from "./sections/mobile";
import { buildProjectVideoList } from "./video-feeds";

interface HeroMediaSlide {
  id: string;
  src: string;
  poster?: string;
  label: string;
  duration?: string;
  videoFormat?: "landscape" | "portrait";
}

interface EventPhotoItem {
  id: string;
  title: string;
  date: string;
  tag: string;
  caption: string;
  image: string;
}

function buildEventPhotos(ctrl: ProjectDetailController): EventPhotoItem[] {
  const { project } = ctrl;
  const fallbackImages = [
    project.gallery[0]?.image || project.thumbnail,
    project.gallery[1]?.image || IMAGES.city,
    project.gallery[2]?.image || IMAGES.interior,
    project.gallery[3]?.image || IMAGES.lounge,
  ];

  return [
    {
      id: `${project.id}-ev-1`,
      title: `${project.title} Launch Showcase`,
      date: "Recent Event",
      tag: "Launch Event",
      caption: `Investor briefing & architectural scale-model reveal hosted by ${project.builderName}.`,
      image: fallbackImages[0],
    },
    {
      id: `${project.id}-ev-2`,
      title: "Site Progress & Inspection Walk",
      date: "Milestone Update",
      tag: "Site Milestone",
      caption: `On-ground engineering inspection at ${project.location}, ${project.city}.`,
      image: fallbackImages[1],
    },
    {
      id: `${project.id}-ev-3`,
      title: "Sample Experience Centre Preview",
      date: "Client Preview",
      tag: "Open House",
      caption: `Guided walkthrough of finishes, bay heights, and material mockups.`,
      image: fallbackImages[2],
    },
    {
      id: `${project.id}-ev-4`,
      title: "Channel Partner & Buyer Briefing",
      date: "Community",
      tag: "Briefing",
      caption: `Q&A on payment milestones, ${project.primaryApprovalBadge}, and handover schedule.`,
      image: fallbackImages[3],
    },
  ];
}

function getShortHeroDuration(projectId: string): string {
  const pool = ["0:45", "0:52", "0:38", "0:48", "0:54", "0:42", "0:49"];
  let hash = 0;
  for (let i = 0; i < projectId.length; i += 1) {
    hash = (hash * 31 + projectId.charCodeAt(i)) >>> 0;
  }
  return pool[hash % pool.length];
}

export function ProjectHeroMediaStage({
  ctrl,
  compact = false,
  onActiveShortChange,
}: {
  ctrl: ProjectDetailController;
  compact?: boolean;
  onActiveShortChange?: (isShort: boolean) => void;
}) {
  const { project, selectedHeroVideo } = ctrl;
  const reduceMotion = useReducedMotion();

  const slides = useMemo<HeroMediaSlide[]>(() => {
    const primaryVideo = selectedHeroVideo ?? {
      id: "hero-project-video",
      title: `${project.title} · Official Walkthrough`,
      videoSrc: project.videoSrc,
      poster: project.thumbnail,
      duration: getShortHeroDuration(project.id),
      videoFormat: "portrait" as const,
    };

    const resolvedFormat = primaryVideo.videoFormat ?? "portrait";

    const base: HeroMediaSlide[] = [
      {
        id: primaryVideo.id,
        src: primaryVideo.videoSrc,
        poster: primaryVideo.poster,
        label: primaryVideo.title,
        duration: primaryVideo.duration,
        videoFormat: resolvedFormat,
      },
    ];

    const projectVideoList = buildProjectVideoList(project);
    for (const vid of projectVideoList) {
      if (vid.id === primaryVideo.id || base.some((s) => s.id === vid.id)) continue;
      base.push({
        id: vid.id,
        src: vid.videoSrc,
        poster: vid.image,
        label: vid.title,
        duration: vid.duration,
        videoFormat: vid.videoFormat ?? "landscape",
      });
    }

    return base;
  }, [project, selectedHeroVideo]);

  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  useEffect(() => {
    setActiveSlideIndex(0);
    ctrl.setHeroPlaying(false);
  }, [project.id]);

  useEffect(() => {
    if (selectedHeroVideo) {
      setActiveSlideIndex(0);
    }
  }, [selectedHeroVideo]);

  const safeIndex = Math.min(activeSlideIndex, Math.max(0, slides.length - 1));
  const activeSlide = slides[safeIndex];
  const isActiveShort = activeSlide?.videoFormat === "portrait";
  const canStepPrev = safeIndex > 0;
  const canStepNext = safeIndex < slides.length - 1;

  useEffect(() => {
    onActiveShortChange?.(isActiveShort);
  }, [isActiveShort, onActiveShortChange]);

  const selectSlide = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(nextIdx, slides.length - 1));
    setActiveSlideIndex(clamped);
  };

  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    swipeStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    const start = swipeStartRef.current;
    swipeStartRef.current = null;
    if (!start) return;
    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(dy)) return;
    if (dx < 0 && canStepNext) {
      selectSlide(safeIndex + 1);
    } else if (dx > 0 && canStepPrev) {
      selectSlide(safeIndex - 1);
    }
  };

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className={`group/stage relative overflow-hidden bg-[#0c0f17] touch-pan-y ${
        compact
          ? isActiveShort
            ? "h-[310px] w-full"
            : "aspect-[16/10] w-full"
          : isActiveShort
            ? "h-full min-h-[300px] xl:min-h-[316px] w-full"
            : "h-full min-h-[280px] sm:min-h-[310px] lg:min-h-[330px] w-full"
      }`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <m.div
          key={`slide-video-${activeSlide.id}`}
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.22, ease: RV_EASE }}
          className="absolute inset-0 w-full h-full"
        >
          {compact && isActiveShort ? (
            <>
              <img
                src={activeSlide.poster || project.thumbnail}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover scale-110 blur-[12px] opacity-55 pointer-events-none"
              />
              <div className="absolute inset-0 bg-black/35 pointer-events-none" />
              <div className="relative z-[1] w-full h-full flex items-center justify-center py-2.5">
                <div className="relative h-full aspect-[9/16] rounded-[4px] overflow-hidden ring-1 ring-white/30 shadow-[0_6px_18px_rgba(0,0,0,0.45)] bg-black">
                  {ctrl.heroPlaying ? (
                    <>
                      <video
                        key={`${activeSlide.id}-${activeSlide.src}`}
                        src={activeSlide.src}
                        poster={activeSlide.poster}
                        autoPlay
                        controls
                        playsInline
                        className="w-full h-full object-cover bg-black"
                      />
                      <button
                        type="button"
                        onClick={() => ctrl.setHeroPlaying(false)}
                        aria-label="Close video playback"
                        className="absolute top-2 right-2 z-20 w-7.5 h-7.5 rounded-full bg-black/75 hover:bg-[#c81e32] text-white grid place-items-center cursor-pointer transition"
                      >
                        <Icon name="close" size={13} />
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => ctrl.setHeroPlaying(true)}
                      aria-label={`Play ${activeSlide.label}`}
                      className="relative w-full h-full block p-0 border-0 bg-transparent cursor-pointer text-left"
                    >
                      <img
                        src={activeSlide.poster || project.thumbnail}
                        alt={activeSlide.label}
                        className="w-full h-full object-cover group-hover/stage:scale-[1.02] transition duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/15 group-hover/stage:from-black/70 group-hover/stage:via-black/25 transition-colors duration-300" />
                      <span className="absolute inset-0 grid place-items-center pointer-events-none">
                        <PlayButton small />
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </>
          ) : ctrl.heroPlaying ? (
            <div className="relative w-full h-full bg-black">
              <video
                key={`${activeSlide.id}-${activeSlide.src}`}
                src={activeSlide.src}
                poster={activeSlide.poster}
                autoPlay
                controls
                playsInline
                className={`w-full h-full bg-black ${
                  isActiveShort ? "object-cover" : "object-contain"
                }`}
              />
              <button
                type="button"
                onClick={() => ctrl.setHeroPlaying(false)}
                aria-label="Close video playback"
                className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-black/75 hover:bg-[#c81e32] text-white grid place-items-center cursor-pointer transition"
              >
                <Icon name="close" size={14} />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => ctrl.setHeroPlaying(true)}
              aria-label={`Play ${activeSlide.label}`}
              className="relative w-full h-full block p-0 border-0 bg-transparent cursor-pointer text-left"
            >
              <img
                src={activeSlide.poster || project.thumbnail}
                alt={activeSlide.label}
                className="w-full h-full object-cover group-hover/stage:scale-[1.02] transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/15 group-hover/stage:from-black/70 group-hover/stage:via-black/25 transition-colors duration-300" />
              <span className="absolute inset-0 grid place-items-center pointer-events-none">
                <PlayButton small={compact} />
              </span>
            </button>
          )}
        </m.div>
      </AnimatePresence>

      {!ctrl.heroPlaying && (
        <>
          <span className="absolute top-0 right-0 z-10 px-3 py-1 rounded-bl-[4px] rv-accent-fill text-white text-[10px] font-bold uppercase tracking-[0.08em] shadow-sm pointer-events-none">
            {project.propertyTypeLabel}
          </span>

          {activeSlide.duration && (
            <span
              className={`pointer-events-none absolute bottom-2.5 right-2.5 z-10 px-2 py-0.5 rounded-[4px] bg-black/75 text-white text-[10.5px] font-bold tabular transition-opacity duration-200 ${
                compact ? "opacity-95" : "opacity-0 group-hover/stage:opacity-100"
              }`}
            >
              {activeSlide.duration}
            </span>
          )}
        </>
      )}

      {canStepPrev && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            selectSlide(safeIndex - 1);
          }}
          aria-label="Previous video or media"
          className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/88 hover:bg-[#c81e32] text-[#11131a] hover:text-white backdrop-blur-md border border-white/50 shadow-md grid place-items-center cursor-pointer transition opacity-0 group-hover/stage:opacity-100 focus-visible:opacity-100 rv-pressable"
        >
          <ChevronLeftRoundedIcon sx={{ fontSize: 18 }} />
        </button>
      )}

      {canStepNext && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            selectSlide(safeIndex + 1);
          }}
          aria-label="Next video or media"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/88 hover:bg-[#c81e32] text-[#11131a] hover:text-white backdrop-blur-md border border-white/50 shadow-md grid place-items-center cursor-pointer transition opacity-0 group-hover/stage:opacity-100 focus-visible:opacity-100 rv-pressable"
        >
          <ChevronRightRoundedIcon sx={{ fontSize: 18 }} />
        </button>
      )}
    </div>
  );
}

export function ProjectInfoIconButton({
  onOpen,
  compact = false,
}: {
  onOpen: () => void;
  compact?: boolean;
}) {
  return (
    <div className="relative group/info shrink-0">
      <button
        type="button"
        onClick={onOpen}
        title="Project Information"
        aria-label="Project Information"
        className={`${
          compact ? "w-9 h-9" : "w-9.5 h-9.5"
        } rounded-full bg-transparent hover:bg-[#eff6ff] dark:hover:bg-[#2563eb]/15 border-0 grid place-items-center cursor-pointer transition rv-pressable`}
      >
        <Modern3DTabIcon name="projectInfo" active size={compact ? 22 : 24} />
      </button>
      <span className="pointer-events-none absolute bottom-full right-0 mb-1.5 px-2.5 py-1 rounded-[4px] bg-[#11131a] text-white text-[10.5px] font-bold whitespace-nowrap opacity-0 group-hover/info:opacity-100 transition-opacity shadow-md">
        Project Info
      </span>
    </div>
  );
}

interface DialogTabItem {
  id: string;
  label: string;
  icon: Tab3DIconId;
  sections: ProjectSectionConfig[];
}

export function ProjectInformationDialog({
  open,
  onClose,
  ctrl,
  onVideo,
  onFeedback,
  compact = false,
}: {
  open: boolean;
  onClose: () => void;
  ctrl: ProjectDetailController;
  onVideo: (selected?: SelectedVideo) => void;
  onFeedback: (msg: string) => void;
  onEnquire?: () => void;
  compact?: boolean;
}) {
  const { project } = ctrl;
  const reduceMotion = useReducedMotion();
  const contentScrollRef = useRef<HTMLDivElement | null>(null);
  const topTabRail = useHorizontalScrollArrows(0.55, 140, open ? project.id : null);

  const dialogTabs = useMemo<DialogTabItem[]>(() => {
    const items: DialogTabItem[] = [];
    const consumedSectionIds = new Set<string>();

    const takeSections = (tabId: string, matchIds?: readonly string[]) =>
      ctrl.visibleSections.filter((sec) => {
        if (consumedSectionIds.has(sec.id)) return false;
        if (ctrl.resolveSectionTabId(sec) !== tabId) return false;
        if (matchIds && !matchIds.includes(sec.id)) return false;
        return true;
      });

    for (const tab of ctrl.orderedTabs) {
      if (tab.id === "media") {
        const mediaVisual = takeSections("media", ["videos", "gallery"]);
        mediaVisual.forEach((s) => consumedSectionIds.add(s.id));
        if (mediaVisual.length > 0) {
          items.push({
            id: "media",
            label: project.propertyType === "warehouses" ? "Media & Park Views" : "Videos & Photos",
            icon: getTab3DIcon("media", project.propertyType),
            sections: mediaVisual,
          });
        }

        const plans = takeSections("media", ["floor-plans"]);
        plans.forEach((s) => consumedSectionIds.add(s.id));
        if (plans.length > 0) {
          items.push({
            id: "floor-plans",
            label:
              project.propertyType === "warehouses"
                ? "Bay & Yard Plans"
                : project.propertyType === "plots" || project.propertyType === "farm-lands"
                  ? "Master Layout"
                  : "Floor Plans",
            icon: getTab3DIcon("floor-plans", project.propertyType),
            sections: plans,
          });
        }

        const remainingMedia = takeSections("media");
        if (remainingMedia.length > 0) {
          remainingMedia.forEach((s) => consumedSectionIds.add(s.id));
          items.push({
            id: "media-extra",
            label: tab.label,
            icon: getTab3DIcon("media", project.propertyType),
            sections: remainingMedia,
          });
        }
        continue;
      }

      if (tab.id === "approvals") {
        const approvalsOnly = takeSections("approvals", ["legal-approvals"]);
        approvalsOnly.forEach((s) => consumedSectionIds.add(s.id));
        if (approvalsOnly.length > 0) {
          items.push({
            id: "approvals",
            label: tab.label.includes("NOC")
              ? tab.label
              : tab.label.replace(/\s*&\s*Docs/i, " & RERA"),
            icon: getTab3DIcon("approvals", project.propertyType),
            sections: approvalsOnly,
          });
        }

        const docsOnly = takeSections("approvals", ["documents"]);
        docsOnly.forEach((s) => consumedSectionIds.add(s.id));
        if (docsOnly.length > 0) {
          items.push({
            id: "documents",
            label: "Documents",
            icon: getTab3DIcon("documents", project.propertyType),
            sections: docsOnly,
          });
        }

        const builderOnly = takeSections("approvals", ["builder-architect"]);
        builderOnly.forEach((s) => consumedSectionIds.add(s.id));
        if (builderOnly.length > 0) {
          items.push({
            id: "builder",
            label: "Builder & Architect",
            icon: getTab3DIcon("builder", project.propertyType),
            sections: builderOnly,
          });
        }

        const remainingApprovals = takeSections("approvals");
        if (remainingApprovals.length > 0) {
          remainingApprovals.forEach((s) => consumedSectionIds.add(s.id));
          items.push({
            id: "approvals-extra",
            label: tab.label,
            icon: getTab3DIcon("approvals", project.propertyType),
            sections: remainingApprovals,
          });
        }
        continue;
      }

      if (tab.id === "location") {
        const locationOnly = takeSections("location", ["location", "related-projects"]);
        locationOnly.forEach((s) => consumedSectionIds.add(s.id));
        if (locationOnly.length > 0) {
          items.push({
            id: "location",
            label: tab.label,
            icon: getTab3DIcon("location", project.propertyType),
            sections: locationOnly,
          });
        }

        const connectivityOnly = takeSections("location", ["connectivity"]);
        connectivityOnly.forEach((s) => consumedSectionIds.add(s.id));
        if (connectivityOnly.length > 0) {
          items.push({
            id: "connectivity",
            label: "Connectivity",
            icon: getTab3DIcon("connectivity", project.propertyType),
            sections: connectivityOnly,
          });
        }

        const remainingLocation = takeSections("location");
        if (remainingLocation.length > 0) {
          remainingLocation.forEach((s) => consumedSectionIds.add(s.id));
          items.push({
            id: "location-extra",
            label: tab.label,
            icon: getTab3DIcon("location", project.propertyType),
            sections: remainingLocation,
          });
        }
        continue;
      }

      const matched = takeSections(tab.id);
      matched.forEach((s) => consumedSectionIds.add(s.id));
      if (matched.length > 0) {
        items.push({
          id: tab.id,
          label: tab.label,
          icon: getTab3DIcon(tab.id, project.propertyType),
          sections: matched,
        });
      }
    }

    items.push({
      id: "events-media",
      label: "Events & Gallery",
      icon: getTab3DIcon("events-media", project.propertyType),
      sections: [],
    });

    return items;
  }, [ctrl, project.propertyType]);

  const [activeDialogTab, setActiveDialogTab] = useState<string>(
    () => dialogTabs[0]?.id ?? "overview",
  );

  useEffect(() => {
    if (!open) return;
    if (!dialogTabs.some((t) => t.id === activeDialogTab)) {
      setActiveDialogTab(dialogTabs[0]?.id ?? "overview");
    }
  }, [activeDialogTab, dialogTabs, open]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !ctrl.lightboxImage && !ctrl.activeDocument) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [ctrl.activeDocument, ctrl.lightboxImage, onClose, open]);

  useEffect(() => {
    if (!open) return;
    contentScrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    const rail = topTabRail.railRef.current;
    if (rail) {
      const selected = rail.querySelector<HTMLElement>('[aria-selected="true"]');
      if (selected) topTabRail.centerElement(selected);
    }
  }, [activeDialogTab, open, topTabRail]);

  const eventPhotos = useMemo(() => buildEventPhotos(ctrl), [ctrl]);

  const currentTab = useMemo(
    () => dialogTabs.find((t) => t.id === activeDialogTab) ?? dialogTabs[0],
    [activeDialogTab, dialogTabs],
  );
  const activeSections = currentTab?.sections ?? [];

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} project information`}
          className="fixed inset-0 z-[150] flex items-end sm:items-center justify-center sm:p-4 lg:p-6"
        >
          <m.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/50 backdrop-blur-md"
          />

          <m.div
            initial={reduceMotion ? false : { opacity: 0, y: 10, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 8, scale: 0.985 }}
            transition={{ duration: 0.18, ease: RV_EASE }}
            onClick={(e) => e.stopPropagation()}
            className={`relative z-10 w-full ${
              compact
                ? "max-w-[430px] h-auto max-h-[88dvh] rounded-t-[4px] rounded-b-none"
                : "max-w-[1080px] h-auto max-h-[86vh] sm:rounded-[4px]"
            } bg-white/98 dark:bg-[#141724]/98 backdrop-blur-md border border-[var(--border-subtle)] shadow-[var(--shadow-lg)] flex flex-col overflow-hidden`}
          >
            <header className="px-5 sm:px-6 py-4 flex items-start justify-between gap-3 shrink-0">
              <h2 className="text-[16px] sm:text-[18px] font-bold tracking-[-0.02em] text-[var(--text-primary)] leading-snug">
                {project.title}
              </h2>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project information"
                className="w-8.5 h-8.5 rounded-full hover:bg-[#f1f5f9] dark:hover:bg-white/[0.1] text-[var(--text-secondary)] hover:text-[var(--text-primary)] grid place-items-center border-0 bg-transparent cursor-pointer transition shrink-0"
              >
                <Icon name="close" size={16} />
              </button>
            </header>

            <div className="px-4 sm:px-6 pb-3 border-b border-[var(--border-subtle)] flex items-center gap-2 shrink-0">
              {topTabRail.canScrollLeft && (
                <button
                  type="button"
                  onClick={() => topTabRail.scrollByStep(-1)}
                  aria-label="Scroll sections left"
                  className="w-7 h-7 rounded-full bg-white dark:bg-[#1b2030] border border-[var(--border-subtle)] hover:border-[#c81e32]/50 text-[var(--text-primary)] hover:text-[#c81e32] grid place-items-center shrink-0 cursor-pointer transition"
                >
                  <ChevronLeftRoundedIcon sx={{ fontSize: 16 }} />
                </button>
              )}

              <div
                ref={topTabRail.railRef}
                role="tablist"
                aria-label="Project information sections"
                className="w-fit max-w-full min-w-0 inline-flex items-center gap-1 p-1 rounded-full bg-[#f1f5f9]/85 dark:bg-white/[0.05] border border-[var(--border-subtle)] overflow-x-auto no-scrollbar scroll-smooth"
              >
                {dialogTabs.map((tab) => {
                  const active = activeDialogTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveDialogTab(tab.id)}
                      className={`relative isolate h-8 px-3 rounded-full inline-flex items-center gap-1.5 text-[11.5px] whitespace-nowrap shrink-0 border-0 bg-transparent cursor-pointer transition-colors ${
                        active
                          ? "text-[#c81e32] dark:text-[#ff7a85] font-bold"
                          : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-medium"
                      }`}
                    >
                      {active && (
                        <m.span
                          layoutId="project-info-dialog-top-nav"
                          transition={RV_SPRING}
                          className="absolute inset-0 z-0 rounded-full bg-white dark:bg-[#1b2133] border border-[var(--accent-border)] shadow-[0_2px_10px_rgba(200,30,50,0.1)]"
                        />
                      )}
                      <Modern3DTabIcon
                        name={tab.icon}
                        active={active}
                        size={15}
                        className="relative z-10 shrink-0"
                      />
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {topTabRail.canScrollRight && (
                <button
                  type="button"
                  onClick={() => topTabRail.scrollByStep(1)}
                  aria-label="Scroll sections right"
                  className="w-7 h-7 rounded-full bg-white dark:bg-[#1b2030] border border-[var(--border-subtle)] hover:border-[#c81e32]/50 text-[var(--text-primary)] hover:text-[#c81e32] grid place-items-center shrink-0 cursor-pointer transition"
                >
                  <ChevronRightRoundedIcon sx={{ fontSize: 16 }} />
                </button>
              )}
            </div>

            <div
              ref={contentScrollRef}
              className="flex-1 min-h-0 overflow-y-auto px-5 sm:px-7 py-5 bg-white dark:bg-[#141724]"
            >
              <AnimatePresence mode="wait">
                <m.div
                  key={activeDialogTab}
                  initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.16, ease: RV_EASE }}
                  className="space-y-6 divide-y divide-[var(--border-subtle)] [&>*+*]:pt-6"
                >
                  {activeDialogTab === "events-media" ? (
                    <section>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {eventPhotos.map((ev) => (
                          <button
                            key={ev.id}
                            type="button"
                            onClick={() =>
                              ctrl.setLightboxImage({
                                image: ev.image,
                                title: ev.title,
                                caption: ev.caption,
                              })
                            }
                            className="group rounded-[8px] overflow-hidden border border-[var(--border-subtle)] hover:border-[#c81e32]/45 text-left cursor-pointer transition p-0 bg-transparent"
                          >
                            <div className="relative aspect-[16/10] bg-black overflow-hidden">
                              <img
                                src={ev.image}
                                alt={ev.title}
                                loading="lazy"
                                className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-500"
                              />
                              <span className="absolute top-2 left-2 px-2 py-0.5 rounded-[4px] bg-black/70 backdrop-blur-md text-white text-[9.5px] font-bold uppercase tracking-wider">
                                {ev.tag}
                              </span>
                            </div>
                            <div className="p-3 space-y-1">
                              <div className="flex items-center justify-between gap-2">
                                <strong className="text-[13.5px] font-bold text-[var(--text-primary)] truncate">
                                  {ev.title}
                                </strong>
                                <span className="inline-flex items-center gap-1 text-[10.5px] text-[var(--text-tertiary)] shrink-0">
                                  <CalendarMonthOutlinedIcon sx={{ fontSize: 12 }} />
                                  <span>{ev.date}</span>
                                </span>
                              </div>
                              <p className="text-[11.5px] text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                                {ev.caption}
                              </p>
                            </div>
                          </button>
                        ))}
                      </div>
                    </section>
                  ) : activeSections.length === 0 ? (
                    <div className="py-12 text-center space-y-1.5">
                      <strong className="block text-[14px] font-bold text-[var(--text-primary)]">
                        No details configured for this section
                      </strong>
                      <span className="block text-[12px] text-[var(--text-secondary)]">
                        Select another section to explore full project specifications.
                      </span>
                    </div>
                  ) : (
                    activeSections.map((section) =>
                      compact ? (
                        <MobileProjectSectionRenderer
                          key={section.id}
                          section={section}
                          ctrl={ctrl}
                          onVideo={onVideo}
                          onFeedback={onFeedback}
                        />
                      ) : (
                        <DesktopProjectSectionRenderer
                          key={section.id}
                          section={section}
                          ctrl={ctrl}
                          onVideo={onVideo}
                          onFeedback={onFeedback}
                        />
                      ),
                    )
                  )}
                </m.div>
              </AnimatePresence>
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
