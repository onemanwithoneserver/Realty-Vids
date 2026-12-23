import { useCallback, useEffect, useState } from "react";

export type ViewerRole = "buyer" | "investor" | "agent" | "admin";
export type SectionLayoutMode = "cards" | "grid" | "split" | "table" | "compact";
export type CustomFieldType =
  | "text"
  | "number"
  | "currency"
  | "select"
  | "badge"
  | "boolean"
  | "date"
  | "url";

export interface PropertyTypeConfig {
  id: string;
  label: string;
  pluralLabel: string;
  category: "Residential" | "Land" | "Commercial" | "Industrial" | "Custom";
  enabled: boolean;
  accent: string;
  isCustom?: boolean;
}

export interface ProjectSectionConfig {
  id: string;
  label: string;
  subtitle: string;
  tabId: string;
  visible: boolean;
  order: number;
  layout: SectionLayoutMode;
  propertyTypes: string[];
  roles: ViewerRole[];
  isCustom?: boolean;
}

export interface ProjectCustomField {
  id: string;
  key: string;
  label: string;
  type: CustomFieldType;
  sectionId: string;
  visible: boolean;
  showInSummary: boolean;
  required: boolean;
  order: number;
  propertyTypes: string[];
  roles: ViewerRole[];
  defaultValue: string;
  options?: string[];
}

export interface PropertyTemplateConfig {
  id: string;
  name: string;
  description: string;
  propertyTypeId: string;
  heroLayout: "split-video" | "cinema-banner" | "compact-header";
  cardLayout: "horizontal" | "grid" | "compact";
  enabledSections: string[];
  summaryMetrics: string[];
  isCustom?: boolean;
}

export interface ProjectTabConfig {
  id: string;
  label: string;
  visible: boolean;
  order: number;
  isCustom?: boolean;
}

export interface ListingCardConfig {
  layout: "horizontal" | "grid" | "compact";
  showVideoPreview: boolean;
  showThumbnailBadge: boolean;
  showType: boolean;
  showLocation: boolean;
  showPrice: boolean;
  showArea: boolean;
  showStatus: boolean;
  showHighlights: boolean;
  maxHighlights: number;
  showAgentDetails: boolean;
  showEnquireButton: boolean;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
}

export interface DetailDisplayConfig {
  heroLayout: "split-video" | "cinema-banner" | "compact-header";
  showSummaryStrip: boolean;
  showStickyEnquiry: boolean;
  showBreadcrumbs: boolean;
  showApprovalBadgesInHero: boolean;
  summaryFields: string[];
  activePreviewRole: ViewerRole;
}

export interface AgentDisplayConfig {
  showAvatar: boolean;
  showReraId: boolean;
  showAgency: boolean;
  showRating: boolean;
  showResponseTime: boolean;
  showDirectCall: boolean;
  showSiteVisitSlot: boolean;
  enquiryCtaLabel: string;
  officeHours: string;
}

export interface MediaDisplayConfig {
  enableInlineVideoPreview: boolean;
  showHdBadge: boolean;
  showVirtualTour: boolean;
  showReraWatermark: boolean;
  maxGalleryPhotos: number;
  defaultMediaTab: "video" | "photos" | "floor-plans";
}

export interface SeoConfig {
  titleTemplate: string;
  descriptionTemplate: string;
  slugPattern: string;
  enableSchemaMarkup: boolean;
  enableOpenGraph: boolean;
  allowIndexing: boolean;
}

export interface LeadCaptureField {
  id: string;
  label: string;
  enabled: boolean;
  required: boolean;
}

export interface CrmFieldMapping {
  id: string;
  sourceField: string;
  crmField: string;
  enabled: boolean;
}

export interface LeadsCrmConfig {
  crmProvider: "LeadSquared" | "Salesforce" | "HubSpot" | "Zoho CRM" | "Webhook API";
  routingRule: "By Property Type" | "Round Robin" | "Dedicated Project Desk" | "Geo-Corridor";
  webhookEndpoint: string;
  autoAssignAgent: boolean;
  captureUtmParams: boolean;
  leadFields: LeadCaptureField[];
  mappings: CrmFieldMapping[];
}

export interface ProjectModuleConfig {
  version: number;
  propertyTypes: PropertyTypeConfig[];
  sections: ProjectSectionConfig[];
  customFields: ProjectCustomField[];
  templates: PropertyTemplateConfig[];
  tabs: ProjectTabConfig[];
  tabsByPropertyType: Record<string, ProjectTabConfig[]>;
  sectionTabsByPropertyType: Record<string, Record<string, string>>;
  listingCard: ListingCardConfig;
  detailDisplay: DetailDisplayConfig;
  agent: AgentDisplayConfig;
  media: MediaDisplayConfig;
  seo: SeoConfig;
  leadsCrm: LeadsCrmConfig;
}

export const ALL_VIEWER_ROLES: readonly { id: ViewerRole; label: string }[] = [
  { id: "buyer", label: "Buyer" },
  { id: "investor", label: "Investor" },
  { id: "agent", label: "Agent" },
  { id: "admin", label: "Admin" },
];

export const DEFAULT_PROPERTY_TYPES: PropertyTypeConfig[] = [
  {
    id: "flats",
    label: "Flat",
    pluralLabel: "Flats",
    category: "Residential",
    enabled: true,
    accent: "#1e3a8a",
  },
  {
    id: "villas",
    label: "Villa",
    pluralLabel: "Villas",
    category: "Residential",
    enabled: true,
    accent: "#0f766e",
  },
  {
    id: "plots",
    label: "Plot",
    pluralLabel: "Plots",
    category: "Land",
    enabled: true,
    accent: "#047857",
  },
  {
    id: "farm-lands",
    label: "Farm Land",
    pluralLabel: "Farm Lands",
    category: "Land",
    enabled: true,
    accent: "#15803d",
  },
  {
    id: "commercial",
    label: "Commercial Property",
    pluralLabel: "Commercial Properties",
    category: "Commercial",
    enabled: true,
    accent: "#b45309",
  },
  {
    id: "independent-houses",
    label: "Independent House",
    pluralLabel: "Independent Houses",
    category: "Residential",
    enabled: true,
    accent: "#be123c",
  },
  {
    id: "office-spaces",
    label: "Office Space",
    pluralLabel: "Office Spaces",
    category: "Commercial",
    enabled: true,
    accent: "#1d4ed8",
  },
  {
    id: "retail-shops",
    label: "Retail Shop",
    pluralLabel: "Retail Shops",
    category: "Commercial",
    enabled: true,
    accent: "#7c3aed",
  },
  {
    id: "warehouses",
    label: "Warehouse",
    pluralLabel: "Warehouses",
    category: "Industrial",
    enabled: true,
    accent: "#334155",
  },
];

export const DEFAULT_SECTIONS: ProjectSectionConfig[] = [
  {
    id: "overview",
    label: "Project Overview",
    subtitle: "Executive narrative, highlights & key project metrics",
    tabId: "overview",
    visible: true,
    order: 0,
    layout: "split",
    propertyTypes: ["all"],
    roles: ["buyer", "investor", "agent", "admin"],
  },
  {
    id: "videos",
    label: "Video Gallery",
    subtitle: "Site tours, sample unit films & aerial drone briefings",
    tabId: "media",
    visible: true,
    order: 1,
    layout: "cards",
    propertyTypes: ["all"],
    roles: ["buyer", "investor", "agent", "admin"],
  },
  {
    id: "gallery",
    label: "Photo Gallery",
    subtitle: "Curated architecture, interiors, site progress & masterplan",
    tabId: "media",
    visible: true,
    order: 2,
    layout: "grid",
    propertyTypes: ["all"],
    roles: ["buyer", "investor", "agent", "admin"],
  },
  {
    id: "floor-plans",
    label: "Floor Plans & Master Layout",
    subtitle: "Interactive unit layouts, dimensions & downloadable schematics",
    tabId: "media",
    visible: true,
    order: 3,
    layout: "split",
    propertyTypes: ["all"],
    roles: ["buyer", "investor", "agent", "admin"],
  },
  {
    id: "pricing",
    label: "Pricing & Payment Plan",
    subtitle: "Unit inventory matrix, rate per sq ft & milestone schedule",
    tabId: "pricing",
    visible: true,
    order: 4,
    layout: "table",
    propertyTypes: ["all"],
    roles: ["buyer", "investor", "agent", "admin"],
  },
  {
    id: "flat-specs",
    label: "Flat Specifications",
    subtitle: "Carpet ratio, structural specs, interiors, elevators & HVAC",
    tabId: "specs",
    visible: true,
    order: 5,
    layout: "grid",
    propertyTypes: ["flats", "independent-houses"],
    roles: ["buyer", "investor", "agent", "admin"],
  },
  {
    id: "villa-details",
    label: "Villa Details",
    subtitle: "Private lawn, plunge pool, levels, setbacks & courtyard deck",
    tabId: "specs",
    visible: true,
    order: 6,
    layout: "grid",
    propertyTypes: ["villas", "independent-houses"],
    roles: ["buyer", "investor", "agent", "admin"],
  },
  {
    id: "land-plot",
    label: "Land & Plot Details",
    subtitle: "Plot dimensions, facing, road width, FSI, zoning & soil profile",
    tabId: "specs",
    visible: true,
    order: 7,
    layout: "grid",
    propertyTypes: ["plots", "farm-lands", "villas", "independent-houses", "warehouses"],
    roles: ["buyer", "investor", "agent", "admin"],
  },
  {
    id: "commercial-details",
    label: "Commercial & Industrial Specs",
    subtitle: "Floor plate, clear height, dock bays, power backup & tenant lease",
    tabId: "specs",
    visible: true,
    order: 8,
    layout: "grid",
    propertyTypes: ["commercial", "office-spaces", "retail-shops", "warehouses"],
    roles: ["buyer", "investor", "agent", "admin"],
  },
  {
    id: "amenities",
    label: "Amenities & Facilities",
    subtitle: "Lifestyle, security, sustainability & shared infrastructure",
    tabId: "amenities",
    visible: true,
    order: 9,
    layout: "cards",
    propertyTypes: ["flats", "villas", "plots", "farm-lands", "independent-houses", "office-spaces"],
    roles: ["buyer", "investor", "agent", "admin"],
  },
  {
    id: "legal-approvals",
    label: "Legal Approvals & Compliance",
    subtitle: "RERA, DTCP, HMDA, OC/CC, land title & bank pre-approvals",
    tabId: "approvals",
    visible: true,
    order: 10,
    layout: "cards",
    propertyTypes: ["all"],
    roles: ["buyer", "investor", "agent", "admin"],
  },
  {
    id: "documents",
    label: "Documents & Brochures",
    subtitle: "RERA certificate, brochure, price sheet & legal title summary",
    tabId: "approvals",
    visible: true,
    order: 11,
    layout: "cards",
    propertyTypes: ["all"],
    roles: ["buyer", "investor", "agent", "admin"],
  },
  {
    id: "builder-architect",
    label: "Builder & Architect",
    subtitle: "Developer track record, delivered sq ft & design studio credentials",
    tabId: "approvals",
    visible: true,
    order: 12,
    layout: "split",
    propertyTypes: ["all"],
    roles: ["buyer", "investor", "agent", "admin"],
  },
  {
    id: "location",
    label: "Location & Address",
    subtitle: "Micro-market address, corridor profile & site map coordinates",
    tabId: "location",
    visible: true,
    order: 13,
    layout: "split",
    propertyTypes: ["all"],
    roles: ["buyer", "investor", "agent", "admin"],
  },
  {
    id: "connectivity",
    label: "Nearby Connectivity",
    subtitle: "Transit hubs, business parks, schools, healthcare & retail radius",
    tabId: "location",
    visible: true,
    order: 14,
    layout: "grid",
    propertyTypes: ["all"],
    roles: ["buyer", "investor", "agent", "admin"],
  },
  {
    id: "investment-insights",
    label: "Investment Insights",
    subtitle: "Appreciation trend, rental yield, comp gap & underwriting score",
    tabId: "financials",
    visible: true,
    order: 15,
    layout: "cards",
    propertyTypes: ["all"],
    roles: ["investor", "agent", "admin", "buyer"],
  },
  {
    id: "related-projects",
    label: "Related Projects",
    subtitle: "Comparable verified developments in matching corridors",
    tabId: "financials",
    visible: true,
    order: 16,
    layout: "cards",
    propertyTypes: ["all"],
    roles: ["buyer", "investor", "agent", "admin"],
  },
];

export const DEFAULT_CUSTOM_FIELDS: ProjectCustomField[] = [
  {
    id: "cf-vastu",
    key: "vastuCompliance",
    label: "Vastu Orientation",
    type: "badge",
    sectionId: "flat-specs",
    visible: true,
    showInSummary: true,
    required: false,
    order: 0,
    propertyTypes: ["flats", "villas", "plots", "independent-houses"],
    roles: ["buyer", "investor", "agent", "admin"],
    defaultValue: "East / North-East Facing",
  },
  {
    id: "cf-water-source",
    key: "waterSource",
    label: "Water & Irrigation",
    type: "text",
    sectionId: "land-plot",
    visible: true,
    showInSummary: false,
    required: false,
    order: 1,
    propertyTypes: ["plots", "farm-lands"],
    roles: ["buyer", "investor", "agent", "admin"],
    defaultValue: "Municipal + Rainwater Harvest Bore",
  },
  {
    id: "cf-cam-charges",
    key: "camCharges",
    label: "CAM / Maintenance",
    type: "currency",
    sectionId: "commercial-details",
    visible: true,
    showInSummary: true,
    required: false,
    order: 2,
    propertyTypes: ["commercial", "office-spaces", "retail-shops", "warehouses"],
    roles: ["investor", "agent", "admin", "buyer"],
    defaultValue: "₹14 / sq ft / mo",
  },
  {
    id: "cf-brokerage-tier",
    key: "channelPartnerSlab",
    label: "Channel Partner Slab",
    type: "badge",
    sectionId: "investment-insights",
    visible: true,
    showInSummary: false,
    required: false,
    order: 3,
    propertyTypes: ["all"],
    roles: ["agent", "admin"],
    defaultValue: "2.5% Direct Mandate Slab",
  },
];

export const DEFAULT_TABS: ProjectTabConfig[] = [
  { id: "overview", label: "Overview", visible: true, order: 0 },
  { id: "media", label: "Media & Plans", visible: true, order: 1 },
  { id: "pricing", label: "Pricing & Payment Plan", visible: true, order: 2 },
  { id: "specs", label: "Specifications", visible: true, order: 3 },
  { id: "amenities", label: "Amenities", visible: true, order: 4 },
  { id: "approvals", label: "Approvals & Docs", visible: true, order: 5 },
  { id: "location", label: "Location", visible: true, order: 6 },
  { id: "financials", label: "Insights", visible: true, order: 7 },
];

export const DEFAULT_TABS_BY_PROPERTY_TYPE: Record<string, ProjectTabConfig[]> = {
  flats: [
    { id: "overview", label: "Overview", visible: true, order: 0 },
    { id: "media", label: "Media & Plans", visible: true, order: 1 },
    { id: "pricing", label: "Pricing & Payment Plan", visible: true, order: 2 },
    { id: "specs", label: "Flat Specs", visible: true, order: 3 },
    { id: "amenities", label: "Amenities", visible: true, order: 4 },
    { id: "approvals", label: "Approvals & Docs", visible: true, order: 5 },
    { id: "location", label: "Location", visible: true, order: 6 },
    { id: "financials", label: "Insights", visible: true, order: 7 },
  ],
  villas: [
    { id: "overview", label: "Overview", visible: true, order: 0 },
    { id: "media", label: "Media & Plans", visible: true, order: 1 },
    { id: "pricing", label: "Pricing & Payment Plan", visible: true, order: 2 },
    { id: "specs", label: "Villa & Plot Specs", visible: true, order: 3 },
    { id: "amenities", label: "Club & Amenities", visible: true, order: 4 },
    { id: "approvals", label: "Approvals & Docs", visible: true, order: 5 },
    { id: "location", label: "Location", visible: true, order: 6 },
    { id: "financials", label: "Insights", visible: true, order: 7 },
  ],
  plots: [
    { id: "overview", label: "Overview", visible: true, order: 0 },
    { id: "media", label: "Media & Layout", visible: true, order: 1 },
    { id: "pricing", label: "Pricing & Payment Plan", visible: true, order: 2 },
    { id: "specs", label: "Plot Details", visible: true, order: 3 },
    { id: "amenities", label: "Amenities & Infra", visible: true, order: 4 },
    { id: "approvals", label: "HMDA & Docs", visible: true, order: 5 },
    { id: "location", label: "Location", visible: true, order: 6 },
    { id: "financials", label: "Insights", visible: true, order: 7 },
  ],
  "farm-lands": [
    { id: "overview", label: "Overview", visible: true, order: 0 },
    { id: "media", label: "Estate Media", visible: true, order: 1 },
    { id: "pricing", label: "Pricing & Payment Plan", visible: true, order: 2 },
    { id: "specs", label: "Land & Soil", visible: true, order: 3 },
    { id: "amenities", label: "Estate Amenities", visible: true, order: 4 },
    { id: "approvals", label: "7/12 & Docs", visible: true, order: 5 },
    { id: "location", label: "Location", visible: true, order: 6 },
    { id: "financials", label: "Insights", visible: true, order: 7 },
  ],
  commercial: [
    { id: "overview", label: "Overview", visible: true, order: 0 },
    { id: "media", label: "Media & Floor Plates", visible: true, order: 1 },
    { id: "pricing", label: "Pricing & Payment Plan", visible: true, order: 2 },
    { id: "specs", label: "Commercial Specs", visible: true, order: 3 },
    { id: "approvals", label: "Approvals & Docs", visible: true, order: 4 },
    { id: "location", label: "Location", visible: true, order: 5 },
    { id: "financials", label: "Yield & Insights", visible: true, order: 6 },
    { id: "amenities", label: "Amenities", visible: false, order: 7 },
  ],
  "independent-houses": [
    { id: "overview", label: "Overview", visible: true, order: 0 },
    { id: "media", label: "Media & Plans", visible: true, order: 1 },
    { id: "pricing", label: "Pricing & Payment Plan", visible: true, order: 2 },
    { id: "specs", label: "House & Plot Specs", visible: true, order: 3 },
    { id: "amenities", label: "Private Features", visible: true, order: 4 },
    { id: "approvals", label: "GHMC & Docs", visible: true, order: 5 },
    { id: "location", label: "Location", visible: true, order: 6 },
    { id: "financials", label: "Insights", visible: true, order: 7 },
  ],
  "office-spaces": [
    { id: "overview", label: "Overview", visible: true, order: 0 },
    { id: "media", label: "Media & Floor Plates", visible: true, order: 1 },
    { id: "pricing", label: "Pricing & Payment Plan", visible: true, order: 2 },
    { id: "specs", label: "Tower Specs", visible: true, order: 3 },
    { id: "amenities", label: "Business Amenities", visible: true, order: 4 },
    { id: "approvals", label: "OC & Docs", visible: true, order: 5 },
    { id: "location", label: "Location", visible: true, order: 6 },
    { id: "financials", label: "Lease Yield", visible: true, order: 7 },
  ],
  "retail-shops": [
    { id: "overview", label: "Overview", visible: true, order: 0 },
    { id: "media", label: "Media & Plans", visible: true, order: 1 },
    { id: "pricing", label: "Pricing & Payment Plan", visible: true, order: 2 },
    { id: "specs", label: "Retail Specs", visible: true, order: 3 },
    { id: "approvals", label: "OC & Docs", visible: true, order: 4 },
    { id: "location", label: "High-Street Location", visible: true, order: 5 },
    { id: "financials", label: "Yield & Insights", visible: true, order: 6 },
    { id: "amenities", label: "Amenities", visible: false, order: 7 },
  ],
  warehouses: [
    { id: "overview", label: "Overview", visible: true, order: 0 },
    { id: "media", label: "Media & Bay Plans", visible: true, order: 1 },
    { id: "pricing", label: "Pricing & Payment Plan", visible: true, order: 2 },
    { id: "specs", label: "Logistics & Yard Specs", visible: true, order: 3 },
    { id: "approvals", label: "Industrial NOCs", visible: true, order: 4 },
    { id: "location", label: "Freight Location", visible: true, order: 5 },
    { id: "financials", label: "Yield & Insights", visible: true, order: 6 },
    { id: "amenities", label: "Amenities", visible: false, order: 7 },
  ],
};

export const DEFAULT_SECTION_TABS_BY_PROPERTY_TYPE: Record<string, Record<string, string>> = {};

export const DEFAULT_TEMPLATES: PropertyTemplateConfig[] = [
  {
    id: "tpl-highrise-flats",
    name: "Luxury High-Rise Flats",
    description: "Tailored for multi-tower apartments with flat specs, RERA, floor plans & insights.",
    propertyTypeId: "flats",
    heroLayout: "split-video",
    cardLayout: "horizontal",
    enabledSections: [
      "overview",
      "pricing",
      "flat-specs",
      "amenities",
      "legal-approvals",
      "floor-plans",
      "gallery",
      "videos",
      "documents",
      "location",
      "connectivity",
      "builder-architect",
      "investment-insights",
      "related-projects",
    ],
    summaryMetrics: ["price", "area", "config", "possession"],
  },
  {
    id: "tpl-villas-estates",
    name: "Gated Villas & Independent Homes",
    description: "Highlights villa architecture, plot ratios, private pools & landscape masterplans.",
    propertyTypeId: "villas",
    heroLayout: "cinema-banner",
    cardLayout: "horizontal",
    enabledSections: [
      "overview",
      "pricing",
      "villa-details",
      "land-plot",
      "amenities",
      "legal-approvals",
      "floor-plans",
      "gallery",
      "videos",
      "documents",
      "location",
      "connectivity",
      "builder-architect",
      "investment-insights",
      "related-projects",
    ],
    summaryMetrics: ["price", "area", "plotArea", "status"],
  },
  {
    id: "tpl-plots-farmlands",
    name: "DTCP / HMDA Plots & Farm Lands",
    description: "Focuses on land dimensions, road width, FSI, soil, clear title & layout approvals.",
    propertyTypeId: "plots",
    heroLayout: "split-video",
    cardLayout: "grid",
    enabledSections: [
      "overview",
      "pricing",
      "land-plot",
      "amenities",
      "legal-approvals",
      "floor-plans",
      "gallery",
      "videos",
      "documents",
      "location",
      "connectivity",
      "builder-architect",
      "investment-insights",
      "related-projects",
    ],
    summaryMetrics: ["price", "area", "approvals", "status"],
  },
  {
    id: "tpl-commercial-industrial",
    name: "Commercial, Office, Retail & Warehouses",
    description: "Built for institutional investors with floor plates, clear heights, docks & yields.",
    propertyTypeId: "commercial",
    heroLayout: "compact-header",
    cardLayout: "horizontal",
    enabledSections: [
      "overview",
      "pricing",
      "commercial-details",
      "land-plot",
      "amenities",
      "legal-approvals",
      "floor-plans",
      "gallery",
      "videos",
      "documents",
      "location",
      "connectivity",
      "builder-architect",
      "investment-insights",
      "related-projects",
    ],
    summaryMetrics: ["price", "area", "yield", "status"],
  },
];

export const DEFAULT_PROJECT_CONFIG: ProjectModuleConfig = {
  version: 7,
  propertyTypes: DEFAULT_PROPERTY_TYPES,
  sections: DEFAULT_SECTIONS,
  customFields: DEFAULT_CUSTOM_FIELDS,
  templates: DEFAULT_TEMPLATES,
  tabs: DEFAULT_TABS,
  tabsByPropertyType: DEFAULT_TABS_BY_PROPERTY_TYPE,
  sectionTabsByPropertyType: DEFAULT_SECTION_TABS_BY_PROPERTY_TYPE,
  listingCard: {
    layout: "horizontal",
    showVideoPreview: true,
    showThumbnailBadge: true,
    showType: true,
    showLocation: true,
    showPrice: true,
    showArea: true,
    showStatus: true,
    showHighlights: true,
    maxHighlights: 3,
    showAgentDetails: true,
    showEnquireButton: true,
    primaryCtaLabel: "View Project",
    secondaryCtaLabel: "Enquire",
  },
  detailDisplay: {
    heroLayout: "split-video",
    showSummaryStrip: true,
    showStickyEnquiry: true,
    showBreadcrumbs: true,
    showApprovalBadgesInHero: true,
    summaryFields: ["price", "area", "status", "possession", "rera"],
    activePreviewRole: "buyer",
  },
  agent: {
    showAvatar: true,
    showReraId: true,
    showAgency: true,
    showRating: true,
    showResponseTime: true,
    showDirectCall: true,
    showSiteVisitSlot: true,
    enquiryCtaLabel: "Request Call Back",
    officeHours: "9:30 AM – 8:00 PM IST · Daily",
  },
  media: {
    enableInlineVideoPreview: true,
    showHdBadge: true,
    showVirtualTour: true,
    showReraWatermark: true,
    maxGalleryPhotos: 8,
    defaultMediaTab: "video",
  },
  seo: {
    titleTemplate: "{title} by {builder} in {location} | {propertyType} · Realty Vids",
    descriptionTemplate:
      "Explore verified walkthrough videos, {approvals} approvals, floor plans, pricing ({price}) and investment insights for {title} in {location}.",
    slugPattern: "/projects/{city}/{propertyType}/{slug}",
    enableSchemaMarkup: true,
    enableOpenGraph: true,
    allowIndexing: true,
  },
  leadsCrm: {
    crmProvider: "LeadSquared",
    routingRule: "By Property Type",
    webhookEndpoint: "https://api.realtyvids.in/v1/leads/project-intake",
    autoAssignAgent: true,
    captureUtmParams: true,
    leadFields: [
      { id: "fullName", label: "Full Name", enabled: true, required: true },
      { id: "phone", label: "Phone / WhatsApp", enabled: true, required: true },
      { id: "email", label: "Email Address", enabled: true, required: false },
      { id: "budget", label: "Target Budget", enabled: true, required: false },
      { id: "visitDate", label: "Preferred Visit Date", enabled: true, required: false },
      { id: "financeRequired", label: "Home / Commercial Loan Assistance", enabled: true, required: false },
    ],
    mappings: [
      { id: "map-1", sourceField: "fullName", crmField: "mx_Lead_Name", enabled: true },
      { id: "map-2", sourceField: "phone", crmField: "Phone", enabled: true },
      { id: "map-3", sourceField: "email", crmField: "EmailAddress", enabled: true },
      { id: "map-4", sourceField: "projectTitle", crmField: "mx_Project_Name", enabled: true },
      { id: "map-5", sourceField: "propertyType", crmField: "mx_Asset_Class", enabled: true },
      { id: "map-6", sourceField: "budget", crmField: "mx_Budget_Band", enabled: true },
      { id: "map-7", sourceField: "visitDate", crmField: "mx_Site_Visit_Slot", enabled: true },
      { id: "map-8", sourceField: "agentReraId", crmField: "OwnerId_RERA", enabled: true },
    ],
  },
};

const CONFIG_STORAGE_KEY = "rv_project_module_config_v2";
const SELECTED_PROJECT_KEY = "rv_selected_project_id_v1";
const CONFIG_EVENT = "rv:project-config-updated";
const PROJECT_EVENT = "rv:selected-project-updated";

export function loadProjectConfig(): ProjectModuleConfig {
  if (typeof window === "undefined") return DEFAULT_PROJECT_CONFIG;
  try {
    const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
    if (!raw) return DEFAULT_PROJECT_CONFIG;
    const parsed = JSON.parse(raw) as Partial<ProjectModuleConfig>;
    const needsTabOrderMigration = (parsed.version ?? 0) < DEFAULT_PROJECT_CONFIG.version;
    const defaultSectionById = new Map(DEFAULT_SECTIONS.map((s) => [s.id, s]));
    const tabOrderById = new Map(DEFAULT_TABS.map((t) => [t.id, t.order]));
    const rawSections =
      Array.isArray(parsed.sections) && parsed.sections.length > 0
        ? parsed.sections.filter((s) => s.id !== "enquiry" && s.id !== "emi-calculator")
        : DEFAULT_SECTIONS;
    const migratedSections = needsTabOrderMigration
      ? rawSections
          .map((sec) => {
            const def = defaultSectionById.get(sec.id);
            if (!def) return sec;
            return {
              ...sec,
              label: sec.id === "videos" ? def.label : sec.label,
              tabId: def.tabId,
              order: def.order,
              propertyTypes: sec.id === "amenities" ? def.propertyTypes : sec.propertyTypes,
            };
          })
          .sort((a, b) => {
            const tabDiff =
              (tabOrderById.get(a.tabId) ?? Number.MAX_SAFE_INTEGER) -
              (tabOrderById.get(b.tabId) ?? Number.MAX_SAFE_INTEGER);
            return tabDiff !== 0 ? tabDiff : a.order - b.order;
          })
          .map((sec, idx) => ({ ...sec, order: idx }))
      : rawSections;
    const rawTabs =
      Array.isArray(parsed.tabs) && parsed.tabs.length > 0
        ? parsed.tabs.filter((t) => t.id !== "all")
        : DEFAULT_TABS;
    const migratedTabs = needsTabOrderMigration ? DEFAULT_TABS : rawTabs;
    const mergedTabsByPropertyType: Record<string, ProjectTabConfig[]> = {
      ...DEFAULT_TABS_BY_PROPERTY_TYPE,
    };
    if (!needsTabOrderMigration && parsed.tabsByPropertyType && typeof parsed.tabsByPropertyType === "object") {
      Object.entries(parsed.tabsByPropertyType).forEach(([typeId, list]) => {
        if (Array.isArray(list) && list.length > 0) {
          mergedTabsByPropertyType[typeId] = list
            .filter((t) => t.id !== "all")
            .map((t, idx) => ({ ...t, order: typeof t.order === "number" ? t.order : idx }));
        }
      });
    }
    const mergedSectionTabsByPropertyType: Record<string, Record<string, string>> =
      !needsTabOrderMigration &&
      parsed.sectionTabsByPropertyType &&
      typeof parsed.sectionTabsByPropertyType === "object"
        ? parsed.sectionTabsByPropertyType
        : { ...DEFAULT_SECTION_TABS_BY_PROPERTY_TYPE };
    return {
      ...DEFAULT_PROJECT_CONFIG,
      ...parsed,
      version: DEFAULT_PROJECT_CONFIG.version,
      listingCard: { ...DEFAULT_PROJECT_CONFIG.listingCard, ...(parsed.listingCard ?? {}) },
      detailDisplay: { ...DEFAULT_PROJECT_CONFIG.detailDisplay, ...(parsed.detailDisplay ?? {}) },
      agent: { ...DEFAULT_PROJECT_CONFIG.agent, ...(parsed.agent ?? {}) },
      media: { ...DEFAULT_PROJECT_CONFIG.media, ...(parsed.media ?? {}) },
      seo: { ...DEFAULT_PROJECT_CONFIG.seo, ...(parsed.seo ?? {}) },
      leadsCrm: { ...DEFAULT_PROJECT_CONFIG.leadsCrm, ...(parsed.leadsCrm ?? {}) },
      propertyTypes:
        Array.isArray(parsed.propertyTypes) && parsed.propertyTypes.length > 0
          ? parsed.propertyTypes
          : DEFAULT_PROPERTY_TYPES,
      sections: migratedSections,
      customFields: Array.isArray(parsed.customFields)
        ? parsed.customFields
        : DEFAULT_CUSTOM_FIELDS,
      templates:
        Array.isArray(parsed.templates) && parsed.templates.length > 0
          ? parsed.templates
          : DEFAULT_TEMPLATES,
      tabs: migratedTabs,
      tabsByPropertyType: mergedTabsByPropertyType,
      sectionTabsByPropertyType: mergedSectionTabsByPropertyType,
    };
  } catch {
    return DEFAULT_PROJECT_CONFIG;
  }
}

export function saveProjectConfig(next: ProjectModuleConfig): void {
  try {
    localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(next));
  } catch {}
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(CONFIG_EVENT));
  }
}

export function resetProjectConfig(): ProjectModuleConfig {
  try {
    localStorage.removeItem(CONFIG_STORAGE_KEY);
  } catch {}
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(CONFIG_EVENT));
  }
  return DEFAULT_PROJECT_CONFIG;
}

export function getSelectedProjectId(): string {
  if (typeof window === "undefined") return "proj-the-reserve";
  try {
    return localStorage.getItem(SELECTED_PROJECT_KEY) || "proj-the-reserve";
  } catch {
    return "proj-the-reserve";
  }
}

export function setSelectedProjectId(projectId: string): void {
  try {
    localStorage.setItem(SELECTED_PROJECT_KEY, projectId);
  } catch {}
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(PROJECT_EVENT, { detail: projectId }));
  }
}

export function useSelectedProjectId(): [string, (id: string) => void] {
  const [projectId, setLocalId] = useState<string>(() => getSelectedProjectId());

  useEffect(() => {
    const onChange = (e: Event) => {
      const next = (e as CustomEvent<string>).detail || getSelectedProjectId();
      setLocalId(next);
    };
    window.addEventListener(PROJECT_EVENT, onChange);
    return () => window.removeEventListener(PROJECT_EVENT, onChange);
  }, []);

  const update = useCallback((id: string) => {
    setLocalId(id);
    setSelectedProjectId(id);
  }, []);

  return [projectId, update];
}

export function useProjectConfig() {
  const [config, setConfigState] = useState<ProjectModuleConfig>(() => loadProjectConfig());

  useEffect(() => {
    const sync = () => setConfigState(loadProjectConfig());
    window.addEventListener(CONFIG_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(CONFIG_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const updateConfig = useCallback(
    (updater: ProjectModuleConfig | ((prev: ProjectModuleConfig) => ProjectModuleConfig)) => {
      setConfigState((prev) => {
        const next = typeof updater === "function" ? updater(prev) : updater;
        saveProjectConfig(next);
        return next;
      });
    },
    [],
  );

  const reset = useCallback(() => {
    const fresh = resetProjectConfig();
    setConfigState(fresh);
  }, []);

  return { config, updateConfig, reset };
}

export function reorderOrderedItems<T extends { order: number }>(
  items: readonly T[],
  fromIndex: number,
  toIndex: number,
): T[] {
  if (fromIndex === toIndex || fromIndex < 0 || toIndex < 0) return [...items];
  const sorted = [...items].sort((a, b) => a.order - b.order);
  const [moved] = sorted.splice(fromIndex, 1);
  if (!moved) return sorted;
  sorted.splice(toIndex, 0, moved);
  return sorted.map((item, idx) => ({ ...item, order: idx }));
}

export function isSectionVisibleFor(
  section: ProjectSectionConfig,
  propertyTypeId: string,
  role: ViewerRole,
): boolean {
  if (!section.visible) return false;
  const typeMatch =
    section.propertyTypes.length === 0 ||
    section.propertyTypes.includes("all") ||
    section.propertyTypes.includes(propertyTypeId);
  if (!typeMatch) return false;
  return section.roles.includes(role);
}

export function isFieldVisibleFor(
  field: ProjectCustomField,
  propertyTypeId: string,
  role: ViewerRole,
): boolean {
  if (!field.visible) return false;
  const typeMatch =
    field.propertyTypes.length === 0 ||
    field.propertyTypes.includes("all") ||
    field.propertyTypes.includes(propertyTypeId);
  if (!typeMatch) return false;
  return field.roles.includes(role);
}

export function getDefaultTabsForPropertyType(propertyTypeId: string): ProjectTabConfig[] {
  const preset = DEFAULT_TABS_BY_PROPERTY_TYPE[propertyTypeId] ?? DEFAULT_TABS;
  return preset.map((t, idx) => ({ ...t, order: idx }));
}

export function getTabsForPropertyType(
  config: ProjectModuleConfig,
  propertyTypeId: string,
): ProjectTabConfig[] {
  const source =
    config.tabsByPropertyType?.[propertyTypeId] ??
    DEFAULT_TABS_BY_PROPERTY_TYPE[propertyTypeId] ??
    config.tabs;
  return [...source]
    .filter((t) => t.id !== "all")
    .sort((a, b) => a.order - b.order);
}

export function getSectionTabForPropertyType(
  config: ProjectModuleConfig,
  section: ProjectSectionConfig,
  propertyTypeId: string,
): string {
  return config.sectionTabsByPropertyType?.[propertyTypeId]?.[section.id] ?? section.tabId;
}
