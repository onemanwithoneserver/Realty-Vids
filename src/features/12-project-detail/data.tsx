import { IMAGES, VIDEOS } from "../../lib/assets";

export const page = { path: "/project", label: "Project Detail" } as const;

export const PROJECT_HERO = {
  eyebrow: "Lodha · Alibaug",
  badge: "RERA Verified Estate",
  title: "The Reserve",
  subtitle:
    "A private sanctuary shaped around preserved tropical gardens and unhurried coastal living.",
  poster: IMAGES.pool,
  videoSrc: VIDEOS.discoverPrimary,
} as const;

export const PROJECT_STATS = [
  ["Starting From", "₹4.25 Cr"],
  ["Configurations", "3 & 4 Beds"],
  ["Possession", "December 2027"],
  ["RERA ID", "P52000047219"],
] as const;

export const PROJECT_AMENITIES = [
  "Private plunge pool",
  "Members wellness pavilion",
  "24/7 Estate concierge",
  "Shaded coastal trail",
  "Private chef’s table",
  "Dedicated EV bays",
] as const;

export const PROJECT_CONFIGS = [
  { type: "3 BHK Residence", size: "1,820–2,110 sq ft carpet", price: "₹4.25–5.4 Cr" },
  { type: "4 BHK Sky Villa", size: "2,540–3,120 sq ft carpet", price: "₹6.1–7.8 Cr" },
  { type: "Signature Garden Villa", size: "3,480 sq ft carpet", price: "₹9.2 Cr" },
] as const;

export const PROJECT_CONNECTIVITY = [
  ["Mandwa Ro-Ro Jetty", "20 min"],
  ["Alibaug Town Centre", "18 min"],
  ["Kihim Beach", "12 min"],
  ["South Mumbai by Speedboat", "55 min"],
] as const;

export interface ProjectVideoItem {
  id: string;
  image: string;
  videoSrc: string;
  title: string;
  category: string;
  duration: string;
  summary: string;
}

export const PROJECT_VIDEOS: readonly ProjectVideoItem[] = [
  {
    id: "day-at-reserve",
    image: IMAGES.pool,
    videoSrc: VIDEOS.discoverPrimary,
    title: "A day at The Reserve",
    category: "Flagship Film",
    duration: "03:42",
    summary: "Dawn-to-dusk walkthrough across the central courtyard and private villas.",
  },
  {
    id: "inside-4bhk",
    image: IMAGES.interior,
    videoSrc: VIDEOS.preview,
    title: "Inside the 4-bedroom residence",
    category: "Interior Tour",
    duration: "05:18",
    summary: "Double-height living volumes, teakwood louvers, and shaded verandas.",
  },
  {
    id: "design-intention",
    image: IMAGES.lounge,
    videoSrc: VIDEOS.feedBanner,
    title: "Design with intention",
    category: "Architecture",
    duration: "04:12",
    summary: "Material palette of basalt stone, lime plaster, and native flora.",
  },
  {
    id: "landscape-architect",
    image: IMAGES.aerial,
    videoSrc: VIDEOS.insightsBanner,
    title: "Meet the landscape architect",
    category: "Masterplan",
    duration: "07:05",
    summary: "Preserving 18 acres of mature tropical canopy across 42 estate plots.",
  },
];

export type GalleryCategory = "All" | "Exteriors" | "Interiors" | "Masterplan";

export interface ProjectGalleryItem {
  id: string;
  image: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  caption: string;
}

export const PROJECT_GALLERY: readonly ProjectGalleryItem[] = [
  {
    id: "pool-courtyard",
    image: IMAGES.pool,
    title: "Central Plunge Courtyard",
    category: "Exteriors",
    caption: "25-metre infinity lap pool bordered by mature frangipani groves.",
  },
  {
    id: "sky-living",
    image: IMAGES.interior,
    title: "Double-Height Living Room",
    category: "Interiors",
    caption: "Cross-ventilated living volume opening to a private teak veranda.",
  },
  {
    id: "members-lounge",
    image: IMAGES.lounge,
    title: "Members Wellness Lounge",
    category: "Interiors",
    caption: "Residents-only library bar, private dining studio, and cigar deck.",
  },
  {
    id: "coastal-masterplan",
    image: IMAGES.aerial,
    title: "18-Acre Coastal Masterplan",
    category: "Masterplan",
    caption: "Low-density estate layout with 78% preserved open tree cover.",
  },
  {
    id: "garden-facade",
    image: IMAGES.discover03,
    title: "Basalt Courtyard Facade",
    category: "Exteriors",
    caption: "Hand-dressed regional basalt walls shaded by deep timber eaves.",
  },
  {
    id: "master-suite",
    image: IMAGES.discover07,
    title: "Principal Suite Terrace",
    category: "Interiors",
    caption: "Corner glass sliding doors framing uninterrupted canopy views.",
  },
  {
    id: "wellness-pavilion",
    image: IMAGES.discover09,
    title: "Hydrotherapy & Spa Deck",
    category: "Exteriors",
    caption: "Open-air timber pavilion designed for sunrise yoga and recovery.",
  },
  {
    id: "trail-corridor",
    image: IMAGES.discover12,
    title: "Shaded Botanical Trail",
    category: "Masterplan",
    caption: "1.4 km car-free perimeter loop weaving past private orchard gardens.",
  },
];

export const RELATED_PROJECTS = [
  { image: IMAGES.tower, title: "Aurelia Residences", meta: "Worli · From ₹6.8 Cr" },
  { image: IMAGES.lounge, title: "Maison 77", meta: "Bandra West · From ₹8.2 Cr" },
] as const;

export interface ProjectDetailProps {
  saved: Set<string>;
  toggle: (id: string) => void;
  onBack: () => void;
  onVideo: () => void;
  onEnquire: () => void;
}
