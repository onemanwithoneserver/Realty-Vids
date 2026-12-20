import { useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m } from "framer-motion";
import {
  Icon,
  Modern3DTabIcon,
  PlayButton,
  RV_EASE,
  RV_SPRING,
  type Tab3DIconId,
} from "../../../components/common";
import {
  type ProjectWalkthroughVideo,
  type RealEstateProject,
} from "../../../lib/project-catalog";
import {
  type ProjectCustomField,
  type ProjectModuleConfig,
  type ProjectSectionConfig,
} from "../../../lib/project-config-store";
import type { SelectedVideo } from "../../../lib/types";
import { renderSeoTemplate, type useProjectDetailController } from "../data";

export type ProjectDetailController = ReturnType<typeof useProjectDetailController>;

export interface ProjectSectionRendererProps {
  section: ProjectSectionConfig;
  ctrl: ProjectDetailController;
  onVideo: (selected?: SelectedVideo) => void;
  onFeedback: (msg: string) => void;
  compact?: boolean;
}

export type SectionGlyphName =
  | "overview"
  | "pricing"
  | "specs"
  | "villa"
  | "land"
  | "commercial"
  | "amenities"
  | "shield"
  | "plans"
  | "gallery"
  | "video"
  | "document"
  | "location"
  | "connectivity"
  | "builder"
  | "insights"
  | "related"
  | "custom"
  | "ruler"
  | "layers"
  | "spark"
  | "car"
  | "zap"
  | "leaf"
  | "clock"
  | "download"
  | "trend"
  | "compass"
  | "award"
  | "home"
  | "transit"
  | "school"
  | "health";

export function SectionGlyph({
  name,
  size = 16,
  className = "",
}: {
  name: SectionGlyphName;
  size?: number;
  className?: string;
}) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "overview":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="8" height="8" rx="1.5" />
          <rect x="13" y="3" width="8" height="5" rx="1.5" />
          <rect x="13" y="10" width="8" height="11" rx="1.5" />
          <rect x="3" y="13" width="8" height="8" rx="1.5" />
        </svg>
      );
    case "pricing":
      return (
        <svg {...common}>
          <path d="M6 4h12" />
          <path d="M6 9h12" />
          <path d="M6 14h5a4 4 0 0 0 0-10" />
          <path d="M6 14l9 7" />
        </svg>
      );
    case "specs":
    case "layers":
      return (
        <svg {...common}>
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 12 12 17 22 12" />
          <polyline points="2 17 12 22 22 17" />
        </svg>
      );
    case "villa":
    case "home":
      return (
        <svg {...common}>
          <path d="M3 10.5L12 3l9 7.5" />
          <path d="M5 9.5V20h14V9.5" />
          <path d="M9.5 20v-6h5v6" />
        </svg>
      );
    case "land":
    case "leaf":
      return (
        <svg {...common}>
          <path d="M11 20A7 7 0 0 1 4 13C4 7 10 3 20 4c1 10-3 16-9 16Z" />
          <path d="M9 15l6-6" />
        </svg>
      );
    case "commercial":
    case "builder":
      return (
        <svg {...common}>
          <path d="M3 21h18" />
          <path d="M5 21V7l8-4v18" />
          <path d="M19 21V11l-6-4" />
          <path d="M9 9v.01M9 13v.01M9 17v.01" />
        </svg>
      );
    case "amenities":
    case "spark":
      return (
        <svg {...common}>
          <path d="M12 3l2.2 5.3L19.5 10l-5.3 2.2L12 17.5l-2.2-5.3L4.5 10l5.3-1.7L12 3Z" />
          <path d="M19 16l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z" />
        </svg>
      );
    case "shield":
      return (
        <svg {...common}>
          <path d="M12 3l7 3v6c0 5-3.5 8-7 9-3.5-1-7-4-7-9V6l7-3Z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case "plans":
    case "ruler":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M3 10h10v10" />
          <path d="M13 10h8" />
          <path d="M9 4v6" />
        </svg>
      );
    case "gallery":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <circle cx="8.5" cy="9.5" r="1.5" />
          <path d="M21 15l-5-5L5 20" />
        </svg>
      );
    case "video":
      return (
        <svg {...common}>
          <rect x="2" y="5" width="15" height="14" rx="2" />
          <polygon points="17 10 22 7 22 17 17 14 17 10" />
        </svg>
      );
    case "document":
      return (
        <svg {...common}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="8" y1="13" x2="16" y2="13" />
          <line x1="8" y1="17" x2="13" y2="17" />
        </svg>
      );
    case "location":
      return (
        <svg {...common}>
          <path d="M12 21s-6-5.4-6-10a6 6 0 1 1 12 0c0 4.6-6 10-6 10Z" />
          <circle cx="12" cy="11" r="2.2" />
        </svg>
      );
    case "connectivity":
    case "transit":
      return (
        <svg {...common}>
          <circle cx="6" cy="18" r="2.5" />
          <circle cx="18" cy="6" r="2.5" />
          <path d="M8.5 18H13a3 3 0 0 0 3-3V8.5" />
          <path d="M6 15.5V9a3 3 0 0 1 3-3h6.5" />
        </svg>
      );
    case "insights":
    case "trend":
      return (
        <svg {...common}>
          <polyline points="3 17 9 11 13 15 21 7" />
          <polyline points="15 7 21 7 21 13" />
        </svg>
      );
    case "related":
    case "compass":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <polygon points="16.2 7.8 14.1 14.1 7.8 16.2 9.9 9.9 16.2 7.8" />
        </svg>
      );
    case "car":
      return (
        <svg {...common}>
          <path d="M5 11l2-5h10l2 5" />
          <rect x="3" y="11" width="18" height="6" rx="2" />
          <circle cx="7.5" cy="17.5" r="1.5" />
          <circle cx="16.5" cy="17.5" r="1.5" />
        </svg>
      );
    case "zap":
      return (
        <svg {...common}>
          <polygon points="13 2 4 14 11 14 10 22 20 10 13 10 13 2" />
        </svg>
      );
    case "clock":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <polyline points="12 7 12 12 15.5 14" />
        </svg>
      );
    case "download":
      return (
        <svg {...common}>
          <path d="M12 3v12" />
          <polyline points="7 10 12 15 17 10" />
          <path d="M4 20h16" />
        </svg>
      );
    case "award":
      return (
        <svg {...common}>
          <circle cx="12" cy="8.5" r="5" />
          <path d="M8.5 13l-1.5 8 5-2.8L17 21l-1.5-8" />
        </svg>
      );
    case "school":
      return (
        <svg {...common}>
          <polygon points="12 3 2 8 12 13 22 8 12 3" />
          <path d="M6 10.5V16c0 1.8 2.7 3 6 3s6-1.2 6-3v-5.5" />
        </svg>
      );
    case "health":
      return (
        <svg {...common}>
          <rect x="4" y="4" width="16" height="16" rx="3" />
          <path d="M12 8v8M8 12h8" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <rect x="4" y="4" width="16" height="16" rx="3" />
          <path d="M9 12h6M12 9v6" />
        </svg>
      );
  }
}

export interface SectionVisualTheme {
  glyph: SectionGlyphName;
  tileClass: string;
}

export function getTab3DIcon(tabId: string, propertyType?: string): Tab3DIconId {
  switch (tabId) {
    case "overview":
      return "primaryMarket";
    case "pricing":
      return "rentalIncome";
    case "specs":
      if (propertyType === "villas" || propertyType === "independent-houses") return "villas";
      if (propertyType === "plots" || propertyType === "farm-lands") return "openPlots";
      if (
        propertyType === "commercial" ||
        propertyType === "office-spaces" ||
        propertyType === "retail-shops" ||
        propertyType === "warehouses"
      ) {
        return "commercial";
      }
      return "flats";
    case "amenities":
      return "hotDeals";
    case "approvals":
      return "readyToMove";
    case "media":
      return "learn";
    case "location":
      return "localityInsights";
    case "financials":
      return "marketUpdates";
    default:
      return "specialOffers";
  }
}

export function getSection3DIcon(sectionId: string, propertyType?: string): Tab3DIconId {
  switch (sectionId) {
    case "overview":
      return "primaryMarket";
    case "pricing":
      return "rentalIncome";
    case "flat-specs":
      return "flats";
    case "villa-details":
      return "villas";
    case "land-plot":
      return "openPlots";
    case "commercial-details":
      return "commercial";
    case "amenities":
      return "hotDeals";
    case "legal-approvals":
      return "readyToMove";
    case "documents":
      return "industryUpdates";
    case "builder-architect":
      return "expertAdvice";
    case "floor-plans":
      return "secondaryMarket";
    case "gallery":
      return "allProperties";
    case "videos":
      return "learn";
    case "location":
      return "localityInsights";
    case "connectivity":
      return "earlyLaunches";
    case "investment-insights":
      return "marketUpdates";
    case "related-projects":
      return "investmentPicks";
    default:
      return getTab3DIcon("custom", propertyType);
  }
}

export function getSectionVisualTheme(sectionId: string): SectionVisualTheme {
  switch (sectionId) {
    case "overview":
      return {
        glyph: "overview",
        tileClass: "bg-[#fff1f2] dark:bg-[#c81e32]/18 text-[#c81e32] dark:text-[#ff7a85]",
      };
    case "pricing":
      return {
        glyph: "pricing",
        tileClass: "bg-[#ecfdf5] dark:bg-[#10b981]/18 text-[#0d7a3e] dark:text-[#34d399]",
      };
    case "flat-specs":
      return {
        glyph: "specs",
        tileClass: "bg-[#eff6ff] dark:bg-[#2563eb]/18 text-[#1d4ed8] dark:text-[#60a5fa]",
      };
    case "villa-details":
      return {
        glyph: "villa",
        tileClass: "bg-[#f0fdfa] dark:bg-[#0f766e]/20 text-[#0f766e] dark:text-[#2dd4bf]",
      };
    case "land-plot":
      return {
        glyph: "land",
        tileClass: "bg-[#f0fdf4] dark:bg-[#16a34a]/18 text-[#15803d] dark:text-[#4ade80]",
      };
    case "commercial-details":
      return {
        glyph: "commercial",
        tileClass: "bg-[#fffbeb] dark:bg-[#d97706]/18 text-[#b45309] dark:text-[#fbbf24]",
      };
    case "amenities":
      return {
        glyph: "amenities",
        tileClass: "bg-[#f5f3ff] dark:bg-[#7c3aed]/18 text-[#6d28d9] dark:text-[#a78bfa]",
      };
    case "legal-approvals":
      return {
        glyph: "shield",
        tileClass: "bg-[#ecfdf5] dark:bg-[#10b981]/18 text-[#0d7a3e] dark:text-[#34d399]",
      };
    case "floor-plans":
      return {
        glyph: "plans",
        tileClass: "bg-[#eff6ff] dark:bg-[#2563eb]/18 text-[#1d4ed8] dark:text-[#60a5fa]",
      };
    case "gallery":
      return {
        glyph: "gallery",
        tileClass: "bg-[#fff1f2] dark:bg-[#c81e32]/18 text-[#c81e32] dark:text-[#ff7a85]",
      };
    case "videos":
      return {
        glyph: "video",
        tileClass: "bg-[#fff1f2] dark:bg-[#c81e32]/18 text-[#c81e32] dark:text-[#ff7a85]",
      };
    case "documents":
      return {
        glyph: "document",
        tileClass: "bg-[#fffbeb] dark:bg-[#d97706]/18 text-[#b45309] dark:text-[#fbbf24]",
      };
    case "location":
      return {
        glyph: "location",
        tileClass: "bg-[#fff1f2] dark:bg-[#c81e32]/18 text-[#c81e32] dark:text-[#ff7a85]",
      };
    case "connectivity":
      return {
        glyph: "connectivity",
        tileClass: "bg-[#eff6ff] dark:bg-[#2563eb]/18 text-[#1d4ed8] dark:text-[#60a5fa]",
      };
    case "builder-architect":
      return {
        glyph: "builder",
        tileClass: "bg-[#f5f3ff] dark:bg-[#7c3aed]/18 text-[#6d28d9] dark:text-[#a78bfa]",
      };
    case "investment-insights":
      return {
        glyph: "insights",
        tileClass: "bg-[#ecfdf5] dark:bg-[#10b981]/18 text-[#0d7a3e] dark:text-[#34d399]",
      };
    case "related-projects":
      return {
        glyph: "related",
        tileClass: "bg-[#fff1f2] dark:bg-[#c81e32]/18 text-[#c81e32] dark:text-[#ff7a85]",
      };
    default:
      return {
        glyph: "custom",
        tileClass: "bg-[#f1f5f9] dark:bg-white/10 text-[var(--text-primary)]",
      };
  }
}

export function getSpecGlyph(label: string): SectionGlyphName {
  const l = label.toLowerCase();
  if (l.includes("park") || l.includes("truck") || l.includes("dock")) return "car";
  if (l.includes("power") || l.includes("solar") || l.includes("smart") || l.includes("hvac") || l.includes("backup")) return "zap";
  if (l.includes("soil") || l.includes("garden") || l.includes("lawn") || l.includes("water") || l.includes("plant")) return "leaf";
  if (l.includes("fire") || l.includes("security") || l.includes("perimeter") || l.includes("approval") || l.includes("title") || l.includes("zoning")) return "shield";
  if (l.includes("yield") || l.includes("lease") || l.includes("tenant") || l.includes("rent")) return "trend";
  if (l.includes("height") || l.includes("carpet") || l.includes("dimension") || l.includes("area") || l.includes("plot") || l.includes("frontage") || l.includes("road")) return "ruler";
  if (l.includes("elevator") || l.includes("lift") || l.includes("level") || l.includes("floor") || l.includes("grade")) return "layers";
  return "spark";
}

export function getAmenityZoneVisual(category: string): {
  glyph: SectionGlyphName;
  badgeClass: string;
  accentText: string;
} {
  const whiteTile =
    "bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] shadow-[var(--shadow-xs)]";
  const c = category.toLowerCase();
  if (c.includes("fitness") || c.includes("sport") || c.includes("wellness")) {
    return {
      glyph: "zap",
      badgeClass: `${whiteTile} text-[#c81e32] dark:text-[#ff7a85]`,
      accentText: "text-[#c81e32] dark:text-[#ff7a85]",
    };
  }
  if (c.includes("security") || c.includes("family") || c.includes("infrastructure")) {
    return {
      glyph: "shield",
      badgeClass: `${whiteTile} text-[#0d7a3e] dark:text-[#34d399]`,
      accentText: "text-[#0d7a3e] dark:text-[#34d399]",
    };
  }
  if (c.includes("park") || c.includes("agronomy") || c.includes("outdoor") || c.includes("estate")) {
    return {
      glyph: "leaf",
      badgeClass: `${whiteTile} text-[#15803d] dark:text-[#4ade80]`,
      accentText: "text-[#15803d] dark:text-[#4ade80]",
    };
  }
  if (c.includes("business") || c.includes("retail") || c.includes("logistics") || c.includes("fleet")) {
    return {
      glyph: "commercial",
      badgeClass: `${whiteTile} text-[#1d4ed8] dark:text-[#60a5fa]`,
      accentText: "text-[#1d4ed8] dark:text-[#60a5fa]",
    };
  }
  return {
    glyph: "amenities",
    badgeClass: `${whiteTile} text-[#6d28d9] dark:text-[#a78bfa]`,
    accentText: "text-[#6d28d9] dark:text-[#a78bfa]",
  };
}

export function getConnectivityVisual(category: string): {
  glyph: SectionGlyphName;
  badgeClass: string;
} {
  const whiteTile =
    "bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] shadow-[var(--shadow-xs)]";
  switch (category) {
    case "Transit":
      return {
        glyph: "transit",
        badgeClass: `${whiteTile} text-[#1d4ed8] dark:text-[#60a5fa]`,
      };
    case "Work Hubs":
      return {
        glyph: "commercial",
        badgeClass: `${whiteTile} text-[#6d28d9] dark:text-[#a78bfa]`,
      };
    case "Schools":
      return {
        glyph: "school",
        badgeClass: `${whiteTile} text-[#b45309] dark:text-[#fbbf24]`,
      };
    case "Healthcare":
      return {
        glyph: "health",
        badgeClass: `${whiteTile} text-[#0d7a3e] dark:text-[#34d399]`,
      };
    default:
      return {
        glyph: "spark",
        badgeClass: `${whiteTile} text-[#c81e32] dark:text-[#ff7a85]`,
      };
  }
}

export function getPricingColumnHeaders(propertyType: string): [string, string, string, string, string] {
  if (propertyType === "plots" || propertyType === "farm-lands") {
    return ["Parcel / Plot", "Sq Ft Area", "Plot / Acre Size", "All-In Price", "Availability"];
  }
  if (
    propertyType === "commercial" ||
    propertyType === "office-spaces" ||
    propertyType === "retail-shops" ||
    propertyType === "warehouses"
  ) {
    return ["Unit / Bay", "Net / Carpet", "Chargeable Area", "Capital Value", "Status"];
  }
  return ["Configuration", "RERA Carpet", "Built-Up / Super", "All-In Price", "Availability"];
}

export function getOverviewPointers(project: RealEstateProject, audience: "self-use" | "investor") {
  if (audience === "investor") {
    return [
      `Desk Score ${project.investmentInsights.score}/100 · ${project.investmentInsights.estIrr}`,
      `${project.investmentInsights.rentalYield} · ${project.investmentInsights.compGap} vs ${project.investmentInsights.benchmarkRate}`,
      project.investmentInsights.verdict,
      `${project.primaryApprovalBadge} (${project.reraNumber}) · ${project.overview.totalUnits}`,
    ];
  }
  return [
    ...project.highlights.slice(0, 3),
    `${project.overview.ownership} · Possession ${project.possession} (${project.status})`,
    project.connectivity[0]
      ? `${project.connectivity[0].name} within ${project.connectivity[0].duration} (${project.connectivity[0].distance})`
      : `${project.location}, ${project.city}`,
  ];
}

export function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function parseMilestonePct(percentage: string): number {
  const num = parseFloat(percentage.replace(/[^0-9.]/g, ""));
  return Number.isFinite(num) ? Math.min(100, Math.max(8, num)) : 25;
}

export function CustomFieldsStrip({
  fields,
  project,
}: {
  fields: ProjectCustomField[];
  project: RealEstateProject;
}) {
  if (fields.length === 0) return null;
  return (
    <div className="pt-3.5 border-t border-[var(--border-subtle)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
      {fields.map((field) => {
        const value = project.customFieldValues[field.key] || field.defaultValue || "—";
        return (
          <div
            key={field.id}
            className="p-3 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] flex items-start gap-2.5"
          >
            <span className="w-7 h-7 rounded-[4px] bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] shadow-[var(--shadow-xs)] text-[#c81e32] dark:text-[#ff7a85] grid place-items-center shrink-0 mt-0.5">
              <SectionGlyph name="spark" size={13} />
            </span>
            <div className="min-w-0">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                {field.label}
              </span>
              <strong className="mt-0.5 block text-[13px] font-bold text-[var(--text-primary)]">
                {value}
              </strong>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function WalkthroughVideoCard({
  videoId,
  vid,
  ctrl,
  relatedProject,
}: {
  videoId: string;
  vid: ProjectWalkthroughVideo;
  ctrl: ProjectDetailController;
  relatedProject?: RealEstateProject;
}) {
  const playing = ctrl.activeVideoId === videoId;
  return (
    <m.div
      whileHover={playing ? undefined : { y: -3 }}
      transition={{ duration: 0.22, ease: RV_EASE }}
      className="rounded-[8px] overflow-hidden border border-[var(--border-subtle)] hover:border-[#c81e32]/40 bg-[#f8fafc] dark:bg-white/[0.04] shadow-[var(--shadow-xs)] transition-colors"
    >
      <div className="relative aspect-[16/9] bg-slate-950 overflow-hidden">
        {playing ? (
          <video
            src={vid.videoSrc}
            poster={vid.image}
            autoPlay
            controls
            playsInline
            className="w-full h-full object-cover"
          />
        ) : (
          <button
            type="button"
            onClick={() => ctrl.setActiveVideoId(videoId)}
            className="w-full h-full block p-0 border-0 cursor-pointer relative group"
          >
            <img
              src={vid.image}
              alt={vid.title}
              className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
            />
            <div className="absolute inset-0 bg-slate-950/35 group-hover:bg-slate-950/25 transition-colors" />
            <span className="absolute inset-0 grid place-items-center">
              <PlayButton small />
            </span>
            {relatedProject && (
              <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-white/95 text-[#11131a] text-[10px] font-bold shadow-xs">
                {relatedProject.propertyTypeLabel}
              </span>
            )}
            <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-white/95 text-[#11131a] text-[10.5px] font-bold tabular inline-flex items-center gap-1 shadow-xs">
              <Icon name="playTriangle" size={9} />
              <span>{vid.duration}</span>
            </span>
          </button>
        )}
      </div>
      <div className="p-3.5 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#c81e32] dark:text-[#ff7a85] truncate">
            <SectionGlyph name="video" size={11} className="shrink-0" />
            <span className="truncate">
              {relatedProject ? `${relatedProject.title} · ${relatedProject.location}` : vid.category}
            </span>
          </span>
          {relatedProject && (
            <button
              type="button"
              onClick={() => ctrl.selectProject(relatedProject.id)}
              className="text-[10.5px] font-bold text-[#c81e32] hover:underline bg-transparent border-0 p-0 cursor-pointer shrink-0"
            >
              View Project
            </button>
          )}
        </div>
        <strong className="block text-[13.5px] font-bold text-[var(--text-primary)] leading-snug">
          {vid.title}
        </strong>
        <p className="text-[11.5px] text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
          {vid.summary}
        </p>
      </div>
    </m.div>
  );
}

export function AdminSeoPreviewBanner({
  config,
  project,
}: {
  config: ProjectModuleConfig;
  project: RealEstateProject;
}) {
  if (config.detailDisplay.activePreviewRole !== "admin") return null;
  const metaTitle = renderSeoTemplate(config.seo.titleTemplate, project);
  const metaDesc = renderSeoTemplate(config.seo.descriptionTemplate, project);
  const slug = renderSeoTemplate(config.seo.slugPattern, project);

  return (
    <div className="p-4 rounded-[8px] bg-[#1e293b] text-white border border-white/10 space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#fda4af]">
          Admin Live SEO &amp; Schema Preview
        </span>
        <div className="flex items-center gap-2 text-[10.5px] font-bold">
          <span className="px-2 py-0.5 rounded-[4px] bg-white/10">
            Schema: {config.seo.enableSchemaMarkup ? "RealEstateListing JSON-LD" : "Off"}
          </span>
          <span className="px-2 py-0.5 rounded-[4px] bg-white/10">
            Indexing: {config.seo.allowIndexing ? "index, follow" : "noindex"}
          </span>
        </div>
      </div>
      <div className="text-[12px] text-[#34d399] font-medium truncate">{slug}</div>
      <div className="text-[14px] font-bold text-white">{metaTitle}</div>
      <p className="text-[12px] text-white/75 leading-relaxed">{metaDesc}</p>
    </div>
  );
}

const AGENT_AVAILABILITY_SLOT_PATTERNS = [
  [
    { time: "3:30 PM", available: true },
    { time: "4:30 PM", available: true },
    { time: "5:30 PM", available: false },
    { time: "6:30 PM", available: true },
    { time: "7:30 PM", available: true },
  ],
  [
    { time: "10:30 AM", available: true },
    { time: "12:00 PM", available: false },
    { time: "2:00 PM", available: true },
    { time: "4:00 PM", available: true },
    { time: "6:00 PM", available: true },
  ],
  [
    { time: "11:00 AM", available: true },
    { time: "1:00 PM", available: true },
    { time: "3:00 PM", available: false },
    { time: "5:00 PM", available: true },
    { time: "7:00 PM", available: false },
  ],
] as const;

function getAgentAvailabilityDay(dayOffset: number, today: Date) {
  const date = new Date(today);
  date.setDate(date.getDate() + dayOffset);
  const weekday = new Intl.DateTimeFormat("en-US", { weekday: "short" }).format(date);
  const dateTag = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(date);
  const patternIndex =
    ((dayOffset % AGENT_AVAILABILITY_SLOT_PATTERNS.length) +
      AGENT_AVAILABILITY_SLOT_PATTERNS.length) %
    AGENT_AVAILABILITY_SLOT_PATTERNS.length;

  return {
    id: `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`,
    label: dayOffset === 0 ? "Today" : dayOffset === 1 ? "Tomorrow" : weekday,
    dateTag,
    slots: AGENT_AVAILABILITY_SLOT_PATTERNS[patternIndex].map((slot) => ({
      ...slot,
      available: dayOffset >= 0 && slot.available,
    })),
  };
}

export function AgentContactCard({
  project,
  config,
  onFeedback,
  compact,
}: {
  project: RealEstateProject;
  config: ProjectModuleConfig;
  onFeedback: (msg: string) => void;
  onEnquire?: () => void;
  compact?: boolean;
}) {
  const agentCfg = config.agent;
  const { agent } = project;
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [callMode, setCallMode] = useState<"Phone Call" | "Video Tour" | "Site Visit">("Phone Call");
  const [today] = useState(() => {
    const date = new Date();
    date.setHours(12, 0, 0, 0);
    return date;
  });
  const [dayWindowStart, setDayWindowStart] = useState(0);
  const [selectedDayOffset, setSelectedDayOffset] = useState(0);
  const activeDay = getAgentAvailabilityDay(selectedDayOffset, today);
  const visibleDays = Array.from({ length: 3 }, (_, index) =>
    getAgentAvailabilityDay(dayWindowStart + index, today),
  );
  const firstOpenSlot = activeDay.slots.find((s) => s.available)?.time ?? "";
  const [selectedSlot, setSelectedSlot] = useState<string>(firstOpenSlot);
  const [bookedSlot, setBookedSlot] = useState<string | null>(null);

  const handleSelectDay = (dayOffset: number) => {
    setSelectedDayOffset(dayOffset);
    const dayObj = getAgentAvailabilityDay(dayOffset, today);
    const open = dayObj.slots.find((s) => s.available)?.time ?? "";
    setSelectedSlot(open);
    setBookedSlot(null);
  };

  const handleNavigateDays = (direction: -1 | 1) => {
    setDayWindowStart((start) => start + direction);
  };

  const handleConfirmBooking = () => {
    if (!selectedSlot) return;
    const summary = `${callMode} · ${activeDay.label} (${activeDay.dateTag}) at ${selectedSlot}`;
    setBookedSlot(summary);
    onFeedback(`Scheduled ${callMode} with ${agent.name} for ${activeDay.label} at ${selectedSlot}`);
  };

  return (
    <div className="space-y-3">
      <div
        className={`bg-white dark:bg-[var(--bg-elevated)] rounded-[8px] shadow-[var(--shadow-sm)] ${
          compact ? "p-4 space-y-3.5" : "p-5 space-y-4"
        }`}
      >
        <div className="flex items-start gap-3">
          {agentCfg.showAvatar && (
            <div className="relative shrink-0">
              <img
                src={agent.avatar}
                alt={agent.name}
                className="w-12 h-12 rounded-full object-cover object-top shrink-0"
              />
              <span
                title="Advisor Available Today"
                className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-[#10b981] ring-2 ring-white dark:ring-[var(--bg-elevated)]"
              />
            </div>
          )}
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <strong className="text-[14.5px] font-bold text-[var(--text-primary)] truncate">
                  {agent.name}
                </strong>
                {agent.verified && (
                  <Icon
                    name="verified"
                    size={14}
                    className="text-[#0d7a3e] dark:text-[#34d399] shrink-0"
                  />
                )}
              </div>
              <span className="px-2 py-0.5 rounded-full bg-[#ecfdf5] dark:bg-[#10b981]/15 text-[#0d7a3e] dark:text-[#34d399] text-[10px] font-bold shrink-0">
                Available
              </span>
            </div>
            <span className="block text-[12px] text-[var(--text-secondary)] truncate mt-0.5">
              {agent.role}
              {agentCfg.showAgency ? ` · ${agent.agency}` : ""}
            </span>
            <div className="flex flex-wrap items-center gap-2 mt-1 text-[11px] text-[var(--text-tertiary)]">
              {agentCfg.showRating && (
                <span className="font-bold text-[#b45309] dark:text-[#fbbf24]">
                  ★ {agent.rating} ({agent.dealsClosed})
                </span>
              )}
              {agentCfg.showResponseTime && <span>· {agent.responseTime}</span>}
            </div>
          </div>
        </div>

        {(agentCfg.showReraId || agentCfg.officeHours) && (
          <div className="px-3 py-2 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] flex flex-wrap items-center justify-between gap-2 text-[11px]">
            {agentCfg.showReraId ? (
              <span className="text-[var(--text-secondary)] font-medium">
                RERA <strong className="font-bold text-[var(--text-primary)] tabular">{agent.reraId}</strong>
              </span>
            ) : (
              <span />
            )}
            <span className="text-[var(--text-tertiary)]">{agentCfg.officeHours}</span>
          </div>
        )}

        <div className="flex items-center gap-2">
          <m.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            transition={RV_SPRING}
            onClick={() => setScheduleOpen((v) => !v)}
            aria-expanded={scheduleOpen}
            className={`flex-1 h-10 px-4 rounded-full text-[12px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition ${
              scheduleOpen
                ? "bg-[#fff1f2] dark:bg-[#c81e32]/18 border border-[#c81e32]/40 text-[#c81e32] dark:text-[#ff7a85]"
                : "bg-[#c81e32] hover:bg-[#ad1729] text-white shadow-[0_6px_18px_rgba(200,30,50,0.24)]"
            }`}
          >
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
            >
              <rect x="3" y="4" width="18" height="17" rx="2" />
              <path d="M16 2v4M8 2v4M3 10h18" />
            </svg>
            <span>{scheduleOpen ? "Scheduling Call" : "Schedule a Call"}</span>
            <Icon
              name="expand"
              size={14}
              className={`transition-transform duration-200 ${scheduleOpen ? "rotate-180" : ""}`}
            />
          </m.button>

          {agentCfg.showDirectCall && (
            <m.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              transition={RV_SPRING}
              onClick={() => onFeedback(`Dialing ${agent.name} (${agent.phone})`)}
              className="h-10 px-4 rounded-full bg-[#f1f5f9] dark:bg-white/[0.08] hover:bg-[#e2e8f0] dark:hover:bg-white/[0.14] text-[var(--text-primary)] text-[12px] font-bold cursor-pointer transition shrink-0"
            >
              Call Advisor
            </m.button>
          )}
        </div>
      </div>

      <AnimatePresence initial={false}>
        {scheduleOpen && (
          <m.div
            initial={{ opacity: 0, height: 0, y: -10 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -8 }}
            transition={{ duration: 0.28, ease: RV_EASE }}
            className="overflow-hidden"
          >
            <div
              className={`bg-white dark:bg-[var(--bg-elevated)] rounded-[8px] border border-[#e2e8f0] dark:border-white/10 shadow-[0_14px_34px_rgba(15,23,42,0.08)] ${
                compact ? "p-4 space-y-3.5" : "p-5 space-y-4"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#0d7a3e] dark:text-[#34d399]">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10b981]" />
                    </span>
                    <span>Live Advisor Availability</span>
                  </span>
                  <h3 className="text-[15px] font-bold text-[var(--text-primary)] mt-0.5">
                    Pick a Slot with {agent.name}
                  </h3>
                </div>
                <m.button
                  type="button"
                  whileHover={{ scale: 1.08, rotate: 90 }}
                  whileTap={{ scale: 0.92 }}
                  transition={RV_SPRING}
                  onClick={() => setScheduleOpen(false)}
                  aria-label="Close scheduler"
                  className="w-7 h-7 rounded-full bg-[#f1f5f9] dark:bg-white/[0.08] text-[var(--text-secondary)] hover:text-[#c81e32] grid place-items-center cursor-pointer shrink-0"
                >
                  <Icon name="close" size={13} />
                </m.button>
              </div>

              <div className="grid grid-cols-3 gap-1 p-1 rounded-full bg-[#f1f5f9] dark:bg-white/[0.06]">
                {(["Phone Call", "Video Tour", "Site Visit"] as const).map((mode) => {
                  const active = callMode === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => {
                        setCallMode(mode);
                        setBookedSlot(null);
                      }}
                      className={`relative isolate h-8 rounded-full text-[11px] font-bold cursor-pointer transition bg-transparent border-0 ${
                        active
                          ? "text-white"
                          : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {active && (
                        <m.span
                          layoutId={`schedule-mode-${project.id}`}
                          transition={RV_SPRING}
                          className="absolute inset-0 z-0 rounded-full bg-[#c81e32] shadow-[0_4px_12px_rgba(200,30,50,0.26)]"
                        />
                      )}
                      <span className="relative z-10">{mode}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                  Available days
                </span>
                <div className="flex items-center gap-1">
                  <m.button
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    transition={RV_SPRING}
                    onClick={() => handleNavigateDays(-1)}
                    aria-label="Previous day"
                    className="grid h-7 w-7 place-items-center rounded-full border border-[#e2e8f0] bg-white text-[var(--text-secondary)] transition hover:border-[#c81e32]/40 hover:text-[#c81e32] dark:border-white/10 dark:bg-white/[0.04] cursor-pointer"
                  >
                    <Icon name="chevron" size={13} className="rotate-180" />
                  </m.button>
                  <m.button
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    transition={RV_SPRING}
                    onClick={() => handleNavigateDays(1)}
                    aria-label="Next day"
                    className="grid h-7 w-7 place-items-center rounded-full border border-[#e2e8f0] bg-white text-[var(--text-secondary)] transition hover:border-[#c81e32]/40 hover:text-[#c81e32] dark:border-white/10 dark:bg-white/[0.04] cursor-pointer"
                  >
                    <Icon name="chevron" size={13} />
                  </m.button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {visibleDays.map((day, index) => {
                  const openCount = day.slots.filter((s) => s.available).length;
                  const dayOffset = dayWindowStart + index;
                  const active = selectedDayOffset === dayOffset;
                  return (
                    <m.button
                      key={day.id}
                      type="button"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      transition={RV_SPRING}
                      onClick={() => handleSelectDay(dayOffset)}
                      aria-pressed={active}
                      className={`relative p-2.5 rounded-[8px] text-left cursor-pointer border transition ${
                        active
                          ? "bg-[#fff1f2] dark:bg-[#c81e32]/18 border-[#c81e32] text-[#9f1239] dark:text-[#fda4af] shadow-[0_6px_16px_rgba(200,30,50,0.12)]"
                          : "bg-[#f8fafc] dark:bg-white/[0.04] border-[#e2e8f0] dark:border-white/10 hover:border-[#cbd5e1] text-[var(--text-primary)]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <strong className="block text-[12px] font-bold">{day.label}</strong>
                        {active && (
                          <m.span
                            layoutId={`schedule-day-dot-${project.id}`}
                            transition={RV_SPRING}
                            className="w-1.5 h-1.5 rounded-full bg-[#c81e32]"
                          />
                        )}
                      </div>
                      <span className="block text-[10px] mt-0.5 text-[var(--text-tertiary)]">
                        {day.dateTag}
                      </span>
                      <span
                        className={`block text-[10px] mt-0.5 font-medium ${
                          active
                            ? "text-[#c81e32] dark:text-[#fda4af]"
                            : "text-[#0d7a3e] dark:text-[#34d399]"
                        }`}
                      >
                        {openCount} slots
                      </span>
                    </m.button>
                  );
                })}
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] text-[var(--text-tertiary)] font-medium">
                  <span>{activeDay.dateTag}</span>
                  <span>IST · Instant Confirmation</span>
                </div>
                <AnimatePresence mode="wait">
                  <m.div
                    key={activeDay.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18, ease: RV_EASE }}
                    className="grid grid-cols-3 gap-2"
                  >
                    {activeDay.slots.map((slot, idx) => {
                      const selected = selectedSlot === slot.time && slot.available;
                      return (
                        <m.button
                          key={slot.time}
                          type="button"
                          disabled={!slot.available}
                          initial={{ opacity: 0, scale: 0.94 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.18, delay: idx * 0.03, ease: RV_EASE }}
                          whileHover={slot.available ? { y: -1.5 } : undefined}
                          whileTap={slot.available ? { scale: 0.96 } : undefined}
                          onClick={() => {
                            setSelectedSlot(slot.time);
                            setBookedSlot(null);
                          }}
                          className={`h-9 px-2 rounded-[4px] text-[11.5px] font-bold border transition tabular ${
                            !slot.available
                              ? "bg-[#f8fafc] dark:bg-white/[0.02] border-transparent text-[var(--text-tertiary)]/50 line-through cursor-not-allowed"
                              : selected
                                ? "bg-[#c81e32] border-transparent text-white shadow-[0_6px_14px_rgba(200,30,50,0.24)] cursor-pointer"
                                : "bg-[#f8fafc] dark:bg-white/[0.05] border-[#e2e8f0] dark:border-white/10 hover:border-[#c81e32]/50 hover:bg-[#fff1f2] dark:hover:bg-[#c81e32]/15 text-[var(--text-primary)] cursor-pointer"
                          }`}
                        >
                          {slot.time}
                        </m.button>
                      );
                    })}
                  </m.div>
                </AnimatePresence>
              </div>

              <AnimatePresence mode="wait">
                {bookedSlot ? (
                  <m.div
                    key="booked"
                    initial={{ opacity: 0, scale: 0.96, y: 6 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={RV_SPRING}
                    className="p-3.5 rounded-[8px] bg-[#ecfdf5] dark:bg-[#10b981]/15 border border-[#10b981]/30 text-[#0d7a3e] dark:text-[#34d399] text-[12px] flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <m.span
                        initial={{ scale: 0.4 }}
                        animate={{ scale: 1 }}
                        transition={RV_SPRING}
                        className="w-7 h-7 rounded-full bg-[#10b981] text-white grid place-items-center shrink-0"
                      >
                        <Icon name="check" size={14} />
                      </m.span>
                      <div className="min-w-0">
                        <strong className="block font-bold">Slot Confirmed</strong>
                        <span className="block text-[11px] truncate">{bookedSlot}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setBookedSlot(null)}
                      className="h-7 px-2.5 rounded-full bg-white dark:bg-white/15 text-[#0d7a3e] dark:text-[#34d399] text-[10.5px] font-bold cursor-pointer shrink-0"
                    >
                      Change
                    </button>
                  </m.div>
                ) : (
                  <m.button
                    key="confirm-cta"
                    type="button"
                    disabled={!selectedSlot}
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    transition={RV_SPRING}
                    onClick={handleConfirmBooking}
                    className="w-full h-10 px-4 rounded-full bg-[#c81e32] hover:bg-[#ad1729] disabled:opacity-45 text-white text-[12px] font-bold cursor-pointer transition shadow-[0_8px_20px_rgba(200,30,50,0.24)]"
                  >
                    Confirm {callMode} · {activeDay.label}, {selectedSlot}
                  </m.button>
                )}
              </AnimatePresence>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function DocumentPreviewModal({
  ctrl,
  onFeedback,
}: {
  ctrl: ProjectDetailController;
  onFeedback: (msg: string) => void;
}) {
  const doc = ctrl.activeDocument;
  const { project } = ctrl;
  if (!doc || typeof document === "undefined") return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={doc.title}
      onClick={() => ctrl.setActiveDocument(null)}
      className="fixed inset-0 z-[150] bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
    >
      <m.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.22, ease: RV_EASE }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[740px] max-h-[88vh] flex flex-col bg-white dark:bg-[var(--bg-elevated)] rounded-[8px] border border-[var(--border-subtle)] shadow-[0_24px_60px_rgba(15,23,42,0.28)] overflow-hidden"
      >
        <div className="px-5 py-3.5 border-b border-[var(--border-subtle)] flex items-center justify-between gap-3">
          <div className="min-w-0 flex items-center gap-2.5">
            <span className="px-2 py-0.5 rounded-[4px] bg-[#c81e32]/12 text-[#c81e32] dark:text-[#ff7a85] text-[10.5px] font-bold shrink-0">
              {doc.format}
            </span>
            <div className="min-w-0">
              <strong className="block text-[14px] font-bold text-[var(--text-primary)] truncate">
                {doc.title}
              </strong>
              <span className="block text-[11px] text-[var(--text-tertiary)] truncate">
                {doc.category} · {doc.size} · Updated {doc.updatedAt}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => ctrl.setActiveDocument(null)}
            aria-label="Close document preview"
            className="w-8 h-8 rounded-full bg-[#f1f5f9] dark:bg-white/[0.08] text-[var(--text-secondary)] hover:text-[#c81e32] grid place-items-center cursor-pointer shrink-0 transition"
          >
            <Icon name="close" size={14} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 bg-[#f8fafc] dark:bg-[#0f1422] space-y-4">
          <div className="p-5 rounded-[8px] bg-white dark:bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]">
              <div>
                <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#c81e32] dark:text-[#ff7a85]">
                  {project.builderName} · {doc.category}
                </span>
                <h3 className="text-[17px] font-bold text-[var(--text-primary)] mt-0.5">
                  {project.title}
                </h3>
                <span className="text-[12px] text-[var(--text-secondary)]">
                  {project.location} · {project.city}
                </span>
              </div>
              {doc.verified && (
                <span className="px-2.5 py-1 rounded-full bg-[#ecfdf5] dark:bg-[#10b981]/15 text-[#0d7a3e] dark:text-[#34d399] text-[11px] font-bold inline-flex items-center gap-1 shrink-0">
                  <Icon name="verified" size={12} />
                  <span>Audited Document</span>
                </span>
              )}
            </div>

            {doc.category === "Pricing" && (
              <div className="space-y-2.5">
                <strong className="block text-[12px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                  Unit Pricing Matrix
                </strong>
                <div className="space-y-2">
                  {project.pricingTiers.map((tier) => (
                    <div
                      key={tier.unitType}
                      className="p-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 text-[12.5px]"
                    >
                      <div>
                        <strong className="font-bold text-[var(--text-primary)] block">
                          {tier.unitType}
                        </strong>
                        <span className="text-[11px] text-[var(--text-tertiary)]">
                          {tier.carpetArea} · {tier.superArea}
                        </span>
                      </div>
                      <div className="text-right">
                        <strong className="font-bold text-[#c81e32] dark:text-[#ff7a85] tabular block">
                          {tier.priceRange}
                        </strong>
                        <span className="text-[11px] text-[var(--text-tertiary)] tabular">
                          {tier.pricePerSqFt}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {doc.category === "RERA & Legal" && (
              <div className="space-y-2.5">
                <strong className="block text-[12px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                  Regulatory &amp; Compliance Record
                </strong>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.legalApprovals.map((app) => (
                    <div
                      key={app.authority + app.code}
                      className="p-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] space-y-1"
                    >
                      <strong className="block text-[12.5px] font-bold text-[var(--text-primary)]">
                        {app.authority}
                      </strong>
                      <span className="block text-[11px] font-bold text-[#c81e32] dark:text-[#ff7a85] tabular">
                        {app.code} · {app.validUntil}
                      </span>
                      <p className="text-[11.5px] text-[var(--text-secondary)]">{app.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {doc.category === "Floor Plans" && project.floorPlans[0] && (
              <div className="space-y-2.5">
                <div className="rounded-[4px] overflow-hidden border border-[var(--border-subtle)] aspect-[16/9] bg-slate-950">
                  <img
                    src={project.floorPlans[0].image}
                    alt={project.floorPlans[0].label}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
                  <strong className="font-bold text-[var(--text-primary)]">
                    {project.floorPlans[0].label} ({project.floorPlans[0].configuration})
                  </strong>
                  <span className="font-bold text-[#c81e32] dark:text-[#ff7a85] tabular">
                    {project.floorPlans[0].carpetArea} · {project.floorPlans[0].price}
                  </span>
                </div>
              </div>
            )}

            {doc.category === "Brochure" && (
              <div className="space-y-3">
                <div className="rounded-[4px] overflow-hidden border border-[var(--border-subtle)] aspect-[16/8] bg-slate-950">
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed">
                  {project.overview.summary}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11.5px]">
                  <div className="p-2.5 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04]">
                    <span className="text-[var(--text-tertiary)] block">Price</span>
                    <strong className="font-bold text-[var(--text-primary)]">{project.price}</strong>
                  </div>
                  <div className="p-2.5 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04]">
                    <span className="text-[var(--text-tertiary)] block">Scale</span>
                    <strong className="font-bold text-[var(--text-primary)]">{project.area}</strong>
                  </div>
                  <div className="p-2.5 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04]">
                    <span className="text-[var(--text-tertiary)] block">Status</span>
                    <strong className="font-bold text-[var(--text-primary)]">{project.status}</strong>
                  </div>
                  <div className="p-2.5 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04]">
                    <span className="text-[var(--text-tertiary)] block">Possession</span>
                    <strong className="font-bold text-[var(--text-primary)]">{project.possession}</strong>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="px-5 py-3 border-t border-[var(--border-subtle)] bg-white dark:bg-[var(--bg-elevated)] flex items-center justify-between gap-3">
          <span className="text-[11.5px] text-[var(--text-tertiary)]">
            RERA Ref: <strong className="font-bold text-[var(--text-primary)] tabular">{project.reraNumber}</strong>
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => ctrl.setActiveDocument(null)}
              className="h-8 px-3.5 rounded-full bg-[#f1f5f9] dark:bg-white/[0.08] text-[var(--text-primary)] text-[11.5px] font-bold cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onFeedback(`Downloading "${doc.title}" (${doc.size})`)}
              className="h-8 px-4 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white text-[11.5px] font-bold cursor-pointer transition rv-pressable"
            >
              Download {doc.format}
            </button>
          </div>
        </div>
      </m.div>
    </div>,
    document.body,
  );
}
