import { useEffect, useState, type ComponentType } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m } from "framer-motion";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import AccountBalanceRoundedIcon from "@mui/icons-material/AccountBalanceRounded";
import ApartmentRoundedIcon from "@mui/icons-material/ApartmentRounded";
import ArchitectureRoundedIcon from "@mui/icons-material/ArchitectureRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import BarChartRoundedIcon from "@mui/icons-material/BarChartRounded";
import BedroomParentRoundedIcon from "@mui/icons-material/BedroomParentRounded";
import BusinessCenterRoundedIcon from "@mui/icons-material/BusinessCenterRounded";
import CategoryRoundedIcon from "@mui/icons-material/CategoryRounded";
import CorporateFareRoundedIcon from "@mui/icons-material/CorporateFareRounded";
import CurrencyRupeeRoundedIcon from "@mui/icons-material/CurrencyRupeeRounded";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import DescriptionRoundedIcon from "@mui/icons-material/DescriptionRounded";
import DirectionsCarRoundedIcon from "@mui/icons-material/DirectionsCarRounded";
import DirectionsTransitRoundedIcon from "@mui/icons-material/DirectionsTransitRounded";
import DownloadRoundedIcon from "@mui/icons-material/DownloadRounded";
import ElectricBoltRoundedIcon from "@mui/icons-material/ElectricBoltRounded";
import ElevatorRoundedIcon from "@mui/icons-material/ElevatorRounded";
import ExploreRoundedIcon from "@mui/icons-material/ExploreRounded";
import FactCheckRoundedIcon from "@mui/icons-material/FactCheckRounded";
import FitnessCenterRoundedIcon from "@mui/icons-material/FitnessCenterRounded";
import FolderSharedRoundedIcon from "@mui/icons-material/FolderSharedRounded";
import ForestRoundedIcon from "@mui/icons-material/ForestRounded";
import GavelRoundedIcon from "@mui/icons-material/GavelRounded";
import GridViewRoundedIcon from "@mui/icons-material/GridViewRounded";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import KingBedRoundedIcon from "@mui/icons-material/KingBedRounded";
import LabelImportantRoundedIcon from "@mui/icons-material/LabelImportantRounded";
import LayersRoundedIcon from "@mui/icons-material/LayersRounded";
import LocalHospitalRoundedIcon from "@mui/icons-material/LocalHospitalRounded";
import LocalMallRoundedIcon from "@mui/icons-material/LocalMallRounded";
import LocalParkingRoundedIcon from "@mui/icons-material/LocalParkingRounded";
import LocalShippingRoundedIcon from "@mui/icons-material/LocalShippingRounded";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";
import MapRoundedIcon from "@mui/icons-material/MapRounded";
import MyLocationRoundedIcon from "@mui/icons-material/MyLocationRounded";
import ParkRoundedIcon from "@mui/icons-material/ParkRounded";
import PhotoLibraryRoundedIcon from "@mui/icons-material/PhotoLibraryRounded";
import PictureAsPdfRoundedIcon from "@mui/icons-material/PictureAsPdfRounded";
import PoolRoundedIcon from "@mui/icons-material/PoolRounded";
import RequestQuoteRoundedIcon from "@mui/icons-material/RequestQuoteRounded";
import RoofingRoundedIcon from "@mui/icons-material/RoofingRounded";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";
import SecurityRoundedIcon from "@mui/icons-material/SecurityRounded";
import SpaRoundedIcon from "@mui/icons-material/SpaRounded";
import SpeedRoundedIcon from "@mui/icons-material/SpeedRounded";
import SquareFootRoundedIcon from "@mui/icons-material/SquareFootRounded";
import StorefrontRoundedIcon from "@mui/icons-material/StorefrontRounded";
import StraightenRoundedIcon from "@mui/icons-material/StraightenRounded";
import TerrainRoundedIcon from "@mui/icons-material/TerrainRounded";
import TipsAndUpdatesRoundedIcon from "@mui/icons-material/TipsAndUpdatesRounded";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";
import TuneRoundedIcon from "@mui/icons-material/TuneRounded";
import VerifiedUserRoundedIcon from "@mui/icons-material/VerifiedUserRounded";
import VideocamRoundedIcon from "@mui/icons-material/VideocamRounded";
import ViewQuiltRoundedIcon from "@mui/icons-material/ViewQuiltRounded";
import VillaRoundedIcon from "@mui/icons-material/VillaRounded";
import WaterDropRoundedIcon from "@mui/icons-material/WaterDropRounded";
import WeekendRoundedIcon from "@mui/icons-material/WeekendRounded";
import WorkspacePremiumRoundedIcon from "@mui/icons-material/WorkspacePremiumRounded";
import type { SvgIconProps } from "@mui/material/SvgIcon";
import {
  Icon,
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
  | "health"
  | "gps"
  | "barChart"
  | "tips"
  | "architecture"
  | "elevator"
  | "parking"
  | "water"
  | "kingBed"
  | "bedroom"
  | "weekend"
  | "roofing"
  | "store"
  | "shipping"
  | "terrain"
  | "speed"
  | "tune"
  | "label"
  | "category"
  | "pool"
  | "fitness"
  | "spa"
  | "park"
  | "gavel"
  | "accountBalance"
  | "factCheck"
  | "verifiedUser"
  | "quote"
  | "pdf"
  | "folder"
  | "quilt"
  | "map"
  | "mall"
  | "sqft";

const MUI_GLYPH_MAP: Record<SectionGlyphName, ComponentType<SvgIconProps>> = {
  overview: GridViewRoundedIcon,
  pricing: CurrencyRupeeRoundedIcon,
  specs: DashboardRoundedIcon,
  villa: VillaRoundedIcon,
  land: ForestRoundedIcon,
  commercial: BusinessCenterRoundedIcon,
  amenities: WeekendRoundedIcon,
  shield: SecurityRoundedIcon,
  plans: ViewQuiltRoundedIcon,
  gallery: PhotoLibraryRoundedIcon,
  video: VideocamRoundedIcon,
  document: DescriptionRoundedIcon,
  location: LocationOnRoundedIcon,
  connectivity: DirectionsTransitRoundedIcon,
  builder: ApartmentRoundedIcon,
  insights: TrendingUpRoundedIcon,
  related: ExploreRoundedIcon,
  custom: CategoryRoundedIcon,
  ruler: StraightenRoundedIcon,
  layers: LayersRoundedIcon,
  spark: AutoAwesomeRoundedIcon,
  car: DirectionsCarRoundedIcon,
  zap: ElectricBoltRoundedIcon,
  leaf: ParkRoundedIcon,
  clock: AccessTimeRoundedIcon,
  download: DownloadRoundedIcon,
  trend: TrendingUpRoundedIcon,
  compass: ExploreRoundedIcon,
  award: WorkspacePremiumRoundedIcon,
  home: HomeRoundedIcon,
  transit: DirectionsTransitRoundedIcon,
  school: SchoolRoundedIcon,
  health: LocalHospitalRoundedIcon,
  gps: MyLocationRoundedIcon,
  barChart: BarChartRoundedIcon,
  tips: TipsAndUpdatesRoundedIcon,
  architecture: ArchitectureRoundedIcon,
  elevator: ElevatorRoundedIcon,
  parking: LocalParkingRoundedIcon,
  water: WaterDropRoundedIcon,
  kingBed: KingBedRoundedIcon,
  bedroom: BedroomParentRoundedIcon,
  weekend: WeekendRoundedIcon,
  roofing: RoofingRoundedIcon,
  store: StorefrontRoundedIcon,
  shipping: LocalShippingRoundedIcon,
  terrain: TerrainRoundedIcon,
  speed: SpeedRoundedIcon,
  tune: TuneRoundedIcon,
  label: LabelImportantRoundedIcon,
  category: CategoryRoundedIcon,
  pool: PoolRoundedIcon,
  fitness: FitnessCenterRoundedIcon,
  spa: SpaRoundedIcon,
  park: ParkRoundedIcon,
  gavel: GavelRoundedIcon,
  accountBalance: AccountBalanceRoundedIcon,
  factCheck: FactCheckRoundedIcon,
  verifiedUser: VerifiedUserRoundedIcon,
  quote: RequestQuoteRoundedIcon,
  pdf: PictureAsPdfRoundedIcon,
  folder: FolderSharedRoundedIcon,
  quilt: ViewQuiltRoundedIcon,
  map: MapRoundedIcon,
  mall: LocalMallRoundedIcon,
  sqft: SquareFootRoundedIcon,
};

export function SectionGlyph({
  name,
  size = 16,
  className = "",
}: {
  name: SectionGlyphName;
  size?: number;
  className?: string;
}) {
  const GlyphIcon = MUI_GLYPH_MAP[name] ?? DashboardRoundedIcon;
  return <GlyphIcon sx={{ fontSize: size }} className={className} aria-hidden="true" />;
}

export interface SectionVisualTheme {
  glyph: SectionGlyphName;
  tileClass: string;
}

export function getPropertyType3DIcon(propertyType?: string): Tab3DIconId {
  switch (propertyType) {
    case "villas":
      return "villas";
    case "independent-houses":
      return "independentHouses";
    case "plots":
      return "tabPlotGrid";
    case "farm-lands":
      return "farmLands";
    case "office-spaces":
      return "officeSpaces";
    case "retail-shops":
      return "retailShops";
    case "warehouses":
      return "warehouses";
    case "commercial":
      return "commercial";
    default:
      return "flats";
  }
}

export function getTab3DIcon(tabId: string, propertyType?: string): Tab3DIconId {
  switch (tabId) {
    case "overview":
      return "tabOverview";
    case "media":
      return "projectVideos";
    case "floor-plans":
      return "tabFloorPlans";
    case "pricing":
      return "tabPricing";
    case "specs":
      return getPropertyType3DIcon(propertyType);
    case "amenities":
      return "tabAmenities";
    case "approvals":
      return "tabApprovals";
    case "documents":
      return "tabDocuments";
    case "builder":
      return "tabBuilder";
    case "location":
      return "localityInsights";
    case "connectivity":
      return "tabConnectivity";
    case "events-media":
      return "tabEvents";
    default:
      return "specialOffers";
  }
}

export function getSection3DIcon(sectionId: string, propertyType?: string): Tab3DIconId {
  switch (sectionId) {
    case "overview":
      return "tabOverview";
    case "pricing":
      return "tabPricing";
    case "flat-specs":
      return propertyType === "independent-houses" ? "independentHouses" : "flats";
    case "villa-details":
      return propertyType === "independent-houses" ? "independentHouses" : "villas";
    case "land-plot":
      return propertyType === "farm-lands" ? "farmLands" : "tabPlotGrid";
    case "commercial-details":
      if (propertyType === "office-spaces") return "officeSpaces";
      if (propertyType === "retail-shops") return "retailShops";
      if (propertyType === "warehouses") return "warehouses";
      return "commercial";
    case "amenities":
      return "tabAmenities";
    case "legal-approvals":
      return "tabApprovals";
    case "documents":
      return "tabDocuments";
    case "builder-architect":
      return "tabBuilder";
    case "floor-plans":
      return "tabFloorPlans";
    case "gallery":
      return "tabGallery";
    case "videos":
      return "projectVideos";
    case "location":
      return "localityInsights";
    case "connectivity":
      return "tabConnectivity";
    case "related-projects":
      return "relatedVideos";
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

const SPEC_GLYPH_FALLBACKS: readonly SectionGlyphName[] = [
  "sqft",
  "ruler",
  "layers",
  "elevator",
  "parking",
  "zap",
  "leaf",
  "water",
  "shield",
  "architecture",
  "compass",
  "kingBed",
  "store",
  "shipping",
  "terrain",
  "speed",
  "tune",
  "spark",
];

function inferSpecGlyph(label: string): SectionGlyphName {
  const l = label.toLowerCase();
  if (l.includes("dock") || l.includes("truck") || l.includes("bay")) return "shipping";
  if (l.includes("park")) return "parking";
  if (l.includes("water") || l.includes("irrigat") || l.includes("pool") || l.includes("rain")) return "water";
  if (l.includes("power") || l.includes("solar") || l.includes("smart") || l.includes("hvac") || l.includes("backup")) return "zap";
  if (l.includes("soil") || l.includes("garden") || l.includes("lawn") || l.includes("plant") || l.includes("setback") || l.includes("courtyard")) return "leaf";
  if (l.includes("fire") || l.includes("security") || l.includes("perimeter") || l.includes("approval") || l.includes("title") || l.includes("zoning")) return "shield";
  if (l.includes("yield") || l.includes("lease") || l.includes("tenant") || l.includes("rent")) return "trend";
  if (l.includes("carpet") || l.includes("footprint") || l.includes("acre") || l.includes("parcel") || l.includes("plate")) return "sqft";
  if (l.includes("height") || l.includes("dimension") || l.includes("area") || l.includes("plot") || l.includes("frontage") || l.includes("road")) return "ruler";
  if (l.includes("elevator") || l.includes("lift")) return "elevator";
  if (l.includes("vastu") || l.includes("facing") || l.includes("orientation")) return "compass";
  if (l.includes("floor") && l.includes("finish")) return "architecture";
  if (l.includes("elevation") || l.includes("level") || l.includes("grade")) return "layers";
  return "tune";
}

export function getSpecGlyph(label: string): SectionGlyphName {
  return inferSpecGlyph(label);
}

export function getUniqueSpecGlyphs(rows: readonly { label: string }[]): SectionGlyphName[] {
  const used = new Set<SectionGlyphName>();
  return rows.map((row) => {
    const preferred = inferSpecGlyph(row.label);
    if (!used.has(preferred)) {
      used.add(preferred);
      return preferred;
    }
    const nextFree = SPEC_GLYPH_FALLBACKS.find((g) => !used.has(g)) ?? preferred;
    used.add(nextFree);
    return nextFree;
  });
}

const PRICING_TIER_GLYPHS: readonly SectionGlyphName[] = [
  "kingBed",
  "bedroom",
  "weekend",
  "villa",
  "commercial",
  "store",
  "builder",
  "home",
];

export function getPricingTierGlyph(unitType: string, idx: number, used: Set<SectionGlyphName>): SectionGlyphName {
  const u = unitType.toLowerCase();
  const preferred: SectionGlyphName = u.includes("villa")
    ? "villa"
    : u.includes("penthouse") || u.includes("4 bhk") || u.includes("sky")
      ? "weekend"
      : u.includes("office") || u.includes("suite")
        ? "commercial"
        : u.includes("retail") || u.includes("shop")
          ? "store"
          : u.includes("plot") || u.includes("acre") || u.includes("parcel")
            ? "terrain"
            : u.includes("3 bhk")
              ? "kingBed"
              : PRICING_TIER_GLYPHS[idx % PRICING_TIER_GLYPHS.length];
  if (!used.has(preferred)) {
    used.add(preferred);
    return preferred;
  }
  const nextFree = PRICING_TIER_GLYPHS.find((g) => !used.has(g)) ?? preferred;
  used.add(nextFree);
  return nextFree;
}

const FLOOR_PLAN_GLYPHS: readonly SectionGlyphName[] = [
  "quilt",
  "specs",
  "architecture",
  "map",
  "roofing",
];

export function getFloorPlanGlyph(idx: number): SectionGlyphName {
  return FLOOR_PLAN_GLYPHS[idx % FLOOR_PLAN_GLYPHS.length];
}

const AMENITY_ZONE_FALLBACKS: readonly SectionGlyphName[] = [
  "pool",
  "fitness",
  "shield",
  "park",
  "commercial",
  "spa",
  "weekend",
  "zap",
];

export function getAmenityZoneVisual(
  category: string,
  used?: Set<SectionGlyphName>,
): {
  glyph: SectionGlyphName;
  badgeClass: string;
  accentText: string;
} {
  const whiteTile = "bg-[#f1f5f9] dark:bg-white/[0.06]";
  const c = category.toLowerCase();
  let preferred: SectionGlyphName = "pool";
  let badgeColor = "text-[#6d28d9] dark:text-[#a78bfa]";
  let accentText = "text-[#6d28d9] dark:text-[#a78bfa]";

  if (c.includes("fitness") || c.includes("sport") || c.includes("wellness")) {
    preferred = c.includes("wellness") ? "spa" : "fitness";
    badgeColor = "text-[#c81e32] dark:text-[#ff7a85]";
    accentText = "text-[#c81e32] dark:text-[#ff7a85]";
  } else if (c.includes("security") || c.includes("family") || c.includes("infrastructure")) {
    preferred = "shield";
    badgeColor = "text-[#0d7a3e] dark:text-[#34d399]";
    accentText = "text-[#0d7a3e] dark:text-[#34d399]";
  } else if (c.includes("park") || c.includes("agronomy") || c.includes("outdoor") || c.includes("estate")) {
    preferred = "park";
    badgeColor = "text-[#15803d] dark:text-[#4ade80]";
    accentText = "text-[#15803d] dark:text-[#4ade80]";
  } else if (c.includes("business") || c.includes("retail") || c.includes("logistics") || c.includes("fleet")) {
    preferred = "commercial";
    badgeColor = "text-[#1d4ed8] dark:text-[#60a5fa]";
    accentText = "text-[#1d4ed8] dark:text-[#60a5fa]";
  }

  let glyph: SectionGlyphName = preferred;
  if (used) {
    if (used.has(preferred)) {
      glyph = AMENITY_ZONE_FALLBACKS.find((g) => !used.has(g)) ?? preferred;
    }
    used.add(glyph);
  }

  return {
    glyph,
    badgeClass: `${whiteTile} ${badgeColor}`,
    accentText,
  };
}

const APPROVAL_GLYPHS: readonly SectionGlyphName[] = [
  "verifiedUser",
  "gavel",
  "accountBalance",
  "factCheck",
  "award",
  "shield",
];

export function getApprovalGlyph(
  authority: string,
  idx: number,
  used: Set<SectionGlyphName>,
): SectionGlyphName {
  const a = authority.toLowerCase();
  const preferred: SectionGlyphName = a.includes("rera")
    ? "verifiedUser"
    : a.includes("bank") || a.includes("escrow") || a.includes("finance")
      ? "accountBalance"
      : a.includes("legal") || a.includes("title") || a.includes("law")
        ? "gavel"
        : a.includes("oc") || a.includes("cc") || a.includes("fire") || a.includes("commencement")
          ? "factCheck"
          : APPROVAL_GLYPHS[idx % APPROVAL_GLYPHS.length];
  if (!used.has(preferred)) {
    used.add(preferred);
    return preferred;
  }
  const nextFree = APPROVAL_GLYPHS.find((g) => !used.has(g)) ?? preferred;
  used.add(nextFree);
  return nextFree;
}

const DOCUMENT_GLYPHS: readonly SectionGlyphName[] = [
  "document",
  "quote",
  "gavel",
  "architecture",
  "pdf",
  "folder",
];

export function getDocumentGlyph(
  category: string,
  idx: number,
  used: Set<SectionGlyphName>,
): SectionGlyphName {
  const c = category.toLowerCase();
  const preferred: SectionGlyphName = c.includes("pric")
    ? "quote"
    : c.includes("rera") || c.includes("legal")
      ? "gavel"
      : c.includes("plan") || c.includes("layout")
        ? "architecture"
        : c.includes("brochure")
          ? "pdf"
          : DOCUMENT_GLYPHS[idx % DOCUMENT_GLYPHS.length];
  if (!used.has(preferred)) {
    used.add(preferred);
    return preferred;
  }
  const nextFree = DOCUMENT_GLYPHS.find((g) => !used.has(g)) ?? preferred;
  used.add(nextFree);
  return nextFree;
}

const CONNECTIVITY_FALLBACKS: readonly SectionGlyphName[] = [
  "transit",
  "commercial",
  "school",
  "health",
  "mall",
  "car",
  "speed",
  "compass",
];

export function getConnectivityVisual(
  category: string,
  used?: Set<SectionGlyphName>,
): {
  glyph: SectionGlyphName;
  badgeClass: string;
} {
  const whiteTile = "bg-[#f1f5f9] dark:bg-white/[0.06]";
  let preferred: SectionGlyphName = "mall";
  let color = "text-[#c81e32] dark:text-[#ff7a85]";

  switch (category) {
    case "Transit":
      preferred = "transit";
      color = "text-[#1d4ed8] dark:text-[#60a5fa]";
      break;
    case "Work Hubs":
      preferred = "commercial";
      color = "text-[#6d28d9] dark:text-[#a78bfa]";
      break;
    case "Schools":
      preferred = "school";
      color = "text-[#b45309] dark:text-[#fbbf24]";
      break;
    case "Healthcare":
      preferred = "health";
      color = "text-[#0d7a3e] dark:text-[#34d399]";
      break;
    default:
      preferred = "mall";
      color = "text-[#c81e32] dark:text-[#ff7a85]";
      break;
  }

  let glyph: SectionGlyphName = preferred;
  if (used) {
    if (used.has(preferred)) {
      glyph = CONNECTIVITY_FALLBACKS.find((g) => !used.has(g)) ?? preferred;
    }
    used.add(glyph);
  }

  return {
    glyph,
    badgeClass: `${whiteTile} ${color}`,
  };
}

const CUSTOM_FIELD_GLYPHS: readonly SectionGlyphName[] = [
  "tune",
  "label",
  "category",
  "factCheck",
  "verifiedUser",
  "spark",
];

export function getCustomFieldGlyph(idx: number, label = ""): SectionGlyphName {
  const l = label.toLowerCase();
  if (l.includes("water") || l.includes("irrigat") || l.includes("rain")) return "water";
  if (l.includes("vastu") || l.includes("facing") || l.includes("orientation")) return "compass";
  if (l.includes("cam") || l.includes("maint") || l.includes("fee") || l.includes("price")) return "pricing";
  if (l.includes("rera") || l.includes("approval") || l.includes("title")) return "shield";
  if (l.includes("area") || l.includes("size") || l.includes("plot")) return "sqft";
  return CUSTOM_FIELD_GLYPHS[idx % CUSTOM_FIELD_GLYPHS.length];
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
  compact = false,
}: {
  fields: ProjectCustomField[];
  project: RealEstateProject;
  compact?: boolean;
}) {
  if (fields.length === 0) return null;
  const gridCls =
    compact || fields.length === 1
      ? "grid-cols-1"
      : fields.length === 2
        ? "grid-cols-1 sm:grid-cols-2"
        : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";
  return (
    <div className={`pt-3.5 border-t border-[var(--border-subtle)] grid ${gridCls} gap-3`}>
      {fields.map((field, idx) => {
        const value = project.customFieldValues[field.key] || field.defaultValue || "—";
        const glyph = getCustomFieldGlyph(idx, field.label);
        const isWater = glyph === "water";
        return (
          <div
            key={field.id}
            className="p-3.5 rounded-[8px] border border-[var(--border-subtle)] bg-[#f8fafc]/75 dark:bg-white/[0.03] flex items-center gap-3 transition-colors"
          >
            <span
              className={`w-9 h-9 rounded-[8px] grid place-items-center shrink-0 ${
                isWater
                  ? "bg-[#ecfeff] dark:bg-[#06b6d4]/15 text-[#0284c7] dark:text-[#38bdf8]"
                  : "bg-[#fff1f2] dark:bg-[#c81e32]/15 text-[#c81e32] dark:text-[#ff7a85]"
              }`}
            >
              <SectionGlyph name={glyph} size={17} />
            </span>
            <div className="min-w-0 flex-1">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                {field.label}
              </span>
              <strong className="mt-0.5 block text-[13px] font-bold text-[var(--text-primary)] leading-snug">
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
      className="rounded-[8px] overflow-hidden transition-colors"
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
      <div className="px-0.5 pt-2.5 pb-0.5 space-y-1">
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

  useEffect(() => {
    if (!scheduleOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setScheduleOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [scheduleOpen]);

  return (
    <div>
      <div
        className={`bg-white dark:bg-[var(--bg-elevated)] rounded-[8px] border border-[var(--border-subtle)] shadow-[var(--shadow-sm)] ${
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
            onClick={() => setScheduleOpen(true)}
            className="flex-1 h-10 px-4 rounded-full rv-accent-fill text-white text-[12px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition border-0"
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
            <span>{bookedSlot ? "Reschedule Call" : "Schedule a Call"}</span>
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

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {scheduleOpen && (
              <div
                role="dialog"
                aria-modal="true"
                aria-label={`Schedule a call with ${agent.name}`}
                className="fixed inset-0 z-[160] flex items-end sm:items-center justify-center sm:p-4"
              >
                <m.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  onClick={() => setScheduleOpen(false)}
                  className="absolute inset-0 bg-black/50 backdrop-blur-md"
                />

                <m.div
                  initial={{ opacity: 0, y: 16, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.97 }}
                  transition={{ duration: 0.22, ease: RV_EASE }}
                  onClick={(e) => e.stopPropagation()}
                  className={`relative z-10 w-full ${
                    compact
                      ? "max-w-[430px] rounded-t-[8px] rounded-b-none"
                      : "max-w-[450px] sm:rounded-[8px]"
                  } bg-white dark:bg-[var(--bg-elevated)] border border-[var(--border-subtle)] shadow-[0_24px_64px_rgba(15,23,42,0.28)] dark:shadow-[0_28px_72px_rgba(0,0,0,0.65)] max-h-[88dvh] overflow-y-auto p-5 space-y-4`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      {agentCfg.showAvatar && (
                        <img
                          src={agent.avatar}
                          alt={agent.name}
                          className="w-10 h-10 rounded-full object-cover object-top shrink-0"
                        />
                      )}
                      <div className="min-w-0">
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#0d7a3e] dark:text-[#34d399]">
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10b981]" />
                          </span>
                          <span>Live Availability</span>
                        </span>
                        <h3 className="text-[15.5px] font-bold text-[var(--text-primary)] truncate">
                          Schedule with {agent.name}
                        </h3>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setScheduleOpen(false)}
                      aria-label="Close scheduler"
                      className="w-8 h-8 rounded-full bg-[#f1f5f9] dark:bg-white/[0.08] text-[var(--text-secondary)] hover:text-[#c81e32] grid place-items-center cursor-pointer shrink-0 transition border-0"
                    >
                      <Icon name="close" size={14} />
                    </button>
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
                              layoutId={`schedule-mode-dialog-${project.id}`}
                              transition={RV_SPRING}
                              className="absolute inset-0 z-0 rounded-full rv-accent-fill"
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
                      <button
                        type="button"
                        onClick={() => handleNavigateDays(-1)}
                        aria-label="Previous day"
                        className="grid h-7 w-7 place-items-center rounded-full border border-[var(--border-subtle)] bg-white text-[var(--text-secondary)] transition hover:border-[#c81e32]/40 hover:text-[#c81e32] dark:bg-white/[0.04] cursor-pointer"
                      >
                        <Icon name="chevron" size={13} className="rotate-180" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleNavigateDays(1)}
                        aria-label="Next day"
                        className="grid h-7 w-7 place-items-center rounded-full border border-[var(--border-subtle)] bg-white text-[var(--text-secondary)] transition hover:border-[#c81e32]/40 hover:text-[#c81e32] dark:bg-white/[0.04] cursor-pointer"
                      >
                        <Icon name="chevron" size={13} />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {visibleDays.map((day, index) => {
                      const openCount = day.slots.filter((s) => s.available).length;
                      const dayOffset = dayWindowStart + index;
                      const active = selectedDayOffset === dayOffset;
                      return (
                        <button
                          key={day.id}
                          type="button"
                          onClick={() => handleSelectDay(dayOffset)}
                          aria-pressed={active}
                          className={`relative p-2.5 rounded-[8px] text-left cursor-pointer border transition ${
                            active
                              ? "bg-[#fff1f2] dark:bg-[#c81e32]/18 border-[#c81e32] text-[#9f1239] dark:text-[#fda4af]"
                              : "bg-[#f8fafc] dark:bg-white/[0.04] border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--text-primary)]"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <strong className="block text-[12px] font-bold">{day.label}</strong>
                            {active && (
                              <span className="w-1.5 h-1.5 rounded-full bg-[#c81e32]" />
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
                        </button>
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
                        transition={{ duration: 0.16, ease: RV_EASE }}
                        className="grid grid-cols-3 gap-2"
                      >
                        {activeDay.slots.map((slot) => {
                          const selected = selectedSlot === slot.time && slot.available;
                          return (
                            <button
                              key={slot.time}
                              type="button"
                              disabled={!slot.available}
                              onClick={() => {
                                setSelectedSlot(slot.time);
                                setBookedSlot(null);
                              }}
                              className={`h-9 px-2 rounded-[4px] text-[11.5px] font-bold border transition tabular ${
                                !slot.available
                                  ? "bg-[#f8fafc] dark:bg-white/[0.02] border-transparent text-[var(--text-tertiary)]/50 line-through cursor-not-allowed"
                                  : selected
                                    ? "bg-[#c81e32] border-transparent text-white shadow-[0_6px_14px_rgba(200,30,50,0.24)] cursor-pointer"
                                    : "bg-[#f8fafc] dark:bg-white/[0.05] border-[var(--border-subtle)] hover:border-[#c81e32]/50 hover:bg-[#fff1f2] dark:hover:bg-[#c81e32]/15 text-[var(--text-primary)] cursor-pointer"
                              }`}
                            >
                              {slot.time}
                            </button>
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
                        className="p-3 rounded-[8px] bg-[#ecfdf5] dark:bg-[#10b981]/15 border border-[#10b981]/30 text-[#0d7a3e] dark:text-[#34d399] text-[12px] flex items-center justify-between gap-2"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="w-7 h-7 rounded-full bg-[#10b981] text-white grid place-items-center shrink-0">
                            <Icon name="check" size={14} />
                          </span>
                          <div className="min-w-0">
                            <strong className="block font-bold">Slot Confirmed</strong>
                            <span className="block text-[11px] truncate">{bookedSlot}</span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setBookedSlot(null)}
                          className="h-7 px-2.5 rounded-full bg-white dark:bg-white/15 text-[#0d7a3e] dark:text-[#34d399] text-[10.5px] font-bold cursor-pointer shrink-0 border-0"
                        >
                          Change
                        </button>
                      </m.div>
                    ) : (
                      <button
                        type="button"
                        disabled={!selectedSlot}
                        onClick={handleConfirmBooking}
                        className="w-full h-10 px-4 rounded-full rv-accent-fill disabled:opacity-45 text-white text-[12.5px] font-bold cursor-pointer transition border-0 rv-pressable"
                      >
                        Confirm {callMode} · {activeDay.label}, {selectedSlot}
                      </button>
                    )}
                  </AnimatePresence>
                </m.div>
              </div>
            )}
          </AnimatePresence>,
          document.body,
        )}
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
      className="fixed inset-0 z-[170] bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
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
                      className="p-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] flex flex-wrap items-center justify-between gap-2 text-[12.5px]"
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
                      className="p-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] space-y-1"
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
