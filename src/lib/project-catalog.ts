import { useCallback, useEffect, useState } from "react";
import { AVATARS, IMAGES, VIDEOS } from "./assets";
import type { SelectedVideo, VideoFormat, VideoKind } from "./types";

export interface ProjectAgentInfo {
  name: string;
  role: string;
  agency: string;
  reraId: string;
  avatar: string;
  phone: string;
  responseTime: string;
  rating: string;
  dealsClosed: string;
  verified: boolean;
}

export interface ProjectPricingTier {
  unitType: string;
  carpetArea: string;
  superArea: string;
  priceRange: string;
  pricePerSqFt: string;
  availability: string;
}

export interface ProjectPaymentMilestone {
  stage: string;
  percentage: string;
  note: string;
}

export interface ProjectLegalApproval {
  authority: string;
  code: string;
  status: "Approved" | "Verified" | "Pre-Approved" | "In Progress";
  validUntil: string;
  note: string;
}

export interface ProjectFloorPlan {
  id: string;
  label: string;
  configuration: string;
  carpetArea: string;
  builtUpArea: string;
  facing: string;
  price: string;
  image: string;
  mediaType?: "image" | "video";
  videoSrc?: string;
  dimensions: readonly { room: string; size: string }[];
}

export interface ProjectGalleryMedia {
  id: string;
  image: string;
  mediaType?: "image" | "video";
  videoSrc?: string;
  title: string;
  category: "Exteriors" | "Interiors" | "Masterplan" | "Site Progress";
  caption: string;
}

export interface ProjectWalkthroughVideo {
  id: string;
  image: string;
  videoSrc: string;
  title: string;
  category: string;
  duration: string;
  summary: string;
  videoFormat?: VideoFormat;
}

export interface ProjectDocumentItem {
  id: string;
  title: string;
  category: "Brochure" | "RERA & Legal" | "Pricing" | "Floor Plans";
  format: string;
  size: string;
  updatedAt: string;
  verified: boolean;
}

export interface ProjectConnectivityItem {
  name: string;
  category: "Transit" | "Work Hubs" | "Schools" | "Healthcare" | "Lifestyle";
  distance: string;
  duration: string;
}

export interface ProjectInvestmentData {
  score: number;
  estIrr: string;
  rentalYield: string;
  compGap: string;
  benchmarkRate: string;
  verdict: string;
  appreciationTrend: readonly { year: string; rate: number }[];
}

export interface RealEstateProject {
  id: string;
  slug: string;
  propertyType: string;
  propertyTypeLabel: string;
  title: string;
  tagline: string;
  builderName: string;
  location: string;
  city: string;
  price: string;
  pricePerSqFt: string;
  area: string;
  status: string;
  possession: string;
  primaryApprovalBadge: string;
  reraNumber: string;
  thumbnail: string;
  videoSrc: string;
  primaryMediaType?: "video" | "image";
  videoCount: number;
  videoDuration: string;
  highlights: readonly string[];
  agent: ProjectAgentInfo;
  overview: {
    summary: string;
    totalUnits: string;
    landParcel: string;
    density: string;
    ownership: string;
  };
  pricingTiers: readonly ProjectPricingTier[];
  paymentPlan: readonly ProjectPaymentMilestone[];
  locationInfo: {
    address: string;
    microMarket: string;
    pincode: string;
    coordinates: string;
    corridorTag: string;
    mapImage: string;
  };
  landPlotDetails: readonly { label: string; value: string }[];
  flatSpecs: readonly { label: string; value: string }[];
  villaDetails: readonly { label: string; value: string }[];
  commercialDetails: readonly { label: string; value: string }[];
  amenities: readonly { category: string; items: readonly string[] }[];
  builderProfile: {
    name: string;
    founded: string;
    deliveredArea: string;
    completedProjects: string;
    onTimeRecord: string;
    bio: string;
  };
  architectProfile: {
    name: string;
    studio: string;
    headquarters: string;
    signatureStyle: string;
    bio: string;
  };
  legalApprovals: readonly ProjectLegalApproval[];
  floorPlans: readonly ProjectFloorPlan[];
  gallery: readonly ProjectGalleryMedia[];
  videos: readonly ProjectWalkthroughVideo[];
  documents: readonly ProjectDocumentItem[];
  connectivity: readonly ProjectConnectivityItem[];
  investmentInsights: ProjectInvestmentData;
  emiDefaults: {
    propertyPriceLakhs: number;
    downPaymentPct: number;
    interestRate: number;
    tenureYears: number;
  };
  customFieldValues: Record<string, string>;
}

const FLATS_GALLERY: readonly ProjectGalleryMedia[] = [
  {
    id: "flat-gal-1",
    image: IMAGES.tower,
    title: "54-Storey Seafront Elevation",
    category: "Exteriors",
    caption: "Sleek curtain-wall glass facade engineered for coastal wind loads.",
  },
  {
    id: "flat-gal-2",
    image: IMAGES.interior,
    title: "Column-Free Living & Sky Deck",
    category: "Interiors",
    caption: "11.6 ft clear slab height opening to an unobstructed sea-facing deck.",
  },
  {
    id: "flat-gal-3",
    image: IMAGES.lounge,
    title: "Level 42 Residents Sky Club",
    category: "Interiors",
    caption: "Elevated private dining salon, wine vault, and sunset observatory.",
  },
  {
    id: "flat-gal-4",
    image: IMAGES.skyline,
    title: "Worli Sea Face Panorama",
    category: "Masterplan",
    caption: "270-degree views spanning the Arabian Sea and Bandra-Worli Sea Link.",
  },
];

const FLATS_VIDEOS: readonly ProjectWalkthroughVideo[] = [
  {
    id: "flat-vid-1",
    image: IMAGES.tower,
    videoSrc: VIDEOS.feedBanner,
    title: "Tower Elevation & Sea Deck Film",
    category: "Flagship Film",
    duration: "02:54",
    summary: "Architectural tour of the podium arrival, private lift foyer & sea deck.",
  },
  {
    id: "flat-vid-2",
    image: IMAGES.interior,
    videoSrc: VIDEOS.preview,
    title: "Inside the 4 BHK Corner Residence",
    category: "Sample Flat",
    duration: "04:40",
    summary: "Walkthrough of Statuario marble living, Poggenpohl kitchen & master suite.",
  },
];

const FARM_GALLERY: readonly ProjectGalleryMedia[] = [
  {
    id: "farm-gal-1",
    image: IMAGES.discover09,
    title: "Mature Mango & Teak Orchards",
    category: "Exteriors",
    caption: "60 fruit-bearing Alphonso mango and Malabar neem trees per parcel.",
  },
  {
    id: "farm-gal-2",
    image: IMAGES.discover12,
    title: "Bamboo-Hedged Farm Trails",
    category: "Masterplan",
    caption: "9m gravelled internal avenues connecting valley streams and orchard pads.",
  },
  {
    id: "farm-gal-3",
    image: IMAGES.aerial,
    title: "Sahyadri Foothill Topography",
    category: "Masterplan",
    caption: "42-acre contiguous valley estate with natural watershed check-dams.",
  },
  {
    id: "farm-gal-4",
    image: IMAGES.discover05,
    title: "Optional Eco-Cottage Retreat",
    category: "Interiors",
    caption: "Turnkey stone-and-timber weekend cottage option on 10% footprint.",
  },
];

const FARM_VIDEOS: readonly ProjectWalkthroughVideo[] = [
  {
    id: "farm-vid-1",
    image: IMAGES.discover09,
    videoSrc: VIDEOS.discoverPrimary,
    title: "Karjat Valley & Orchard Drone Tour",
    category: "Estate Aerial",
    duration: "03:04",
    summary: "Survey of the stream frontage, drip irrigation lines & planted orchards.",
  },
  {
    id: "farm-vid-2",
    image: IMAGES.discover05,
    videoSrc: VIDEOS.discoverSecondary,
    title: "7/12 Title & Eco-Cottage Briefing",
    category: "Legal & Design",
    duration: "03:45",
    summary: "Agronomy care model, fencing standards & weekend cottage layouts.",
  },
];

const PLOTS_GALLERY: readonly ProjectGalleryMedia[] = [
  {
    id: "plot-gal-1",
    image: IMAGES.discover05,
    title: "60 ft CC Avenue & Landscaping",
    category: "Exteriors",
    caption: "Completed concrete internal roads with underground 11kV power ducts.",
  },
  {
    id: "plot-gal-2",
    image: IMAGES.aerial,
    title: "34-Acre HMDA Final Layout",
    category: "Masterplan",
    caption: "44% open parks, central boulevard & storm-water drainage grid.",
  },
  {
    id: "plot-gal-3",
    image: IMAGES.pool,
    title: "18,000 Sq Ft Operational Clubhouse",
    category: "Interiors",
    caption: "Swimming pool, banquet lawn, and co-working pavilion ready on day one.",
  },
  {
    id: "plot-gal-4",
    image: IMAGES.discover12,
    title: "3.2-Acre Central Park Loop",
    category: "Exteriors",
    caption: "Native Miyawaki tree belt and jogging circuit inside the gated enclave.",
  },
];

const PLOTS_VIDEOS: readonly ProjectWalkthroughVideo[] = [
  {
    id: "plot-vid-1",
    image: IMAGES.discover05,
    videoSrc: VIDEOS.opportunitiesBanner,
    title: "HMDA Layout & Infrastructure Walkthrough",
    category: "Site Audit",
    duration: "02:38",
    summary: "On-ground inspection of roads, water tanks, power ducts & clubhouse.",
  },
  {
    id: "plot-vid-2",
    image: IMAGES.aerial,
    videoSrc: VIDEOS.insightsBanner,
    title: "Mokila – Neopolis Corridor Growth Map",
    category: "Location Brief",
    duration: "04:15",
    summary: "ORR Exit 11 connectivity and comparative land appreciation analysis.",
  },
];

const COMMERCIAL_GALLERY: readonly ProjectGalleryMedia[] = [
  {
    id: "com-gal-1",
    image: IMAGES.skyline,
    title: "Grade-A Glass & Steel Facade",
    category: "Exteriors",
    caption: "LEED Platinum commercial envelope with high-efficiency double glazing.",
  },
  {
    id: "com-gal-2",
    image: IMAGES.lounge,
    title: "Triple-Height Executive Arrival",
    category: "Interiors",
    caption: "Destination-controlled elevator core and corporate concierge lobby.",
  },
  {
    id: "com-gal-3",
    image: IMAGES.city,
    title: "Central Business District Access",
    category: "Masterplan",
    caption: "Direct metro and arterial highway frontage for enterprise teams.",
  },
  {
    id: "com-gal-4",
    image: IMAGES.discover11,
    title: "Flexible Column-Free Floor Plate",
    category: "Site Progress",
    caption: "Warm-shell and pre-leased institutional configurations ready for handover.",
  },
];

const COMMERCIAL_VIDEOS: readonly ProjectWalkthroughVideo[] = [
  {
    id: "com-vid-1",
    image: IMAGES.skyline,
    videoSrc: VIDEOS.preview,
    title: "Institutional Asset & Lease Walkthrough",
    category: "Asset Brief",
    duration: "03:15",
    summary: "Tour of typical floor plates, MEP redundancy & tenant fit-out quality.",
  },
  {
    id: "com-vid-2",
    image: IMAGES.city,
    videoSrc: VIDEOS.insightsBanner,
    title: "Yield, Escalation & Tenant Covenant Review",
    category: "Financials",
    duration: "04:50",
    summary: "Breakdown of net lease yield, CAM efficiency & micro-market vacancy.",
  },
];

const DEFAULT_GALLERY_SET: readonly ProjectGalleryMedia[] = [
  {
    id: "gal-1",
    image: IMAGES.pool,
    title: "Central Plunge Courtyard",
    category: "Exteriors",
    caption: "25-metre infinity lap pool bordered by mature frangipani groves.",
  },
  {
    id: "gal-2",
    image: IMAGES.interior,
    title: "Double-Height Living Room",
    category: "Interiors",
    caption: "Cross-ventilated living volume opening to a shaded veranda.",
  },
  {
    id: "gal-3",
    image: IMAGES.lounge,
    title: "Members Clubhouse Lounge",
    category: "Interiors",
    caption: "Residents-only library bar, private dining studio & concierge lounge.",
  },
  {
    id: "gal-4",
    image: IMAGES.aerial,
    title: "Masterplan Aerial View",
    category: "Masterplan",
    caption: "Low-density layout preserving open green canopy and internal avenues.",
  },
  {
    id: "gal-5",
    image: IMAGES.discover03,
    title: "Signature Elevation",
    category: "Exteriors",
    caption: "Natural stone cladding shaded by deep recessed architectural eaves.",
  },
  {
    id: "gal-6",
    image: IMAGES.discover07,
    title: "Principal Suite Deck",
    category: "Interiors",
    caption: "Corner glass sliders framing uninterrupted horizon views.",
  },
  {
    id: "gal-7",
    image: IMAGES.discover09,
    title: "Wellness & Spa Pavilion",
    category: "Site Progress",
    caption: "Completed structural shell for timber wellness pavilion & hydrotherapy deck.",
  },
  {
    id: "gal-8",
    image: IMAGES.discover12,
    title: "Botanical Perimeter Loop",
    category: "Masterplan",
    caption: "Car-free jogging and cycling track weaving through landscaped gardens.",
  },
];

const DEFAULT_VIDEOS_SET: readonly ProjectWalkthroughVideo[] = [
  {
    id: "vid-flagship",
    image: IMAGES.pool,
    videoSrc: VIDEOS.discoverPrimary,
    title: "Full Project Walkthrough Film",
    category: "Flagship Film",
    duration: "03:42",
    summary: "Dawn-to-dusk visual tour across entrance arrival, amenities & residences.",
  },
  {
    id: "vid-sample",
    image: IMAGES.interior,
    videoSrc: VIDEOS.preview,
    title: "Inside the Sample Residence",
    category: "Interior Tour",
    duration: "05:18",
    summary: "Detailed room proportions, finish quality, kitchen layout & balcony depth.",
  },
  {
    id: "vid-design",
    image: IMAGES.lounge,
    videoSrc: VIDEOS.feedBanner,
    title: "Architecture & Material Brief",
    category: "Architecture",
    duration: "04:12",
    summary: "Structural glazing, acoustic specs, MEP engineering & facade durability.",
  },
  {
    id: "vid-drone",
    image: IMAGES.aerial,
    videoSrc: VIDEOS.insightsBanner,
    title: "Aerial Corridor & Site Progress",
    category: "Drone Audit",
    duration: "06:05",
    summary: "Surrounding infrastructure, approach roads & verified construction progress.",
  },
];

export const REAL_ESTATE_PROJECTS: readonly RealEstateProject[] = [
  {
    id: "proj-the-reserve",
    slug: "the-reserve-alibaug",
    propertyType: "villas",
    propertyTypeLabel: "Villa",
    title: "The Reserve Coastal Villas",
    tagline: "Private sanctuary shaped around preserved tropical gardens and unhurried coastal living.",
    builderName: "Lodha Luxury",
    location: "Mandwa – Alibaug",
    city: "Mumbai MMR",
    price: "₹4.25 – 9.20 Cr",
    pricePerSqFt: "₹23,400 / sq ft",
    area: "2,540 – 3,480 sq ft",
    status: "Under Construction",
    possession: "Dec 2027",
    primaryApprovalBadge: "MahaRERA Verified",
    reraNumber: "P52000047219",
    thumbnail: IMAGES.pool,
    videoSrc: VIDEOS.discoverPrimary,
    videoCount: 12,
    videoDuration: "03:42",
    highlights: [
      "18-acre gated estate with 78% open tree cover",
      "Private heated plunge pool & shaded courtyard",
      "20 mins from Mandwa Ro-Ro Ferry Terminal",
      "Clear NA freehold land title · OC Milestone on track",
    ],
    agent: {
      name: "Rhea Mehta",
      role: "Lead Estate Advisor",
      agency: "Realty Vids Advisory Desk",
      reraId: "A51900031402",
      avatar: AVATARS.rheaMehta,
      phone: "+91 98204 51290",
      responseTime: "Replies in 8 mins",
      rating: "4.9",
      dealsClosed: "64 Villas Closed",
      verified: true,
    },
    overview: {
      summary:
        "The Reserve brings 42 low-density private villas set across 18 acres of preserved coastal orchards in Alibaug. Designed for multi-generational end-use and high-yield luxury hospitality, every villa pairs hand-dressed basalt architecture with deep teak verandas and zero shared walls.",
      totalUnits: "42 Private Villas",
      landParcel: "18.2 Acres",
      density: "2.3 Villas / Acre",
      ownership: "Freehold NA Land + Villa",
    },
    pricingTiers: [
      {
        unitType: "3 BHK Courtyard Villa",
        carpetArea: "1,980 sq ft",
        superArea: "2,540 sq ft",
        priceRange: "₹4.25 – 5.40 Cr",
        pricePerSqFt: "₹21,260 / sq ft",
        availability: "6 Units Left",
      },
      {
        unitType: "4 BHK Pool Villa",
        carpetArea: "2,540 sq ft",
        superArea: "3,120 sq ft",
        priceRange: "₹6.10 – 7.80 Cr",
        pricePerSqFt: "₹23,800 / sq ft",
        availability: "4 Units Left",
      },
      {
        unitType: "5 BHK Signature Estate",
        carpetArea: "3,180 sq ft",
        superArea: "3,480 sq ft",
        priceRange: "₹9.20 Cr",
        pricePerSqFt: "₹26,435 / sq ft",
        availability: "2 Units Left",
      },
    ],
    paymentPlan: [
      { stage: "Booking & Allotment", percentage: "10%", note: "Token + Agreement Registration" },
      { stage: "Plinth & RCC Superstructure", percentage: "35%", note: "Linked to verified site slabs" },
      { stage: "Masonry, MEP & Plunge Pool", percentage: "35%", note: "Includes facade stone finish" },
      { stage: "OC Receipt & Handover", percentage: "20%", note: "Post snagging inspection" },
    ],
    locationInfo: {
      address: "Plot 14, Sasawane–Mandwa Coastal Road, Alibaug, Raigad, Maharashtra",
      microMarket: "Mandwa – Sasawane Coastal Belt",
      pincode: "402201",
      coordinates: "18.7652° N, 72.8814° E",
      corridorTag: "MTHL + Ro-Ro Growth Corridor",
      mapImage: IMAGES.aerial,
    },
    landPlotDetails: [
      { label: "Individual Plot Size", value: "450 – 780 sq yd (4,050 – 7,020 sq ft)" },
      { label: "Plot Orientation", value: "East & North-East Vastu Compliant" },
      { label: "Internal Avenue Width", value: "12m & 9m Underground Utility Roads" },
      { label: "Land Conversion", value: "Collector NA Approved · Clear Freehold" },
      { label: "Permissible FSI", value: "0.75 Low-Density Coastal Cap" },
      { label: "Boundary & Security", value: "3m Stone Compound + Perimeter LiDAR" },
    ],
    flatSpecs: [
      { label: "Flooring", value: "Italian Travertine Marble & Burma Teak Deck" },
      { label: "Ceiling Height", value: "12 ft Ground / 22 ft Double-Height Living" },
      { label: "Glazing", value: "Schüco Hurricane-Rated Acoustic Sliders" },
      { label: "HVAC", value: "Daikin VRV Concealed Climate System" },
    ],
    villaDetails: [
      { label: "Villa Levels", value: "G + 1 + Landscaped Sunset Terrace" },
      { label: "Private Pool", value: "28 ft × 11 ft Heated Plunge Pool Included" },
      { label: "Private Garden Lawn", value: "1,650 sq ft Native Tropical Orchard" },
      { label: "Car Parking", value: "3 Covered EV-Ready Bays per Villa" },
      { label: "Staff & Utility Wing", value: "Independent Entry Staff Suite + Laundry" },
      { label: "Backup & Solar", value: "10 kW Rooftop Solar + 100% DG Backup" },
    ],
    commercialDetails: [
      { label: "Hospitality Rental Pool", value: "Optional Managed Luxury Villa Desk" },
      { label: "Gross Holiday Yield", value: "6.4% – 7.8% Seasonal Occupancy" },
    ],
    amenities: [
      {
        category: "Wellness & Leisure",
        items: ["Members Wellness Pavilion", "Hydrotherapy Spa Deck", "25m Lap Pool", "Private Chef's Table"],
      },
      {
        category: "Nature & Recreation",
        items: ["1.4 km Shaded Botanical Trail", "Organic Orchard Gardens", "Tennis & Padel Court", "Kids Eco-Play"],
      },
      {
        category: "Services & Security",
        items: ["24/7 Estate Concierge", "Mandwa Jetty Buggy Shuttle", "Dedicated EV Fast Chargers", "3-Tier Access"],
      },
    ],
    builderProfile: {
      name: "Lodha Luxury",
      founded: "1980",
      deliveredArea: "95M+ sq ft Delivered",
      completedProjects: "42 Landmark Estates",
      onTimeRecord: "96% On-Schedule Delivery",
      bio: "India's foremost luxury residential developer known for landmark seafront towers, conservation estates, and institutional construction quality.",
    },
    architectProfile: {
      name: "Ar. Mira Shah & Partners",
      studio: "Studio Ardete Coastal",
      headquarters: "Mumbai & Singapore",
      signatureStyle: "Tropical Modernism · Basalt & Timber",
      bio: "Award-winning architectural practice focused on climate-responsive courtyards, passive cross-ventilation, and regionally sourced masonry.",
    },
    legalApprovals: [
      {
        authority: "MahaRERA",
        code: "P52000047219",
        status: "Approved",
        validUntil: "Dec 2027",
        note: "Escrow account verified; quarterly progress filings up to date.",
      },
      {
        authority: "Raigad Collector NA Order",
        code: "NA-ALBG-2023/8841",
        status: "Verified",
        validUntil: "Perpetual",
        note: "Non-agricultural freehold residential conversion verified.",
      },
      {
        authority: "CRZ & Environmental Clearance",
        code: "SEIAA-MH-00921",
        status: "Approved",
        validUntil: "Active",
        note: "Zero-discharge STP and 100% rainwater harvesting compliant.",
      },
      {
        authority: "Bank APF Approvals",
        code: "HDFC · ICICI · SBI · Kotak",
        status: "Pre-Approved",
        validUntil: "Active",
        note: "Up to 80% LTV financing cleared on registered agreement.",
      },
    ],
    floorPlans: [
      {
        id: "fp-3bhk",
        label: "3 BHK Courtyard Villa",
        configuration: "3 Beds · 3.5 Baths · Plunge Pool",
        carpetArea: "1,980 sq ft",
        builtUpArea: "2,540 sq ft",
        facing: "East Facing",
        price: "₹4.25 Cr",
        image: IMAGES.interior,
        dimensions: [
          { room: "Double-Height Living", size: "24'0\" × 18'6\"" },
          { room: "Master Suite + Deck", size: "18'0\" × 15'0\"" },
          { room: "Courtyard Plunge Pool", size: "22'0\" × 10'0\"" },
          { room: "Kitchen + Wet Utility", size: "15'6\" × 11'0\"" },
        ],
      },
      {
        id: "fp-4bhk",
        label: "4 BHK Pool Villa",
        configuration: "4 Beds · 4.5 Baths · Staff Suite",
        carpetArea: "2,540 sq ft",
        builtUpArea: "3,120 sq ft",
        facing: "North-East Facing",
        price: "₹6.10 Cr",
        image: IMAGES.lounge,
        dimensions: [
          { room: "Great Room & Dining", size: "28'0\" × 20'0\"" },
          { room: "Principal Suite", size: "20'0\" × 16'0\"" },
          { room: "Guest Garden Suite", size: "16'0\" × 14'0\"" },
          { room: "Sunset Terrace Lounge", size: "26'0\" × 14'6\"" },
        ],
      },
      {
        id: "fp-5bhk",
        label: "5 BHK Signature Estate",
        configuration: "5 Beds · 6 Baths · Private Orchard",
        carpetArea: "3,180 sq ft",
        builtUpArea: "3,480 sq ft",
        facing: "East Corner Plot",
        price: "₹9.20 Cr",
        image: IMAGES.pool,
        dimensions: [
          { room: "Pavilion Living Hall", size: "32'0\" × 22'0\"" },
          { room: "Primary Wing + Study", size: "24'0\" × 18'0\"" },
          { room: "Infinity Pool & Cabana", size: "28'0\" × 12'0\"" },
          { room: "Show Kitchen & Pantry", size: "18'0\" × 13'6\"" },
        ],
      },
    ],
    gallery: DEFAULT_GALLERY_SET,
    videos: DEFAULT_VIDEOS_SET,
    documents: [
      {
        id: "doc-1",
        title: "The Reserve Master Brochure & Specifications",
        category: "Brochure",
        format: "PDF",
        size: "14.2 MB",
        updatedAt: "Nov 2026",
        verified: true,
      },
      {
        id: "doc-2",
        title: "MahaRERA Registration Certificate (P52000047219)",
        category: "RERA & Legal",
        format: "PDF",
        size: "2.4 MB",
        updatedAt: "Oct 2026",
        verified: true,
      },
      {
        id: "doc-3",
        title: "All-Inclusive Cost Sheet & Payment Schedule",
        category: "Pricing",
        format: "PDF",
        size: "1.1 MB",
        updatedAt: "Dec 2026",
        verified: true,
      },
      {
        id: "doc-4",
        title: "30-Year Land Title Search & NA Order Summary",
        category: "RERA & Legal",
        format: "PDF",
        size: "3.8 MB",
        updatedAt: "Sep 2026",
        verified: true,
      },
      {
        id: "doc-5",
        title: "Dimensioned Villa Floor Plans Booklet",
        category: "Floor Plans",
        format: "PDF",
        size: "8.6 MB",
        updatedAt: "Nov 2026",
        verified: true,
      },
    ],
    connectivity: [
      { name: "Mandwa Ro-Ro Ferry Terminal", category: "Transit", distance: "9.4 km", duration: "18 min" },
      { name: "Atal Setu (MTHL) Chirle Exit", category: "Transit", distance: "38 km", duration: "45 min" },
      { name: "South Mumbai via Speedboat", category: "Work Hubs", distance: "Sea Route", duration: "55 min" },
      { name: "Kihim Beach & Sailing Club", category: "Lifestyle", distance: "5.2 km", duration: "12 min" },
      { name: "Alibaug Civil & Apollo Clinic", category: "Healthcare", distance: "8.1 km", duration: "16 min" },
      { name: "St. Mary's & RCF International School", category: "Schools", distance: "7.5 km", duration: "15 min" },
    ],
    investmentInsights: {
      score: 94,
      estIrr: "15.4% Est. IRR",
      rentalYield: "6.8% Holiday Yield",
      compGap: "-9.5% vs Comps",
      benchmarkRate: "₹25,900 / sq ft Area Avg",
      verdict:
        "Strong capital appreciation catalyst driven by Atal Setu (MTHL), Virar–Alibaug Multimodal Corridor, and scarce NA gated villa supply.",
      appreciationTrend: [
        { year: "2022", rate: 15200 },
        { year: "2023", rate: 17400 },
        { year: "2024", rate: 19800 },
        { year: "2025", rate: 21900 },
        { year: "2026", rate: 23400 },
      ],
    },
    emiDefaults: {
      propertyPriceLakhs: 425,
      downPaymentPct: 20,
      interestRate: 8.65,
      tenureYears: 20,
    },
    customFieldValues: {
      vastuCompliance: "100% East / North-East Facing",
      waterSource: "Dual Bore + 40 KL Rainwater Cistern",
      channelPartnerSlab: "2.5% Direct Mandate Slab",
    },
  },
  {
    id: "proj-aurelia-worli",
    slug: "aurelia-residences-worli",
    propertyType: "flats",
    propertyTypeLabel: "Flat",
    title: "Aurelia Sky Residences",
    tagline: "Full-floor seafront residences with cantilevered sky decks overlooking the Arabian Sea.",
    builderName: "K Raheja Corp",
    location: "Worli Sea Face",
    city: "Mumbai",
    price: "₹6.80 – 12.40 Cr",
    pricePerSqFt: "₹74,500 / sq ft",
    area: "1,820 – 3,150 sq ft",
    status: "New Launch",
    possession: "Dec 2028",
    primaryApprovalBadge: "MahaRERA · IGBC Gold",
    reraNumber: "P51900051822",
    thumbnail: IMAGES.tower,
    videoSrc: VIDEOS.feedBanner,
    videoCount: 8,
    videoDuration: "02:54",
    highlights: [
      "Only 2 residences per floor · Private lift foyer",
      "Unobstructed 270° Arabian Sea & Bandra-Worli Sea Link views",
      "54-storey glass & stone tower · 45,000 sq ft Sky Club",
      "6 mins to Worli Coastal Road interchange",
    ],
    agent: {
      name: "Mira Shah",
      role: "Luxury Residences Director",
      agency: "South Mumbai Private Desk",
      reraId: "A51900028910",
      avatar: AVATARS.miraShah,
      phone: "+91 98211 77430",
      responseTime: "Replies in 5 mins",
      rating: "4.9",
      dealsClosed: "112 Towers Sold",
      verified: true,
    },
    overview: {
      summary:
        "Aurelia Sky Residences rises 54 storeys along Worli's seafront promenade, delivering column-free 3 & 4 BHK sky apartments with 11.6 ft floor-to-ceiling glass, private elevator lobbies, and LEED Gold acoustic glazing.",
      totalUnits: "104 Sky Residences",
      landParcel: "2.8 Acres",
      density: "2 Units / Floor",
      ownership: "Freehold Co-operative Society",
    },
    pricingTiers: [
      {
        unitType: "3 BHK Sea View",
        carpetArea: "1,820 sq ft",
        superArea: "2,460 sq ft",
        priceRange: "₹6.80 – 8.10 Cr",
        pricePerSqFt: "₹72,800 / sq ft",
        availability: "9 Units Left",
      },
      {
        unitType: "4 BHK Corner Sky Deck",
        carpetArea: "2,480 sq ft",
        superArea: "3,310 sq ft",
        priceRange: "₹9.60 – 12.40 Cr",
        pricePerSqFt: "₹76,200 / sq ft",
        availability: "5 Units Left",
      },
    ],
    paymentPlan: [
      { stage: "Booking Amount", percentage: "10%", note: "Allotment & RERA Agreement" },
      { stage: "Excavation & Podium Slabs", percentage: "25%", note: "Floors 1–12 completed" },
      { stage: "Habitable Floors 13–54", percentage: "45%", note: "Per 6-slab milestones" },
      { stage: "Facade, Fit-outs & OC", percentage: "20%", note: "On Occupancy Certificate" },
    ],
    locationInfo: {
      address: "Dr. Annie Besant Road, Worli Sea Face, Mumbai, Maharashtra",
      microMarket: "Worli Sea Face – Lower Parel",
      pincode: "400018",
      coordinates: "19.0085° N, 72.8156° E",
      corridorTag: "Mumbai Coastal Road Prime Zone",
      mapImage: IMAGES.skyline,
    },
    landPlotDetails: [
      { label: "Total Site Area", value: "2.8 Acres Corner Freehold" },
      { label: "Podium & Open Space", value: "62% Elevated Landscaped Podium" },
    ],
    flatSpecs: [
      { label: "Carpet Efficiency", value: "74% RERA Net Usable Ratio" },
      { label: "Floor-to-Floor Height", value: "11.6 ft Clear Slab Height" },
      { label: "Elevators", value: "4 High-Speed Mitsubishi Passenger + 2 Service" },
      { label: "Flooring", value: "Book-Matched Statuario Marble in Living & Dining" },
      { label: "Kitchen", value: "Poggenpohl Modular + Gaggenau Built-In Suite" },
      { label: "Windows & Acoustics", value: "Double-Glazed Low-E Acoustic Glass (42 dB)" },
      { label: "Parking Ratio", value: "3 Automated Tower Bays per 4 BHK" },
      { label: "Smart Home", value: "KNX Lighting, Biometric Foyer & App Valet" },
    ],
    villaDetails: [],
    commercialDetails: [],
    amenities: [
      {
        category: "Sky Club (Level 42)",
        items: ["Temperature-Controlled Infinity Pool", "Sky Observatory Deck", "Private Cinema", "Cigar & Wine Library"],
      },
      {
        category: "Fitness & Sport",
        items: ["Technogym Studio", "Squash & Indoor Badminton", "Pilates & Recovery Room", "Golf Simulator"],
      },
      {
        category: "Family & Security",
        items: ["Les Clefs d'Or Concierge", "Kids STEM Lounge", "Visitor Valet Drop-off", "Biometric Lift Control"],
      },
    ],
    builderProfile: {
      name: "K Raheja Corp Homes",
      founded: "1956",
      deliveredArea: "48M+ sq ft Delivered",
      completedProjects: "60+ Residential & Commercial Icons",
      onTimeRecord: "98% RERA Delivery Compliance",
      bio: "Seven-decade Indian real estate conglomerate spanning luxury residences, Mindspace Grade-A business parks, and hospitality.",
    },
    architectProfile: {
      name: "Ar. Karan Verma",
      studio: "Foster & Pacific Design Collective",
      headquarters: "Mumbai & London",
      signatureStyle: "High-Rise Coastal Glass Architecture",
      bio: "Specializes in wind-tunnel engineered seafront skyscrapers maximizing natural daylight and glare-free panoramic glazing.",
    },
    legalApprovals: [
      {
        authority: "MahaRERA",
        code: "P51900051822",
        status: "Approved",
        validUntil: "Dec 2028",
        note: "100% land title clear; zero litigation reported.",
      },
      {
        authority: "BMC IOD & CC",
        code: "CE/8419/WS/CC-2025",
        status: "Approved",
        validUntil: "Full Height CC",
        note: "Commencement certificate secured up to 54th habitable storey.",
      },
      {
        authority: "AAI Aviation NOC",
        code: "AAI/WR/2024/1908",
        status: "Verified",
        validUntil: "Active",
        note: "Height clearance certified up to 214 metres AMSL.",
      },
      {
        authority: "Bank Pre-Approvals",
        code: "HDFC · SBI · Axis · Standard Chartered",
        status: "Pre-Approved",
        validUntil: "Active",
        note: "Preferential HNI home loan rates available.",
      },
    ],
    floorPlans: [
      {
        id: "fp-a3",
        label: "3 BHK Sea View",
        configuration: "3 Beds · 3.5 Baths · Sea Deck",
        carpetArea: "1,820 sq ft",
        builtUpArea: "2,460 sq ft",
        facing: "West Sea Facing",
        price: "₹6.80 Cr",
        image: IMAGES.interior,
        dimensions: [
          { room: "Sea-Facing Living & Dining", size: "29'0\" × 15'6\"" },
          { room: "Cantilevered Sky Deck", size: "22'0\" × 7'6\"" },
          { room: "Master Bedroom", size: "17'6\" × 13'0\"" },
          { room: "Modular Kitchen", size: "14'0\" × 10'0\"" },
        ],
      },
      {
        id: "fp-a4",
        label: "4 BHK Corner Sky Deck",
        configuration: "4 Beds · 4.5 Baths · Private Lift Lobby",
        carpetArea: "2,480 sq ft",
        builtUpArea: "3,310 sq ft",
        facing: "South-West Sea Link View",
        price: "₹9.60 Cr",
        image: IMAGES.lounge,
        dimensions: [
          { room: "Corner Panoramic Lounge", size: "34'0\" × 18'0\"" },
          { room: "Primary Suite + Walk-in", size: "21'0\" × 14'6\"" },
          { room: "Family Study / Den", size: "13'0\" × 11'6\"" },
          { room: "Wrap-Around Deck", size: "28'0\" × 8'0\"" },
        ],
      },
    ],
    gallery: FLATS_GALLERY,
    videos: FLATS_VIDEOS,
    documents: [
      {
        id: "doc-a1",
        title: "Aurelia Sky Residences Brochure",
        category: "Brochure",
        format: "PDF",
        size: "18.4 MB",
        updatedAt: "Dec 2026",
        verified: true,
      },
      {
        id: "doc-a2",
        title: "MahaRERA Certificate & Full Height CC",
        category: "RERA & Legal",
        format: "PDF",
        size: "3.1 MB",
        updatedAt: "Nov 2026",
        verified: true,
      },
      {
        id: "doc-a3",
        title: "Tower Floor-Rise Pricing Matrix",
        category: "Pricing",
        format: "PDF",
        size: "1.4 MB",
        updatedAt: "Dec 2026",
        verified: true,
      },
    ],
    connectivity: [
      { name: "Mumbai Coastal Road Worli Entry", category: "Transit", distance: "1.4 km", duration: "5 min" },
      { name: "Bandra-Worli Sea Link", category: "Transit", distance: "2.1 km", duration: "6 min" },
      { name: "Lower Parel Commercial District", category: "Work Hubs", distance: "2.8 km", duration: "10 min" },
      { name: "BKC Financial Hub", category: "Work Hubs", distance: "9.8 km", duration: "18 min" },
      { name: "Breach Candy & Jaslok Hospital", category: "Healthcare", distance: "4.6 km", duration: "14 min" },
      { name: "Dhirubhai Ambani International School", category: "Schools", distance: "9.2 km", duration: "18 min" },
    ],
    investmentInsights: {
      score: 92,
      estIrr: "13.8% Est. IRR",
      rentalYield: "3.9% Prime Lease",
      compGap: "-6.2% vs Sea Face Comps",
      benchmarkRate: "₹79,400 / sq ft Area Avg",
      verdict:
        "Trophy seafront supply with direct Coastal Road access and resilient ultra-prime end-user demand.",
      appreciationTrend: [
        { year: "2022", rate: 56000 },
        { year: "2023", rate: 61500 },
        { year: "2024", rate: 66800 },
        { year: "2025", rate: 70900 },
        { year: "2026", rate: 74500 },
      ],
    },
    emiDefaults: {
      propertyPriceLakhs: 680,
      downPaymentPct: 20,
      interestRate: 8.5,
      tenureYears: 20,
    },
    customFieldValues: {
      vastuCompliance: "North-East Entrance · Cross-Ventilated",
      channelPartnerSlab: "2.0% Prime Tier Slab",
    },
  },
  {
    id: "proj-emerald-meadows-plots",
    slug: "emerald-meadows-hmda-plots",
    propertyType: "plots",
    propertyTypeLabel: "Plot",
    title: "Emerald Meadows HMDA Plotted Enclave",
    tagline: "HMDA & RERA approved clear-title residential plots on Hyderabad's ORR Exit 11 growth belt.",
    builderName: "Corridor Atlas Infra",
    location: "Mokila – Shankarpally",
    city: "Hyderabad",
    price: "₹1.15 – 2.85 Cr",
    pricePerSqFt: "₹46,500 / sq yd",
    area: "267 – 600 sq yd",
    status: "Ready for Registration",
    possession: "Immediate",
    primaryApprovalBadge: "HMDA + TS RERA Approved",
    reraNumber: "P02400006812",
    thumbnail: IMAGES.discover05,
    videoSrc: VIDEOS.opportunitiesBanner,
    videoCount: 6,
    videoDuration: "02:38",
    highlights: [
      "HMDA Final Layout LP No. 000482/LO/Plg + TS RERA",
      "60 ft & 40 ft CC avenue roads with underground power",
      "18,000 sq ft operational clubhouse & central park",
      "12 mins to Kokapet Neopolis & Financial District",
    ],
    agent: {
      name: "Vikram Sethi",
      role: "Land & Plotted Advisory Lead",
      agency: "Corridor Atlas Estates",
      reraId: "A02400004192",
      avatar: AVATARS.vikramSethi,
      phone: "+91 98490 33120",
      responseTime: "Replies in 6 mins",
      rating: "4.8",
      dealsClosed: "190+ Plots Registered",
      verified: true,
    },
    overview: {
      summary:
        "Spanning 34 acres of fertile red-soil terrain along the Mokila–Shankarpally villa belt, Emerald Meadows delivers ready-to-build HMDA final-approved residential plots with completed underground power, overhead water tanks, Avenue plantations, and instant spot registration.",
      totalUnits: "248 Clear-Title Plots",
      landParcel: "34.0 Acres",
      density: "44% Open Roads & Parks",
      ownership: "100% Freehold Spot Registration",
    },
    pricingTiers: [
      {
        unitType: "267 Sq Yd East Plot",
        carpetArea: "2,403 sq ft",
        superArea: "267 sq yd",
        priceRange: "₹1.15 – 1.28 Cr",
        pricePerSqFt: "₹45,000 / sq yd",
        availability: "14 Plots Left",
      },
      {
        unitType: "400 Sq Yd Park-Facing Plot",
        carpetArea: "3,600 sq ft",
        superArea: "400 sq yd",
        priceRange: "₹1.82 – 1.96 Cr",
        pricePerSqFt: "₹47,500 / sq yd",
        availability: "7 Plots Left",
      },
      {
        unitType: "600 Sq Yd Corner Villa Plot",
        carpetArea: "5,400 sq ft",
        superArea: "600 sq yd",
        priceRange: "₹2.85 Cr",
        pricePerSqFt: "₹47,500 / sq yd",
        availability: "3 Plots Left",
      },
    ],
    paymentPlan: [
      { stage: "Plot Block Token", percentage: "10%", note: "Instant Plot Allotment Letter" },
      { stage: "Legal Verification & Agreement", percentage: "30%", note: "Within 15 days" },
      { stage: "Sale Deed Registration", percentage: "60%", note: "Spot Sub-Registrar Registration" },
    ],
    locationInfo: {
      address: "Survey Nos. 114–129, Mokila–Shankarpally Road, Rangareddy, Telangana",
      microMarket: "Mokila – Kokapet West Corridor",
      pincode: "501203",
      coordinates: "17.4412° N, 78.1845° E",
      corridorTag: "ORR West · Neopolis Spillover Zone",
      mapImage: IMAGES.aerial,
    },
    landPlotDetails: [
      { label: "Plot Dimensions", value: "40' × 60' · 50' × 72' · 60' × 90'" },
      { label: "Facing Options", value: "East, North & North-East Corner Plots" },
      { label: "Road Network", value: "60 ft Main Spine + 40 ft Internal CC Roads" },
      { label: "Permissible Build", value: "G + 2 Villa Construction (Zero Setback Issues)" },
      { label: "Zoning & Approval", value: "R1 Residential Zone · HMDA Final Layout" },
      { label: "Soil & Drainage", value: "Red Loamy Soil · Storm Water & Underground STP" },
      { label: "Power & Fibre", value: "Underground 11kV Cabling + FTTH Ducts" },
      { label: "Perimeter", value: "2.8m Precast Compound Wall + Solar Fencing" },
    ],
    flatSpecs: [],
    villaDetails: [],
    commercialDetails: [],
    amenities: [
      {
        category: "Community & Club",
        items: ["18,000 sq ft Operational Clubhouse", "Swimming Pool & Lawn", "Banquet Deck", "Co-Working Lounge"],
      },
      {
        category: "Infrastructure",
        items: ["Overhead Water Tank (2.5L Litres)", "Underground Power & Drainage", "LED Street Lighting", "Rainwater Pits"],
      },
      {
        category: "Outdoor Parks",
        items: ["3.2 Acre Central Park", "Jogging & Cycling Loop", "Amphitheatre", "Children's Play Courts"],
      },
    ],
    builderProfile: {
      name: "Corridor Atlas Infra",
      founded: "2011",
      deliveredArea: "620+ Acres Plotted Communities",
      completedProjects: "14 HMDA / DTCP Layouts",
      onTimeRecord: "100% Clear Title & Final LP Record",
      bio: "Telangana and Karnataka plotted development specialist focused on RERA-registered, bank-approved infrastructure-first communities.",
    },
    architectProfile: {
      name: "UrbanGrid Landscape Studio",
      studio: "UrbanGrid Planners",
      headquarters: "Hyderabad",
      signatureStyle: "Sponge-City Plotted Masterplanning",
      bio: "Designs zero-flooding plotted townships with native Miyawaki parks and underground utility corridors.",
    },
    legalApprovals: [
      {
        authority: "HMDA Final Layout",
        code: "LP No. 000482/LO/Plg/HMDA",
        status: "Approved",
        validUntil: "Final LP Released",
        note: "100% mortgage plot release completed; instant registration.",
      },
      {
        authority: "TS RERA",
        code: "P02400006812",
        status: "Approved",
        validUntil: "Active",
        note: "Verified on Telangana RERA portal.",
      },
      {
        authority: "DTCP / NALA Conversion",
        code: "NALA-RR-2024/1182",
        status: "Verified",
        validUntil: "Perpetual",
        note: "Non-agricultural land assessment fully paid and verified.",
      },
      {
        authority: "Bank Plot Loans",
        code: "SBI · HDFC · LIC HFL · ICICI",
        status: "Pre-Approved",
        validUntil: "Active",
        note: "Up to 75% plot + composite villa construction loan.",
      },
    ],
    floorPlans: [
      {
        id: "fp-p267",
        label: "267 Sq Yd East Plot",
        configuration: "40' × 60' · 40 ft Facing Road",
        carpetArea: "2,403 sq ft",
        builtUpArea: "Up to 4,200 sq ft G+2",
        facing: "East Facing",
        price: "₹1.15 Cr",
        image: IMAGES.aerial,
        dimensions: [
          { room: "Plot Frontage", size: "40'0\" East Road" },
          { room: "Plot Depth", size: "60'0\"" },
          { room: "Recommended Villa Footprint", size: "2,850 sq ft 4 BHK" },
          { room: "Front Lawn & 2-Car Porch", size: "40'0\" × 14'0\"" },
        ],
      },
      {
        id: "fp-p400",
        label: "400 Sq Yd Park-Facing",
        configuration: "50' × 72' · Central Park View",
        carpetArea: "3,600 sq ft",
        builtUpArea: "Up to 5,800 sq ft G+2",
        facing: "North-East Corner",
        price: "₹1.82 Cr",
        image: IMAGES.discover05,
        dimensions: [
          { room: "Plot Frontage", size: "50'0\" Park Boulevard" },
          { room: "Plot Depth", size: "72'0\"" },
          { room: "Recommended Villa Footprint", size: "4,400 sq ft 5 BHK" },
          { room: "Private Pool & Lawn Zone", size: "24'0\" × 18'0\"" },
        ],
      },
    ],
    gallery: PLOTS_GALLERY,
    videos: PLOTS_VIDEOS,
    documents: [
      {
        id: "doc-p1",
        title: "HMDA Final Layout Plan (LP Copy)",
        category: "RERA & Legal",
        format: "PDF",
        size: "4.6 MB",
        updatedAt: "Oct 2026",
        verified: true,
      },
      {
        id: "doc-p2",
        title: "TS RERA Certificate & Link Documents",
        category: "RERA & Legal",
        format: "PDF",
        size: "5.2 MB",
        updatedAt: "Nov 2026",
        verified: true,
      },
      {
        id: "doc-p3",
        title: "Plot Availability & Rate Sheet",
        category: "Pricing",
        format: "PDF",
        size: "0.9 MB",
        updatedAt: "Dec 2026",
        verified: true,
      },
    ],
    connectivity: [
      { name: "ORR Exit 11 (Kokapet / Narsingi)", category: "Transit", distance: "10.5 km", duration: "14 min" },
      { name: "Neopolis & Financial District IT Hub", category: "Work Hubs", distance: "13.2 km", duration: "18 min" },
      { name: "Indus International School", category: "Schools", distance: "3.8 km", duration: "7 min" },
      { name: "Continental Hospitals Gachibowli", category: "Healthcare", distance: "14.8 km", duration: "22 min" },
      { name: "RGIA Hyderabad Airport via ORR", category: "Transit", distance: "39 km", duration: "36 min" },
    ],
    investmentInsights: {
      score: 95,
      estIrr: "17.2% Est. IRR",
      rentalYield: "Land Capital Play",
      compGap: "-11% vs Neopolis Belt",
      benchmarkRate: "₹52,000 / sq yd Corridor Avg",
      verdict:
        "Clear-title HMDA final-approved plots with direct spillover demand from Kokapet Neopolis 100-acre IT auctions.",
      appreciationTrend: [
        { year: "2022", rate: 26500 },
        { year: "2023", rate: 31200 },
        { year: "2024", rate: 36800 },
        { year: "2025", rate: 41900 },
        { year: "2026", rate: 46500 },
      ],
    },
    emiDefaults: {
      propertyPriceLakhs: 120,
      downPaymentPct: 25,
      interestRate: 8.85,
      tenureYears: 15,
    },
    customFieldValues: {
      vastuCompliance: "100% East & North Facing Grid",
      waterSource: "Mission Bhagiratha + Dual Bore Grid",
      channelPartnerSlab: "3.0% Plotted Mandate Slab",
    },
  },
  {
    id: "proj-bkc-nexus-office",
    slug: "bkc-nexus-grade-a-office",
    propertyType: "office-spaces",
    propertyTypeLabel: "Office Space",
    title: "BKC Nexus Grade-A Commercial Tower",
    tagline: "LEED Platinum pre-leased institutional office floors & boutique corporate suites in BKC.",
    builderName: "Prime Infra Commercial",
    location: "G-Block, BKC",
    city: "Mumbai",
    price: "₹5.90 – 28.50 Cr",
    pricePerSqFt: "₹48,000 / sq ft",
    area: "1,250 – 18,400 sq ft",
    status: "Ready to Move · OC Received",
    possession: "Immediate",
    primaryApprovalBadge: "OC Received · LEED Platinum",
    reraNumber: "P51800039044",
    thumbnail: IMAGES.skyline,
    videoSrc: VIDEOS.preview,
    videoCount: 5,
    videoDuration: "03:15",
    highlights: [
      "Pre-leased to Fortune 500 fintech tenant · 6.2% Net Yield",
      "18,400 sq ft column-free flexible floor plates",
      "OC received · Immediate rental commencement",
      "Direct skywalk to BKC Metro Line 3 Station",
    ],
    agent: {
      name: "Vikram Sethi",
      role: "Institutional Commercial Head",
      agency: "Realty Vids Capital Markets",
      reraId: "A51900019204",
      avatar: AVATARS.vikramSethi,
      phone: "+91 98201 44019",
      responseTime: "Replies in 4 mins",
      rating: "4.9",
      dealsClosed: "₹420 Cr Commercial Closed",
      verified: true,
    },
    overview: {
      summary:
        "BKC Nexus is a 22-storey Grade-A commercial tower located in Mumbai's premier financial district. Engineered with 4.2m floor-to-floor clear heights, 100% N+1 DG redundancy, and MERV-14 air filtration, it offers both owner-occupied boutique offices and pre-leased institutional floors.",
      totalUnits: "64 Corporate Suites",
      landParcel: "3.1 Acres Commercial",
      density: "18,400 sq ft Floor Plate",
      ownership: "Freehold Strata Title",
    },
    pricingTiers: [
      {
        unitType: "Boutique Executive Suite",
        carpetArea: "1,250 sq ft",
        superArea: "1,780 sq ft",
        priceRange: "₹5.90 – 6.40 Cr",
        pricePerSqFt: "₹47,200 / sq ft",
        availability: "5 Suites Left",
      },
      {
        unitType: "Half-Floor Corporate HQ",
        carpetArea: "6,200 sq ft",
        superArea: "8,850 sq ft",
        priceRange: "₹14.20 Cr",
        pricePerSqFt: "₹48,000 / sq ft",
        availability: "2 Units Left",
      },
      {
        unitType: "Full Pre-Leased Floor",
        carpetArea: "12,900 sq ft",
        superArea: "18,400 sq ft",
        priceRange: "₹28.50 Cr",
        pricePerSqFt: "₹48,500 / sq ft",
        availability: "1 Floor Left",
      },
    ],
    paymentPlan: [
      { stage: "LOI & Booking Deposit", percentage: "15%", note: "Suite lock & lease audit" },
      { stage: "Sale Deed & Lease Assignment", percentage: "85%", note: "Immediate rent transfer" },
    ],
    locationInfo: {
      address: "Plot C-48, G-Block, Bandra Kurla Complex, Mumbai, Maharashtra",
      microMarket: "BKC Central Financial District",
      pincode: "400051",
      coordinates: "19.0653° N, 72.8680° E",
      corridorTag: "Metro Line 3 & Bullet Train Hub",
      mapImage: IMAGES.city,
    },
    landPlotDetails: [],
    flatSpecs: [],
    villaDetails: [],
    commercialDetails: [
      { label: "Building Grade", value: "Institutional Grade-A · LEED Platinum" },
      { label: "Typical Floor Plate", value: "18,400 sq ft Column-Free Span" },
      { label: "Floor-to-Floor Height", value: "4.2 Metres (13.8 ft) Clear" },
      { label: "Power & HVAC", value: "100% N+1 DG Backup · Chilled Water BMS" },
      { label: "Tenant Covenant", value: "5+4 Yr Lock-In · 5% Annual Escalation" },
      { label: "Net Rental Yield", value: "6.2% Net Pre-Leased Return" },
      { label: "Elevators & Parking", value: "10 Destination-Control Lifts · 1:800 Parking" },
      { label: "Fire & Life Safety", value: "NFPA-Compliant Sprinklers + Refuge Floors" },
    ],
    amenities: [
      {
        category: "Business Infrastructure",
        items: ["300-Seat Auditorium", "Executive Boardrooms", "Triple-Height Arrival Lobby", "Dual Fiber Telecom"],
      },
      {
        category: "Work-Life & Retail",
        items: ["Artisanal Coffee Atrium", "Fine Dining Plaza", "Wellness & Gym Floor", "EV Fleet Charging"],
      },
    ],
    builderProfile: {
      name: "Prime Infra Commercial",
      founded: "1998",
      deliveredArea: "24M+ sq ft Grade-A Offices",
      completedProjects: "19 Business Parks",
      onTimeRecord: "99% Occupancy Across Portfolio",
      bio: "Institutional commercial developer housing global investment banks, consulting leaders, and sovereign offices across India.",
    },
    architectProfile: {
      name: "HOK & Studio Axis India",
      studio: "Axis Commercial Architecture",
      headquarters: "Mumbai & New York",
      signatureStyle: "Net-Zero High-Performance Glass Towers",
      bio: "Specializes in LEED Platinum commercial towers with high daylight harvesting and low-energy cooling skins.",
    },
    legalApprovals: [
      {
        authority: "MMRDA Occupancy Certificate",
        code: "MMRDA/BKC/OC-2025/412",
        status: "Approved",
        validUntil: "Permanent OC",
        note: "Full Occupancy Certificate received for all 22 floors.",
      },
      {
        authority: "MahaRERA",
        code: "P51800039044",
        status: "Verified",
        validUntil: "Completed",
        note: "Project completion certificate filed.",
      },
      {
        authority: "IGBC / LEED Platinum",
        code: "LEED-CS-IND-9821",
        status: "Approved",
        validUntil: "Active",
        note: "34% energy reduction verified against ASHRAE baseline.",
      },
    ],
    floorPlans: [
      {
        id: "fp-c1",
        label: "Boutique Suite (1,250 sq ft)",
        configuration: "22 Workstations · 2 Cabins · Conference",
        carpetArea: "1,250 sq ft",
        builtUpArea: "1,780 sq ft",
        facing: "G-Block Boulevard",
        price: "₹5.90 Cr",
        image: IMAGES.lounge,
        dimensions: [
          { room: "Open Workstation Bay", size: "32'0\" × 20'0\"" },
          { room: "10-Seater Boardroom", size: "18'0\" × 12'0\"" },
          { room: "Executive Cabins (×2)", size: "13'0\" × 11'0\"" },
          { room: "Pantry & Server Room", size: "11'0\" × 8'6\"" },
        ],
      },
      {
        id: "fp-c2",
        label: "Full Floor Plate (12,900 sq ft)",
        configuration: "180 Seats · Warm Shell / Pre-Leased",
        carpetArea: "12,900 sq ft",
        builtUpArea: "18,400 sq ft",
        facing: "360° Panoramic Glass",
        price: "₹28.50 Cr",
        image: IMAGES.skyline,
        dimensions: [
          { room: "North Wing Operations", size: "94'0\" × 48'0\"" },
          { room: "South Executive Wing", size: "88'0\" × 42'0\"" },
          { room: "Central Core & Lifts", size: "36'0\" × 28'0\"" },
          { room: "Cafeteria & Townhall", size: "44'0\" × 26'0\"" },
        ],
      },
    ],
    gallery: COMMERCIAL_GALLERY,
    videos: COMMERCIAL_VIDEOS,
    documents: [
      {
        id: "doc-c1",
        title: "Commercial Investment Memorandum & Lease Deed Summary",
        category: "Pricing",
        format: "PDF",
        size: "4.8 MB",
        updatedAt: "Dec 2026",
        verified: true,
      },
      {
        id: "doc-c2",
        title: "MMRDA Occupancy Certificate & Fire NOC",
        category: "RERA & Legal",
        format: "PDF",
        size: "2.9 MB",
        updatedAt: "Oct 2026",
        verified: true,
      },
      {
        id: "doc-c3",
        title: "CAD Floor Plate & MEP Specifications",
        category: "Floor Plans",
        format: "PDF",
        size: "9.4 MB",
        updatedAt: "Nov 2026",
        verified: true,
      },
    ],
    connectivity: [
      { name: "BKC Metro Line 3 Station", category: "Transit", distance: "0.4 km", duration: "4 min walk" },
      { name: "Mumbai International Airport (T2)", category: "Transit", distance: "6.8 km", duration: "16 min" },
      { name: "Jio World Convention Centre", category: "Lifestyle", distance: "0.7 km", duration: "3 min" },
      { name: "Asian Heart Institute", category: "Healthcare", distance: "1.1 km", duration: "5 min" },
      { name: "Bandra-Worli Sea Link", category: "Transit", distance: "5.2 km", duration: "12 min" },
    ],
    investmentInsights: {
      score: 96,
      estIrr: "13.2% Est. IRR",
      rentalYield: "6.2% Net Yield",
      compGap: "-4.8% vs BKC Prime",
      benchmarkRate: "₹50,500 / sq ft BKC Avg",
      verdict:
        "Institutional-grade pre-leased asset with AAA tenant lock-in, immediate cash flow, and Metro Line 3 appreciation.",
      appreciationTrend: [
        { year: "2022", rate: 37500 },
        { year: "2023", rate: 40200 },
        { year: "2024", rate: 43100 },
        { year: "2025", rate: 45800 },
        { year: "2026", rate: 48000 },
      ],
    },
    emiDefaults: {
      propertyPriceLakhs: 590,
      downPaymentPct: 30,
      interestRate: 9.25,
      tenureYears: 15,
    },
    customFieldValues: {
      camCharges: "₹18 / sq ft / mo",
      channelPartnerSlab: "2.0% Commercial Institutional Slab",
    },
  },
  {
    id: "proj-nh48-logistics-park",
    slug: "nh48-grade-a-logistics-warehouse",
    propertyType: "warehouses",
    propertyTypeLabel: "Warehouse",
    title: "NH-48 Logistics & Grade-A Warehouse Park",
    tagline: "FM2-floor industrial warehouse & cold-chain fulfilment boxes on the Mumbai–Pune Expressway belt.",
    builderName: "Prime Infra Industrial",
    location: "Chakan – Talegaon Belt",
    city: "Pune",
    price: "₹4.80 – 16.50 Cr",
    pricePerSqFt: "₹4,200 / sq ft",
    area: "12,000 – 45,000 sq ft",
    status: "Ready to Lease / Buy",
    possession: "Immediate",
    primaryApprovalBadge: "MIDC · PMRDA Industrial Approved",
    reraNumber: "IND-PMRDA-2025-881",
    thumbnail: IMAGES.discover11,
    videoSrc: VIDEOS.discoverSecondary,
    videoCount: 4,
    videoDuration: "02:45",
    highlights: [
      "12m clear eave height · 6 Ton/sq m FM2 laser-screeded floor",
      "6 hydraulic dock levellers per 25,000 sq ft bay",
      "8.4% net industrial yield with 3PL tenant interest",
      "Direct 4-lane access to NH-48 & JNPT freight corridor",
    ],
    agent: {
      name: "Arjun Kapoor",
      role: "Industrial & Land Specialist",
      agency: "Realty Vids Industrial Desk",
      reraId: "A52100044108",
      avatar: AVATARS.arjunKapoor,
      phone: "+91 98230 88412",
      responseTime: "Replies in 10 mins",
      rating: "4.8",
      dealsClosed: "1.2M sq ft Industrial",
      verified: true,
    },
    overview: {
      summary:
        "Purpose-built Grade-A industrial warehouse park offering modular 12,000 to 45,000 sq ft storage boxes with ESFR fire sprinklers, 16m truck turning aprons, and solar-ready standing-seam roofs.",
      totalUnits: "14 Modular Warehouse Boxes",
      landParcel: "26.5 Acres Industrial",
      density: "55% Ground Coverage",
      ownership: "Freehold Industrial NA",
    },
    pricingTiers: [
      {
        unitType: "12,000 sq ft Fulfilment Box",
        carpetArea: "12,000 sq ft",
        superArea: "12,000 sq ft",
        priceRange: "₹4.80 – 5.10 Cr",
        pricePerSqFt: "₹4,150 / sq ft",
        availability: "3 Boxes Left",
      },
      {
        unitType: "25,000 sq ft 3PL Hub",
        carpetArea: "25,000 sq ft",
        superArea: "25,000 sq ft",
        priceRange: "₹10.25 Cr",
        pricePerSqFt: "₹4,100 / sq ft",
        availability: "2 Boxes Left",
      },
      {
        unitType: "45,000 sq ft Regional Distribution",
        carpetArea: "45,000 sq ft",
        superArea: "45,000 sq ft",
        priceRange: "₹16.50 Cr",
        pricePerSqFt: "₹3,667 / sq ft",
        availability: "1 Box Left",
      },
    ],
    paymentPlan: [
      { stage: "Booking & Technical Audit", percentage: "20%", note: "Includes structural load report" },
      { stage: "Registration & Handover", percentage: "80%", note: "Immediate occupancy" },
    ],
    locationInfo: {
      address: "Plot I-19, Chakan–Talegaon MIDC Logistics Corridor, Pune, Maharashtra",
      microMarket: "Chakan – Talegaon Industrial Zone",
      pincode: "410501",
      coordinates: "18.7606° N, 73.8636° E",
      corridorTag: "Mumbai–Pune Freight Spine",
      mapImage: IMAGES.aerial,
    },
    landPlotDetails: [
      { label: "Zoning", value: "Red/Orange Industrial NA Approved" },
      { label: "Apron & Truck Yard", value: "16.5m Concrete Apron + 40-ft Container Turn" },
      { label: "Perimeter", value: "3.2m RCC Wall + Weighbridge Gate" },
    ],
    flatSpecs: [],
    villaDetails: [],
    commercialDetails: [
      { label: "Clear Eave Height", value: "12 Metres Clear (14.5m Ridge)" },
      { label: "Floor Load Capacity", value: "6 Tons / sq m · FM2 Laser Screeded" },
      { label: "Dock Levellers", value: "6 Hydraulic Docks + 2 Grade-Level Ramps" },
      { label: "Roofing & Insulation", value: "Standing Seam + 50mm Glasswool + 4% Skylights" },
      { label: "Fire Protection", value: "ESFR Roof Sprinklers + 2L Litre Fire Tank" },
      { label: "Power & Solar", value: "500 kVA Transformer + 250 kW Solar Ready" },
      { label: "Net Lease Yield", value: "8.4% Net (₹28 / sq ft / mo Market Rent)" },
    ],
    amenities: [
      {
        category: "Logistics & Fleet",
        items: ["60-Ton Electronic Weighbridge", "Driver Rest & Canteen Block", "Container Parking Bay", "24/7 CCTV"],
      },
    ],
    builderProfile: {
      name: "Prime Infra Industrial",
      founded: "2008",
      deliveredArea: "11M+ sq ft Grade-A Warehousing",
      completedProjects: "9 Logistics Parks",
      onTimeRecord: "97% Build-to-Suit Delivery",
      bio: "Develops institutional industrial parks across Pune, Bhiwandi, Bengaluru, and Hyderabad.",
    },
    architectProfile: {
      name: "StructLogix Engineering",
      studio: "StructLogix Industrial",
      headquarters: "Pune",
      signatureStyle: "PEB Long-Span High-Bay Logistics",
      bio: "Specialists in FM2 flooring, cold-storage envelopes, and high-throughput cross-docking bays.",
    },
    legalApprovals: [
      {
        authority: "PMRDA Industrial Plan Sanction",
        code: "PMRDA/IND/2025/0419",
        status: "Approved",
        validUntil: "Completion Cert Issued",
        note: "Full industrial building completion approved.",
      },
      {
        authority: "MPCB & Fire NOC",
        code: "FIRE-PUNE-IND-8812",
        status: "Verified",
        validUntil: "Active",
        note: "High-hazard warehouse hydrant & ESFR certified.",
      },
    ],
    floorPlans: [
      {
        id: "fp-w1",
        label: "25,000 sq ft 3PL Box",
        configuration: "6 Docks · 2,000 sq ft Mezzanine Office",
        carpetArea: "25,000 sq ft",
        builtUpArea: "27,000 sq ft",
        facing: "East Loading Apron",
        price: "₹10.25 Cr",
        image: IMAGES.discover11,
        dimensions: [
          { room: "Main Racking Bay", size: "200' × 125'" },
          { room: "Loading Apron", size: "125' × 54'" },
          { room: "Mezzanine Admin Office", size: "50' × 40'" },
        ],
      },
    ],
    gallery: COMMERCIAL_GALLERY,
    videos: COMMERCIAL_VIDEOS,
    documents: [
      {
        id: "doc-w1",
        title: "Warehouse Technical Spec Sheet & FM2 Floor Report",
        category: "Brochure",
        format: "PDF",
        size: "6.4 MB",
        updatedAt: "Dec 2026",
        verified: true,
      },
      {
        id: "doc-w2",
        title: "Industrial NA, Fire NOC & PMRDA Completion",
        category: "RERA & Legal",
        format: "PDF",
        size: "3.7 MB",
        updatedAt: "Nov 2026",
        verified: true,
      },
    ],
    connectivity: [
      { name: "NH-48 Mumbai–Pune Highway", category: "Transit", distance: "4.2 km", duration: "8 min" },
      { name: "Chakan Auto & EV Cluster", category: "Work Hubs", distance: "6.5 km", duration: "12 min" },
      { name: "JNPT Container Port", category: "Transit", distance: "118 km", duration: "2 hr 10 min" },
    ],
    investmentInsights: {
      score: 91,
      estIrr: "16.1% Est. IRR",
      rentalYield: "8.4% Net Yield",
      compGap: "-7.5% vs Chakan Park Avg",
      benchmarkRate: "₹4,550 / sq ft Area Avg",
      verdict:
        "High-cashflow industrial box benefiting from EV manufacturing and 3PL e-commerce consolidation.",
      appreciationTrend: [
        { year: "2022", rate: 3100 },
        { year: "2023", rate: 3380 },
        { year: "2024", rate: 3650 },
        { year: "2025", rate: 3920 },
        { year: "2026", rate: 4200 },
      ],
    },
    emiDefaults: {
      propertyPriceLakhs: 480,
      downPaymentPct: 30,
      interestRate: 9.4,
      tenureYears: 12,
    },
    customFieldValues: {
      camCharges: "₹4.5 / sq ft / mo",
      channelPartnerSlab: "2.5% Industrial Mandate",
    },
  },
  {
    id: "proj-sahayadri-farmlands",
    slug: "sahayadri-managed-organic-farmlands",
    propertyType: "farm-lands",
    propertyTypeLabel: "Farm Land",
    title: "Sahyadri Managed Mango & Teak Estates",
    tagline: "DTCP-compliant managed agricultural farm plots with drip irrigation, clubhouse & weekend cottages.",
    builderName: "Coastal Estates Green",
    location: "Karjat – Neral Valley",
    city: "Mumbai MMR",
    price: "₹78 L – 1.95 Cr",
    pricePerSqFt: "₹720 / sq ft",
    area: "10,890 – 21,780 sq ft (¼ – ½ Acre)",
    status: "Ready for Handover",
    possession: "Immediate",
    primaryApprovalBadge: "7/12 Clear Title · Collector Verified",
    reraNumber: "AGRI-KARJAT-2025-190",
    thumbnail: IMAGES.discover09,
    videoSrc: VIDEOS.discoverPrimary,
    videoCount: 5,
    videoDuration: "03:04",
    highlights: [
      "Individual 7/12 extract with 100% clear freehold title",
      "60 mature Alphonso mango & Malabar neem trees per plot",
      "Automated drip irrigation & 24/7 agronomist estate team",
      "18 mins from Karjat Station & Navi Mumbai Airport link",
    ],
    agent: {
      name: "Rhea Mehta",
      role: "Land & Retreat Specialist",
      agency: "Coastal Estates Desk",
      reraId: "A51900031402",
      avatar: AVATARS.rheaMehta,
      phone: "+91 98204 51290",
      responseTime: "Replies in 8 mins",
      rating: "4.9",
      dealsClosed: "48 Farm Estates Closed",
      verified: true,
    },
    overview: {
      summary:
        "Nestled at the foothills of the Sahyadri range, these ¼ and ½ acre managed farm plots combine freehold agricultural ownership with turnkey orchard care, bamboo-and-stone weekend cottages, and natural stream frontage.",
      totalUnits: "68 Managed Farm Plots",
      landParcel: "42 Acres Valley Estate",
      density: "Zero Concrete Sprawl",
      ownership: "Individual 7/12 Freehold Extract",
    },
    pricingTiers: [
      {
        unitType: "Quarter-Acre Orchard Plot",
        carpetArea: "10,890 sq ft",
        superArea: "0.25 Acre",
        priceRange: "₹78 L – 92 L",
        pricePerSqFt: "₹720 / sq ft",
        availability: "9 Plots Left",
      },
      {
        unitType: "Half-Acre Creekfront Farm + Cottage",
        carpetArea: "21,780 sq ft",
        superArea: "0.50 Acre",
        priceRange: "₹1.75 – 1.95 Cr",
        pricePerSqFt: "₹840 / sq ft",
        availability: "3 Plots Left",
      },
      {
        unitType: "One-Acre Signature Agro Estate",
        carpetArea: "43,560 sq ft",
        superArea: "1.00 Acre",
        priceRange: "₹3.35 Cr",
        pricePerSqFt: "₹769 / sq ft",
        availability: "2 Estates Left",
      },
    ],
    paymentPlan: [
      { stage: "Plot Selection & Title Review", percentage: "15%", note: "Includes 30-year 7/12 dossier" },
      { stage: "Sale Deed Registration", percentage: "85%", note: "Instant mutation & fencing" },
    ],
    locationInfo: {
      address: "Village Bhaliwadi, Karjat–Murbad Valley Road, Raigad, Maharashtra",
      microMarket: "Karjat Valley Foothills",
      pincode: "410201",
      coordinates: "18.9107° N, 73.3235° E",
      corridorTag: "Navi Mumbai Airport Retreat Belt",
      mapImage: IMAGES.aerial,
    },
    landPlotDetails: [
      { label: "Plot Size", value: "10,890 sq ft (¼ Acre) & 21,780 sq ft (½ Acre)" },
      { label: "Title Extract", value: "Clear Individual 7/12 & 8A Extract" },
      { label: "Soil & Plantation", value: "Fertile Black-Red Loam · 60 Trees Planted" },
      { label: "Water Source", value: "Perennial Check-Dam + Automated Drip Grid" },
      { label: "Farmhouse Permissibility", value: "Up to 10% Ground Footprint Eco-Cottage" },
      { label: "Fencing & Access", value: "Live Bamboo Hedge + 9m Gravelled Farm Trails" },
    ],
    flatSpecs: [],
    villaDetails: [],
    commercialDetails: [],
    amenities: [
      {
        category: "Estate Life",
        items: ["Riverside Timber Clubhouse", "Farm-to-Table Kitchen", "Horse Paddock", "Stargazing Lawn"],
      },
      {
        category: "Agronomy",
        items: ["On-Site Agronomist", "Automated Drip Irrigation", "Organic Compost Yard", "24/7 Estate Security"],
      },
    ],
    builderProfile: {
      name: "Coastal Estates Green",
      founded: "2015",
      deliveredArea: "380+ Acres Managed Retreats",
      completedProjects: "6 Eco-Estates",
      onTimeRecord: "100% Mutation & Fencing Delivery",
      bio: "Creates transparent, legally audited managed farmlands and eco-retreats near Mumbai and Pune.",
    },
    architectProfile: {
      name: "EarthCraft Permaculture",
      studio: "EarthCraft Studio",
      headquarters: "Pune",
      signatureStyle: "Permaculture & Bamboo-Stone Architecture",
      bio: "Integrates watershed recharging, native orchards, and low-carbon retreat homes.",
    },
    legalApprovals: [
      {
        authority: "Clear 7/12 & 30-Yr Search",
        code: "SR-KARJAT-2025/712",
        status: "Verified",
        validUntil: "Perpetual",
        note: "Zero tribal or forest-zone encumbrances verified by legal counsel.",
      },
      {
        authority: "Gram Panchayat Farmhouse NOC",
        code: "GP-BHAL-2025/44",
        status: "Approved",
        validUntil: "Active",
        note: "Eco-cottage farmhouse construction permitted.",
      },
    ],
    floorPlans: [
      {
        id: "fp-f1",
        label: "¼ Acre Orchard Plot",
        configuration: "10,890 sq ft · 60 Trees · Cottage Pad",
        carpetArea: "10,890 sq ft",
        builtUpArea: "1,100 sq ft Optional Cottage",
        facing: "East Valley View",
        price: "₹78 L",
        image: IMAGES.discover09,
        dimensions: [
          { room: "Plot Dimensions", size: "90' × 121'" },
          { room: "Cottage Pad Zone", size: "40' × 30'" },
          { room: "Orchard & Kitchen Garden", size: "8,500 sq ft" },
        ],
      },
      {
        id: "fp-f2",
        label: "½ Acre Creekfront + Cottage",
        configuration: "21,780 sq ft · 120 Trees · 2 BHK Eco-Villa",
        carpetArea: "21,780 sq ft",
        builtUpArea: "1,850 sq ft Turnkey Cottage",
        facing: "North-East Stream Frontage",
        price: "₹1.75 Cr",
        image: IMAGES.discover05,
        dimensions: [
          { room: "Plot Dimensions", size: "132' × 165'" },
          { room: "2 BHK Timber-Stone Cottage", size: "52' × 36'" },
          { room: "Mango & Teak Orchard Zone", size: "17,200 sq ft" },
        ],
      },
    ],
    gallery: FARM_GALLERY,
    videos: FARM_VIDEOS,
    documents: [
      {
        id: "doc-f1",
        title: "30-Year 7/12 Title Search & Agronomist Plan",
        category: "RERA & Legal",
        format: "PDF",
        size: "4.1 MB",
        updatedAt: "Nov 2026",
        verified: true,
      },
      {
        id: "doc-f2",
        title: "Estate Layout Map & Plot Price Sheet",
        category: "Pricing",
        format: "PDF",
        size: "2.2 MB",
        updatedAt: "Dec 2026",
        verified: true,
      },
    ],
    connectivity: [
      { name: "Karjat Railway Junction", category: "Transit", distance: "9.8 km", duration: "18 min" },
      { name: "Navi Mumbai International Airport", category: "Transit", distance: "44 km", duration: "55 min" },
      { name: "Mumbai–Pune Expressway Khalapur", category: "Transit", distance: "24 km", duration: "30 min" },
    ],
    investmentInsights: {
      score: 89,
      estIrr: "14.5% Est. IRR",
      rentalYield: "4.8% Cottage Yield",
      compGap: "-13% vs Lonavala Belt",
      benchmarkRate: "₹830 / sq ft Valley Avg",
      verdict:
        "Accessible entry into freehold managed land ahead of Navi Mumbai Airport commissioning.",
      appreciationTrend: [
        { year: "2022", rate: 460 },
        { year: "2023", rate: 520 },
        { year: "2024", rate: 590 },
        { year: "2025", rate: 655 },
        { year: "2026", rate: 720 },
      ],
    },
    emiDefaults: {
      propertyPriceLakhs: 78,
      downPaymentPct: 35,
      interestRate: 9.1,
      tenureYears: 10,
    },
    customFieldValues: {
      waterSource: "Perennial Valley Stream + Automated Drip",
      channelPartnerSlab: "3.0% Managed Land Mandate",
    },
  },
  {
    id: "proj-highstreet-retail",
    slug: "indiranagar-highstreet-retail-plaza",
    propertyType: "retail-shops",
    propertyTypeLabel: "Retail Shop",
    title: "100 Feet Road High-Street Retail Plaza",
    tagline: "Double-height glass-front retail shops on Bengaluru's highest-footfall lifestyle avenue.",
    builderName: "Bengaluru Urban Holdings",
    location: "Indiranagar 100 Feet Rd",
    city: "Bengaluru",
    price: "₹3.40 – 9.80 Cr",
    pricePerSqFt: "₹42,500 / sq ft",
    area: "800 – 2,300 sq ft",
    status: "Ready to Move",
    possession: "Immediate",
    primaryApprovalBadge: "BBMP OC · RERA Completed",
    reraNumber: "PRM/KA/RERA/1251/446/PR/241",
    thumbnail: IMAGES.discover07,
    videoSrc: VIDEOS.insightsBanner,
    videoCount: 4,
    videoDuration: "02:22",
    highlights: [
      "18 ft double-height retail frontage directly on 100 Feet Rd",
      "7.1% net rental yield · F&B & luxury brand ready",
      "Dedicated basement valet parking for 140 cars",
      "350m from Indiranagar Metro Station",
    ],
    agent: {
      name: "Mira Shah",
      role: "High-Street Retail Advisor",
      agency: "Bengaluru Retail Desk",
      reraId: "PRM/KA/RERA/1251/AG/902",
      avatar: AVATARS.miraShah,
      phone: "+91 98450 66218",
      responseTime: "Replies in 6 mins",
      rating: "4.9",
      dealsClosed: "38 High-Street Deals",
      verified: true,
    },
    overview: {
      summary:
        "Corner high-street retail promenade featuring 16 double-height glass-front showrooms with wet-point F&B exhaust shafts, wide pedestrian plazas, and direct visibility to 65,000+ daily commuters on 100 Feet Road.",
      totalUnits: "16 High-Street Showrooms",
      landParcel: "0.9 Acres Corner Plot",
      density: "Zero-Corridor Direct Frontage",
      ownership: "Freehold Commercial Title",
    },
    pricingTiers: [
      {
        unitType: "Ground Floor Boutique Shop",
        carpetArea: "800 sq ft",
        superArea: "1,120 sq ft",
        priceRange: "₹3.40 – 4.10 Cr",
        pricePerSqFt: "₹42,500 / sq ft",
        availability: "3 Shops Left",
      },
      {
        unitType: "Corner Flagship F&B Showroom",
        carpetArea: "2,300 sq ft",
        superArea: "3,150 sq ft",
        priceRange: "₹9.80 Cr",
        pricePerSqFt: "₹42,600 / sq ft",
        availability: "1 Unit Left",
      },
    ],
    paymentPlan: [
      { stage: "Booking Deposit", percentage: "20%", note: "Shop allocation" },
      { stage: "Registration & Key Handover", percentage: "80%", note: "Immediate fit-out access" },
    ],
    locationInfo: {
      address: "No. 412, 100 Feet Road, HAL 2nd Stage, Indiranagar, Bengaluru",
      microMarket: "Indiranagar 100 Feet High Street",
      pincode: "560038",
      coordinates: "12.9718° N, 77.6412° E",
      corridorTag: "Prime High-Street F&B & Retail",
      mapImage: IMAGES.city,
    },
    landPlotDetails: [],
    flatSpecs: [],
    villaDetails: [],
    commercialDetails: [
      { label: "Frontage & Height", value: "32 ft Glass Frontage · 18 ft Clear Height" },
      { label: "F&B Readiness", value: "Dedicated Kitchen Exhaust + Grease Trap Shaft" },
      { label: "Net Retail Yield", value: "7.1% Net (₹310 / sq ft / mo Ask Rent)" },
      { label: "Parking", value: "2-Level Basement Valet (140 Bays)" },
      { label: "Power & Signage", value: "100% DG Backup · Illuminated Facade Zone" },
    ],
    amenities: [
      {
        category: "Retail Infrastructure",
        items: ["Pedestrian Plaza Forecourt", "Basement Valet", "Service Freight Lift", "24/7 Plaza Security"],
      },
    ],
    builderProfile: {
      name: "Bengaluru Urban Holdings",
      founded: "2004",
      deliveredArea: "4.8M sq ft Prime Retail & Mixed-Use",
      completedProjects: "12 City-Centre Assets",
      onTimeRecord: "100% BBMP OC Track Record",
      bio: "Focused on high-visibility urban high-street retail and boutique mixed-use plazas in Bengaluru.",
    },
    architectProfile: {
      name: "Studio Ardete Retail",
      studio: "Studio Ardete",
      headquarters: "Bengaluru",
      signatureStyle: "Open-Air Glass High-Street Plazas",
      bio: "Designs pedestrian-first retail arcades maximizing storefront sightlines.",
    },
    legalApprovals: [
      {
        authority: "BBMP Occupancy Certificate",
        code: "BBMP/OC/IND-2025/772",
        status: "Approved",
        validUntil: "Permanent OC",
        note: "Commercial retail & restaurant use approved.",
      },
      {
        authority: "Karnataka RERA",
        code: "PRM/KA/RERA/1251/446/PR/241",
        status: "Verified",
        validUntil: "Completed",
        note: "Registered & completed.",
      },
    ],
    floorPlans: [
      {
        id: "fp-r1",
        label: "800 sq ft High-Street Shop",
        configuration: "Ground + Mezzanine Ready · Direct Road Entry",
        carpetArea: "800 sq ft",
        builtUpArea: "1,120 sq ft",
        facing: "100 Feet Road West",
        price: "₹3.40 Cr",
        image: IMAGES.discover07,
        dimensions: [
          { room: "Showroom Frontage", size: "22' × 36'" },
          { room: "Clear Height", size: "18'0\"" },
        ],
      },
    ],
    gallery: COMMERCIAL_GALLERY,
    videos: COMMERCIAL_VIDEOS,
    documents: [
      {
        id: "doc-r1",
        title: "High-Street Rental Comp Study & Yield Sheet",
        category: "Pricing",
        format: "PDF",
        size: "2.6 MB",
        updatedAt: "Dec 2026",
        verified: true,
      },
      {
        id: "doc-r2",
        title: "BBMP Commercial OC & Khata Extract",
        category: "RERA & Legal",
        format: "PDF",
        size: "1.9 MB",
        updatedAt: "Oct 2026",
        verified: true,
      },
    ],
    connectivity: [
      { name: "Indiranagar Metro Station", category: "Transit", distance: "0.35 km", duration: "4 min walk" },
      { name: "Bagmane Tech Park", category: "Work Hubs", distance: "3.4 km", duration: "11 min" },
      { name: "Manipal Hospital Old Airport Rd", category: "Healthcare", distance: "2.6 km", duration: "9 min" },
    ],
    investmentInsights: {
      score: 93,
      estIrr: "14.9% Est. IRR",
      rentalYield: "7.1% Net Yield",
      compGap: "-5.5% vs 100ft Rd Avg",
      benchmarkRate: "₹45,000 / sq ft High-Street Avg",
      verdict:
        "Zero-vacancy trophy retail strip with strong F&B and D2C flagship tenant depth.",
      appreciationTrend: [
        { year: "2022", rate: 32000 },
        { year: "2023", rate: 34800 },
        { year: "2024", rate: 37600 },
        { year: "2025", rate: 40100 },
        { year: "2026", rate: 42500 },
      ],
    },
    emiDefaults: {
      propertyPriceLakhs: 340,
      downPaymentPct: 30,
      interestRate: 9.2,
      tenureYears: 15,
    },
    customFieldValues: {
      camCharges: "₹15 / sq ft / mo",
      channelPartnerSlab: "2.25% High-Street Mandate",
    },
  },
  {
    id: "proj-jubilee-independent-house",
    slug: "jubilee-hills-independent-bungalow",
    propertyType: "independent-houses",
    propertyTypeLabel: "Independent House",
    title: "Jubilee Ridge Triplex Independent House",
    tagline: "Bespoke 5 BHK freehold triplex bungalow with home elevator, rooftop terrace & private garden.",
    builderName: "Deccan Signature Homes",
    location: "Road No. 45, Jubilee Hills",
    city: "Hyderabad",
    price: "₹11.80 Cr",
    pricePerSqFt: "₹19,030 / sq ft",
    area: "6,200 sq ft Built-Up · 500 sq yd Plot",
    status: "Ready to Move",
    possession: "Immediate",
    primaryApprovalBadge: "GHMC Approved · Clear Freehold",
    reraNumber: "GHMC/BP/JH-2025/0914",
    thumbnail: IMAGES.discover02,
    videoSrc: VIDEOS.discoverSecondary,
    videoCount: 5,
    videoDuration: "03:50",
    highlights: [
      "500 sq yd freehold corner plot · 6,200 sq ft triplex",
      "Schindler private home lift + 4-car stilt garage",
      "12-seat Dolby home theatre & landscaped rooftop deck",
      "Immediate possession with GHMC Occupancy Certificate",
    ],
    agent: {
      name: "Arjun Kapoor",
      role: "Private Bungalow Advisor",
      agency: "Hyderabad Luxury Residences",
      reraId: "A02400008114",
      avatar: AVATARS.arjunKapoor,
      phone: "+91 98480 91204",
      responseTime: "Replies in 7 mins",
      rating: "4.9",
      dealsClosed: "26 Bungalows Sold",
      verified: true,
    },
    overview: {
      summary:
        "A standalone architectural triplex residence set on a quiet tree-lined lane off Road No. 45, Jubilee Hills. Delivered turn-key with Italian marble floors, automated lighting, and dual kitchens.",
      totalUnits: "1 Standalone Freehold Bungalow",
      landParcel: "500 Sq Yards (4,500 sq ft)",
      density: "Private Standalone Estate",
      ownership: "100% Freehold Independent Title",
    },
    pricingTiers: [
      {
        unitType: "5 BHK Triplex Bungalow",
        carpetArea: "5,450 sq ft",
        superArea: "6,200 sq ft",
        priceRange: "₹11.80 Cr",
        pricePerSqFt: "₹19,030 / sq ft",
        availability: "Single Unit Available",
      },
    ],
    paymentPlan: [
      { stage: "Agreement of Sale", percentage: "25%", note: "Legal title verification" },
      { stage: "Final Registration & Keys", percentage: "75%", note: "Immediate handover" },
    ],
    locationInfo: {
      address: "Plot 214, Road No. 45, Jubilee Hills, Hyderabad, Telangana",
      microMarket: "Jubilee Hills Prime Residential",
      pincode: "500033",
      coordinates: "17.4319° N, 78.4071° E",
      corridorTag: "Blue-Chip Bungalow Enclave",
      mapImage: IMAGES.aerial,
    },
    landPlotDetails: [
      { label: "Plot Area", value: "500 Sq Yards (60' × 75')" },
      { label: "Facing", value: "North-East Corner · 40 ft Road" },
      { label: "Approval", value: "GHMC Sanctioned Plan + OC" },
    ],
    flatSpecs: [
      { label: "Flooring", value: "Crema Marfil & Teak Wood Bedrooms" },
      { label: "Kitchen", value: "Hacker German Dry + Granite Wet Kitchen" },
      { label: "Home Automation", value: "Lutron Lighting, Curtains & CCTV" },
    ],
    villaDetails: [
      { label: "Levels", value: "Stilt + 3 Levels + Landscaped Terrace" },
      { label: "Private Elevator", value: "6-Passenger Schindler Glass Home Lift" },
      { label: "Parking", value: "4 Covered SUV Bays + EV Charger" },
      { label: "Entertainment", value: "Acoustic 12-Seat Dolby Atmos Theatre" },
    ],
    commercialDetails: [],
    amenities: [
      {
        category: "Private Estate Features",
        items: ["Home Cinema", "Rooftop Bar & Pergola", "Schindler Elevator", "15 kW Solar + DG Backup"],
      },
    ],
    builderProfile: {
      name: "Deccan Signature Homes",
      founded: "2010",
      deliveredArea: "42 Bespoke Luxury Bungalows",
      completedProjects: "Jubilee & Banjara Hills",
      onTimeRecord: "100% Turnkey Handover",
      bio: "Crafts bespoke standalone freehold bungalows across Hyderabad's premier hill enclaves.",
    },
    architectProfile: {
      name: "Studio Monolith Hyderabad",
      studio: "Studio Monolith",
      headquarters: "Hyderabad",
      signatureStyle: "Contemporary Stone & Timber Residences",
      bio: "Creates serene high-privacy urban residences tailored for multi-generational families.",
    },
    legalApprovals: [
      {
        authority: "GHMC Building Permit & OC",
        code: "GHMC/BP/JH-2025/0914",
        status: "Approved",
        validUntil: "Permanent OC",
        note: "100% setback compliant; zero deviations.",
      },
      {
        authority: "Clear Link Documents (40 Yrs)",
        code: "EC-JH-2026-4410",
        status: "Verified",
        validUntil: "Active",
        note: "Encumbrance-free freehold title verified.",
      },
    ],
    floorPlans: [
      {
        id: "fp-jh1",
        label: "Triplex Floor-by-Floor Plan",
        configuration: "5 Beds · 6 Baths · Home Theatre · Lift",
        carpetArea: "5,450 sq ft",
        builtUpArea: "6,200 sq ft",
        facing: "North-East Corner",
        price: "₹11.80 Cr",
        image: IMAGES.discover02,
        dimensions: [
          { room: "Ground Formal Living", size: "28' × 22'" },
          { room: "First Floor Primary Suite", size: "22' × 18'" },
          { room: "Home Theatre", size: "24' × 16'" },
        ],
      },
    ],
    gallery: DEFAULT_GALLERY_SET,
    videos: DEFAULT_VIDEOS_SET,
    documents: [
      {
        id: "doc-jh1",
        title: "GHMC Sanctioned Plan, OC & Link Document Index",
        category: "RERA & Legal",
        format: "PDF",
        size: "3.2 MB",
        updatedAt: "Dec 2026",
        verified: true,
      },
    ],
    connectivity: [
      { name: "HITEC City & Cyber Towers", category: "Work Hubs", distance: "4.6 km", duration: "12 min" },
      { name: "Apollo Hospitals Jubilee Hills", category: "Healthcare", distance: "2.1 km", duration: "7 min" },
      { name: "KBR National Park", category: "Lifestyle", distance: "2.8 km", duration: "8 min" },
    ],
    investmentInsights: {
      score: 93,
      estIrr: "13.6% Est. IRR",
      rentalYield: "3.6% Expat Lease",
      compGap: "-4.2% vs Road 45 Avg",
      benchmarkRate: "₹2.35L / sq yd Land Rate",
      verdict:
        "Irreplaceable blue-chip freehold land in Jubilee Hills with zero supply elasticity.",
      appreciationTrend: [
        { year: "2022", rate: 14100 },
        { year: "2023", rate: 15300 },
        { year: "2024", rate: 16500 },
        { year: "2025", rate: 17800 },
        { year: "2026", rate: 19030 },
      ],
    },
    emiDefaults: {
      propertyPriceLakhs: 1180,
      downPaymentPct: 25,
      interestRate: 8.55,
      tenureYears: 20,
    },
    customFieldValues: {
      vastuCompliance: "North-East Corner · 100% Vastu",
      channelPartnerSlab: "2.0% Luxury Bungalow Mandate",
    },
  },
  {
    id: "proj-one-worli-commercial",
    slug: "one-worli-commercial-hub",
    propertyType: "commercial",
    propertyTypeLabel: "Commercial Property",
    title: "One Worli Mixed-Use Commercial Plaza",
    tagline: "Grade-A commercial floors & flagship showroom podium in Mumbai's Lower Parel – Worli hub.",
    builderName: "Prime Infra Commercial",
    location: "Lower Parel – Worli",
    city: "Mumbai",
    price: "₹4.90 – 22.00 Cr",
    pricePerSqFt: "₹39,500 / sq ft",
    area: "1,240 – 11,400 sq ft",
    status: "Ready to Move",
    possession: "Immediate",
    primaryApprovalBadge: "BMC OC · IGBC Gold",
    reraNumber: "P51900044910",
    thumbnail: IMAGES.city,
    videoSrc: VIDEOS.opportunitiesBanner,
    videoCount: 4,
    videoDuration: "02:50",
    highlights: [
      "Dual-use Commercial Business Suites + Flagship Showroom Podium",
      "6.5% pre-leased institutional yield with 15% 3-yr escalation",
      "Direct access to Aqua Line Metro & Coastal Road",
      "Full BMC Occupancy Certificate received",
    ],
    agent: {
      name: "Vikram Sethi",
      role: "Commercial Asset Head",
      agency: "Realty Vids Capital Markets",
      reraId: "A51900019204",
      avatar: AVATARS.vikramSethi,
      phone: "+91 98201 44019",
      responseTime: "Replies in 4 mins",
      rating: "4.9",
      dealsClosed: "₹420 Cr Commercial Closed",
      verified: true,
    },
    overview: {
      summary:
        "One Worli combines ground-level flagship retail showrooms with 16 storeys of column-free commercial office floors, tailored for corporate headquarters and yield-seeking commercial investors.",
      totalUnits: "48 Commercial Units",
      landParcel: "2.4 Acres Commercial",
      density: "11,400 sq ft Floor Plate",
      ownership: "Freehold Commercial Title",
    },
    pricingTiers: [
      {
        unitType: "Commercial Business Suite",
        carpetArea: "1,240 sq ft",
        superArea: "1,740 sq ft",
        priceRange: "₹4.90 – 5.60 Cr",
        pricePerSqFt: "₹39,500 / sq ft",
        availability: "4 Units Left",
      },
      {
        unitType: "Half-Floor Commercial Wing",
        carpetArea: "5,700 sq ft",
        superArea: "8,000 sq ft",
        priceRange: "₹22.00 Cr",
        pricePerSqFt: "₹38,600 / sq ft",
        availability: "2 Wings Left",
      },
    ],
    paymentPlan: [
      { stage: "LOI & Booking Deposit", percentage: "20%", note: "Unit lock & OC verification" },
      { stage: "Registration & Handover", percentage: "80%", note: "Immediate possession" },
    ],
    locationInfo: {
      address: "Senapati Bapat Marg, Lower Parel – Worli, Mumbai, Maharashtra",
      microMarket: "Lower Parel Commercial Spine",
      pincode: "400013",
      coordinates: "18.9986° N, 72.8266° E",
      corridorTag: "Aqua Line Metro Commercial Hub",
      mapImage: IMAGES.city,
    },
    landPlotDetails: [],
    flatSpecs: [],
    villaDetails: [],
    commercialDetails: [
      { label: "Asset Class", value: "Mixed-Use Grade-A Commercial & Podium Retail" },
      { label: "Clear Height", value: "4.0m Offices · 5.4m Ground Podium" },
      { label: "Net Yield", value: "6.5% Net Pre-Leased Return" },
      { label: "Power & HVAC", value: "100% N+1 DG Backup · Chilled Water BMS" },
    ],
    amenities: [
      {
        category: "Business Infrastructure",
        items: ["Executive Lounge", "24/7 Access Control", "Automated Multi-Level Parking", "EV Charging"],
      },
    ],
    builderProfile: {
      name: "Prime Infra Commercial",
      founded: "1998",
      deliveredArea: "24M+ sq ft Grade-A Offices",
      completedProjects: "19 Business Parks",
      onTimeRecord: "99% Occupancy Across Portfolio",
      bio: "Institutional commercial developer housing global financial, consulting, and enterprise offices.",
    },
    architectProfile: {
      name: "Axis Commercial Architecture",
      studio: "Axis Studio",
      headquarters: "Mumbai",
      signatureStyle: "High-Efficiency Mixed-Use Commercial",
      bio: "Designs high-daylight commercial towers integrated with urban transit corridors.",
    },
    legalApprovals: [
      {
        authority: "BMC Occupancy Certificate",
        code: "BMC/OC/LP-2025/912",
        status: "Approved",
        validUntil: "Permanent OC",
        note: "Full commercial OC received.",
      },
      {
        authority: "MahaRERA",
        code: "P51900044910",
        status: "Verified",
        validUntil: "Completed",
        note: "RERA completion filed.",
      },
    ],
    floorPlans: [
      {
        id: "fp-cm1",
        label: "1,240 sq ft Business Suite",
        configuration: "20 Seats · 2 Cabins · Meeting Room",
        carpetArea: "1,240 sq ft",
        builtUpArea: "1,740 sq ft",
        facing: "Senapati Bapat Marg",
        price: "₹4.90 Cr",
        image: IMAGES.city,
        dimensions: [
          { room: "Open Floor Bay", size: "30' × 22'" },
          { room: "Conference Room", size: "16' × 12'" },
        ],
      },
    ],
    gallery: COMMERCIAL_GALLERY,
    videos: COMMERCIAL_VIDEOS,
    documents: [
      {
        id: "doc-cm1",
        title: "Commercial Yield & BMC OC Dossier",
        category: "RERA & Legal",
        format: "PDF",
        size: "3.4 MB",
        updatedAt: "Dec 2026",
        verified: true,
      },
    ],
    connectivity: [
      { name: "Lower Parel Aqua Line Metro", category: "Transit", distance: "0.3 km", duration: "3 min walk" },
      { name: "Worli Coastal Road Ramp", category: "Transit", distance: "2.2 km", duration: "7 min" },
    ],
    investmentInsights: {
      score: 94,
      estIrr: "13.9% Est. IRR",
      rentalYield: "6.5% Net Yield",
      compGap: "-6.0% vs Worli Commercial",
      benchmarkRate: "₹42,000 / sq ft Area Avg",
      verdict:
        "Ready OC commercial inventory with immediate cash flow and Metro Line 3 connectivity.",
      appreciationTrend: [
        { year: "2022", rate: 31000 },
        { year: "2023", rate: 33200 },
        { year: "2024", rate: 35400 },
        { year: "2025", rate: 37600 },
        { year: "2026", rate: 39500 },
      ],
    },
    emiDefaults: {
      propertyPriceLakhs: 490,
      downPaymentPct: 30,
      interestRate: 9.2,
      tenureYears: 15,
    },
    customFieldValues: {
      camCharges: "₹16 / sq ft / mo",
      channelPartnerSlab: "2.25% Commercial Slab",
    },
  },
];

const PROJECTS_STORAGE_KEY = "rv_projects_catalog_v1";

interface StoredProjectsPatch {
  custom: RealEstateProject[];
  overrides: Record<string, RealEstateProject>;
  deletedIds: string[];
}

const catalogListeners = new Set<() => void>();

function readStoredProjectsPatch(): StoredProjectsPatch {
  if (typeof window === "undefined") {
    return { custom: [], overrides: {}, deletedIds: [] };
  }
  try {
    const raw = window.localStorage.getItem(PROJECTS_STORAGE_KEY);
    if (!raw) return { custom: [], overrides: {}, deletedIds: [] };
    const parsed = JSON.parse(raw) as Partial<StoredProjectsPatch>;
    return {
      custom: Array.isArray(parsed.custom) ? parsed.custom : [],
      overrides:
        parsed.overrides && typeof parsed.overrides === "object" ? parsed.overrides : {},
      deletedIds: Array.isArray(parsed.deletedIds) ? parsed.deletedIds : [],
    };
  } catch {
    return { custom: [], overrides: {}, deletedIds: [] };
  }
}

let currentPatch: StoredProjectsPatch = readStoredProjectsPatch();

function persistPatch(next: StoredProjectsPatch) {
  currentPatch = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      return;
    }
  }
  catalogListeners.forEach((fn) => fn());
}

export function isBuiltInProject(projectId: string): boolean {
  return REAL_ESTATE_PROJECTS.some((p) => p.id === projectId);
}

export function getAllProjects(): RealEstateProject[] {
  const deleted = new Set(currentPatch.deletedIds);
  const builtIns = REAL_ESTATE_PROJECTS.filter((p) => !deleted.has(p.id)).map(
    (p) => currentPatch.overrides[p.id] ?? p,
  );
  return [...currentPatch.custom, ...builtIns];
}

export function saveProjectToCatalog(project: RealEstateProject) {
  const builtIn = isBuiltInProject(project.id);
  if (builtIn) {
    persistPatch({
      ...currentPatch,
      overrides: {
        ...currentPatch.overrides,
        [project.id]: project,
      },
      deletedIds: currentPatch.deletedIds.filter((id) => id !== project.id),
    });
    return;
  }
  const exists = currentPatch.custom.some((p) => p.id === project.id);
  const nextCustom = exists
    ? currentPatch.custom.map((p) => (p.id === project.id ? project : p))
    : [project, ...currentPatch.custom];
  persistPatch({
    ...currentPatch,
    custom: nextCustom,
  });
}

export function deleteProjectFromCatalog(projectId: string) {
  if (isBuiltInProject(projectId)) {
    const nextOverrides = { ...currentPatch.overrides };
    delete nextOverrides[projectId];
    const nextDeleted = currentPatch.deletedIds.includes(projectId)
      ? currentPatch.deletedIds
      : [...currentPatch.deletedIds, projectId];
    persistPatch({
      ...currentPatch,
      overrides: nextOverrides,
      deletedIds: nextDeleted,
    });
    return;
  }
  persistPatch({
    ...currentPatch,
    custom: currentPatch.custom.filter((p) => p.id !== projectId),
  });
}

export function resetProjectCatalog() {
  persistPatch({ custom: [], overrides: {}, deletedIds: [] });
}

export function useProjectsCatalog() {
  const [projects, setProjects] = useState<RealEstateProject[]>(() => getAllProjects());

  useEffect(() => {
    const sync = () => setProjects(getAllProjects());
    catalogListeners.add(sync);
    return () => {
      catalogListeners.delete(sync);
    };
  }, []);

  const saveProject = useCallback((project: RealEstateProject) => {
    saveProjectToCatalog(project);
  }, []);

  const removeProject = useCallback((projectId: string) => {
    deleteProjectFromCatalog(projectId);
  }, []);

  const resetCatalog = useCallback(() => {
    resetProjectCatalog();
  }, []);

  return {
    projects,
    saveProject,
    removeProject,
    resetCatalog,
  };
}

export function getProjectById(projectId: string): RealEstateProject {
  const all = getAllProjects();
  return all.find((p) => p.id === projectId) ?? all[0] ?? REAL_ESTATE_PROJECTS[0];
}

export function getRandomProject(excludeId?: string): RealEstateProject {
  const all = getAllProjects();
  const pool = excludeId ? all.filter((p) => p.id !== excludeId) : all;
  const candidates = pool.length > 0 ? pool : all;
  const index = Math.floor(Math.random() * candidates.length);
  return candidates[index] ?? all[0] ?? REAL_ESTATE_PROJECTS[0];
}

export function resolveProjectFromRoute(
  propertyType?: string,
  slug?: string,
): RealEstateProject | undefined {
  const all = getAllProjects();
  if (slug) {
    const bySlug = all.find((p) => p.slug === slug);
    if (bySlug) return bySlug;
  }
  if (propertyType) {
    const byType = all.find((p) => p.propertyType === propertyType);
    if (byType) return byType;
  }
  return undefined;
}

export function getRelatedProjects(currentId: string): RealEstateProject[] {
  return getAllProjects().filter((p) => p.id !== currentId).slice(0, 3);
}

const VIDEO_PROPERTY_TYPE_RULES: readonly {
  propertyType: string;
  keywords: readonly string[];
}[] = [
  {
    propertyType: "farm-lands",
    keywords: ["farm-land", "farm land", "farmland", "orchard", "mango", "teak", "karjat", "acre", "agri"],
  },
  {
    propertyType: "warehouses",
    keywords: ["warehouse", "logistics", "freight", "nh-48", "nh48", "dock", "industrial"],
  },
  {
    propertyType: "retail-shops",
    keywords: ["retail-shop", "retail shop", "retail", "high-street", "100 feet", "indiranagar", "shop"],
  },
  {
    propertyType: "office-spaces",
    keywords: ["office-space", "office space", "office", "grade-a", "executive suite", "bkc", "workspace"],
  },
  {
    propertyType: "independent-houses",
    keywords: ["independent-house", "independent house", "bungalow", "triplex", "jubilee"],
  },
  {
    propertyType: "villas",
    keywords: ["villa", "coastal", "alibaug", "assagao", "the reserve"],
  },
  {
    propertyType: "plots",
    keywords: ["plot", "plotted", "hmda", "dtcp", "mokila", "emerald meadows"],
  },
  {
    propertyType: "commercial",
    keywords: ["commercial", "mixed-use", "assured-rental", "rental income", "lease", "yield"],
  },
  {
    propertyType: "flats",
    keywords: ["flat", "apartment", "bhk", "tower", "aurelia", "seaface", "worli", "altamount", "lower parel", "residence"],
  },
];

export function resolveProjectFromVideo(
  kind: VideoKind,
  selected?: SelectedVideo,
): RealEstateProject {
  const haystack = [
    selected?.title ?? "",
    selected?.eyebrow ?? "",
    selected?.creatorMeta ?? "",
    selected?.creator ?? "",
  ]
    .join(" ")
    .toLowerCase();

  const all = getAllProjects();
  if (haystack.trim().length > 0) {
    const byProjectTitle = all.find((p) =>
      haystack.includes(p.title.toLowerCase()),
    );
    if (byProjectTitle) return byProjectTitle;

    for (const rule of VIDEO_PROPERTY_TYPE_RULES) {
      if (rule.keywords.some((kw) => haystack.includes(kw))) {
        const matched = all.find((p) => p.propertyType === rule.propertyType);
        if (matched) return matched;
      }
    }
  }

  const fallbackType = kind === "opportunity" ? "commercial" : "flats";
  return all.find((p) => p.propertyType === fallbackType) ?? all[0] ?? REAL_ESTATE_PROJECTS[0];
}
