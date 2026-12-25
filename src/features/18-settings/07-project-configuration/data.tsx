import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m } from "framer-motion";
import {
  Icon,
  Modern3DTabIcon,
  RV_EASE,
  type Tab3DIconId,
} from "../../../components/common";
import { getTab3DIcon } from "../../12-project-detail/sections/data";
import { AVATARS, IMAGES, VIDEOS } from "../../../lib/assets";
import {
  useProjectsCatalog,
  type ProjectConnectivityItem,
  type ProjectDocumentItem,
  type ProjectFloorPlan,
  type ProjectGalleryMedia,
  type ProjectLegalApproval,
  type ProjectPaymentMilestone,
  type ProjectPricingTier,
  type ProjectWalkthroughVideo,
  type RealEstateProject,
} from "../../../lib/project-catalog";
import {
  DEFAULT_TABS_BY_PROPERTY_TYPE,
  setSelectedProjectId,
  type ProjectTabConfig,
} from "../../../lib/project-config-store";

export interface SettingsProjectConfigurationProps {
  onFeedback: (msg: string) => void;
  onPreviewListing?: () => void;
  onPreviewProject?: () => void;
  backHandlerRef?: MutableRefObject<(() => boolean) | null>;
  headerAddRef?: MutableRefObject<(() => void) | null>;
  onBrowseModeChange?: (isBrowse: boolean) => void;
}

export type ProjectConfigViewMode =
  | "browse"
  | "pick-type"
  | "upload-media"
  | "editor";
export type ProjectSortOption =
  | "default"
  | "price-asc"
  | "price-desc"
  | "name-asc"
  | "score-desc";
export type ProjectCardsLayout = "grid" | "list";
export type SpecBucketKey =
  | "flatSpecs"
  | "villaDetails"
  | "landPlotDetails"
  | "commercialDetails";

export interface PropertyTypeBlueprint {
  id: string;
  label: string;
  pluralLabel: string;
  category: "Residential" | "Land" | "Commercial" | "Industrial";
  accent: string;
  icon3d: Tab3DIconId;
  summary: string;
  defaultImage: string;
  defaultApprovalBadge: string;
  specBucket: SpecBucketKey;
  specSectionHint: string;
  defaultSpecs: readonly { label: string; value: string }[];
  defaultAmenities: readonly { category: string; items: readonly string[] }[];
  defaultApprovals: readonly ProjectLegalApproval[];
  tabs: readonly ProjectTabConfig[];
}

function visibleTabsFor(typeId: string): ProjectTabConfig[] {
  return (DEFAULT_TABS_BY_PROPERTY_TYPE[typeId] ?? [])
    .filter((t) => t.visible)
    .sort((a, b) => a.order - b.order);
}

export const PROPERTY_TYPE_BLUEPRINTS: readonly PropertyTypeBlueprint[] = [
  {
    id: "flats",
    label: "Flat",
    pluralLabel: "Flats",
    category: "Residential",
    accent: "#1e3a8a",
    icon3d: "flats",
    summary: "High-rise apartments, sky residences & gated residential towers",
    defaultImage: IMAGES.tower,
    defaultApprovalBadge: "MahaRERA Approved",
    specBucket: "flatSpecs",
    specSectionHint: "Carpet ratio, slab height, elevators, flooring, smart home & parking",
    defaultSpecs: [
      { label: "Carpet Efficiency", value: "74% RERA Net Usable Ratio" },
      { label: "Floor-to-Floor Height", value: "11.6 ft Clear Slab Height" },
      { label: "Elevators", value: "4 High-Speed Passenger + 2 Service" },
      { label: "Flooring", value: "Imported Italian Marble in Living & Dining" },
      { label: "Parking Ratio", value: "2 Covered Automated Bays per Unit" },
      { label: "Vastu Orientation", value: "East / North-East Facing" },
    ],
    defaultAmenities: [
      { category: "Clubhouse & Leisure", items: ["Infinity Pool", "Sky Lounge", "Private Cinema"] },
      { category: "Fitness & Sports", items: ["Gymnasium", "Indoor Badminton", "Yoga Deck"] },
      { category: "Security & Services", items: ["3-Tier Biometric Access", "EV Charging", "Concierge"] },
    ],
    defaultApprovals: [
      {
        authority: "State RERA",
        code: "P51900054821",
        status: "Approved",
        validUntil: "Dec 2029",
        note: "Registered residential tower with escrow account verification.",
      },
      {
        authority: "IOD & Commencement Certificate",
        code: "CC/2025/8841",
        status: "Verified",
        validUntil: "Active",
        note: "Full structural commencement clearance obtained.",
      },
    ],
    tabs: visibleTabsFor("flats"),
  },
  {
    id: "villas",
    label: "Villa",
    pluralLabel: "Villas",
    category: "Residential",
    accent: "#0f766e",
    icon3d: "villas",
    summary: "Private luxury villas, coastal estates & gated villa communities",
    defaultImage: IMAGES.pool,
    defaultApprovalBadge: "RERA & NA Approved",
    specBucket: "villaDetails",
    specSectionHint: "Plot size, built-up elevation, private pool, garden setbacks & finishes",
    defaultSpecs: [
      { label: "Plot Footprint", value: "4,500 - 6,800 sq ft Freehold" },
      { label: "Elevation", value: "G + 2 with Private Sky Terrace" },
      { label: "Private Pool", value: "38 ft Heated Plunge & Deck" },
      { label: "Landscape Setbacks", value: "4-Side Private Tropical Courtyard" },
      { label: "Car Parking", value: "3 Covered Bays with EV Charger" },
    ],
    defaultAmenities: [
      { category: "Club & Wellness", items: ["Estate Clubhouse", "Spa & Sauna", "Lap Pool"] },
      { category: "Outdoors & Community", items: ["Walking Trails", "Tennis Court", "24x7 Gated Security"] },
    ],
    defaultApprovals: [
      {
        authority: "RERA & Town Planning",
        code: "RERA/VL/2025/4109",
        status: "Approved",
        validUntil: "Dec 2028",
        note: "Sanctioned gated villa layout with NA conversion.",
      },
    ],
    tabs: visibleTabsFor("villas"),
  },
  {
    id: "plots",
    label: "Plot",
    pluralLabel: "Plots",
    category: "Land",
    accent: "#047857",
    icon3d: "openPlots",
    summary: "HMDA / DTCP approved plotted developments & residential layouts",
    defaultImage: IMAGES.aerial,
    defaultApprovalBadge: "HMDA & RERA Approved",
    specBucket: "landPlotDetails",
    specSectionHint: "Plot dimensions, road widths, facing, demarcation & underground utilities",
    defaultSpecs: [
      { label: "Plot Sizes", value: "267 - 600 sq yds" },
      { label: "Internal Roads", value: "60 ft Main Spine & 40 ft Blacktop Roads" },
      { label: "Facing Options", value: "East, North & Corner Plots" },
      { label: "Utilities", value: "Underground Power, Optical Fiber & Stormwater Drain" },
      { label: "Title & Conversion", value: "100% Clear Freehold Residential NA" },
    ],
    defaultAmenities: [
      { category: "Infrastructure", items: ["Grand Entrance Arch", "Overhead Water Tank", "Solar Street Lights"] },
      { category: "Community Parks", items: ["Avenue Plantation", "Amphitheatre", "Jogging Track"] },
    ],
    defaultApprovals: [
      {
        authority: "HMDA / DTCP Final Layout",
        code: "LP/004821/HMDA/2025",
        status: "Approved",
        validUntil: "Perpetual",
        note: "Final layout sanction with mortgage release & LRS compliance.",
      },
    ],
    tabs: visibleTabsFor("plots"),
  },
  {
    id: "farm-lands",
    label: "Farm Land",
    pluralLabel: "Farm Lands",
    category: "Land",
    accent: "#15803d",
    icon3d: "farmLands",
    summary: "Managed orchards, weekend estates & clear-title agricultural parcels",
    defaultImage: IMAGES.discover05,
    defaultApprovalBadge: "7/12 Clear Title",
    specBucket: "landPlotDetails",
    specSectionHint: "Acreage, soil grade, irrigation source, plantation count & fencing",
    defaultSpecs: [
      { label: "Parcel Size", value: "0.5 - 2.0 Acres Managed Plots" },
      { label: "Soil & Topography", value: "Red Loamy Fertile Gently Sloping Terrain" },
      { label: "Water & Irrigation", value: "Dedicated Borewell + Drip Irrigation Network" },
      { label: "Plantation", value: "120+ Organic Mango, Coconut & Timber Trees" },
      { label: "Boundary & Access", value: "Solar Perimeter Fencing & 30 ft Approach Road" },
    ],
    defaultAmenities: [
      { category: "Estate Living", items: ["Farmhouse Clubhouse", "Organic Cafe", "Caretaker Desk"] },
      { category: "Nature & Leisure", items: ["Natural Pond", "Stargazing Lawn", "Cycling Trail"] },
    ],
    defaultApprovals: [
      {
        authority: "7/12 Revenue Extract & Title Search",
        code: "REV/712/2025/192",
        status: "Verified",
        validUntil: "Perpetual",
        note: "30-year non-encumbrance & demarcated survey boundaries verified.",
      },
    ],
    tabs: visibleTabsFor("farm-lands"),
  },
  {
    id: "commercial",
    label: "Commercial",
    pluralLabel: "Commercial Properties",
    category: "Commercial",
    accent: "#b45309",
    icon3d: "commercial",
    summary: "Mixed-use business hubs, assured-rental commercial towers & plazas",
    defaultImage: IMAGES.city,
    defaultApprovalBadge: "Commercial RERA & OC",
    specBucket: "commercialDetails",
    specSectionHint: "Floor plates, HVAC, power backup, parking ratio & lease covenants",
    defaultSpecs: [
      { label: "Typical Floor Plate", value: "28,000 sq ft Column-Free" },
      { label: "Clear Ceiling Height", value: "13.5 ft Slab-to-Slab" },
      { label: "Power & HVAC", value: "100% DG Backup & Centralized Chiller Plant" },
      { label: "Parking Ratio", value: "1 Bay per 850 sq ft Leasable Area" },
      { label: "Building Grade", value: "Grade-A IGBC Gold Pre-Certified" },
    ],
    defaultAmenities: [
      { category: "Business Infrastructure", items: ["Executive Lobby", "Conference Suites", "Food Court"] },
    ],
    defaultApprovals: [
      {
        authority: "Commercial RERA & Fire NOC",
        code: "COM/RERA/2025/9042",
        status: "Approved",
        validUntil: "Dec 2028",
        note: "Commercial zoning, fire life safety & structural NOC verified.",
      },
    ],
    tabs: visibleTabsFor("commercial"),
  },
  {
    id: "independent-houses",
    label: "Independent House",
    pluralLabel: "Independent Houses",
    category: "Residential",
    accent: "#be123c",
    icon3d: "independentHouses",
    summary: "Freehold G+2 bungalows, triplex homes & custom residential houses",
    defaultImage: IMAGES.discover03,
    defaultApprovalBadge: "GHMC Building Permit",
    specBucket: "villaDetails",
    specSectionHint: "Plot area, floors, bedrooms, courtyard, borewell & private elevator",
    defaultSpecs: [
      { label: "Land Area", value: "350 sq yds Freehold Corner Plot" },
      { label: "Built-Up Area", value: "4,850 sq ft (G + 2 Triplex)" },
      { label: "Home Elevator", value: "6-Passenger Hydraulic Private Lift" },
      { label: "Water & Backup", value: "Municipal + Borewell + 15 kVA Solar Hybrid" },
      { label: "Parking", value: "3 Covered Stilt Car Bays" },
    ],
    defaultAmenities: [
      { category: "Private Features", items: ["Home Theatre Room", "Terrace Pergola", "Smart CCTV Suite"] },
    ],
    defaultApprovals: [
      {
        authority: "Municipal Building Permit & OC",
        code: "GHMC/BP/2025/6614",
        status: "Approved",
        validUntil: "Perpetual",
        note: "Sanctioned G+2 residential plan with occupancy certificate.",
      },
    ],
    tabs: visibleTabsFor("independent-houses"),
  },
  {
    id: "office-spaces",
    label: "Office Space",
    pluralLabel: "Office Spaces",
    category: "Commercial",
    accent: "#1d4ed8",
    icon3d: "officeSpaces",
    summary: "Grade-A executive office suites, corporate towers & managed workspaces",
    defaultImage: IMAGES.skyline,
    defaultApprovalBadge: "OC & LEED Platinum",
    specBucket: "commercialDetails",
    specSectionHint: "Grade classification, floor plate, high-speed lifts, fiber & DG backup",
    defaultSpecs: [
      { label: "Office Grade", value: "Grade-A+ LEED Platinum Certified" },
      { label: "Suite Sizes", value: "2,200 - 34,000 sq ft Warm Shell / Fitted" },
      { label: "Elevators", value: "12 Destination-Controlled High-Speed Lifts" },
      { label: "Connectivity", value: "Dual-Path 10 Gbps Fiber Redundancy" },
      { label: "Power Backup", value: "100% N+1 DG Backup with UPS Support" },
    ],
    defaultAmenities: [
      { category: "Business Amenities", items: ["Boardroom Lounge", "Townhall Auditorium", "Cafeteria & Terrace"] },
    ],
    defaultApprovals: [
      {
        authority: "Occupancy Certificate & Fire Safety",
        code: "OC/BKC/2025/3301",
        status: "Verified",
        validUntil: "Active",
        note: "Full OC received with MNC lease compliance.",
      },
    ],
    tabs: visibleTabsFor("office-spaces"),
  },
  {
    id: "retail-shops",
    label: "Retail Shop",
    pluralLabel: "Retail Shops",
    category: "Commercial",
    accent: "#7c3aed",
    icon3d: "retailShops",
    summary: "High-street corner showrooms, double-height retail & F&B spaces",
    defaultImage: IMAGES.lounge,
    defaultApprovalBadge: "Commercial OC & Trade NOC",
    specBucket: "commercialDetails",
    specSectionHint: "Frontage width, ceiling height, catchment footfall & F&B provisions",
    defaultSpecs: [
      { label: "Street Frontage", value: "36 ft Main Boulevard Glass Facade" },
      { label: "Clear Height", value: "16 ft Double-Height Showroom Provision" },
      { label: "Daily Footfall", value: "28,000+ High-Income Catchment" },
      { label: "Power & Exhaust", value: "3-Phase Heavy Load + F&B Duct Ready" },
      { label: "Visitor Parking", value: "Surface Valet + 2 Basement Levels" },
    ],
    defaultAmenities: [
      { category: "High-Street Features", items: ["Signage Totem Zone", "24x7 Security", "Loading Bay"] },
    ],
    defaultApprovals: [
      {
        authority: "Commercial OC & Trade Clearance",
        code: "OC/RET/2025/7120",
        status: "Approved",
        validUntil: "Active",
        note: "High-street retail & F&B commercial usage approved.",
      },
    ],
    tabs: visibleTabsFor("retail-shops"),
  },
  {
    id: "warehouses",
    label: "Warehouse",
    pluralLabel: "Warehouses",
    category: "Industrial",
    accent: "#334155",
    icon3d: "warehouses",
    summary: "Grade-A logistics parks, cold-chain bays & highway industrial sheds",
    defaultImage: IMAGES.discover09,
    defaultApprovalBadge: "Industrial & Fire NOC",
    specBucket: "commercialDetails",
    specSectionHint: "Clear eave height, FM2 floor load, dock levelers & truck apron",
    defaultSpecs: [
      { label: "Clear Eave Height", value: "12 Meters Clear Stackable Height" },
      { label: "Floor Load Capacity", value: "6 Tons / sq m Laser-Screeded FM2" },
      { label: "Docking Bays", value: "1 Dock per 10,000 sq ft with Hydraulic Levelers" },
      { label: "Truck Apron", value: "24m Reinforced Concrete Turning Yard" },
      { label: "Fire Protection", value: "NFPA / FM Global K-25 ESFR Sprinklers" },
    ],
    defaultAmenities: [
      { category: "Logistics Park Infra", items: ["Weighbridge", "Driver Rest Bay", "24x7 CCTV Perimeter"] },
    ],
    defaultApprovals: [
      {
        authority: "Industrial Zoning & Fire NOC",
        code: "IND/NOC/2025/5518",
        status: "Approved",
        validUntil: "Dec 2030",
        note: "CLU industrial conversion, fire safety & pollution consent cleared.",
      },
    ],
    tabs: visibleTabsFor("warehouses"),
  },
];

export const PROJECT_STATUS_OPTIONS = [
  "New Launch",
  "Under Construction",
  "Ready to Move",
  "Pre-Launch",
  "Nearing Possession",
  "Leased · Yield Ready",
] as const;

export const MEDIA_IMAGE_PRESETS: readonly { label: string; src: string }[] = [
  { label: "Seafront Tower", src: IMAGES.tower },
  { label: "Luxury Pool Villa", src: IMAGES.pool },
  { label: "Aerial Plotted Layout", src: IMAGES.aerial },
  { label: "City Business Hub", src: IMAGES.city },
  { label: "Skyline Corporate", src: IMAGES.skyline },
  { label: "Modern Interiors", src: IMAGES.interior },
  { label: "Retail Lounge", src: IMAGES.lounge },
  { label: "Green Estate", src: IMAGES.discover05 },
  { label: "Industrial Logistics", src: IMAGES.discover09 },
];

export function getBlueprintByType(typeId: string): PropertyTypeBlueprint {
  return (
    PROPERTY_TYPE_BLUEPRINTS.find((b) => b.id === typeId) ??
    PROPERTY_TYPE_BLUEPRINTS[0]
  );
}

export function createDraftProjectForType(typeId: string): RealEstateProject {
  const bp = getBlueprintByType(typeId);
  const uid = Date.now().toString(36);
  const specRows = bp.defaultSpecs.map((item) => ({ ...item }));

  return {
    id: `proj-${typeId}-${uid}`,
    slug: `${typeId}-project-${uid}`,
    propertyType: bp.id,
    propertyTypeLabel: bp.label,
    title: "",
    tagline: bp.summary,
    builderName: "",
    location: "",
    city: "",
    price: "",
    pricePerSqFt: "",
    area: "",
    status: "New Launch",
    possession: "Dec 2028",
    primaryApprovalBadge: bp.defaultApprovalBadge,
    reraNumber: "",
    thumbnail: "",
    videoSrc: "",
    primaryMediaType: "video",
    videoCount: 0,
    videoDuration: "02:40",
    highlights: ["Clear title & verified documentation", "Direct arterial road connectivity"],
    agent: {
      name: "Mira Shah",
      role: "Senior Property Advisor",
      agency: "Realty Vids Advisory Desk",
      reraId: "A51900028910",
      avatar: AVATARS.miraShah,
      phone: "+91 98204 51200",
      responseTime: "Replies in 5 mins",
      rating: "4.9",
      dealsClosed: "112",
      verified: true,
    },
    overview: {
      summary: "",
      totalUnits: "",
      landParcel: "",
      density: "",
      ownership: "Freehold",
    },
    pricingTiers:
      typeId === "flats"
        ? [
            {
              unitType: "3 BHK Residence",
              carpetArea: "1,650 sq ft",
              superArea: "2,280 sq ft",
              priceRange: "₹4.20 - 4.65 Cr",
              pricePerSqFt: "₹25,450 / sq ft",
              availability: "Available",
            },
          ]
        : [],
    paymentPlan:
      typeId === "flats"
        ? [
            { stage: "Booking Amount", percentage: "10%", note: "Allotment & RERA Agreement" },
            { stage: "Plinth & Superstructure", percentage: "45%", note: "Slab-linked milestones" },
            { stage: "Fit-outs & Finishing", percentage: "35%", note: "Facade & MEP works" },
            { stage: "Possession & OC", percentage: "10%", note: "On Occupancy Certificate" },
          ]
        : [],
    locationInfo: {
      address: "",
      microMarket: "",
      pincode: "",
      coordinates: "",
      corridorTag: "",
      mapImage: IMAGES.aerial,
    },
    landPlotDetails: bp.specBucket === "landPlotDetails" ? specRows : [],
    flatSpecs: bp.specBucket === "flatSpecs" ? specRows : [],
    villaDetails: bp.specBucket === "villaDetails" ? specRows : [],
    commercialDetails: bp.specBucket === "commercialDetails" ? specRows : [],
    amenities: bp.defaultAmenities.map((g) => ({
      category: g.category,
      items: [...g.items],
    })),
    builderProfile: {
      name: "",
      founded: "2010",
      deliveredArea: "8.5M sq ft",
      completedProjects: "24 Projects",
      onTimeRecord: "96% On-Time",
      bio: "",
    },
    architectProfile: {
      name: "",
      studio: "",
      headquarters: "Mumbai & Singapore",
      signatureStyle: "Contemporary Climate-Responsive Architecture",
      bio: "",
    },
    legalApprovals: bp.defaultApprovals.map((a) => ({ ...a })),
    floorPlans: [
      {
        id: `fp-${uid}-1`,
        label: typeId === "plots" || typeId === "farm-lands" ? "Standard Master Layout" : "Signature Plan A",
        configuration: bp.label,
        carpetArea: "",
        builtUpArea: "",
        facing: "East Facing",
        price: "",
        image: "",
        dimensions: [],
      },
    ],
    gallery: [],
    videos: [],
    documents: [
      {
        id: `doc-${uid}-1`,
        title: `${bp.label} Official Brochure`,
        category: "Brochure",
        format: "PDF",
        size: "6.4 MB",
        updatedAt: "Updated Today",
        verified: true,
      },
    ],
    connectivity: [
      {
        name: "Expressway / Metro Access",
        category: "Transit",
        distance: "2.4 km",
        duration: "6 mins",
      },
    ],
    investmentInsights: {
      score: 88,
      estIrr: "13.5% p.a.",
      rentalYield: "4.2%",
      compGap: "7% Below Micro-Market Peak",
      benchmarkRate: "",
      verdict: "Strong long-term appreciation backed by verified approvals and corridor growth.",
      appreciationTrend: [
        { year: "2023", rate: 11200 },
        { year: "2024", rate: 12600 },
        { year: "2025", rate: 14100 },
        { year: "2026", rate: 15800 },
      ],
    },
    emiDefaults: {
      propertyPriceLakhs: 250,
      downPaymentPct: 20,
      interestRate: 8.6,
      tenureYears: 20,
    },
    customFieldValues: {},
  };
}

export function cloneProjectAsDraft(project: RealEstateProject): RealEstateProject {
  return JSON.parse(JSON.stringify(project)) as RealEstateProject;
}

export function parsePriceToLakhs(priceStr: string): number {
  if (!priceStr) return 0;
  const cleaned = priceStr.replace(/,/g, "");
  const match = cleaned.match(/(\d+(?:\.\d+)?)\s*(cr|crore|l|lac|lakh|lakhs|k)?/i);
  if (!match) return 0;
  const value = Number.parseFloat(match[1]);
  if (Number.isNaN(value)) return 0;
  const unit = (match[2] ?? "").toLowerCase();
  if (unit.startsWith("cr")) return value * 100;
  if (unit === "k") return value / 100;
  return value;
}

export function getSpecsForDraft(draft: RealEstateProject): { label: string; value: string }[] {
  const bp = getBlueprintByType(draft.propertyType);
  const bucket = draft[bp.specBucket];
  return bucket.map((item) => ({ ...item }));
}

export function setSpecsOnDraft(
  draft: RealEstateProject,
  rows: { label: string; value: string }[],
): RealEstateProject {
  const bp = getBlueprintByType(draft.propertyType);
  return {
    ...draft,
    [bp.specBucket]: rows,
  };
}

export function getTabCompletion(draft: RealEstateProject, tabId: string): boolean {
  switch (tabId) {
    case "overview":
      return Boolean(draft.title.trim() && draft.price.trim() && draft.area.trim());
    case "pricing":
      return draft.pricingTiers.length > 0;
    case "specs":
      return getSpecsForDraft(draft).some((s) => s.label.trim() && s.value.trim());
    case "amenities":
      return draft.amenities.some((g) => g.items.length > 0);
    case "media":
      return draft.floorPlans.length > 0 || draft.gallery.length > 0 || draft.videos.length > 0;
    case "approvals":
      return draft.legalApprovals.length > 0 || draft.documents.length > 0;
    case "location":
      return Boolean(
        draft.location.trim() || draft.city.trim() || draft.locationInfo.address.trim(),
      );
    default:
      return false;
  }
}

export function useProjectConfigurationStudio(
  onFeedback: (msg: string) => void,
  onPreviewProject?: () => void,
) {
  const { projects, saveProject, removeProject } = useProjectsCatalog();

  const [mode, setMode] = useState<ProjectConfigViewMode>("browse");
  const [pendingTypeId, setPendingTypeId] = useState<string | null>(null);
  const [editingIsNew, setEditingIsNew] = useState(true);
  const [draft, setDraft] = useState<RealEstateProject | null>(null);
  const [activeTabId, setActiveTabId] = useState<string>("overview");
  const [sectionLoading, setSectionLoading] = useState(false);
  const loadingTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (loadingTimerRef.current !== null) {
        window.clearTimeout(loadingTimerRef.current);
      }
    };
  }, []);

  const triggerSectionTransition = (action: () => void) => {
    if (loadingTimerRef.current !== null) {
      window.clearTimeout(loadingTimerRef.current);
    }
    action();
    setSectionLoading(true);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    loadingTimerRef.current = window.setTimeout(() => {
      setSectionLoading(false);
      loadingTimerRef.current = null;
    }, 260);
  };

  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [sortBy, setSortBy] = useState<ProjectSortOption>("default");
  const [cardsLayout, setCardsLayout] = useState<ProjectCardsLayout>("grid");

  const [newHighlight, setNewHighlight] = useState("");
  const [amenityInputs, setAmenityInputs] = useState<Record<number, string>>({});
  const [newAmenityCategory, setNewAmenityCategory] = useState("");

  const activeBlueprint = useMemo(
    () => (draft ? getBlueprintByType(draft.propertyType) : null),
    [draft],
  );

  const activeTabs = useMemo(
    () => (activeBlueprint ? activeBlueprint.tabs : []),
    [activeBlueprint],
  );

  const activeTabIndex = useMemo(() => {
    const idx = activeTabs.findIndex((t) => t.id === activeTabId);
    return idx >= 0 ? idx : 0;
  }, [activeTabs, activeTabId]);

  const startAddFlow = () => {
    setDraft(null);
    setPendingTypeId(null);
    setEditingIsNew(true);
    setMode("pick-type");
  };

  const confirmSelectedPropertyType = () => {
    if (!pendingTypeId) return;
    if (editingIsNew && draft && draft.propertyType === pendingTypeId) {
      triggerSectionTransition(() => {
        setMode("upload-media");
      });
      return;
    }
    selectPropertyTypeForNew(pendingTypeId);
  };

  const selectPropertyTypeForNew = (typeId: string) => {
    triggerSectionTransition(() => {
      const fresh = createDraftProjectForType(typeId);
      const bp = getBlueprintByType(typeId);
      setDraft(fresh);
      setPendingTypeId(typeId);
      setEditingIsNew(true);
      setActiveTabId(bp.tabs[0]?.id ?? "overview");
      setNewHighlight("");
      setAmenityInputs({});
      setMode("upload-media");
    });
  };

  const goToUploadMediaPhase = () => {
    if (!draft) return;
    triggerSectionTransition(() => {
      setMode("upload-media");
    });
  };

  const goToInfoStepperPhase = () => {
    if (!draft) return;
    triggerSectionTransition(() => {
      const bp = getBlueprintByType(draft.propertyType);
      if (!bp.tabs.some((t) => t.id === activeTabId)) {
        setActiveTabId(bp.tabs[0]?.id ?? "overview");
      }
      setMode("editor");
    });
  };

  const startEditProject = (project: RealEstateProject) => {
    triggerSectionTransition(() => {
      const cloned = cloneProjectAsDraft(project);
      const bp = getBlueprintByType(project.propertyType);
      setDraft(cloned);
      setEditingIsNew(false);
      setActiveTabId(bp.tabs[0]?.id ?? "overview");
      setNewHighlight("");
      setAmenityInputs({});
      setMode("editor");
    });
  };

  const cancelFlow = () => {
    if (loadingTimerRef.current !== null) {
      window.clearTimeout(loadingTimerRef.current);
      loadingTimerRef.current = null;
    }
    setSectionLoading(false);
    setMode("browse");
    setPendingTypeId(null);
    setDraft(null);
  };

  const updateDraft = (updater: (prev: RealEstateProject) => RealEstateProject) => {
    setDraft((prev) => (prev ? updater(prev) : prev));
  };

  const selectEditorTab = (tabId: string) => {
    if (tabId === activeTabId) return;
    triggerSectionTransition(() => {
      setActiveTabId(tabId);
    });
  };

  const goPrevTab = () => {
    if (activeTabIndex > 0) {
      triggerSectionTransition(() => {
        setActiveTabId(activeTabs[activeTabIndex - 1].id);
      });
    } else if (editingIsNew) {
      triggerSectionTransition(() => {
        setMode("upload-media");
      });
    }
  };

  const goNextTab = () => {
    if (activeTabIndex < activeTabs.length - 1) {
      triggerSectionTransition(() => {
        setActiveTabId(activeTabs[activeTabIndex + 1].id);
      });
    }
  };

  const saveDraftProject = () => {
    if (!draft) return;
    const title = draft.title.trim();
    if (!title) {
      setActiveTabId("overview");
      onFeedback("Please enter a project title before saving.");
      return;
    }

    const bp = getBlueprintByType(draft.propertyType);
    const cleanSlug =
      draft.slug && !editingIsNew
        ? draft.slug
        : `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}-${Date.now().toString(36).slice(-4)}`;

    const finalized: RealEstateProject = {
      ...draft,
      title,
      slug: cleanSlug,
      propertyTypeLabel: bp.label,
      builderName: draft.builderName.trim() || "Realty Vids Partner Developer",
      location: draft.location.trim() || draft.locationInfo.microMarket.trim() || "Prime Corridor",
      city: draft.city.trim() || "Mumbai",
      price: draft.price.trim() || "Price on Request",
      area: draft.area.trim() || "Custom Sizes",
      thumbnail: draft.thumbnail || bp.defaultImage,
      videoSrc: draft.videoSrc || VIDEOS.feedBanner,
      videoCount: Math.max(1, draft.videos.length + (draft.videoSrc ? 1 : 0)),
      builderProfile: {
        ...draft.builderProfile,
        name: draft.builderProfile.name.trim() || draft.builderName.trim() || title,
      },
    };

    saveProject(finalized);
    setMode("browse");
    setDraft(null);
    onFeedback(
      editingIsNew
        ? `Added "${finalized.title}" (${bp.label})`
        : `Updated "${finalized.title}"`,
    );
  };

  const duplicateProject = (project: RealEstateProject) => {
    const uid = Date.now().toString(36);
    const cloned: RealEstateProject = {
      ...cloneProjectAsDraft(project),
      id: `proj-${project.propertyType}-${uid}`,
      slug: `${project.slug}-copy-${uid.slice(-4)}`,
      title: `${project.title} (Copy)`,
    };
    saveProject(cloned);
    onFeedback(`Duplicated "${project.title}"`);
  };

  const deleteProject = (project: RealEstateProject) => {
    removeProject(project.id);
    onFeedback(`Removed "${project.title}"`);
  };

  const openLiveProject = (project: RealEstateProject) => {
    setSelectedProjectId(project.id);
    onPreviewProject?.();
  };

  const typeCounts = useMemo(() => {
    const counts: Record<string, number> = { all: projects.length };
    for (const bp of PROPERTY_TYPE_BLUEPRINTS) {
      counts[bp.id] = 0;
    }
    for (const p of projects) {
      counts[p.propertyType] = (counts[p.propertyType] ?? 0) + 1;
    }
    return counts;
  }, [projects]);

  const statusOptions = useMemo(() => {
    const set = new Set<string>(projects.map((p) => p.status).filter(Boolean));
    return ["all", ...Array.from(set)];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = projects.filter((p) => {
      if (filterType !== "all" && p.propertyType !== filterType) return false;
      if (filterStatus !== "all" && p.status !== filterStatus) return false;
      if (q) {
        const hay = [
          p.title,
          p.builderName,
          p.location,
          p.city,
          p.propertyTypeLabel,
          p.reraNumber,
          p.primaryApprovalBadge,
          p.status,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === "price-asc") {
      return [...list].sort(
        (a, b) => parsePriceToLakhs(a.price) - parsePriceToLakhs(b.price),
      );
    }
    if (sortBy === "price-desc") {
      return [...list].sort(
        (a, b) => parsePriceToLakhs(b.price) - parsePriceToLakhs(a.price),
      );
    }
    if (sortBy === "name-asc") {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    if (sortBy === "score-desc") {
      return [...list].sort(
        (a, b) => b.investmentInsights.score - a.investmentInsights.score,
      );
    }
    return list;
  }, [projects, searchQuery, filterType, filterStatus, sortBy]);

  const addHighlightItem = () => {
    const val = newHighlight.trim();
    if (!val) return;
    updateDraft((prev) => ({
      ...prev,
      highlights: [...prev.highlights, val],
    }));
    setNewHighlight("");
  };

  const removeHighlightItem = (index: number) => {
    updateDraft((prev) => ({
      ...prev,
      highlights: prev.highlights.filter((_, i) => i !== index),
    }));
  };

  const addSpecRow = () => {
    updateDraft((prev) => {
      const current = getSpecsForDraft(prev);
      return setSpecsOnDraft(prev, [...current, { label: "", value: "" }]);
    });
  };

  const updateSpecRow = (index: number, field: "label" | "value", value: string) => {
    updateDraft((prev) => {
      const current = getSpecsForDraft(prev);
      const next = current.map((row, i) =>
        i === index ? { ...row, [field]: value } : row,
      );
      return setSpecsOnDraft(prev, next);
    });
  };

  const removeSpecRow = (index: number) => {
    updateDraft((prev) => {
      const current = getSpecsForDraft(prev);
      return setSpecsOnDraft(
        prev,
        current.filter((_, i) => i !== index),
      );
    });
  };

  const addPricingTier = () => {
    const nextRow: ProjectPricingTier = {
      unitType: "",
      carpetArea: "",
      superArea: "",
      priceRange: "",
      pricePerSqFt: "",
      availability: "Available",
    };
    updateDraft((prev) => ({
      ...prev,
      pricingTiers: [...prev.pricingTiers, nextRow],
    }));
  };

  const updatePricingTier = (
    index: number,
    field: keyof ProjectPricingTier,
    value: string,
  ) => {
    updateDraft((prev) => ({
      ...prev,
      pricingTiers: prev.pricingTiers.map((row, i) =>
        i === index ? { ...row, [field]: value } : row,
      ),
    }));
  };

  const removePricingTier = (index: number) => {
    updateDraft((prev) => ({
      ...prev,
      pricingTiers: prev.pricingTiers.filter((_, i) => i !== index),
    }));
  };

  const addPaymentMilestone = () => {
    const nextRow: ProjectPaymentMilestone = {
      stage: "",
      percentage: "",
      note: "",
    };
    updateDraft((prev) => ({
      ...prev,
      paymentPlan: [...prev.paymentPlan, nextRow],
    }));
  };

  const updatePaymentMilestone = (
    index: number,
    field: keyof ProjectPaymentMilestone,
    value: string,
  ) => {
    updateDraft((prev) => ({
      ...prev,
      paymentPlan: prev.paymentPlan.map((row, i) =>
        i === index ? { ...row, [field]: value } : row,
      ),
    }));
  };

  const removePaymentMilestone = (index: number) => {
    updateDraft((prev) => ({
      ...prev,
      paymentPlan: prev.paymentPlan.filter((_, i) => i !== index),
    }));
  };

  const addAmenityCategory = () => {
    const cat = newAmenityCategory.trim();
    if (!cat) return;
    updateDraft((prev) => ({
      ...prev,
      amenities: [...prev.amenities, { category: cat, items: [] }],
    }));
    setNewAmenityCategory("");
  };

  const removeAmenityCategory = (catIdx: number) => {
    updateDraft((prev) => ({
      ...prev,
      amenities: prev.amenities.filter((_, i) => i !== catIdx),
    }));
  };

  const addAmenityChip = (catIdx: number) => {
    const val = (amenityInputs[catIdx] ?? "").trim();
    if (!val) return;
    updateDraft((prev) => ({
      ...prev,
      amenities: prev.amenities.map((group, i) =>
        i === catIdx ? { ...group, items: [...group.items, val] } : group,
      ),
    }));
    setAmenityInputs((prev) => ({ ...prev, [catIdx]: "" }));
  };

  const removeAmenityChip = (catIdx: number, itemIdx: number) => {
    updateDraft((prev) => ({
      ...prev,
      amenities: prev.amenities.map((group, i) =>
        i === catIdx
          ? { ...group, items: group.items.filter((_, idx) => idx !== itemIdx) }
          : group,
      ),
    }));
  };

  const addFloorPlan = () => {
    const nextPlan: ProjectFloorPlan = {
      id: `fp-${Date.now().toString(36)}`,
      label: "",
      configuration: activeBlueprint?.label ?? "Unit",
      carpetArea: "",
      builtUpArea: "",
      facing: "East Facing",
      price: "",
      image: "",
      dimensions: [],
    };
    updateDraft((prev) => ({
      ...prev,
      floorPlans: [...prev.floorPlans, nextPlan],
    }));
  };

  const updateFloorPlan = (
    index: number,
    field: keyof Omit<ProjectFloorPlan, "dimensions">,
    value: string,
  ) => {
    updateDraft((prev) => ({
      ...prev,
      floorPlans: prev.floorPlans.map((plan, i) =>
        i === index ? { ...plan, [field]: value } : plan,
      ),
    }));
  };

  const removeFloorPlan = (index: number) => {
    updateDraft((prev) => ({
      ...prev,
      floorPlans: prev.floorPlans.filter((_, i) => i !== index),
    }));
  };

  const addGalleryItem = () => {
    const nextMedia: ProjectGalleryMedia = {
      id: `gal-${Date.now().toString(36)}`,
      image: activeBlueprint?.defaultImage ?? IMAGES.tower,
      title: "",
      category: "Exteriors",
      caption: "",
    };
    updateDraft((prev) => ({
      ...prev,
      gallery: [...prev.gallery, nextMedia],
    }));
  };

  const updateGalleryItem = (
    index: number,
    field: keyof ProjectGalleryMedia,
    value: string,
  ) => {
    updateDraft((prev) => ({
      ...prev,
      gallery: prev.gallery.map((item, i) =>
        i === index ? { ...item, [field]: value } : item,
      ),
    }));
  };

  const removeGalleryItem = (index: number) => {
    updateDraft((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((_, i) => i !== index),
    }));
  };

  const addVideoItem = () => {
    const nextVideo: ProjectWalkthroughVideo = {
      id: `vid-${Date.now().toString(36)}`,
      image: activeBlueprint?.defaultImage ?? IMAGES.tower,
      videoSrc: VIDEOS.feedBanner,
      title: "",
      category: "Walkthrough",
      duration: "02:30",
      summary: "",
    };
    updateDraft((prev) => ({
      ...prev,
      videos: [...prev.videos, nextVideo],
    }));
  };

  const updateVideoItem = (
    index: number,
    field: keyof ProjectWalkthroughVideo,
    value: string,
  ) => {
    updateDraft((prev) => ({
      ...prev,
      videos: prev.videos.map((v, i) =>
        i === index ? { ...v, [field]: value } : v,
      ),
    }));
  };

  const removeVideoItem = (index: number) => {
    updateDraft((prev) => ({
      ...prev,
      videos: prev.videos.filter((_, i) => i !== index),
    }));
  };

  const addApprovalItem = () => {
    const nextItem: ProjectLegalApproval = {
      authority: "",
      code: "",
      status: "Approved",
      validUntil: "Active",
      note: "",
    };
    updateDraft((prev) => ({
      ...prev,
      legalApprovals: [...prev.legalApprovals, nextItem],
    }));
  };

  const updateApprovalItem = (
    index: number,
    field: keyof ProjectLegalApproval,
    value: string,
  ) => {
    updateDraft((prev) => ({
      ...prev,
      legalApprovals: prev.legalApprovals.map((a, i) =>
        i === index ? { ...a, [field]: value } : a,
      ),
    }));
  };

  const removeApprovalItem = (index: number) => {
    updateDraft((prev) => ({
      ...prev,
      legalApprovals: prev.legalApprovals.filter((_, i) => i !== index),
    }));
  };

  const addDocumentItem = () => {
    const nextDoc: ProjectDocumentItem = {
      id: `doc-${Date.now().toString(36)}`,
      title: "",
      category: "Brochure",
      format: "PDF",
      size: "4.2 MB",
      updatedAt: "Updated Today",
      verified: true,
    };
    updateDraft((prev) => ({
      ...prev,
      documents: [...prev.documents, nextDoc],
    }));
  };

  const updateDocumentItem = (
    index: number,
    field: keyof ProjectDocumentItem,
    value: string | boolean,
  ) => {
    updateDraft((prev) => ({
      ...prev,
      documents: prev.documents.map((d, i) =>
        i === index ? { ...d, [field]: value } : d,
      ),
    }));
  };

  const removeDocumentItem = (index: number) => {
    updateDraft((prev) => ({
      ...prev,
      documents: prev.documents.filter((_, i) => i !== index),
    }));
  };

  const addConnectivityItem = () => {
    const nextLandmark: ProjectConnectivityItem = {
      name: "",
      category: "Transit",
      distance: "",
      duration: "",
    };
    updateDraft((prev) => ({
      ...prev,
      connectivity: [...prev.connectivity, nextLandmark],
    }));
  };

  const updateConnectivityItem = (
    index: number,
    field: keyof ProjectConnectivityItem,
    value: string,
  ) => {
    updateDraft((prev) => ({
      ...prev,
      connectivity: prev.connectivity.map((c, i) =>
        i === index ? { ...c, [field]: value } : c,
      ),
    }));
  };

  const removeConnectivityItem = (index: number) => {
    updateDraft((prev) => ({
      ...prev,
      connectivity: prev.connectivity.filter((_, i) => i !== index),
    }));
  };

  const handleImageFileUpload = (
    file: File | undefined,
    onLoaded: (dataUrl: string) => void,
  ) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onLoaded(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const formatVideoDuration = (seconds: number): string => {
    if (!Number.isFinite(seconds) || seconds <= 0) return "00:30";
    const total = Math.max(1, Math.round(seconds));
    const mins = Math.floor(total / 60);
    const secs = total % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const handleMediaFileUpload = (
    file: File | undefined,
    onLoaded: (payload: {
      url: string;
      mediaType: "image" | "video";
      duration?: string;
      fileName: string;
    }) => void,
  ) => {
    if (!file) return;
    if (file.type.startsWith("video/")) {
      const objectUrl = URL.createObjectURL(file);
      const probe = document.createElement("video");
      probe.preload = "metadata";
      probe.onloadedmetadata = () => {
        onLoaded({
          url: objectUrl,
          mediaType: "video",
          duration: formatVideoDuration(probe.duration),
          fileName: file.name,
        });
      };
      probe.onerror = () => {
        onLoaded({
          url: objectUrl,
          mediaType: "video",
          duration: "00:30",
          fileName: file.name,
        });
      };
      probe.src = objectUrl;
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onLoaded({
          url: reader.result,
          mediaType: "image",
          fileName: file.name,
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleMultipleMediaFilesUpload = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    Array.from(files).forEach((file) => {
      const baseTitle = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim();
      handleMediaFileUpload(file, ({ url, mediaType, duration }) => {
        const uid = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
        if (mediaType === "video") {
          const item: ProjectWalkthroughVideo = {
            id: `vid-${uid}`,
            image: activeBlueprint?.defaultImage ?? IMAGES.tower,
            videoSrc: url,
            title: baseTitle || "Project Video",
            category: "Walkthrough",
            duration: duration ?? "00:30",
            summary: "",
          };
          updateDraft((prev) => ({
            ...prev,
            videos: [...prev.videos, item],
          }));
        } else {
          const item: ProjectGalleryMedia = {
            id: `gal-${uid}`,
            image: url,
            mediaType: "image",
            title: baseTitle || "Project Photo",
            category: "Exteriors",
            caption: "",
          };
          updateDraft((prev) => ({
            ...prev,
            gallery: [...prev.gallery, item],
          }));
        }
      });
    });
  };

  return {
    projects,
    filteredProjects,
    typeCounts,
    statusOptions,
    mode,
    setMode,
    editingIsNew,
    draft,
    activeBlueprint,
    activeTabs,
    activeTabId,
    setActiveTabId,
    selectEditorTab,
    sectionLoading,
    activeTabIndex,
    goPrevTab,
    goNextTab,
    goToUploadMediaPhase,
    goToInfoStepperPhase,
    startAddFlow,
    pendingTypeId,
    setPendingTypeId,
    confirmSelectedPropertyType,
    selectPropertyTypeForNew,
    startEditProject,
    cancelFlow,
    updateDraft,
    saveDraftProject,
    duplicateProject,
    deleteProject,
    openLiveProject,
    searchQuery,
    setSearchQuery,
    filterType,
    setFilterType,
    filterStatus,
    setFilterStatus,
    sortBy,
    setSortBy,
    cardsLayout,
    setCardsLayout,
    newHighlight,
    setNewHighlight,
    addHighlightItem,
    removeHighlightItem,
    addSpecRow,
    updateSpecRow,
    removeSpecRow,
    addPricingTier,
    updatePricingTier,
    removePricingTier,
    addPaymentMilestone,
    updatePaymentMilestone,
    removePaymentMilestone,
    amenityInputs,
    setAmenityInputs,
    newAmenityCategory,
    setNewAmenityCategory,
    addAmenityCategory,
    removeAmenityCategory,
    addAmenityChip,
    removeAmenityChip,
    addFloorPlan,
    updateFloorPlan,
    removeFloorPlan,
    addGalleryItem,
    updateGalleryItem,
    removeGalleryItem,
    addVideoItem,
    updateVideoItem,
    removeVideoItem,
    addApprovalItem,
    updateApprovalItem,
    removeApprovalItem,
    addDocumentItem,
    updateDocumentItem,
    removeDocumentItem,
    addConnectivityItem,
    updateConnectivityItem,
    removeConnectivityItem,
    handleImageFileUpload,
    handleMediaFileUpload,
    handleMultipleMediaFilesUpload,
  };
}

export type ProjectConfigStudioController = ReturnType<
  typeof useProjectConfigurationStudio
>;

const DROPDOWN_TYPE_LABELS: Record<string, string> = {
  flats: "Flats",
  villas: "Villas",
  plots: "Plots",
  "farm-lands": "Farm Lands",
  commercial: "Commercial",
  "independent-houses": "Houses",
  "office-spaces": "Offices",
  "retail-shops": "Retail",
  warehouses: "Warehouses",
};

interface FloatingMenuStyle {
  top?: number;
  bottom?: number;
  left: number;
  width: number;
  placement: "top" | "bottom";
}

export function useFloatingDropdown(
  open: boolean,
  setOpen: (next: boolean) => void,
  triggerRef: { current: HTMLElement | null },
  menuRef: { current: HTMLDivElement | null },
  align: "left" | "right" | "stretch" = "stretch",
  fixedWidth?: number,
) {
  const [menuStyle, setMenuStyle] = useState<FloatingMenuStyle | null>(null);

  useEffect(() => {
    if (!open) {
      setMenuStyle(null);
      return;
    }

    const updatePosition = () => {
      const trigger = triggerRef.current;
      if (!trigger || typeof window === "undefined") return;
      const rect = trigger.getBoundingClientRect();
      const width = align === "stretch" ? rect.width : (fixedWidth ?? rect.width);
      const clampedLeft =
        align === "right"
          ? Math.max(8, Math.min(rect.right - width, window.innerWidth - width - 8))
          : Math.max(8, Math.min(rect.left, window.innerWidth - width - 8));

      const spaceBelow = window.innerHeight - rect.bottom - 12;
      const spaceAbove = rect.top - 12;
      const openUpward = spaceBelow < 220 && spaceAbove > spaceBelow;

      setMenuStyle(
        openUpward
          ? {
              bottom: Math.max(8, window.innerHeight - rect.top + 6),
              left: clampedLeft,
              width,
              placement: "top",
            }
          : {
              top: rect.bottom + 6,
              left: clampedLeft,
              width,
              placement: "bottom",
            },
      );
    };

    updatePosition();

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        !triggerRef.current?.contains(target) &&
        !menuRef.current?.contains(target)
      ) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [align, fixedWidth, menuRef, open, setOpen, triggerRef]);

  return menuStyle;
}

export function PropertyTypeDropdown({
  value,
  onChange,
  compact = false,
}: {
  value: string;
  onChange: (next: string) => void;
  compact?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const menuWidth = compact ? 205 : 230;
  const menuStyle = useFloatingDropdown(open, setOpen, buttonRef, menuRef, "right", menuWidth);

  const options: {
    id: string;
    label: string;
    icon3d: Tab3DIconId;
    category?: string;
  }[] = [
    { id: "all", label: "All Types", icon3d: "primaryMarket" },
    ...PROPERTY_TYPE_BLUEPRINTS.map((bp) => ({
      id: bp.id,
      label: DROPDOWN_TYPE_LABELS[bp.id] ?? bp.pluralLabel,
      icon3d: bp.icon3d,
      category: bp.category,
    })),
  ];

  const selected = options.find((opt) => opt.id === value) ?? options[0];

  const menuContent = (
    <AnimatePresence>
      {open && menuStyle && (
        <m.div
          ref={menuRef}
          role="listbox"
          aria-label="Property types"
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
                    {opt.category && (
                      <span className="block text-[10px] font-medium text-[var(--text-tertiary)] mt-0.5 truncate">
                        {opt.category}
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
    <div className={`relative shrink-0 ${open ? "z-[240]" : ""}`}>
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Filter by property type"
        onClick={() => setOpen((prev) => !prev)}
        className={`${
          compact ? "h-9 px-2.5 text-[11.5px] min-w-[126px]" : "h-9.5 px-3 text-[12.5px] min-w-[164px]"
        } rounded-[4px] bg-white dark:bg-[#141724] border inline-flex items-center justify-between gap-2 cursor-pointer transition rv-pressable ${
          open
            ? "border-[#c81e32] shadow-[0_0_0_3px_rgba(200,30,50,0.12)]"
            : value !== "all"
              ? "border-[#c81e32]/60 text-[var(--text-primary)]"
              : "border-[var(--border-strong)] hover:border-[#c81e32]/70 text-[var(--text-primary)]"
        }`}
      >
        <span className="inline-flex items-center gap-2 min-w-0">
          <span className="w-5.5 h-5.5 rounded-[4px] bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] inline-flex items-center justify-center shrink-0">
            <Modern3DTabIcon name={selected.icon3d} active size={14} />
          </span>
          <span className="font-bold truncate">{selected.label}</span>
        </span>
        <span
          className={`inline-flex items-center shrink-0 transition-transform duration-200 ${
            open ? "rotate-180 text-[#c81e32]" : "text-[var(--text-tertiary)]"
          }`}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </span>
      </button>

      {typeof document !== "undefined" ? createPortal(menuContent, document.body) : menuContent}
    </div>
  );
}

export function ModernSelectDropdown({
  value,
  options,
  onChange,
  compact = false,
  outlined = false,
  ariaLabel,
  className = "",
}: {
  value: string;
  options: readonly string[];
  onChange: (next: string) => void;
  compact?: boolean;
  outlined?: boolean;
  ariaLabel?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const menuStyle = useFloatingDropdown(open, setOpen, buttonRef, menuRef, "stretch");

  const menuContent = (
    <AnimatePresence>
      {open && menuStyle && (
        <m.div
          ref={menuRef}
          role="listbox"
          initial={{ opacity: 0, y: menuStyle.placement === "top" ? -6 : 6, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: menuStyle.placement === "top" ? -4 : 4, scale: 0.98 }}
          transition={{ duration: 0.15, ease: RV_EASE }}
          style={{
            position: "fixed",
            top: menuStyle.top,
            bottom: menuStyle.bottom,
            left: menuStyle.left,
            width: menuStyle.width,
          }}
          className="z-[240] rounded-[8px] bg-white dark:bg-[#141724] border border-[var(--border-strong)] shadow-[0_16px_36px_rgba(15,23,42,0.16)] dark:shadow-[0_16px_36px_rgba(0,0,0,0.6)] p-1.5 max-h-[240px] overflow-y-auto"
        >
          {options.map((opt) => {
            const active = opt === value;
            return (
              <button
                key={opt}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  onChange(opt);
                  setOpen(false);
                }}
                className={`w-full px-2.5 py-2 rounded-[4px] flex items-center justify-between gap-2 text-left text-[12.5px] transition cursor-pointer border-0 ${
                  active
                    ? "bg-[#c81e32]/10 text-[#c81e32] font-medium"
                    : "bg-transparent text-[var(--text-primary)] hover:bg-[#f1f5f9] dark:hover:bg-white/[0.06]"
                }`}
              >
                <span className="truncate">{opt}</span>
                {active && (
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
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
    <div className={`relative ${open ? "z-[240]" : ""} ${className}`}>
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full ${
          compact ? "h-9 px-3 text-[12.5px]" : "h-10 px-3.5 text-[13px]"
        } rounded-[4px] border inline-flex items-center justify-between gap-2 cursor-pointer transition ${
          open
            ? "bg-white dark:bg-[#141724] border-[#c81e32] shadow-[0_0_0_3px_rgba(200,30,50,0.1)]"
            : outlined
              ? "bg-white dark:bg-[#141724] border-[var(--border-strong)] hover:border-[#c81e32]/70"
              : "bg-[#f4f6f9] dark:bg-white/[0.05] border-transparent hover:border-[var(--border-strong)]"
        } text-[var(--text-primary)]`}
      >
        <span className="truncate font-medium">{value || options[0]}</span>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={`shrink-0 transition-transform duration-200 ${
            open ? "rotate-180 text-[#c81e32]" : "text-[var(--text-tertiary)]"
          }`}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {typeof document !== "undefined" ? createPortal(menuContent, document.body) : menuContent}
    </div>
  );
}

function CloudUploadIcon({ size = 15 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 19V11.5" />
      <path d="M9 14.5L12 11.5L15 14.5" />
      <path d="M16.2 19H17.5C19.985 19 22 16.985 22 14.5C22 12.238 20.332 10.367 18.16 10.048C17.657 7.185 15.16 5 12.15 5C8.78 5 6.05 7.73 6.05 11.1C6.05 11.24 6.055 11.378 6.065 11.515C3.78 12.025 2 14.063 2 16.5C2 19.32 4.28 19 7.8 19" />
    </svg>
  );
}

function SectionRowHeader({
  title,
  onAdd,
  addLabel = "Add",
}: {
  title: string;
  onAdd: () => void;
  addLabel?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-2">
      <h4 className="text-[13.5px] font-medium text-[var(--text-primary)] truncate">
        {title}
      </h4>
      <button
        type="button"
        onClick={onAdd}
        className="h-8 px-3 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white text-[11.5px] font-medium inline-flex items-center gap-1 shrink-0 cursor-pointer transition rv-pressable"
      >
        <Icon name="plus" size={12} />
        <span>{addLabel}</span>
      </button>
    </div>
  );
}

function RemoveIconButton({
  onClick,
  ariaLabel,
  compact = false,
}: {
  onClick: () => void;
  ariaLabel: string;
  compact?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={`${
        compact ? "w-6.5 h-6.5" : "w-8 h-8"
      } rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] hover:bg-[#fef2f2] dark:hover:bg-[#c81e32]/15 text-[#c81e32] inline-flex items-center justify-center shrink-0 cursor-pointer transition`}
    >
      <Icon name="close" size={compact ? 12 : 13} />
    </button>
  );
}

export function UploadedImagePreview({
  src,
  alt,
  onRemove,
  className = "w-full h-24",
}: {
  src: string;
  alt: string;
  onRemove?: () => void;
  className?: string;
}) {
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    if (!previewOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [previewOpen]);

  return (
    <>
      <div
        className={`relative rounded-[8px] overflow-hidden border border-[var(--border-subtle)] bg-[#f4f6f9] dark:bg-white/[0.05] group ${className}`}
      >
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
        />

        <button
          type="button"
          onClick={() => setPreviewOpen(true)}
          aria-label="View image"
          className="absolute bottom-2 left-2 h-6.5 px-2.5 rounded-full bg-[#0f172a]/75 hover:bg-[#0f172a]/90 text-white text-[11px] font-medium backdrop-blur-sm inline-flex items-center gap-1 cursor-pointer transition rv-pressable shadow-sm"
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          <span>View</span>
        </button>

        {onRemove && (
          <button
            type="button"
            onClick={onRemove}
            aria-label="Remove image"
            className="absolute top-2 right-2 w-6 h-6 rounded-full bg-[#0f172a]/75 hover:bg-[#c81e32] text-white backdrop-blur-sm inline-flex items-center justify-center cursor-pointer transition shadow-sm"
          >
            <Icon name="close" size={12} />
          </button>
        )}
      </div>

      {previewOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            onClick={() => setPreviewOpen(false)}
            className="fixed inset-0 z-[160] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-[820px] w-full rounded-[8px] overflow-hidden bg-[#111420] border border-white/15 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                aria-label="Close preview"
                className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/65 hover:bg-[#c81e32] text-white inline-flex items-center justify-center cursor-pointer transition"
              >
                <Icon name="close" size={14} />
              </button>
              <img
                src={src}
                alt={alt}
                className="w-full max-h-[80vh] object-contain bg-black"
              />
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}

export function CreateProjectPhaseBar({
  mode,
  compact = false,
  onSelectPhase,
}: {
  mode: ProjectConfigViewMode;
  compact?: boolean;
  onSelectPhase: (phase: "pick-type" | "upload-media" | "editor") => void;
}) {
  const phases: {
    id: "pick-type" | "upload-media" | "editor";
    step: number;
    label: string;
    shortLabel: string;
  }[] = [
    { id: "pick-type", step: 1, label: "Property Type", shortLabel: "Type" },
    { id: "upload-media", step: 2, label: "Video & Media", shortLabel: "Media" },
    { id: "editor", step: 3, label: "Project Info", shortLabel: "Info" },
  ];

  const activeIdx = phases.findIndex((p) => p.id === mode);
  const safeIdx = activeIdx >= 0 ? activeIdx : 0;

  return (
    <div
      role="navigation"
      aria-label="Project creation steps"
      className={`flex items-center justify-center ${
        compact ? "gap-1.5" : "gap-2.5"
      }`}
    >
      {phases.map((phase, idx) => {
        const isActive = idx === safeIdx;
        const isDone = idx < safeIdx;
        const canClick = idx <= safeIdx;

        return (
          <div key={phase.id} className="flex items-center gap-1.5 sm:gap-2.5 min-w-0">
            <button
              type="button"
              disabled={!canClick}
              onClick={() => {
                if (canClick) onSelectPhase(phase.id);
              }}
              className={`inline-flex items-center gap-1.5 rounded-full border transition whitespace-nowrap ${
                compact ? "h-7 px-2.5 text-[11px]" : "h-8 px-3 text-[12px]"
              } ${
                isActive
                  ? "bg-white dark:bg-[#1b2133] border-[var(--accent-border)] text-[#c81e32] dark:text-[#ff7a85] font-bold shadow-[0_2px_10px_rgba(200,30,50,0.1)]"
                  : isDone
                    ? "bg-[#f1f5f9] dark:bg-white/[0.06] border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[#c81e32]/45 font-medium cursor-pointer"
                    : "bg-transparent border-transparent text-[var(--text-tertiary)] font-medium cursor-default"
              }`}
            >
              <span
                className={`inline-flex items-center justify-center rounded-full shrink-0 text-[10px] font-bold ${
                  compact ? "w-4 h-4" : "w-4.5 h-4.5"
                } ${
                  isActive
                    ? "bg-[#c81e32] text-white"
                    : isDone
                      ? "bg-[#0f766e] text-white"
                      : "bg-[#e2e8f0] dark:bg-white/[0.1] text-[var(--text-tertiary)]"
                }`}
              >
                {isDone ? (
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ) : (
                  phase.step
                )}
              </span>
              <span>{compact ? phase.shortLabel : phase.label}</span>
            </button>

            {idx < phases.length - 1 && (
              <span
                aria-hidden="true"
                className={`h-[1.5px] rounded-full shrink-0 transition-colors ${
                  compact ? "w-4" : "w-8"
                } ${
                  idx < safeIdx
                    ? "bg-[#c81e32]"
                    : "bg-[#e2e8f0] dark:bg-white/[0.1]"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

export function UploadedMediaPreview({
  src,
  alt,
  mediaType = "image",
  poster,
  onRemove,
  className = "w-full h-24",
}: {
  src: string;
  alt: string;
  mediaType?: "image" | "video";
  poster?: string;
  onRemove?: () => void;
  className?: string;
}) {
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    if (!previewOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [previewOpen]);

  return (
    <>
      <div
        className={`relative rounded-[8px] overflow-hidden border border-[var(--border-subtle)] bg-[#0f172a]/5 dark:bg-white/[0.05] group ${className}`}
      >
        {mediaType === "video" ? (
          <video
            src={src}
            poster={poster}
            muted
            playsInline
            preload="metadata"
            className="w-full h-full object-cover bg-black"
          />
        ) : (
          <img
            src={src}
            alt={alt}
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
          />
        )}

        <button
          type="button"
          onClick={() => setPreviewOpen(true)}
          aria-label={mediaType === "video" ? "Play video preview" : "View image"}
          className="absolute bottom-1.5 left-1.5 h-6 px-2 rounded-full bg-[#0f172a]/75 hover:bg-[#c81e32] text-white text-[10.5px] font-medium backdrop-blur-sm inline-flex items-center gap-1 cursor-pointer transition rv-pressable shadow-sm"
        >
          {mediaType === "video" ? (
            <>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <polygon points="6 4 20 12 6 20 6 4" />
              </svg>
              <span>Play</span>
            </>
          ) : (
            <>
              <svg
                width="11"
                height="11"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              <span>View</span>
            </>
          )}
        </button>

        {mediaType === "video" && (
          <span className="pointer-events-none absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-[4px] bg-black/75 text-white text-[9px] font-bold uppercase tracking-[0.06em]">
            Video
          </span>
        )}

        {onRemove && (
          <button
            type="button"
            onClick={onRemove}
            aria-label={mediaType === "video" ? "Remove video" : "Remove image"}
            className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-[#0f172a]/75 hover:bg-[#c81e32] text-white backdrop-blur-sm inline-flex items-center justify-center cursor-pointer transition shadow-sm"
          >
            <Icon name="close" size={12} />
          </button>
        )}
      </div>

      {previewOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            onClick={() => setPreviewOpen(false)}
            className="fixed inset-0 z-[160] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-[820px] w-full rounded-[8px] overflow-hidden bg-[#111420] border border-white/15 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                aria-label="Close preview"
                className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/65 hover:bg-[#c81e32] text-white inline-flex items-center justify-center cursor-pointer transition"
              >
                <Icon name="close" size={14} />
              </button>
              {mediaType === "video" ? (
                <video
                  src={src}
                  poster={poster}
                  controls
                  autoPlay
                  playsInline
                  className="w-full max-h-[80vh] bg-black"
                />
              ) : (
                <img
                  src={src}
                  alt={alt}
                  className="w-full max-h-[80vh] object-contain bg-black"
                />
              )}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}

export function ProjectMediaUploadPhase({
  s,
  compact = false,
}: {
  s: ProjectConfigStudioController;
  compact?: boolean;
}) {
  const [phaseTab, setPhaseTab] = useState<"video" | "details">("video");
  const [draggingPrimary, setDraggingPrimary] = useState(false);
  const [activeVideoKey, setActiveVideoKey] = useState<string>("primary");
  const { draft, activeBlueprint } = s;
  if (!draft || !activeBlueprint) return null;

  const hasPrimaryVideo = Boolean(draft.videoSrc);
  const custom = draft.customFieldValues ?? {};
  const showStatus = custom.cardShowStatus !== "false";
  const showDuration = custom.cardShowDuration !== "false";
  const showPrice = custom.cardShowPrice !== "false";
  const showLocation = custom.cardShowLocation !== "false";
  const showTagline = custom.cardShowTagline === "true";
  const showType = custom.cardShowType !== "false";
  const badgeText = (custom.cardBadgeText ?? "").trim() || draft.status || "New Launch";

  const selectedExtraIdx =
    activeVideoKey === "primary"
      ? -1
      : draft.videos.findIndex((v) => v.id === activeVideoKey);
  const isEditingExtra = selectedExtraIdx >= 0;
  const selectedExtra = isEditingExtra ? draft.videos[selectedExtraIdx] : null;

  const currentVideoSrc = selectedExtra ? selectedExtra.videoSrc : draft.videoSrc;
  const currentPoster = selectedExtra ? selectedExtra.image : draft.thumbnail;
  const currentDuration = selectedExtra ? selectedExtra.duration : draft.videoDuration;
  const hasAnyVideo = hasPrimaryVideo || draft.videos.length > 0;

  const toggleCustomFlag = (key: string, current: boolean) => {
    s.updateDraft((p) => ({
      ...p,
      customFieldValues: {
        ...(p.customFieldValues ?? {}),
        [key]: current ? "false" : "true",
      },
    }));
  };

  const setBadgeText = (val: string) => {
    s.updateDraft((p) => ({
      ...p,
      customFieldValues: {
        ...(p.customFieldValues ?? {}),
        cardBadgeText: val,
      },
    }));
  };

  const inputCls = compact
    ? "w-full h-9 px-3 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.05] border border-transparent focus:bg-white dark:focus:bg-[#141724] focus:border-[#c81e32] text-[12.5px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none transition"
    : "w-full h-10 px-3.5 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.05] border border-transparent focus:bg-white dark:focus:bg-[#141724] focus:border-[#c81e32] text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none transition";
  const labelCls =
    "block text-[10.5px] font-medium uppercase tracking-[0.05em] text-[var(--text-tertiary)] mb-1";

  const applyPrimaryVideo = (file: File | undefined) => {
    if (!file || !file.type.startsWith("video/")) return;
    s.handleMediaFileUpload(file, ({ url, mediaType, duration }) => {
      if (mediaType !== "video") return;
      s.updateDraft((p) => ({
        ...p,
        primaryMediaType: "video",
        videoSrc: url,
        videoDuration: duration ?? p.videoDuration,
      }));
      setActiveVideoKey("primary");
    });
  };

  const addNextVideo = (file: File | undefined) => {
    if (!file || !file.type.startsWith("video/")) return;
    const baseTitle = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim();
    s.handleMediaFileUpload(file, ({ url, mediaType, duration }) => {
      if (mediaType !== "video") return;
      if (!draft.videoSrc) {
        s.updateDraft((p) => ({
          ...p,
          primaryMediaType: "video",
          videoSrc: url,
          videoDuration: duration ?? p.videoDuration,
        }));
        setActiveVideoKey("primary");
        return;
      }
      const nextId = `vid-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
      const item: ProjectWalkthroughVideo = {
        id: nextId,
        image: "",
        videoSrc: url,
        title: baseTitle || `Video ${draft.videos.length + 2}`,
        category: "Walkthrough",
        duration: duration ?? "00:30",
        summary: "",
      };
      s.updateDraft((p) => ({
        ...p,
        videos: [...p.videos, item],
      }));
      setActiveVideoKey(nextId);
    });
  };

  const replaceActiveVideo = (file: File | undefined) => {
    if (!file || !file.type.startsWith("video/")) return;
    s.handleMediaFileUpload(file, ({ url, mediaType, duration }) => {
      if (mediaType !== "video") return;
      if (isEditingExtra && selectedExtraIdx >= 0) {
        s.updateVideoItem(selectedExtraIdx, "videoSrc", url);
        if (duration) s.updateVideoItem(selectedExtraIdx, "duration", duration);
      } else {
        s.updateDraft((p) => ({
          ...p,
          primaryMediaType: "video",
          videoSrc: url,
          videoDuration: duration ?? p.videoDuration,
        }));
      }
    });
  };

  const updateActiveThumbnail = (file: File | undefined) => {
    if (!file || !file.type.startsWith("image/")) return;
    s.handleImageFileUpload(file, (url) => {
      if (isEditingExtra && selectedExtraIdx >= 0) {
        s.updateVideoItem(selectedExtraIdx, "image", url);
      } else {
        s.updateDraft((p) => ({ ...p, thumbnail: url }));
      }
    });
  };

  const removeActiveVideo = () => {
    if (isEditingExtra && selectedExtraIdx >= 0) {
      s.removeVideoItem(selectedExtraIdx);
      setActiveVideoKey("primary");
    } else {
      s.updateDraft((p) => ({ ...p, videoSrc: "", thumbnail: "" }));
    }
  };

  const customizeOptions: { key: string; label: string; active: boolean }[] = [
    { key: "cardShowStatus", label: "Badge", active: showStatus },
    { key: "cardShowDuration", label: "Duration", active: showDuration },
    { key: "cardShowPrice", label: "Price", active: showPrice },
    { key: "cardShowLocation", label: "Location", active: showLocation },
    { key: "cardShowType", label: "Type", active: showType },
    { key: "cardShowTagline", label: "Caption", active: showTagline },
  ];

  const livePreviewBlock = (
    <div className="space-y-3">
      <div className="group rounded-[8px] bg-white dark:bg-[#191d2d] overflow-hidden shadow-[0_8px_24px_rgba(15,23,42,0.08)] dark:shadow-[0_10px_28px_rgba(0,0,0,0.45)]">
        <div className="relative aspect-[16/10] bg-black overflow-hidden">
          {currentPoster ? (
            <img
              src={currentPoster}
              alt={draft.title || activeBlueprint.label}
              className="w-full h-full object-cover"
            />
          ) : (
            <video
              key={currentVideoSrc}
              src={currentVideoSrc}
              muted
              playsInline
              preload="metadata"
              className="w-full h-full object-cover bg-black"
            />
          )}
          <div className="absolute inset-0 bg-black/15" />

          {showStatus && (
            <span className="absolute top-0 left-0 px-2.5 py-1 rounded-br-[4px] bg-[#c81e32] text-white text-[9.5px] font-bold uppercase tracking-[0.07em]">
              {badgeText}
            </span>
          )}

          <span className="absolute inset-0 grid place-items-center pointer-events-none">
            <span className="w-8.5 h-8.5 rounded-full bg-white/88 text-[#11131a] backdrop-blur-md shadow-md grid place-items-center">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <polygon points="7 4 20 12 7 20 7 4" />
              </svg>
            </span>
          </span>

          {showDuration && (
            <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded-[4px] bg-black/75 text-white text-[9.5px] font-bold tabular">
              {currentDuration || "02:40"}
            </span>
          )}
        </div>

        <div className="p-3 space-y-1">
          <div className="flex items-baseline justify-between gap-2">
            <strong className="text-[13px] font-bold text-[var(--text-primary)] truncate">
              {draft.title.trim() || `Untitled ${activeBlueprint.label}`}
            </strong>
            {showPrice && (
              <strong className="text-[12.5px] font-bold text-[#c81e32] tabular shrink-0">
                {draft.price.trim() || "Price TBD"}
              </strong>
            )}
          </div>
          {(showLocation || showType) && (
            <span className="block text-[11px] text-[var(--text-secondary)] truncate">
              {[
                showLocation
                  ? [draft.location.trim(), draft.city.trim()].filter(Boolean).join(", ") ||
                    "Location pending"
                  : "",
                showType ? activeBlueprint.label : "",
              ]
                .filter(Boolean)
                .join(" · ")}
            </span>
          )}
          {showTagline && draft.tagline.trim() && (
            <span className="block text-[11px] text-[var(--text-tertiary)] truncate">
              {draft.tagline.trim()}
            </span>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {customizeOptions.map((opt) => (
            <button
              key={opt.key}
              type="button"
              onClick={() => toggleCustomFlag(opt.key, opt.active)}
              className={`h-7 px-2.5 rounded-full text-[11px] font-medium cursor-pointer transition border-0 ${
                opt.active
                  ? "bg-[#c81e32] text-white"
                  : "bg-[#f1f5f9] dark:bg-white/[0.06] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {showStatus && (
          <input
            value={custom.cardBadgeText ?? ""}
            onChange={(e) => setBadgeText(e.target.value)}
            placeholder={`Custom badge (${draft.status || "New Launch"})`}
            className={inputCls}
          />
        )}
      </div>
    </div>
  );

  return (
    <div className={compact ? "space-y-4" : "space-y-5"}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3
          className={`${
            compact ? "text-[15px]" : "text-[16.5px]"
          } font-bold tracking-[-0.015em] text-[var(--text-primary)] truncate`}
        >
          Upload Video &amp; Display Details
        </h3>

        <div
          role="tablist"
          aria-label="Video and display tabs"
          className="inline-flex items-center gap-1 p-1 rounded-full bg-[#f1f5f9]/85 dark:bg-white/[0.05] border border-[var(--border-subtle)]"
        >
          {(
            [
              { id: "video", label: "Videos" },
              { id: "details", label: "Details" },
            ] as const
          ).map((tab) => {
            const active = phaseTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setPhaseTab(tab.id)}
                className={`relative isolate ${
                  compact ? "h-7.5 px-3.5 text-[11px]" : "h-8 px-4 text-[12px]"
                } rounded-full whitespace-nowrap border-0 bg-transparent cursor-pointer transition-colors ${
                  active
                    ? "text-[#c81e32] dark:text-[#ff7a85] font-bold"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-medium"
                }`}
              >
                {active && (
                  <m.span
                    layoutId={compact ? "mobile-phase2-toggle-pill" : "desktop-phase2-toggle-pill"}
                    transition={{ type: "spring", stiffness: 460, damping: 34 }}
                    className="absolute inset-0 z-0 rounded-full bg-white dark:bg-[#1b2133] border border-[var(--accent-border)] shadow-[0_2px_10px_rgba(200,30,50,0.1)]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        className={
          hasAnyVideo && !compact
            ? "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            : "space-y-5"
        }
      >
        <div className={hasAnyVideo && !compact ? "lg:col-span-7" : ""}>
          <AnimatePresence mode="wait">
            {phaseTab === "video" ? (
              <m.div
                key="phase2-tab-video"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: RV_EASE }}
                className="space-y-3"
              >
                {currentVideoSrc ? (
                  <div className="space-y-3">
                    <div className="rounded-[8px] overflow-hidden bg-black aspect-[16/9] w-full">
                      <video
                        key={currentVideoSrc}
                        src={currentVideoSrc}
                        poster={currentPoster || undefined}
                        controls
                        playsInline
                        className="w-full h-full object-contain bg-black"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <label className="h-8 px-3 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] hover:bg-[#e2e8f0] dark:hover:bg-white/[0.12] text-[11.5px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer transition">
                          <CloudUploadIcon size={13} />
                          <span>Thumbnail</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              updateActiveThumbnail(e.target.files?.[0]);
                              e.target.value = "";
                            }}
                          />
                        </label>

                        <label className="h-8 px-3 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] hover:bg-[#e2e8f0] dark:hover:bg-white/[0.12] text-[11.5px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer transition">
                          <CloudUploadIcon size={13} />
                          <span>Replace</span>
                          <input
                            type="file"
                            accept="video/*"
                            className="hidden"
                            onChange={(e) => {
                              replaceActiveVideo(e.target.files?.[0]);
                              e.target.value = "";
                            }}
                          />
                        </label>

                        {currentPoster && (
                          <button
                            type="button"
                            onClick={() => {
                              if (isEditingExtra && selectedExtraIdx >= 0) {
                                s.updateVideoItem(selectedExtraIdx, "image", "");
                              } else {
                                s.updateDraft((p) => ({ ...p, thumbnail: "" }));
                              }
                            }}
                            className="h-8 px-3 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[11.5px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer transition border-0"
                          >
                            Clear Thumbnail
                          </button>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={removeActiveVideo}
                        className="h-8 px-3 rounded-full bg-[#fef2f2] dark:bg-[#c81e32]/15 text-[11.5px] font-bold text-[#c81e32] cursor-pointer transition border-0"
                      >
                        Remove
                      </button>
                    </div>

                    {isEditingExtra && selectedExtra && (
                      <input
                        value={selectedExtra.title}
                        onChange={(e) =>
                          s.updateVideoItem(selectedExtraIdx, "title", e.target.value)
                        }
                        placeholder="Video title"
                        className={inputCls}
                      />
                    )}

                    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-1 pb-0.5">
                      {hasPrimaryVideo && (
                        <button
                          type="button"
                          onClick={() => setActiveVideoKey("primary")}
                          className={`relative shrink-0 w-24 aspect-[16/10] rounded-[4px] overflow-hidden bg-black cursor-pointer transition border-2 ${
                            activeVideoKey === "primary"
                              ? "border-[#c81e32]"
                              : "border-transparent opacity-75 hover:opacity-100"
                          }`}
                        >
                          {draft.thumbnail ? (
                            <img
                              src={draft.thumbnail}
                              alt="Main video"
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <video
                              src={draft.videoSrc}
                              muted
                              playsInline
                              preload="metadata"
                              className="w-full h-full object-cover bg-black"
                            />
                          )}
                          <span className="absolute bottom-1 right-1 px-1 py-0.5 rounded-[2px] bg-black/75 text-white text-[8.5px] font-bold tabular">
                            {draft.videoDuration}
                          </span>
                        </button>
                      )}

                      {draft.videos.map((vid) => (
                        <button
                          key={vid.id}
                          type="button"
                          onClick={() => setActiveVideoKey(vid.id)}
                          className={`relative shrink-0 w-24 aspect-[16/10] rounded-[4px] overflow-hidden bg-black cursor-pointer transition border-2 ${
                            activeVideoKey === vid.id
                              ? "border-[#c81e32]"
                              : "border-transparent opacity-75 hover:opacity-100"
                          }`}
                        >
                          {vid.image ? (
                            <img
                              src={vid.image}
                              alt={vid.title || "Video"}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <video
                              src={vid.videoSrc}
                              muted
                              playsInline
                              preload="metadata"
                              className="w-full h-full object-cover bg-black"
                            />
                          )}
                          <span className="absolute bottom-1 right-1 px-1 py-0.5 rounded-[2px] bg-black/75 text-white text-[8.5px] font-bold tabular">
                            {vid.duration}
                          </span>
                        </button>
                      ))}

                      <label className="shrink-0 w-24 aspect-[16/10] rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] hover:bg-[#e2e8f0] dark:hover:bg-white/[0.12] text-[var(--text-primary)] flex flex-col items-center justify-center gap-0.5 cursor-pointer transition">
                        <Icon name="plus" size={14} />
                        <span className="text-[10px] font-bold">Add Video</span>
                        <input
                          type="file"
                          accept="video/*"
                          className="hidden"
                          onChange={(e) => {
                            addNextVideo(e.target.files?.[0]);
                            e.target.value = "";
                          }}
                        />
                      </label>
                    </div>
                  </div>
                ) : (
                  <label
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDraggingPrimary(true);
                    }}
                    onDragLeave={() => setDraggingPrimary(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setDraggingPrimary(false);
                      applyPrimaryVideo(e.dataTransfer.files?.[0]);
                    }}
                    className={`flex flex-col items-center justify-center text-center gap-2.5 rounded-[8px] cursor-pointer transition ${
                      compact ? "py-10 px-4" : "py-16 px-6"
                    } ${
                      draggingPrimary
                        ? "bg-[#c81e32]/[0.06]"
                        : "bg-[#f4f6f9] dark:bg-white/[0.04] hover:bg-[#eef2f6] dark:hover:bg-white/[0.06]"
                    }`}
                  >
                    <span className="w-12 h-12 rounded-full bg-[#c81e32]/[0.1] text-[#c81e32] grid place-items-center">
                      <CloudUploadIcon size={22} />
                    </span>
                    <strong className="block text-[13.5px] font-bold text-[var(--text-primary)]">
                      Drop your project video here, or browse
                    </strong>
                    <span className="mt-1 h-8.5 px-5 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white text-[12px] font-bold inline-flex items-center gap-1.5 transition">
                      <CloudUploadIcon size={13} />
                      <span>Choose Video</span>
                    </span>
                    <input
                      type="file"
                      accept="video/*"
                      className="hidden"
                      onChange={(e) => {
                        applyPrimaryVideo(e.target.files?.[0]);
                        e.target.value = "";
                      }}
                    />
                  </label>
                )}
              </m.div>
            ) : (
              <m.div
                key="phase2-tab-details"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: RV_EASE }}
                className="space-y-3"
              >
                <div>
                  <label className={labelCls}>Project Name *</label>
                  <input
                    value={draft.title}
                    onChange={(e) => s.updateDraft((p) => ({ ...p, title: e.target.value }))}
                    placeholder={`e.g. Aurelia ${activeBlueprint.label}`}
                    className={inputCls}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className={labelCls}>Headline Price</label>
                    <input
                      value={draft.price}
                      onChange={(e) => s.updateDraft((p) => ({ ...p, price: e.target.value }))}
                      placeholder="₹4.25 Cr"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Area Range</label>
                    <input
                      value={draft.area}
                      onChange={(e) => s.updateDraft((p) => ({ ...p, area: e.target.value }))}
                      placeholder="2,540 sq ft"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Location</label>
                    <input
                      value={draft.location}
                      onChange={(e) => s.updateDraft((p) => ({ ...p, location: e.target.value }))}
                      placeholder="Mandwa – Alibaug"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>City</label>
                    <input
                      value={draft.city}
                      onChange={(e) => s.updateDraft((p) => ({ ...p, city: e.target.value }))}
                      placeholder="Mumbai MMR"
                      className={inputCls}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className={labelCls}>Status</label>
                    <ModernSelectDropdown
                      value={draft.status}
                      options={PROJECT_STATUS_OPTIONS}
                      onChange={(val) => s.updateDraft((p) => ({ ...p, status: val }))}
                      compact={compact}
                      ariaLabel="Project status"
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Short Display Caption</label>
                    <input
                      value={draft.tagline}
                      onChange={(e) => s.updateDraft((p) => ({ ...p, tagline: e.target.value }))}
                      placeholder="One-line highlight"
                      className={inputCls}
                    />
                  </div>
                </div>
              </m.div>
            )}
          </AnimatePresence>
        </div>

        {hasAnyVideo && (
          <div className={compact ? "pt-2" : "lg:col-span-5"}>
            {livePreviewBlock}
          </div>
        )}
      </div>
    </div>
  );
}

export function ProjectSectionSkeleton({ compact = false }: { compact?: boolean }) {
  const rowCount = compact ? 5 : 4;
  return (
    <div
      role="status"
      aria-label="Loading section"
      className={compact ? "space-y-3" : "space-y-3.5"}
    >
      <div
        className={
          compact
            ? "grid grid-cols-1 gap-3"
            : "grid grid-cols-1 md:grid-cols-2 gap-3.5"
        }
      >
        {Array.from({ length: rowCount }).map((_, idx) => (
          <div key={idx} className="space-y-1.5">
            <div className="h-3 w-24 rounded-full bg-[#e2e8f0]/80 dark:bg-white/[0.08] animate-pulse" />
            <div
              className={`${
                compact ? "h-9" : "h-10"
              } w-full rounded-[8px] bg-[#f1f5f9] dark:bg-white/[0.05] animate-pulse`}
            />
          </div>
        ))}
      </div>
      <div className="space-y-1.5">
        <div className="h-3 w-32 rounded-full bg-[#e2e8f0]/80 dark:bg-white/[0.08] animate-pulse" />
        <div className="h-24 w-full rounded-[8px] bg-[#f1f5f9] dark:bg-white/[0.05] animate-pulse" />
      </div>
    </div>
  );
}

type ApprovalBadgeVariant = "completed" | "certified" | "verified" | "pending" | "danger";

function resolveApprovalBadgeVariant(text: string): ApprovalBadgeVariant {
  const normalized = text.toLowerCase();
  if (/\b(reject|rejected|hold|cancel|cancelled|expired|revoked|blocked)\b/.test(normalized)) {
    return "danger";
  }
  if (/\b(pending|progress|applied|review|await|awaiting|draft|process)\b/.test(normalized)) {
    return "pending";
  }
  if (/\b(gold|platinum|leed|igbc|green)\b/.test(normalized)) {
    return "certified";
  }
  if (/\b(completed|oc|ready)\b/.test(normalized)) {
    return "completed";
  }
  return "verified";
}

function ApprovalBadgeIcon({
  variant,
  size,
}: {
  variant: ApprovalBadgeVariant;
  size: number;
}) {
  if (variant === "danger") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="shrink-0"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9.5" />
        <line x1="15" y1="9" x2="9" y2="15" />
        <line x1="9" y1="9" x2="15" y2="15" />
      </svg>
    );
  }
  if (variant === "pending") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="shrink-0"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9.5" />
        <polyline points="12 7 12 12 15.5 14" />
      </svg>
    );
  }
  if (variant === "certified") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="shrink-0"
        aria-hidden="true"
      >
        <path d="M12 2.5l7.5 3.2v5.8c0 4.8-3.2 8.9-7.5 10.5-4.3-1.6-7.5-5.7-7.5-10.5V5.7L12 2.5z" />
        <polyline points="8.8 12.2 11 14.4 15.4 9.8" />
      </svg>
    );
  }
  if (variant === "completed") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className="shrink-0"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" fill="currentColor" fillOpacity="0.16" />
        <circle
          cx="12"
          cy="12"
          r="9.25"
          stroke="currentColor"
          strokeWidth="2"
        />
        <polyline
          points="8.2 12.3 10.8 14.9 16 9.5"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.5" />
      <polyline points="8.5 12.2 10.9 14.6 15.7 9.6" />
    </svg>
  );
}

export function ApprovalBadgePill({
  text,
  compact = false,
}: {
  text: string;
  compact?: boolean;
}) {
  const cleanText = text.trim();
  if (!cleanText) return null;

  const variant = resolveApprovalBadgeVariant(cleanText);
  const isLong = cleanText.length > 20;
  const iconSize = compact ? 14 : 15;

  const toneClass =
    variant === "danger"
      ? "bg-[#fef2f2] dark:bg-[#c81e32]/15 text-[#c81e32] dark:text-[#fca5a5]"
      : variant === "pending"
        ? "bg-[#fffbeb] dark:bg-[#d97706]/15 text-[#b45309] dark:text-[#fbbf24]"
        : "bg-[#ecfdf5] dark:bg-[#0d7a3e]/20 text-[#0d7a3e] dark:text-[#4ade80]";

  const sizeClass = compact
    ? isLong
      ? "min-h-[22px] px-2 py-0.5 text-[9.5px] gap-1"
      : "min-h-[22px] px-2 py-0.5 text-[10px] gap-1"
    : isLong
      ? "min-h-[24px] px-2.5 py-0.5 text-[10px] gap-1.5"
      : "min-h-[24px] px-2.5 py-0.5 text-[10.5px] gap-1.5";

  return (
    <span
      className={`inline-flex items-center w-fit max-w-full rounded-full font-medium leading-[1.2] ${toneClass} ${sizeClass}`}
    >
      <ApprovalBadgeIcon variant={variant} size={iconSize} />
      <span className="min-w-0 break-words">{cleanText}</span>
    </span>
  );
}

export function ProjectSectionFields({
  s,
  compact = false,
}: {
  s: ProjectConfigStudioController;
  compact?: boolean;
}) {
  const { draft, activeBlueprint, activeTabId } = s;
  if (!draft || !activeBlueprint) return null;

  const specRows = getSpecsForDraft(draft);

  const g2 = compact
    ? "grid grid-cols-1 gap-2.5"
    : "grid grid-cols-1 md:grid-cols-2 gap-3.5";
  const g3 = compact
    ? "grid grid-cols-1 gap-2"
    : "grid grid-cols-1 md:grid-cols-3 gap-2";
  const g4 = compact
    ? "grid grid-cols-1 gap-2"
    : "grid grid-cols-1 md:grid-cols-4 gap-2";
  const g12 = compact
    ? "grid grid-cols-1 gap-2"
    : "grid grid-cols-1 md:grid-cols-12 gap-2 items-center";
  const s2 = compact ? "" : "md:col-span-2";
  const s3 = compact ? "" : "md:col-span-3";
  const s4 = compact ? "" : "md:col-span-4";
  const s5 = compact ? "" : "md:col-span-5";
  const s7 = compact ? "" : "md:col-span-7";
  const s1 = compact ? "" : "md:col-span-1";

  const inputCls = compact
    ? "w-full h-9 px-3 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.05] border border-transparent focus:bg-white dark:focus:bg-[#141724] focus:border-[#c81e32] text-[12.5px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none transition"
    : "w-full h-10 px-3.5 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.05] border border-transparent focus:bg-white dark:focus:bg-[#141724] focus:border-[#c81e32] text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none transition";
  const labelCls =
    "block text-[10.5px] font-medium uppercase tracking-[0.05em] text-[var(--text-tertiary)] mb-1";
  const subCardCls =
    "pt-3.5 first:pt-0 border-t first:border-t-0 border-[var(--border-subtle)] space-y-2.5";

  return (
    <div className={compact ? "space-y-3" : "space-y-3.5"}>
      {activeTabId === "overview" && (
        <div className={compact ? "space-y-3" : "space-y-3.5"}>
          <div className={g2}>
            <div>
              <label className={labelCls}>Project Name *</label>
              <input
                value={draft.title}
                onChange={(e) =>
                  s.updateDraft((p) => ({ ...p, title: e.target.value }))
                }
                placeholder={`e.g. Aurelia ${activeBlueprint.label}`}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Builder / Developer</label>
              <input
                value={draft.builderName}
                onChange={(e) =>
                  s.updateDraft((p) => ({ ...p, builderName: e.target.value }))
                }
                placeholder="e.g. Lodha / Prestige"
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Headline Price</label>
              <input
                value={draft.price}
                onChange={(e) =>
                  s.updateDraft((p) => ({ ...p, price: e.target.value }))
                }
                placeholder="e.g. ₹6.80 Cr onwards"
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Area / Size Range</label>
              <input
                value={draft.area}
                onChange={(e) =>
                  s.updateDraft((p) => ({ ...p, area: e.target.value }))
                }
                placeholder="e.g. 2,180 - 3,420 sq ft"
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Project Status</label>
              <ModernSelectDropdown
                value={draft.status}
                options={PROJECT_STATUS_OPTIONS}
                onChange={(val) => s.updateDraft((p) => ({ ...p, status: val }))}
                compact={compact}
                ariaLabel="Project status"
              />
            </div>
            <div>
              <label className={labelCls}>Possession / Handover</label>
              <input
                value={draft.possession}
                onChange={(e) =>
                  s.updateDraft((p) => ({ ...p, possession: e.target.value }))
                }
                placeholder="e.g. Dec 2028"
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Approval Badge</label>
              <input
                value={draft.primaryApprovalBadge}
                onChange={(e) =>
                  s.updateDraft((p) => ({
                    ...p,
                    primaryApprovalBadge: e.target.value,
                  }))
                }
                placeholder={activeBlueprint.defaultApprovalBadge}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>RERA / Approval Code</label>
              <input
                value={draft.reraNumber}
                onChange={(e) =>
                  s.updateDraft((p) => ({ ...p, reraNumber: e.target.value }))
                }
                placeholder="e.g. P51900054821"
                className={inputCls}
              />
            </div>
          </div>

          <div>
            <label className={labelCls}>Overview Description</label>
            <textarea
              rows={5}
              value={draft.overview.summary}
              onChange={(e) =>
                s.updateDraft((p) => ({
                  ...p,
                  overview: { ...p.overview, summary: e.target.value },
                }))
              }
              placeholder="Concise summary for buyers and investors..."
              className="w-full min-h-[120px] p-3.5 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.05] border border-transparent focus:bg-white dark:focus:bg-[#141724] focus:border-[#c81e32] text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none resize-y transition"
            />
          </div>

          <div className="flex items-center justify-between gap-3 pt-2 border-t border-[var(--border-subtle)]">
            <div className="flex items-center gap-3 min-w-0">
              {draft.primaryMediaType === "video" && draft.videoSrc && !draft.thumbnail ? (
                <UploadedMediaPreview
                  src={draft.videoSrc}
                  alt={draft.title || "Project cover"}
                  mediaType="video"
                  className="w-28 h-16 shrink-0"
                />
              ) : (
                <UploadedImagePreview
                  src={draft.thumbnail || activeBlueprint.defaultImage}
                  alt={draft.title || "Project cover"}
                  className="w-28 h-16 shrink-0"
                />
              )}
              <span className="block text-[12.5px] font-medium text-[var(--text-primary)] truncate">
                Cover Image / Video
              </span>
            </div>

            <label className="h-9 px-3.5 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] hover:border-[#c81e32] border border-transparent text-[12px] font-medium text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer transition shrink-0">
              <CloudUploadIcon size={15} />
              <span>Upload</span>
              <input
                type="file"
                accept="image/*,video/*"
                className="hidden"
                onChange={(e) => {
                  s.handleMediaFileUpload(
                    e.target.files?.[0],
                    ({ url, mediaType, duration }) =>
                      s.updateDraft((p) =>
                        mediaType === "video"
                          ? {
                              ...p,
                              primaryMediaType: "video",
                              videoSrc: url,
                              videoDuration: duration ?? p.videoDuration,
                            }
                          : {
                              ...p,
                              thumbnail: url,
                              primaryMediaType: "image",
                            },
                      ),
                  );
                  e.target.value = "";
                }}
              />
            </label>
          </div>

          <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2.5">
            <strong className="block text-[12.5px] font-bold text-[var(--text-primary)]">
              Assigned Project Advisor
            </strong>
            <div className={g2}>
              <div>
                <label className={labelCls}>Advisor Name</label>
                <input
                  value={draft.agent.name}
                  onChange={(e) =>
                    s.updateDraft((p) => ({
                      ...p,
                      agent: { ...p.agent, name: e.target.value },
                    }))
                  }
                  placeholder="Mira Shah"
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Advisory Desk / Agency</label>
                <input
                  value={draft.agent.agency}
                  onChange={(e) =>
                    s.updateDraft((p) => ({
                      ...p,
                      agent: { ...p.agent, agency: e.target.value },
                    }))
                  }
                  placeholder="South Mumbai Private Desk"
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Advisor RERA ID</label>
                <input
                  value={draft.agent.reraId}
                  onChange={(e) =>
                    s.updateDraft((p) => ({
                      ...p,
                      agent: { ...p.agent, reraId: e.target.value },
                    }))
                  }
                  placeholder="A51900028910"
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Direct Contact</label>
                <input
                  value={draft.agent.phone}
                  onChange={(e) =>
                    s.updateDraft((p) => ({
                      ...p,
                      agent: { ...p.agent, phone: e.target.value },
                    }))
                  }
                  placeholder="+91 98204 51200"
                  className={inputCls}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTabId === "pricing" && (
        <div className={compact ? "space-y-4" : "space-y-5"}>
          <div className={subCardCls}>
            <SectionRowHeader
              title="Unit Pricing Tiers"
              onAdd={s.addPricingTier}
            />
            <div className="divide-y divide-[var(--border-subtle)]">
              {draft.pricingTiers.map((tier, idx) => (
                <div key={idx} className="py-3 first:pt-1 last:pb-0 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10.5px] font-medium uppercase tracking-[0.05em] text-[var(--text-tertiary)]">
                      Tier {idx + 1}
                    </span>
                    <RemoveIconButton
                      onClick={() => s.removePricingTier(idx)}
                      ariaLabel="Remove tier"
                      compact={compact}
                    />
                  </div>
                  <div className={g3}>
                    <input
                      value={tier.unitType}
                      onChange={(e) =>
                        s.updatePricingTier(idx, "unitType", e.target.value)
                      }
                      placeholder="Unit Type (e.g. 3 BHK)"
                      className={inputCls}
                    />
                    <input
                      value={tier.carpetArea}
                      onChange={(e) =>
                        s.updatePricingTier(idx, "carpetArea", e.target.value)
                      }
                      placeholder="Carpet Area"
                      className={inputCls}
                    />
                    <input
                      value={tier.superArea}
                      onChange={(e) =>
                        s.updatePricingTier(idx, "superArea", e.target.value)
                      }
                      placeholder="Built-Up / Super Area"
                      className={inputCls}
                    />
                    <input
                      value={tier.priceRange}
                      onChange={(e) =>
                        s.updatePricingTier(idx, "priceRange", e.target.value)
                      }
                      placeholder="All-in Price"
                      className={inputCls}
                    />
                    <input
                      value={tier.pricePerSqFt}
                      onChange={(e) =>
                        s.updatePricingTier(idx, "pricePerSqFt", e.target.value)
                      }
                      placeholder="Rate / sq ft"
                      className={inputCls}
                    />
                    <input
                      value={tier.availability}
                      onChange={(e) =>
                        s.updatePricingTier(idx, "availability", e.target.value)
                      }
                      placeholder="Availability"
                      className={inputCls}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={subCardCls}>
            <SectionRowHeader
              title="Milestone Payment Schedule"
              onAdd={s.addPaymentMilestone}
            />
            <div className={compact ? "divide-y divide-[var(--border-subtle)]" : "space-y-2.5"}>
              {draft.paymentPlan.map((step, idx) =>
                compact ? (
                  <div key={idx} className="py-3 first:pt-1 last:pb-0 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10.5px] font-medium uppercase tracking-[0.05em] text-[var(--text-tertiary)]">
                        Milestone {idx + 1}
                      </span>
                      <RemoveIconButton
                        onClick={() => s.removePaymentMilestone(idx)}
                        ariaLabel="Remove milestone"
                        compact
                      />
                    </div>
                    <input
                      value={step.percentage}
                      onChange={(e) =>
                        s.updatePaymentMilestone(idx, "percentage", e.target.value)
                      }
                      placeholder="Percentage (e.g. 20%)"
                      className={inputCls}
                    />
                    <input
                      value={step.stage}
                      onChange={(e) =>
                        s.updatePaymentMilestone(idx, "stage", e.target.value)
                      }
                      placeholder="Stage title"
                      className={inputCls}
                    />
                    <input
                      value={step.note}
                      onChange={(e) =>
                        s.updatePaymentMilestone(idx, "note", e.target.value)
                      }
                      placeholder="Note"
                      className={inputCls}
                    />
                  </div>
                ) : (
                  <div
                    key={idx}
                    className="grid grid-cols-1 md:grid-cols-12 gap-2.5 items-center"
                  >
                    <input
                      value={step.percentage}
                      onChange={(e) =>
                        s.updatePaymentMilestone(idx, "percentage", e.target.value)
                      }
                      placeholder="20%"
                      className={`md:col-span-2 ${inputCls}`}
                    />
                    <input
                      value={step.stage}
                      onChange={(e) =>
                        s.updatePaymentMilestone(idx, "stage", e.target.value)
                      }
                      placeholder="Stage title"
                      className={`md:col-span-4 ${inputCls}`}
                    />
                    <input
                      value={step.note}
                      onChange={(e) =>
                        s.updatePaymentMilestone(idx, "note", e.target.value)
                      }
                      placeholder="Note"
                      className={`md:col-span-5 ${inputCls}`}
                    />
                    <div className="md:col-span-1 flex justify-end">
                      <RemoveIconButton
                        onClick={() => s.removePaymentMilestone(idx)}
                        ariaLabel="Remove milestone"
                      />
                    </div>
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      )}

      {activeTabId === "specs" && (
        <div className="space-y-3">
          <div className="flex items-center justify-end">
            <button
              type="button"
              onClick={s.addSpecRow}
              className="h-8 px-3 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white text-[11.5px] font-medium inline-flex items-center gap-1 shrink-0 cursor-pointer transition rv-pressable"
            >
              <Icon name="plus" size={12} />
              <span>Add</span>
            </button>
          </div>

          <div className={compact ? "divide-y divide-[var(--border-subtle)]" : "space-y-2.5"}>
            {specRows.map((row, idx) =>
              compact ? (
                <div key={idx} className="py-3 first:pt-1 last:pb-1 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10.5px] font-medium uppercase tracking-[0.05em] text-[var(--text-tertiary)]">
                      Spec {idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => s.removeSpecRow(idx)}
                      aria-label="Remove spec"
                      className="w-6.5 h-6.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[#c81e32] inline-flex items-center justify-center shrink-0"
                    >
                      <Icon name="close" size={12} />
                    </button>
                  </div>
                  <input
                    value={row.label}
                    onChange={(e) => s.updateSpecRow(idx, "label", e.target.value)}
                    placeholder="Label"
                    className={inputCls}
                  />
                  <input
                    value={row.value}
                    onChange={(e) => s.updateSpecRow(idx, "value", e.target.value)}
                    placeholder="Value"
                    className={inputCls}
                  />
                </div>
              ) : (
                <div
                  key={idx}
                  className="grid grid-cols-1 md:grid-cols-12 gap-2.5 items-center"
                >
                  <input
                    value={row.label}
                    onChange={(e) => s.updateSpecRow(idx, "label", e.target.value)}
                    placeholder="Label"
                    className={`md:col-span-4 ${inputCls}`}
                  />
                  <input
                    value={row.value}
                    onChange={(e) => s.updateSpecRow(idx, "value", e.target.value)}
                    placeholder="Value"
                    className={`md:col-span-7 ${inputCls}`}
                  />
                  <div className="md:col-span-1 flex justify-end">
                    <button
                      type="button"
                      onClick={() => s.removeSpecRow(idx)}
                      aria-label="Remove spec"
                      className="w-8 h-8 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] hover:bg-[#fef2f2] dark:hover:bg-[#c81e32]/15 text-[#c81e32] inline-flex items-center justify-center cursor-pointer transition"
                    >
                      <Icon name="close" size={13} />
                    </button>
                  </div>
                </div>
              ),
            )}
          </div>
        </div>
      )}

      {activeTabId === "amenities" && (
        <div className="space-y-3.5">
          <div className="flex gap-2">
            <input
              value={s.newAmenityCategory}
              onChange={(e) => s.setNewAmenityCategory(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  s.addAmenityCategory();
                }
              }}
              placeholder="New category (e.g. Wellness & Spa)"
              className={inputCls}
            />
            <button
              type="button"
              onClick={s.addAmenityCategory}
              className={`${compact ? "h-9" : "h-10"} px-4 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white text-[12px] font-medium shrink-0 cursor-pointer transition rv-pressable inline-flex items-center gap-1`}
            >
              <Icon name="plus" size={12} />
              <span>Add</span>
            </button>
          </div>

          <div className={g2}>
            {draft.amenities.map((group, catIdx) => (
              <div
                key={`${group.category}-${catIdx}`}
                className="pt-3.5 first:pt-0 border-t first:border-t-0 border-[var(--border-subtle)] space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13.5px] font-medium text-[var(--text-primary)] truncate">
                    {group.category}
                  </span>
                  <RemoveIconButton
                    onClick={() => s.removeAmenityCategory(catIdx)}
                    ariaLabel="Remove category"
                    compact={compact}
                  />
                </div>

                <div className="flex gap-2">
                  <input
                    value={s.amenityInputs[catIdx] ?? ""}
                    onChange={(e) =>
                      s.setAmenityInputs((prev) => ({
                        ...prev,
                        [catIdx]: e.target.value,
                      }))
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        s.addAmenityChip(catIdx);
                      }
                    }}
                    placeholder="Add amenity item..."
                    className={inputCls}
                  />
                  <button
                    type="button"
                    onClick={() => s.addAmenityChip(catIdx)}
                    className={`${compact ? "h-9" : "h-10"} px-3.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] hover:border-[#c81e32] border border-transparent text-[12px] font-medium text-[var(--text-primary)] shrink-0 cursor-pointer transition`}
                  >
                    Add
                  </button>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item, itemIdx) => (
                    <span
                      key={`${item}-${itemIdx}`}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[11.5px] text-[var(--text-primary)]"
                    >
                      <span>{item}</span>
                      <button
                        type="button"
                        onClick={() => s.removeAmenityChip(catIdx, itemIdx)}
                        aria-label="Remove amenity"
                        className="text-[var(--text-tertiary)] hover:text-[#c81e32] cursor-pointer"
                      >
                        <Icon name="close" size={11} />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTabId === "media" && (
        <div className={compact ? "space-y-4" : "space-y-5"}>
          <div className={subCardCls}>
            <SectionRowHeader
              title="Video Gallery"
              onAdd={s.addVideoItem}
            />
            <div className="divide-y divide-[var(--border-subtle)]">
              {draft.videos.length === 0 && (
                <p className="py-3 text-[12px] text-[var(--text-secondary)]">
                  No walkthrough videos added yet. Click Add to upload a video or image.
                </p>
              )}
              {draft.videos.map((vid, idx) => (
                <div key={vid.id} className="py-3 first:pt-1 last:pb-0 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10.5px] font-medium uppercase tracking-[0.05em] text-[var(--text-tertiary)]">
                      Video {idx + 1}
                    </span>
                    <RemoveIconButton
                      onClick={() => s.removeVideoItem(idx)}
                      ariaLabel="Remove video"
                      compact={compact}
                    />
                  </div>
                  <div className={compact ? "space-y-2" : "grid grid-cols-1 md:grid-cols-12 gap-2.5 items-center"}>
                    <input
                      value={vid.title}
                      onChange={(e) => s.updateVideoItem(idx, "title", e.target.value)}
                      placeholder="Video title"
                      className={compact ? inputCls : `md:col-span-4 ${inputCls}`}
                    />
                    <input
                      value={vid.category}
                      onChange={(e) =>
                        s.updateVideoItem(idx, "category", e.target.value)
                      }
                      placeholder="Category"
                      className={compact ? inputCls : `md:col-span-3 ${inputCls}`}
                    />
                    <input
                      value={vid.duration}
                      onChange={(e) =>
                        s.updateVideoItem(idx, "duration", e.target.value)
                      }
                      placeholder="02:45"
                      className={compact ? inputCls : `md:col-span-2 ${inputCls}`}
                    />
                    <label
                      className={`${compact ? "w-full h-9" : "md:col-span-3 h-10"} px-3 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] hover:border-[#c81e32] border border-transparent text-[11.5px] font-medium text-[var(--text-primary)] inline-flex items-center justify-center gap-1.5 cursor-pointer transition`}
                    >
                      <CloudUploadIcon size={14} />
                      <span>Upload Video / Image</span>
                      <input
                        type="file"
                        accept="video/*,image/*"
                        className="hidden"
                        onChange={(e) => {
                          s.handleMediaFileUpload(
                            e.target.files?.[0],
                            ({ url, mediaType, duration }) => {
                              if (mediaType === "video") {
                                s.updateVideoItem(idx, "videoSrc", url);
                                if (duration) s.updateVideoItem(idx, "duration", duration);
                              } else {
                                s.updateVideoItem(idx, "image", url);
                              }
                            },
                          );
                          e.target.value = "";
                        }}
                      />
                    </label>
                  </div>
                  {(vid.videoSrc || vid.image) && (
                    <UploadedMediaPreview
                      src={vid.videoSrc || vid.image}
                      poster={vid.image || undefined}
                      alt={vid.title || `Video ${idx + 1}`}
                      mediaType={vid.videoSrc ? "video" : "image"}
                      onRemove={() => {
                        s.updateVideoItem(idx, "videoSrc", "");
                        s.updateVideoItem(idx, "image", "");
                      }}
                      className={compact ? "w-full h-36" : "w-56 h-32"}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className={subCardCls}>
            <SectionRowHeader
              title="Photo & Media Gallery"
              onAdd={s.addGalleryItem}
            />
            <div className="divide-y divide-[var(--border-subtle)]">
              {draft.gallery.length === 0 && (
                <p className="py-3 text-[12px] text-[var(--text-secondary)]">
                  No gallery items added yet. Click Add to upload an image or video.
                </p>
              )}
              {draft.gallery.map((item, idx) => (
                <div key={item.id} className="py-3 first:pt-1 last:pb-0 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10.5px] font-medium uppercase tracking-[0.05em] text-[var(--text-tertiary)]">
                      Media {idx + 1}
                    </span>
                    <RemoveIconButton
                      onClick={() => s.removeGalleryItem(idx)}
                      ariaLabel="Remove media item"
                      compact={compact}
                    />
                  </div>
                  <div className={compact ? "space-y-2" : "grid grid-cols-1 md:grid-cols-12 gap-2.5 items-center"}>
                    <input
                      value={item.title}
                      onChange={(e) => s.updateGalleryItem(idx, "title", e.target.value)}
                      placeholder="Media title"
                      className={compact ? inputCls : `md:col-span-3 ${inputCls}`}
                    />
                    <ModernSelectDropdown
                      value={item.category}
                      options={["Exteriors", "Interiors", "Masterplan", "Site Progress"]}
                      onChange={(val) => s.updateGalleryItem(idx, "category", val)}
                      compact={compact}
                      ariaLabel="Gallery category"
                      className={compact ? undefined : "md:col-span-3"}
                    />
                    <input
                      value={item.caption}
                      onChange={(e) =>
                        s.updateGalleryItem(idx, "caption", e.target.value)
                      }
                      placeholder="Short caption"
                      className={compact ? inputCls : `md:col-span-3 ${inputCls}`}
                    />
                    <label
                      className={`${compact ? "w-full h-9" : "md:col-span-3 h-10"} px-3 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] hover:border-[#c81e32] border border-transparent text-[11.5px] font-medium text-[var(--text-primary)] inline-flex items-center justify-center gap-1.5 cursor-pointer transition`}
                    >
                      <CloudUploadIcon size={14} />
                      <span>Upload Image / Video</span>
                      <input
                        type="file"
                        accept="image/*,video/*"
                        className="hidden"
                        onChange={(e) => {
                          s.handleMediaFileUpload(
                            e.target.files?.[0],
                            ({ url, mediaType }) => {
                              s.updateGalleryItem(idx, "mediaType", mediaType);
                              if (mediaType === "video") {
                                s.updateGalleryItem(idx, "videoSrc", url);
                              } else {
                                s.updateGalleryItem(idx, "image", url);
                                s.updateGalleryItem(idx, "videoSrc", "");
                              }
                            },
                          );
                          e.target.value = "";
                        }}
                      />
                    </label>
                  </div>
                  {(item.videoSrc || item.image) && (
                    <UploadedMediaPreview
                      src={item.mediaType === "video" ? item.videoSrc || item.image : item.image}
                      poster={item.mediaType === "video" ? item.image : undefined}
                      alt={item.title || `Media ${idx + 1}`}
                      mediaType={item.mediaType === "video" ? "video" : "image"}
                      onRemove={() => {
                        s.updateGalleryItem(idx, "image", "");
                        s.updateGalleryItem(idx, "videoSrc", "");
                      }}
                      className={compact ? "w-full h-36" : "w-56 h-32"}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className={subCardCls}>
            <SectionRowHeader
              title="Floor Plans / Master Layouts"
              onAdd={s.addFloorPlan}
            />
            <div className="divide-y divide-[var(--border-subtle)]">
              {draft.floorPlans.map((plan, idx) => (
                <div key={plan.id} className="py-3 first:pt-1 last:pb-0 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10.5px] font-medium uppercase tracking-[0.05em] text-[var(--text-tertiary)]">
                      Plan {idx + 1}
                    </span>
                    <RemoveIconButton
                      onClick={() => s.removeFloorPlan(idx)}
                      ariaLabel="Remove floor plan"
                      compact={compact}
                    />
                  </div>
                  <div className={g3}>
                    <input
                      value={plan.label}
                      onChange={(e) => s.updateFloorPlan(idx, "label", e.target.value)}
                      placeholder="Plan Label"
                      className={inputCls}
                    />
                    <input
                      value={plan.carpetArea}
                      onChange={(e) =>
                        s.updateFloorPlan(idx, "carpetArea", e.target.value)
                      }
                      placeholder="Carpet / Plot Area"
                      className={inputCls}
                    />
                    <input
                      value={plan.builtUpArea}
                      onChange={(e) =>
                        s.updateFloorPlan(idx, "builtUpArea", e.target.value)
                      }
                      placeholder="Built-Up / Total Area"
                      className={inputCls}
                    />
                    <input
                      value={plan.facing}
                      onChange={(e) => s.updateFloorPlan(idx, "facing", e.target.value)}
                      placeholder="Facing"
                      className={inputCls}
                    />
                    <input
                      value={plan.price}
                      onChange={(e) => s.updateFloorPlan(idx, "price", e.target.value)}
                      placeholder="Plan Price"
                      className={inputCls}
                    />
                    <label
                      className={`${compact ? "h-9" : "h-10"} px-3 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] hover:border-[#c81e32] border border-transparent text-[11.5px] font-medium text-[var(--text-primary)] inline-flex items-center justify-center gap-1.5 cursor-pointer transition`}
                    >
                      <CloudUploadIcon size={14} />
                      <span>Plan Image / Video</span>
                      <input
                        type="file"
                        accept="image/*,video/*"
                        className="hidden"
                        onChange={(e) => {
                          s.handleMediaFileUpload(
                            e.target.files?.[0],
                            ({ url, mediaType }) => {
                              s.updateFloorPlan(idx, "mediaType", mediaType);
                              if (mediaType === "video") {
                                s.updateFloorPlan(idx, "videoSrc", url);
                              } else {
                                s.updateFloorPlan(idx, "image", url);
                                s.updateFloorPlan(idx, "videoSrc", "");
                              }
                            },
                          );
                          e.target.value = "";
                        }}
                      />
                    </label>
                  </div>
                  {(plan.videoSrc || plan.image) && (
                    <UploadedMediaPreview
                      src={plan.mediaType === "video" ? plan.videoSrc || plan.image : plan.image}
                      poster={plan.mediaType === "video" ? plan.image : undefined}
                      alt={plan.label || "Floor plan preview"}
                      mediaType={plan.mediaType === "video" ? "video" : "image"}
                      onRemove={() => {
                        s.updateFloorPlan(idx, "image", "");
                        s.updateFloorPlan(idx, "videoSrc", "");
                      }}
                      className={compact ? "w-full h-36" : "w-56 h-32"}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTabId === "approvals" && (
        <div className={compact ? "space-y-4" : "space-y-5"}>
          <div className={subCardCls}>
            <SectionRowHeader
              title="Statutory Approvals & Clearances"
              onAdd={s.addApprovalItem}
            />
            <div className="divide-y divide-[var(--border-subtle)]">
              {draft.legalApprovals.map((app, idx) => (
                <div key={idx} className="py-3 first:pt-1 last:pb-0 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10.5px] font-medium uppercase tracking-[0.05em] text-[var(--text-tertiary)]">
                      Approval {idx + 1}
                    </span>
                    <RemoveIconButton
                      onClick={() => s.removeApprovalItem(idx)}
                      ariaLabel="Remove approval"
                      compact={compact}
                    />
                  </div>
                  <div className={g4}>
                    <input
                      value={app.authority}
                      onChange={(e) =>
                        s.updateApprovalItem(idx, "authority", e.target.value)
                      }
                      placeholder="Authority (RERA / HMDA)"
                      className={inputCls}
                    />
                    <input
                      value={app.code}
                      onChange={(e) =>
                        s.updateApprovalItem(idx, "code", e.target.value)
                      }
                      placeholder="Registration / NOC Code"
                      className={inputCls}
                    />
                    <ModernSelectDropdown
                      value={app.status}
                      options={["Approved", "Verified", "Pre-Approved", "In Progress"]}
                      onChange={(val) => s.updateApprovalItem(idx, "status", val)}
                      compact={compact}
                      ariaLabel="Approval status"
                    />
                    <input
                      value={app.validUntil}
                      onChange={(e) =>
                        s.updateApprovalItem(idx, "validUntil", e.target.value)
                      }
                      placeholder="Validity"
                      className={inputCls}
                    />
                  </div>
                  <input
                    value={app.note}
                    onChange={(e) => s.updateApprovalItem(idx, "note", e.target.value)}
                    placeholder="Verification note"
                    className={inputCls}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className={subCardCls}>
            <SectionRowHeader
              title="Documents & Brochures"
              onAdd={s.addDocumentItem}
            />
            <div className={compact ? "divide-y divide-[var(--border-subtle)]" : "space-y-2.5"}>
              {draft.documents.map((doc, idx) =>
                compact ? (
                  <div key={doc.id} className="py-3 first:pt-1 last:pb-0 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10.5px] font-medium uppercase tracking-[0.05em] text-[var(--text-tertiary)]">
                        Document {idx + 1}
                      </span>
                      <RemoveIconButton
                        onClick={() => s.removeDocumentItem(idx)}
                        ariaLabel="Remove document"
                        compact
                      />
                    </div>
                    <input
                      value={doc.title}
                      onChange={(e) => s.updateDocumentItem(idx, "title", e.target.value)}
                      placeholder="Document title"
                      className={inputCls}
                    />
                    <ModernSelectDropdown
                      value={doc.category}
                      options={["Brochure", "RERA & Legal", "Pricing", "Floor Plans"]}
                      onChange={(val) => s.updateDocumentItem(idx, "category", val)}
                      compact
                      ariaLabel="Document category"
                    />
                    <input
                      value={doc.size}
                      onChange={(e) => s.updateDocumentItem(idx, "size", e.target.value)}
                      placeholder="6.4 MB"
                      className={inputCls}
                    />
                  </div>
                ) : (
                  <div
                    key={doc.id}
                    className="grid grid-cols-1 md:grid-cols-12 gap-2.5 items-center"
                  >
                    <input
                      value={doc.title}
                      onChange={(e) => s.updateDocumentItem(idx, "title", e.target.value)}
                      placeholder="Document title"
                      className={`md:col-span-5 ${inputCls}`}
                    />
                    <ModernSelectDropdown
                      value={doc.category}
                      options={["Brochure", "RERA & Legal", "Pricing", "Floor Plans"]}
                      onChange={(val) => s.updateDocumentItem(idx, "category", val)}
                      ariaLabel="Document category"
                      className="md:col-span-3"
                    />
                    <input
                      value={doc.size}
                      onChange={(e) => s.updateDocumentItem(idx, "size", e.target.value)}
                      placeholder="6.4 MB"
                      className={`md:col-span-3 ${inputCls}`}
                    />
                    <div className="md:col-span-1 flex justify-end">
                      <RemoveIconButton
                        onClick={() => s.removeDocumentItem(idx)}
                        ariaLabel="Remove document"
                      />
                    </div>
                  </div>
                ),
              )}
            </div>
          </div>

          <div className={subCardCls}>
            <h4 className="text-[13.5px] font-medium text-[var(--text-primary)]">
              Builder &amp; Architect Details
            </h4>
            <div className={g2}>
              <div>
                <label className={labelCls}>Builder / Developer Group</label>
                <input
                  value={draft.builderProfile.name}
                  onChange={(e) =>
                    s.updateDraft((p) => ({
                      ...p,
                      builderProfile: { ...p.builderProfile, name: e.target.value },
                    }))
                  }
                  placeholder="Builder legal name"
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Track Record / Projects</label>
                <input
                  value={draft.builderProfile.completedProjects}
                  onChange={(e) =>
                    s.updateDraft((p) => ({
                      ...p,
                      builderProfile: {
                        ...p.builderProfile,
                        completedProjects: e.target.value,
                      },
                    }))
                  }
                  placeholder="e.g. 24 Completed Projects"
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Lead Architect</label>
                <input
                  value={draft.architectProfile.name}
                  onChange={(e) =>
                    s.updateDraft((p) => ({
                      ...p,
                      architectProfile: { ...p.architectProfile, name: e.target.value },
                    }))
                  }
                  placeholder="Architect name"
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Architecture Studio</label>
                <input
                  value={draft.architectProfile.studio}
                  onChange={(e) =>
                    s.updateDraft((p) => ({
                      ...p,
                      architectProfile: {
                        ...p.architectProfile,
                        studio: e.target.value,
                      },
                    }))
                  }
                  placeholder="Studio / Firm"
                  className={inputCls}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTabId === "location" && (
        <div className="space-y-4">
          <div className={subCardCls}>
            <div className={g2}>
              <div>
                <label className={labelCls}>City</label>
                <input
                  value={draft.city}
                  onChange={(e) =>
                    s.updateDraft((p) => ({ ...p, city: e.target.value }))
                  }
                  placeholder="e.g. Mumbai / Hyderabad / Bengaluru"
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Micro-Market / Locality</label>
                <input
                  value={draft.location}
                  onChange={(e) =>
                    s.updateDraft((p) => ({
                      ...p,
                      location: e.target.value,
                      locationInfo: { ...p.locationInfo, microMarket: e.target.value },
                    }))
                  }
                  placeholder="e.g. Worli Sea Face / Mokila / Indiranagar"
                  className={inputCls}
                />
              </div>
              <div className={s2}>
                <label className={labelCls}>Full Site Address</label>
                <input
                  value={draft.locationInfo.address}
                  onChange={(e) =>
                    s.updateDraft((p) => ({
                      ...p,
                      locationInfo: { ...p.locationInfo, address: e.target.value },
                    }))
                  }
                  placeholder="Plot / Survey number, Road, Landmark"
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Pincode</label>
                <input
                  value={draft.locationInfo.pincode}
                  onChange={(e) =>
                    s.updateDraft((p) => ({
                      ...p,
                      locationInfo: { ...p.locationInfo, pincode: e.target.value },
                    }))
                  }
                  placeholder="400018"
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Growth Corridor Tag</label>
                <input
                  value={draft.locationInfo.corridorTag}
                  onChange={(e) =>
                    s.updateDraft((p) => ({
                      ...p,
                      locationInfo: { ...p.locationInfo, corridorTag: e.target.value },
                    }))
                  }
                  placeholder="e.g. Coastal Road Prime Zone"
                  className={inputCls}
                />
              </div>
            </div>
          </div>

          <div className={subCardCls}>
            <SectionRowHeader
              title="Nearby Connectivity & Landmarks"
              onAdd={s.addConnectivityItem}
            />
            <div className={compact ? "divide-y divide-[var(--border-subtle)]" : "space-y-2.5"}>
              {draft.connectivity.map((item, idx) =>
                compact ? (
                  <div key={idx} className="py-3 first:pt-1 last:pb-0 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10.5px] font-medium uppercase tracking-[0.05em] text-[var(--text-tertiary)]">
                        Landmark {idx + 1}
                      </span>
                      <RemoveIconButton
                        onClick={() => s.removeConnectivityItem(idx)}
                        ariaLabel="Remove landmark"
                        compact
                      />
                    </div>
                    <input
                      value={item.name}
                      onChange={(e) =>
                        s.updateConnectivityItem(idx, "name", e.target.value)
                      }
                      placeholder="Landmark name"
                      className={inputCls}
                    />
                    <ModernSelectDropdown
                      value={item.category}
                      options={["Transit", "Work Hubs", "Schools", "Healthcare", "Lifestyle"]}
                      onChange={(val) => s.updateConnectivityItem(idx, "category", val)}
                      compact
                      ariaLabel="Landmark category"
                    />
                    <input
                      value={item.distance}
                      onChange={(e) =>
                        s.updateConnectivityItem(idx, "distance", e.target.value)
                      }
                      placeholder="Distance (e.g. 2.4 km)"
                      className={inputCls}
                    />
                    <input
                      value={item.duration}
                      onChange={(e) =>
                        s.updateConnectivityItem(idx, "duration", e.target.value)
                      }
                      placeholder="Duration (e.g. 6 mins)"
                      className={inputCls}
                    />
                  </div>
                ) : (
                  <div
                    key={idx}
                    className="grid grid-cols-1 md:grid-cols-12 gap-2.5 items-center"
                  >
                    <input
                      value={item.name}
                      onChange={(e) =>
                        s.updateConnectivityItem(idx, "name", e.target.value)
                      }
                      placeholder="Landmark name"
                      className={`md:col-span-4 ${inputCls}`}
                    />
                    <ModernSelectDropdown
                      value={item.category}
                      options={["Transit", "Work Hubs", "Schools", "Healthcare", "Lifestyle"]}
                      onChange={(val) => s.updateConnectivityItem(idx, "category", val)}
                      ariaLabel="Landmark category"
                      className="md:col-span-3"
                    />
                    <input
                      value={item.distance}
                      onChange={(e) =>
                        s.updateConnectivityItem(idx, "distance", e.target.value)
                      }
                      placeholder="2.4 km"
                      className={`md:col-span-2 ${inputCls}`}
                    />
                    <input
                      value={item.duration}
                      onChange={(e) =>
                        s.updateConnectivityItem(idx, "duration", e.target.value)
                      }
                      placeholder="6 mins"
                      className={`md:col-span-2 ${inputCls}`}
                    />
                    <div className="md:col-span-1 flex justify-end">
                      <RemoveIconButton
                        onClick={() => s.removeConnectivityItem(idx)}
                        ariaLabel="Remove landmark"
                      />
                    </div>
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
