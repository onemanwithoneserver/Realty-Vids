import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  getProjectById,
  getRelatedProjects,
  useProjectsCatalog,
  type ProjectDocumentItem,
  type RealEstateProject,
} from "../../lib/project-catalog";
import {
  getSectionTabForPropertyType,
  getTabsForPropertyType,
  isFieldVisibleFor,
  isSectionVisibleFor,
  useProjectConfig,
  useSelectedProjectId,
  type ProjectCustomField,
  type ProjectSectionConfig,
} from "../../lib/project-config-store";
import type { SelectedVideo, VideoFormat } from "../../lib/types";

export const page = { path: "/project", label: "Project Detail" } as const;

export interface HeroVideoSelection {
  id: string;
  title: string;
  videoSrc: string;
  poster: string;
  duration: string;
  videoFormat?: VideoFormat;
}

export interface ProjectDetailProps {
  saved: Set<string>;
  toggle: (id: string) => void;
  onBack: () => void;
  onVideo: (selected?: SelectedVideo) => void;
  onEnquire: () => void;
  onOpenProfile?: (author: { name: string; role?: string; avatar?: string }) => void;
  onConfigure?: () => void;
}

export function renderSeoTemplate(template: string, project: RealEstateProject): string {
  return template
    .replace(/\{title\}/g, project.title)
    .replace(/\{builder\}/g, project.builderName)
    .replace(/\{location\}/g, project.location)
    .replace(/\{city\}/g, project.city.toLowerCase().replace(/\s+/g, "-"))
    .replace(/\{propertyType\}/g, project.propertyTypeLabel)
    .replace(/\{price\}/g, project.price)
    .replace(/\{approvals\}/g, project.primaryApprovalBadge)
    .replace(/\{slug\}/g, project.slug);
}

export function useProjectDetailController() {
  const navigate = useNavigate();
  const { pathname, state } = useLocation();
  const { config, updateConfig } = useProjectConfig();
  const { projects: allProjects } = useProjectsCatalog();
  const [selectedProjectId, setSelectedProjectId] = useSelectedProjectId();
  const project = useMemo(
    () => allProjects.find((p) => p.id === selectedProjectId) ?? getProjectById(selectedProjectId),
    [allProjects, selectedProjectId],
  );
  const relatedProjects = useMemo(
    () => allProjects.filter((p) => p.id !== project.id).slice(0, 3),
    [allProjects, project.id],
  );
  const role = config.detailDisplay.activePreviewRole;

  const [activeTab, setActiveTab] = useState<string>("overview");
  const [overviewAudience, setOverviewAudience] = useState<"self-use" | "investor">("self-use");
  const [heroPlaying, setHeroPlaying] = useState(false);
  const [selectedHeroVideo, setSelectedHeroVideo] = useState<HeroVideoSelection | null>(null);
  const [activeFloorPlanId, setActiveFloorPlanId] = useState<string>(
    () => project.floorPlans[0]?.id ?? "",
  );
  const [galleryCategory, setGalleryCategory] = useState<string>("All");
  const [lightboxImage, setLightboxImage] = useState<{
    image: string;
    title: string;
    caption: string;
  } | null>(null);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const [activeDocument, setActiveDocument] = useState<ProjectDocumentItem | null>(null);
  const [leadForm, setLeadForm] = useState<Record<string, string>>({
    fullName: "",
    phone: "",
    email: "",
    budget: project.price,
    visitDate: "",
    financeRequired: "Yes",
  });

  useEffect(() => {
    setHeroPlaying(false);
    setSelectedHeroVideo(null);
    setActiveVideoId(null);
    setActiveDocument(null);
    setActiveFloorPlanId(project.floorPlans[0]?.id ?? "");
    setGalleryCategory("All");
    setLeadForm((prev) => ({ ...prev, budget: project.price }));
  }, [project]);

  const playProjectVideoInHero = useCallback((video: HeroVideoSelection) => {
    setSelectedHeroVideo(video);
    setHeroPlaying(true);
    setActiveVideoId(null);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  const scrollRafRef = useRef<number | null>(null);
  const isProgrammaticScrollRef = useRef(false);

  const sortedConfigTabs = useMemo(
    () => getTabsForPropertyType(config, project.propertyType),
    [config, project.propertyType],
  );

  const resolveSectionTabId = useCallback(
    (sec: ProjectSectionConfig) => getSectionTabForPropertyType(config, sec, project.propertyType),
    [config, project.propertyType],
  );

  const visibleSections: ProjectSectionConfig[] = useMemo(() => {
    const tabById = new Map(sortedConfigTabs.map((t, idx) => [t.id, { tab: t, idx }]));
    return [...config.sections]
      .filter((sec) => {
        if (!isSectionVisibleFor(sec, project.propertyType, role)) return false;
        const tabEntry = tabById.get(resolveSectionTabId(sec));
        return tabEntry ? tabEntry.tab.visible : true;
      })
      .sort((a, b) => {
        const tabIdxA = tabById.get(resolveSectionTabId(a))?.idx ?? Number.MAX_SAFE_INTEGER;
        const tabIdxB = tabById.get(resolveSectionTabId(b))?.idx ?? Number.MAX_SAFE_INTEGER;
        return tabIdxA !== tabIdxB ? tabIdxA - tabIdxB : a.order - b.order;
      });
  }, [config.sections, project.propertyType, resolveSectionTabId, role, sortedConfigTabs]);

  const orderedTabs = useMemo(() => {
    const visibleTabIds = new Set(visibleSections.map((sec) => resolveSectionTabId(sec)));
    return sortedConfigTabs.filter((t) => t.visible && visibleTabIds.has(t.id));
  }, [resolveSectionTabId, sortedConfigTabs, visibleSections]);

  const animateSlowScrollTo = useCallback((targetY: number, durationMs = 900) => {
    if (typeof window === "undefined") return;
    if (scrollRafRef.current !== null) {
      window.cancelAnimationFrame(scrollRafRef.current);
      scrollRafRef.current = null;
    }

    const startY = window.scrollY;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const clampedTarget = Math.min(maxScroll, Math.max(0, targetY));
    const delta = clampedTarget - startY;
    if (Math.abs(delta) < 4) return;

    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (prefersReduced) {
      window.scrollTo({ top: clampedTarget, behavior: "auto" });
      return;
    }

    isProgrammaticScrollRef.current = true;
    const startTime = performance.now();

    const cancelManual = () => {
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current);
        scrollRafRef.current = null;
      }
      isProgrammaticScrollRef.current = false;
      window.removeEventListener("wheel", cancelManual);
      window.removeEventListener("touchstart", cancelManual);
    };

    window.addEventListener("wheel", cancelManual, { passive: true, once: true });
    window.addEventListener("touchstart", cancelManual, { passive: true, once: true });

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const eased =
        progress < 0.5
          ? 4 * progress * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 3) / 2;

      window.scrollTo(0, startY + delta * eased);

      if (progress < 1) {
        scrollRafRef.current = window.requestAnimationFrame(step);
      } else {
        scrollRafRef.current = null;
        isProgrammaticScrollRef.current = false;
        window.removeEventListener("wheel", cancelManual);
        window.removeEventListener("touchstart", cancelManual);
      }
    };

    scrollRafRef.current = window.requestAnimationFrame(step);
  }, []);

  useEffect(() => {
    return () => {
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current);
      }
    };
  }, []);

  useEffect(() => {
    setActiveTab(orderedTabs[0]?.id ?? "overview");
  }, [project.id, orderedTabs]);

  useEffect(() => {
    const firstTabId = orderedTabs[0]?.id ?? "overview";
    let tickScheduled = false;
    const onScroll = () => {
      if (isProgrammaticScrollRef.current || tickScheduled) return;
      tickScheduled = true;
      window.requestAnimationFrame(() => {
        tickScheduled = false;
        if (window.scrollY < 260) {
          setActiveTab(firstTabId);
          return;
        }
        let currentTabId = firstTabId;
        for (const sec of visibleSections) {
          const el = document.getElementById(`project-sec-${sec.id}`);
          if (!el) continue;
          const top = el.getBoundingClientRect().top;
          if (top <= 190) {
            currentTabId = resolveSectionTabId(sec);
          }
        }
        setActiveTab(currentTabId);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [orderedTabs, resolveSectionTabId, visibleSections]);

  const selectTab = useCallback(
    (tabId: string) => {
      setActiveTab(tabId);
      const targetSection = visibleSections.find((sec) => resolveSectionTabId(sec) === tabId);
      if (!targetSection) return;
      const el = document.getElementById(`project-sec-${targetSection.id}`);
      if (!el) return;
      const isMobileScreen = window.innerWidth < 1024 || pathname.includes("/mobile/");
      const stickyOffset = isMobileScreen ? 172 : 124;
      const targetY = window.scrollY + el.getBoundingClientRect().top - stickyOffset;
      animateSlowScrollTo(targetY, 900);
    },
    [animateSlowScrollTo, pathname, resolveSectionTabId, visibleSections],
  );

  const getFieldsForSection = (sectionId: string): ProjectCustomField[] =>
    config.customFields
      .filter((f) => f.sectionId === sectionId && isFieldVisibleFor(f, project.propertyType, role))
      .sort((a, b) => a.order - b.order);

  const selectProject = (id: string) => {
    const target = getProjectById(id);
    setSelectedProjectId(target.id);
    const [, theme = "light", viewMode = "desktop"] = pathname.split("/");
    const basePrefix = `/${theme === "dark" ? "dark" : "light"}/${
      viewMode === "mobile" ? "mobile" : "desktop"
    }`;
    navigate(`${basePrefix}/project/${target.propertyType}`, { state });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openRelatedVideos = () => {
    const [, theme = "light", viewMode = "desktop"] = pathname.split("/");
    const basePrefix = `/${theme === "dark" ? "dark" : "light"}/${
      viewMode === "mobile" ? "mobile" : "desktop"
    }`;
    navigate(`${basePrefix}/related-videos`, {
      state: {
        ...(typeof state === "object" && state !== null ? state : {}),
        projectId: project.id,
        fromView: "project",
      },
    });
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  return {
    allProjects,
    config,
    updateConfig,
    project,
    relatedProjects,
    role,
    orderedTabs,
    activeTab,
    setActiveTab: selectTab,
    selectTab,
    overviewAudience,
    setOverviewAudience,
    visibleSections,
    resolveSectionTabId,
    getFieldsForSection,
    heroPlaying,
    setHeroPlaying,
    selectedHeroVideo,
    setSelectedHeroVideo,
    playProjectVideoInHero,
    activeFloorPlanId,
    setActiveFloorPlanId,
    galleryCategory,
    setGalleryCategory,
    lightboxImage,
    setLightboxImage,
    activeVideoId,
    setActiveVideoId,
    activeDocument,
    setActiveDocument,
    leadForm,
    setLeadForm,
    selectProject,
    openRelatedVideos,
  };
}

export function useHorizontalTabOverflow(depKey: string) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateOverflow = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const nextLeft = el.scrollLeft > 4;
    const nextRight = el.scrollLeft + el.clientWidth < el.scrollWidth - 4;
    setCanScrollLeft((prev) => (prev === nextLeft ? prev : nextLeft));
    setCanScrollRight((prev) => (prev === nextRight ? prev : nextRight));
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    updateOverflow();
    const raf = window.requestAnimationFrame(updateOverflow);
    const settleTimer = window.setTimeout(updateOverflow, 320);

    el.addEventListener("scroll", updateOverflow, { passive: true });
    window.addEventListener("resize", updateOverflow);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(updateOverflow);
      observer.observe(el);
    }

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(settleTimer);
      el.removeEventListener("scroll", updateOverflow);
      window.removeEventListener("resize", updateOverflow);
      observer?.disconnect();
    };
  }, [depKey, updateOverflow]);

  const scrollBy = useCallback((direction: "left" | "right") => {
    const el = scrollerRef.current;
    if (!el) return;
    const step = Math.max(140, Math.round(el.clientWidth * 0.55));
    el.scrollBy({
      left: direction === "left" ? -step : step,
      behavior: "smooth",
    });
  }, []);

  return {
    scrollerRef,
    canScrollLeft,
    canScrollRight,
    updateOverflow,
    scrollBy,
  };
}
