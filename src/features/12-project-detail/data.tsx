import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  getProjectById,
  getRelatedProjects,
  REAL_ESTATE_PROJECTS,
  type RealEstateProject,
} from "../../lib/project-catalog";
import {
  isFieldVisibleFor,
  isSectionVisibleFor,
  useProjectConfig,
  useSelectedProjectId,
  type ProjectCustomField,
  type ProjectSectionConfig,
} from "../../lib/project-config-store";
import type { SelectedVideo } from "../../lib/types";

export const page = { path: "/project", label: "Project Detail" } as const;

export interface ProjectDetailProps {
  saved: Set<string>;
  toggle: (id: string) => void;
  onBack: () => void;
  onVideo: (selected?: SelectedVideo) => void;
  onEnquire: () => void;
  onConfigure?: () => void;
  onOpenListing?: () => void;
}

export function formatInrCompact(amountLakhs: number): string {
  if (amountLakhs >= 100) {
    return `₹${(amountLakhs / 100).toFixed(2)} Cr`;
  }
  return `₹${Math.round(amountLakhs)} L`;
}

export function formatMonthlyEmi(monthlyRupees: number): string {
  if (!Number.isFinite(monthlyRupees) || monthlyRupees <= 0) return "₹0";
  return `₹${Math.round(monthlyRupees).toLocaleString("en-IN")}`;
}

export function computeEmiBreakdown(
  propertyPriceLakhs: number,
  downPaymentPct: number,
  annualRatePct: number,
  tenureYears: number,
) {
  const downPaymentLakhs = (propertyPriceLakhs * downPaymentPct) / 100;
  const principalLakhs = Math.max(0, propertyPriceLakhs - downPaymentLakhs);
  const principalRupees = principalLakhs * 100000;
  const monthlyRate = annualRatePct / 12 / 100;
  const months = Math.max(12, tenureYears * 12);

  if (principalRupees <= 0) {
    return {
      downPaymentLakhs,
      principalLakhs: 0,
      monthlyEmi: 0,
      totalInterestLakhs: 0,
      totalPayableLakhs: 0,
      principalRatioPct: 100,
    };
  }

  const factor = Math.pow(1 + monthlyRate, months);
  const monthlyEmi =
    monthlyRate > 0 ? (principalRupees * monthlyRate * factor) / (factor - 1) : principalRupees / months;
  const totalPayableRupees = monthlyEmi * months;
  const totalInterestLakhs = Math.max(0, (totalPayableRupees - principalRupees) / 100000);
  const totalPayableLakhs = totalPayableRupees / 100000;
  const principalRatioPct =
    totalPayableLakhs > 0 ? Math.round((principalLakhs / totalPayableLakhs) * 100) : 100;

  return {
    downPaymentLakhs,
    principalLakhs,
    monthlyEmi,
    totalInterestLakhs,
    totalPayableLakhs,
    principalRatioPct,
  };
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
  const { config, updateConfig } = useProjectConfig();
  const [selectedProjectId, setSelectedProjectId] = useSelectedProjectId();
  const project = useMemo(() => getProjectById(selectedProjectId), [selectedProjectId]);
  const relatedProjects = useMemo(() => getRelatedProjects(project.id), [project.id]);
  const role = config.detailDisplay.activePreviewRole;

  const [activeTab, setActiveTab] = useState<string>("all");
  const [overviewAudience, setOverviewAudience] = useState<"self-use" | "investor">("self-use");
  const [heroPlaying, setHeroPlaying] = useState(false);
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
  const [priceLakhs, setPriceLakhs] = useState<number>(project.emiDefaults.propertyPriceLakhs);
  const [downPaymentPct, setDownPaymentPct] = useState<number>(project.emiDefaults.downPaymentPct);
  const [interestRate, setInterestRate] = useState<number>(project.emiDefaults.interestRate);
  const [tenureYears, setTenureYears] = useState<number>(project.emiDefaults.tenureYears);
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
    setActiveVideoId(null);
    setActiveFloorPlanId(project.floorPlans[0]?.id ?? "");
    setGalleryCategory("All");
    setPriceLakhs(project.emiDefaults.propertyPriceLakhs);
    setDownPaymentPct(project.emiDefaults.downPaymentPct);
    setInterestRate(project.emiDefaults.interestRate);
    setTenureYears(project.emiDefaults.tenureYears);
    setLeadForm((prev) => ({ ...prev, budget: project.price }));
  }, [project]);

  const scrollRafRef = useRef<number | null>(null);
  const isProgrammaticScrollRef = useRef(false);

  const orderedTabs = useMemo(
    () => [...config.tabs].filter((t) => t.visible).sort((a, b) => a.order - b.order),
    [config.tabs],
  );

  const visibleSections: ProjectSectionConfig[] = useMemo(
    () =>
      [...config.sections]
        .sort((a, b) => a.order - b.order)
        .filter((sec) => isSectionVisibleFor(sec, project.propertyType, role)),
    [config.sections, project.propertyType, role],
  );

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
    let tickScheduled = false;
    const onScroll = () => {
      if (isProgrammaticScrollRef.current || tickScheduled) return;
      tickScheduled = true;
      window.requestAnimationFrame(() => {
        tickScheduled = false;
        if (window.scrollY < 260) {
          setActiveTab("all");
          return;
        }
        let currentTabId = "all";
        for (const sec of visibleSections) {
          const el = document.getElementById(`project-sec-${sec.id}`);
          if (!el) continue;
          const top = el.getBoundingClientRect().top;
          if (top <= 130) {
            currentTabId = sec.tabId;
          }
        }
        setActiveTab(currentTabId);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [visibleSections]);

  const selectTab = useCallback(
    (tabId: string) => {
      setActiveTab(tabId);
      if (tabId === "all") {
        animateSlowScrollTo(0, 850);
        return;
      }
      const targetSection = visibleSections.find((sec) => sec.tabId === tabId);
      if (!targetSection) return;
      const el = document.getElementById(`project-sec-${targetSection.id}`);
      if (!el) return;
      const targetY = window.scrollY + el.getBoundingClientRect().top - 76;
      animateSlowScrollTo(targetY, 900);
    },
    [animateSlowScrollTo, visibleSections],
  );

  const getFieldsForSection = (sectionId: string): ProjectCustomField[] =>
    config.customFields
      .filter((f) => f.sectionId === sectionId && isFieldVisibleFor(f, project.propertyType, role))
      .sort((a, b) => a.order - b.order);

  const emi = useMemo(
    () => computeEmiBreakdown(priceLakhs, downPaymentPct, interestRate, tenureYears),
    [downPaymentPct, interestRate, priceLakhs, tenureYears],
  );

  const selectProject = (id: string) => {
    setSelectedProjectId(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return {
    allProjects: REAL_ESTATE_PROJECTS,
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
    getFieldsForSection,
    heroPlaying,
    setHeroPlaying,
    activeFloorPlanId,
    setActiveFloorPlanId,
    galleryCategory,
    setGalleryCategory,
    lightboxImage,
    setLightboxImage,
    activeVideoId,
    setActiveVideoId,
    priceLakhs,
    setPriceLakhs,
    downPaymentPct,
    setDownPaymentPct,
    interestRate,
    setInterestRate,
    tenureYears,
    setTenureYears,
    emi,
    leadForm,
    setLeadForm,
    selectProject,
  };
}
