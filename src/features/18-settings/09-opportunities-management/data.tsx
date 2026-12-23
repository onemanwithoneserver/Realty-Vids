import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m } from "framer-motion";
import { Modern3DTabIcon, RV_EASE, type Tab3DIconId } from "../../../components/common";
import {
  createEmptyOpportunityDraft,
  deleteOpportunityDeal,
  OPPORTUNITY_CATEGORIES_META,
  saveOpportunityDeal,
  useOpportunitiesStore,
  type OpportunityCategoryId,
  type OpportunityDeal,
} from "../../../lib/opportunities-store";
import { useFloatingDropdown } from "../07-project-configuration/data";

export type OpportunitiesManagerViewMode = "browse" | "pick-category" | "editor";
export type OpportunitiesEditorTab = "details" | "metrics" | "media";

export interface SettingsOpportunitiesManagementProps {
  onFeedback: (msg: string) => void;
  saved?: Set<string>;
  onToggleSave?: (id: string) => void;
  backHandlerRef?: MutableRefObject<(() => boolean) | null>;
  headerAddRef?: MutableRefObject<(() => void) | null>;
  onBrowseModeChange?: (isBrowse: boolean) => void;
}

export const OPP_INPUT_CLASS =
  "w-full h-10 px-3.5 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] border border-transparent focus:bg-white dark:focus:bg-[#141724] focus:border-[#c81e32] text-[13px] font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none transition";

export const OPP_LABEL_CLASS =
  "block text-[10.5px] font-bold uppercase tracking-[0.06em] text-[var(--text-tertiary)] mb-1.5";

export const OPP_PROPERTY_TYPES = [
  "flats",
  "villas",
  "plots",
  "commercial",
  "office-spaces",
  "retail-shops",
  "warehouses",
  "farm-lands",
  "independent-houses",
] as const;

export const OPP_EDITOR_TABS: readonly {
  id: OpportunitiesEditorTab;
  label: string;
  icon3d: Tab3DIconId;
}[] = [
  { id: "details", label: "Deal Details", icon3d: "hotDeals" },
  { id: "metrics", label: "Pricing & Yield", icon3d: "investmentPicks" },
  { id: "media", label: "Video & Thumbnail", icon3d: "learn" },
] as const;

export function OpportunityCategoryDropdown({
  value,
  onChange,
  compact = false,
}: {
  value: "all" | OpportunityCategoryId;
  onChange: (next: "all" | OpportunityCategoryId) => void;
  compact?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const menuWidth = compact ? 210 : 238;
  const menuStyle = useFloatingDropdown(open, setOpen, buttonRef, menuRef, "right", menuWidth);

  const options: {
    id: "all" | OpportunityCategoryId;
    label: string;
    icon3d: Tab3DIconId;
    tagline?: string;
  }[] = [
    { id: "all", label: "All Categories", icon3d: "allProperties" },
    ...OPPORTUNITY_CATEGORIES_META.map((cat) => ({
      id: cat.id,
      label: cat.label,
      icon3d: cat.icon,
      tagline: cat.tagline,
    })),
  ];

  const selected = options.find((opt) => opt.id === value) ?? options[0];

  const menuContent = (
    <AnimatePresence>
      {open && menuStyle && (
        <m.div
          ref={menuRef}
          role="listbox"
          aria-label="Opportunity categories"
          initial={{ opacity: 0, y: menuStyle.placement === "top" ? -6 : 6, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: menuStyle.placement === "top" ? -4 : 4, scale: 0.97 }}
          transition={{ duration: 0.16, ease: RV_EASE }}
          style={{
            position: "fixed",
            top: menuStyle.top,
            bottom: menuStyle.bottom,
            left: menuStyle.left,
            width: menuStyle.width,
          }}
          className="z-[240] rounded-[8px] bg-white dark:bg-[#141724] border border-[var(--border-strong)] shadow-[0_18px_40px_rgba(15,23,42,0.16)] dark:shadow-[0_18px_40px_rgba(0,0,0,0.6)] p-1.5 max-h-[340px] overflow-y-auto"
        >
          {options.map((opt) => {
            const active = opt.id === value;
            return (
              <button
                key={opt.id}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  onChange(opt.id);
                  setOpen(false);
                }}
                className={`w-full px-2.5 py-2 rounded-[4px] flex items-center justify-between gap-2.5 text-left transition cursor-pointer border-0 ${
                  active
                    ? "bg-[#c81e32]/10 text-[#c81e32] font-bold"
                    : "bg-transparent text-[var(--text-primary)] hover:bg-[#f1f5f9] dark:hover:bg-white/[0.06] font-medium"
                }`}
              >
                <span className="inline-flex items-center gap-2.5 min-w-0">
                  <span className="w-7 h-7 rounded-[4px] bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] inline-flex items-center justify-center shrink-0">
                    <Modern3DTabIcon name={opt.icon3d} active={active} size={16} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[12.5px] leading-tight truncate">
                      {opt.label}
                    </span>
                    {opt.tagline && (
                      <span className="block text-[10px] font-medium text-[var(--text-tertiary)] mt-0.5 truncate">
                        {opt.tagline}
                      </span>
                    )}
                  </span>
                </span>
                {active && (
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="shrink-0 text-[#c81e32]"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </button>
            );
          })}
        </m.div>
      )}
    </AnimatePresence>
  );

  return (
    <div className="relative shrink-0">
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`${compact ? "h-9 px-2.5" : "h-9.5 px-3"} rounded-[4px] bg-white dark:bg-[#141724] border border-[var(--border-strong)] hover:border-[#c81e32]/60 text-[12px] font-bold text-[var(--text-primary)] inline-flex items-center gap-2 cursor-pointer transition rv-pressable`}
      >
        <Modern3DTabIcon name={selected.icon3d} active size={16} />
        <span className="truncate max-w-[125px]">{selected.label}</span>
        <svg
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={`text-[var(--text-tertiary)] transition-transform duration-150 ${
            open ? "rotate-180 text-[#c81e32]" : ""
          }`}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {typeof document !== "undefined" && createPortal(menuContent, document.body)}
    </div>
  );
}

export function OpportunitySectionSkeleton() {
  return (
    <div className="space-y-4 animate-pulse" aria-busy="true" aria-label="Loading section">
      <div className="h-10 w-full rounded-[4px] bg-[#f1f5f9] dark:bg-white/[0.06]" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div className="h-10 rounded-[4px] bg-[#f1f5f9] dark:bg-white/[0.06]" />
        <div className="h-10 rounded-[4px] bg-[#f1f5f9] dark:bg-white/[0.06]" />
      </div>
      <div className="h-24 w-full rounded-[4px] bg-[#f1f5f9] dark:bg-white/[0.06]" />
    </div>
  );
}

export function useOpportunitiesManagementState({
  onFeedback,
  saved,
  onToggleSave,
  backHandlerRef,
  headerAddRef,
  onBrowseModeChange,
}: SettingsOpportunitiesManagementProps) {
  const deals = useOpportunitiesStore();
  const [viewMode, setViewMode] = useState<OpportunitiesManagerViewMode>("browse");
  const [editorTab, setEditorTab] = useState<OpportunitiesEditorTab>("details");
  const [browseScope, setBrowseScope] = useState<"all" | "saved">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<"all" | OpportunityCategoryId>("all");
  const [pendingCategoryId, setPendingCategoryId] = useState<OpportunityCategoryId | null>(null);
  const [draft, setDraft] = useState<OpportunityDeal>(() => createEmptyOpportunityDraft());
  const [advisoryPoints, setAdvisoryPoints] = useState<string[]>([""]);
  const [isNew, setIsNew] = useState(true);
  const [sectionLoading, setSectionLoading] = useState(false);

  const sectionTimerRef = useRef<number | null>(null);
  const videoPreviewRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    return () => {
      if (sectionTimerRef.current !== null) {
        window.clearTimeout(sectionTimerRef.current);
      }
    };
  }, []);

  const triggerSectionSkeleton = () => {
    if (sectionTimerRef.current !== null) {
      window.clearTimeout(sectionTimerRef.current);
    }
    setSectionLoading(true);
    sectionTimerRef.current = window.setTimeout(() => {
      setSectionLoading(false);
      sectionTimerRef.current = null;
    }, 180);
  };

  const selectEditorTab = (tabId: OpportunitiesEditorTab) => {
    if (tabId === editorTab) return;
    setEditorTab(tabId);
    triggerSectionSkeleton();
  };

  const startCreate = () => {
    setPendingCategoryId(null);
    setViewMode("pick-category");
  };

  const toAdvisoryPoints = (raw: string): string[] => {
    const parsed = raw
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
    return parsed.length > 0 ? parsed : [""];
  };

  const confirmSelectedCategory = () => {
    if (!pendingCategoryId) return;
    const empty = createEmptyOpportunityDraft(pendingCategoryId);
    setDraft(empty);
    setAdvisoryPoints(toAdvisoryPoints(empty.recommendationInsight));
    setIsNew(true);
    setEditorTab("details");
    setViewMode("editor");
    triggerSectionSkeleton();
  };

  const startEdit = (deal: OpportunityDeal) => {
    setDraft({ ...deal, highlights: [...deal.highlights] });
    setAdvisoryPoints(toAdvisoryPoints(deal.recommendationInsight));
    setIsNew(false);
    setEditorTab("details");
    setViewMode("editor");
    triggerSectionSkeleton();
  };

  const handleBackNavigation = (): boolean => {
    if (viewMode === "editor") {
      if (isNew) {
        setViewMode("pick-category");
      } else {
        setViewMode("browse");
      }
      return true;
    }
    if (viewMode === "pick-category") {
      setViewMode("browse");
      return true;
    }
    return false;
  };

  const handleBackRef = useRef(handleBackNavigation);
  handleBackRef.current = handleBackNavigation;

  const startCreateRef = useRef(startCreate);
  startCreateRef.current = startCreate;

  useEffect(() => {
    onBrowseModeChange?.(viewMode === "browse");
  }, [onBrowseModeChange, viewMode]);

  useEffect(() => {
    if (!backHandlerRef) return;
    backHandlerRef.current = () => handleBackRef.current();
    return () => {
      backHandlerRef.current = null;
    };
  }, [backHandlerRef]);

  useEffect(() => {
    if (!headerAddRef) return;
    headerAddRef.current = () => startCreateRef.current();
    return () => {
      headerAddRef.current = null;
    };
  }, [headerAddRef]);

  const savedDeals = useMemo(
    () => deals.filter((item) => saved?.has(item.id)),
    [deals, saved],
  );

  const filteredDeals = useMemo(() => {
    const base = browseScope === "saved" ? savedDeals : deals;
    const q = searchQuery.trim().toLowerCase();
    return base.filter((item) => {
      if (categoryFilter !== "all" && item.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.signalTag.toLowerCase().includes(q) ||
        item.reraId.toLowerCase().includes(q)
      );
    });
  }, [browseScope, categoryFilter, deals, savedDeals, searchQuery]);

  const updateField = <K extends keyof OpportunityDeal>(key: K, value: OpportunityDeal[K]) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
  };

  const handleImageFile = (file: File | undefined) => {
    if (!file || !file.type.startsWith("image/")) {
      onFeedback("Please select an image file (JPG, PNG, or WebP).");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") return;
      const url = reader.result;
      setDraft((prev) => ({ ...prev, image: url }));
      onFeedback("Opportunity thumbnail image updated.");
    };
    reader.readAsDataURL(file);
  };

  const extractFrameDataUrl = (el: HTMLVideoElement): string | null => {
    if (el.videoWidth <= 0 || el.videoHeight <= 0) return null;
    try {
      const canvas = document.createElement("canvas");
      const scale = Math.min(1, 720 / Math.max(el.videoWidth, el.videoHeight));
      canvas.width = Math.max(2, Math.round(el.videoWidth * scale));
      canvas.height = Math.max(2, Math.round(el.videoHeight * scale));
      const ctx = canvas.getContext("2d");
      if (!ctx) return null;
      ctx.drawImage(el, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL("image/jpeg", 0.86);
      return dataUrl.length > 128 ? dataUrl : null;
    } catch {
      return null;
    }
  };

  const handleVideoFile = (file: File | undefined) => {
    if (!file || !file.type.startsWith("video/")) {
      onFeedback("Please choose an MP4, MOV, or WebM video file.");
      return;
    }
    const url = URL.createObjectURL(file);
    setDraft((prev) => ({
      ...prev,
      videoSrc: url,
      image: "",
    }));

    if (typeof document !== "undefined") {
      const probe = document.createElement("video");
      probe.preload = "auto";
      probe.muted = true;
      probe.playsInline = true;
      probe.src = url;

      let captured = false;
      const finishCapture = () => {
        if (captured) return;
        const frame = extractFrameDataUrl(probe);
        if (frame) {
          captured = true;
          setDraft((prev) =>
            prev.videoSrc === url && !prev.image ? { ...prev, image: frame } : prev,
          );
          probe.src = "";
        }
      };

      probe.onloadedmetadata = () => {
        const format: "landscape" | "portrait" | undefined =
          probe.videoWidth > 0 && probe.videoHeight > 0
            ? probe.videoHeight > probe.videoWidth
              ? "portrait"
              : "landscape"
            : undefined;
        let label = "";
        if (Number.isFinite(probe.duration) && probe.duration > 0) {
          const mins = Math.floor(probe.duration / 60);
          const secs = Math.floor(probe.duration % 60);
          label = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
          const seekTarget = Math.min(1.0, Math.max(0.1, probe.duration * 0.2));
          try {
            probe.currentTime = seekTarget;
          } catch {
            finishCapture();
          }
        }
        setDraft((prev) =>
          prev.videoSrc === url
            ? {
                ...prev,
                duration: label || prev.duration,
                videoFormat: format ?? prev.videoFormat,
              }
            : prev,
        );
      };

      probe.onseeked = finishCapture;
      probe.onloadeddata = () => {
        window.setTimeout(() => {
          if (!captured) finishCapture();
        }, 120);
      };
    }

    onFeedback("Opportunity video uploaded — thumbnail & format detected.");
  };

  const handleVideoLoadedMetadata = (durationSec: number, width = 0, height = 0) => {
    if (!Number.isFinite(durationSec) || durationSec <= 0) return;
    const mins = Math.floor(durationSec / 60);
    const secs = Math.floor(durationSec % 60);
    const label = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    const format: "landscape" | "portrait" | undefined =
      width > 0 && height > 0 ? (height > width ? "portrait" : "landscape") : undefined;
    setDraft((prev) => ({
      ...prev,
      duration: label,
      videoFormat: format ?? prev.videoFormat,
    }));
  };

  const handleVideoFirstFrame = () => {
    const el = videoPreviewRef.current;
    if (!el || draft.image) return;
    const frame = extractFrameDataUrl(el);
    if (frame) {
      setDraft((prev) => (prev.image ? prev : { ...prev, image: frame }));
    }
  };

  const syncAdvisoryPoints = (nextPoints: string[]) => {
    setAdvisoryPoints(nextPoints);
    const serialized = nextPoints
      .map((p) => p.trim())
      .filter(Boolean)
      .join("\n");
    setDraft((prev) => ({ ...prev, recommendationInsight: serialized }));
  };

  const updateAdvisoryPoint = (index: number, value: string) => {
    syncAdvisoryPoints(advisoryPoints.map((pt, idx) => (idx === index ? value : pt)));
  };

  const addAdvisoryPoint = () => {
    syncAdvisoryPoints([...advisoryPoints, ""]);
  };

  const removeAdvisoryPoint = (index: number) => {
    const next = advisoryPoints.filter((_, idx) => idx !== index);
    syncAdvisoryPoints(next.length > 0 ? next : [""]);
  };

  const updateHighlight = (index: number, value: string) => {
    setDraft((prev) => ({
      ...prev,
      highlights: prev.highlights.map((h, idx) => (idx === index ? value : h)),
    }));
  };

  const addHighlight = () => {
    setDraft((prev) => ({ ...prev, highlights: [...prev.highlights, ""] }));
  };

  const removeHighlight = (index: number) => {
    setDraft((prev) => ({
      ...prev,
      highlights: prev.highlights.filter((_, idx) => idx !== index),
    }));
  };

  const saveDraft = () => {
    if (!draft.title.trim()) {
      setEditorTab("details");
      onFeedback("Enter a real estate opportunity title before saving.");
      return;
    }
    const savedDeal = saveOpportunityDeal(draft);
    setViewMode("browse");
    onFeedback(
      isNew
        ? `Published "${savedDeal.title}" to Opportunities.`
        : `Updated "${savedDeal.title}".`,
    );
  };

  const handleDelete = (deal: OpportunityDeal) => {
    deleteOpportunityDeal(deal.id);
    if (saved?.has(deal.id)) {
      onToggleSave?.(deal.id);
    }
    onFeedback(`Removed "${deal.title}" from Opportunities.`);
  };

  const activeTabIndex = OPP_EDITOR_TABS.findIndex((t) => t.id === editorTab);
  const goNextTab = () => {
    if (activeTabIndex < OPP_EDITOR_TABS.length - 1) {
      selectEditorTab(OPP_EDITOR_TABS[activeTabIndex + 1].id);
    }
  };
  const goPrevTab = () => {
    if (activeTabIndex > 0) {
      selectEditorTab(OPP_EDITOR_TABS[activeTabIndex - 1].id);
    }
  };

  return {
    deals,
    savedDeals,
    filteredDeals,
    savedCount: savedDeals.length,
    categoriesMeta: OPPORTUNITY_CATEGORIES_META,
    viewMode,
    setViewMode,
    editorTab,
    selectEditorTab,
    browseScope,
    setBrowseScope,
    searchQuery,
    setSearchQuery,
    categoryFilter,
    setCategoryFilter,
    pendingCategoryId,
    setPendingCategoryId,
    draft,
    advisoryPoints,
    isNew,
    sectionLoading,
    activeTabIndex,
    videoPreviewRef,
    startCreate,
    confirmSelectedCategory,
    startEdit,
    handleBackNavigation,
    updateField,
    handleImageFile,
    handleVideoFile,
    handleVideoLoadedMetadata,
    handleVideoFirstFrame,
    updateAdvisoryPoint,
    addAdvisoryPoint,
    removeAdvisoryPoint,
    updateHighlight,
    addHighlight,
    removeHighlight,
    saveDraft,
    handleDelete,
    goNextTab,
    goPrevTab,
  };
}
