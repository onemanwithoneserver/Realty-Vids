import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  m,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import PauseRoundedIcon from "@mui/icons-material/PauseRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import { Modern3DTabIcon, RV_EASE, type Tab3DIconId } from "../../components/common";
import { IMAGES } from "../../lib/assets";

export function GoogleMarkSvg({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

type SegmentId =
  | "flats"
  | "villas"
  | "plots"
  | "farm-lands"
  | "commercial"
  | "independent-houses"
  | "office-spaces"
  | "retail-shops"
  | "warehouses";

type DraggableActor = "building" | "short" | "long";

interface PropertySegmentScene {
  id: SegmentId;
  label: string;
  tagline: string;
  accent: string;
  accentDark: string;
  icon3d: Tab3DIconId;
  shortImage: string;
  longImage: string;
  shortDuration: string;
  longDuration: string;
  tourTitle: string;
}

const PROPERTY_SEGMENTS: readonly PropertySegmentScene[] = [
  {
    id: "flats",
    label: "Flats",
    tagline: "Skyline apartments & vertical living",
    accent: "#c81e32",
    accentDark: "#8f1222",
    icon3d: "flats",
    shortImage: IMAGES.discover01,
    longImage: IMAGES.tower,
    shortDuration: "0:45",
    longDuration: "08:12",
    tourTitle: "Skyline Tower Walkthrough",
  },
  {
    id: "villas",
    label: "Villas",
    tagline: "Private courtyards & deck estates",
    accent: "#0d7a3e",
    accentDark: "#075329",
    icon3d: "villas",
    shortImage: IMAGES.discover05,
    longImage: IMAGES.pool,
    shortDuration: "0:52",
    longDuration: "09:34",
    tourTitle: "Courtyard Villa Tour",
  },
  {
    id: "plots",
    label: "Plots",
    tagline: "Clear-title demarcated layouts",
    accent: "#1d4ed8",
    accentDark: "#1e3a8a",
    icon3d: "openPlots",
    shortImage: IMAGES.discover03,
    longImage: IMAGES.aerial,
    shortDuration: "0:38",
    longDuration: "06:48",
    tourTitle: "Master Layout Aerial",
  },
  {
    id: "farm-lands",
    label: "Farm Lands",
    tagline: "Managed orchards & green retreats",
    accent: "#15803d",
    accentDark: "#14532d",
    icon3d: "farmLands",
    shortImage: IMAGES.discover06,
    longImage: IMAGES.discover09,
    shortDuration: "0:49",
    longDuration: "07:25",
    tourTitle: "Estate & Orchard Film",
  },
  {
    id: "commercial",
    label: "Commercial Properties",
    tagline: "Mixed-use hubs & business plazas",
    accent: "#b45309",
    accentDark: "#78350f",
    icon3d: "commercial",
    shortImage: IMAGES.discover07,
    longImage: IMAGES.city,
    shortDuration: "0:44",
    longDuration: "10:15",
    tourTitle: "Business Plaza Tour",
  },
  {
    id: "independent-houses",
    label: "Independent Houses",
    tagline: "Freehold triplex & G+2 bungalows",
    accent: "#be123c",
    accentDark: "#881337",
    icon3d: "independentHouses",
    shortImage: IMAGES.interior,
    longImage: IMAGES.lounge,
    shortDuration: "0:41",
    longDuration: "08:40",
    tourTitle: "Freehold Triplex Tour",
  },
  {
    id: "office-spaces",
    label: "Office Spaces",
    tagline: "Grade-A floors & corporate campuses",
    accent: "#0e7490",
    accentDark: "#164e63",
    icon3d: "officeSpaces",
    shortImage: IMAGES.discover08,
    longImage: IMAGES.skyline,
    shortDuration: "0:36",
    longDuration: "07:54",
    tourTitle: "Grade-A Floorplate Tour",
  },
  {
    id: "retail-shops",
    label: "Retail Shops",
    tagline: "High-street fronts & corner bays",
    accent: "#6d28d9",
    accentDark: "#4c1d95",
    icon3d: "retailShops",
    shortImage: IMAGES.discover10,
    longImage: IMAGES.discover11,
    shortDuration: "0:45",
    longDuration: "08:12",
    tourTitle: "High-Street Bay Tour",
  },
  {
    id: "warehouses",
    label: "Warehouses",
    tagline: "Industrial parks & logistics bays",
    accent: "#c2410c",
    accentDark: "#7c2d12",
    icon3d: "warehouses",
    shortImage: IMAGES.discover12,
    longImage: IMAGES.discover13,
    shortDuration: "0:50",
    longDuration: "09:10",
    tourTitle: "Logistics Bay Walkthrough",
  },
] as const;

function SegmentArchitectureArtwork({
  segment,
  reduceMotion,
}: {
  segment: PropertySegmentScene;
  reduceMotion: boolean;
}) {
  const { accent, accentDark } = segment;

  return (
    <svg
      viewBox="0 0 340 250"
      fill="none"
      className="w-full h-full overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`sun-${segment.id}`} cx="74%" cy="18%" r="58%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.16" />
          <stop offset="55%" stopColor="#fde68a" stopOpacity="0.06" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>

        <linearGradient id={`wall-lit-${segment.id}`} x1="0" y1="0" x2="0.15" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="68%" stopColor="#f3f6fb" />
          <stop offset="100%" stopColor="#e5ebf4" />
        </linearGradient>

        <linearGradient id={`wall-shade-${segment.id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d9e2ef" />
          <stop offset="100%" stopColor="#bcc8dc" />
        </linearGradient>

        <linearGradient id={`wall-dark-${segment.id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#262f46" />
          <stop offset="100%" stopColor="#161c2c" />
        </linearGradient>

        <linearGradient id={`glass-${segment.id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.92" />
          <stop offset="48%" stopColor="#60a5fa" stopOpacity="0.78" />
          <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0.88" />
        </linearGradient>

        <linearGradient id={`warm-glow-${segment.id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>

        <linearGradient id={`accent-grad-${segment.id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={accent} />
          <stop offset="100%" stopColor={accentDark} />
        </linearGradient>

        <linearGradient id={`roof-slate-${segment.id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>

        <linearGradient id={`foliage-${segment.id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#34d399" />
          <stop offset="55%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#065f46" />
        </linearGradient>

        <linearGradient id={`pool-${segment.id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>

        <radialGradient id={`ground-shadow-${segment.id}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0f172a" stopOpacity="0.22" />
          <stop offset="65%" stopColor="#0f172a" stopOpacity="0.09" />
          <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="172" cy="118" rx="146" ry="96" fill={`url(#sun-${segment.id})`} />
      <ellipse cx="170" cy="218" rx="134" ry="16" fill={`url(#ground-shadow-${segment.id})`} />

      {segment.id === "flats" && (
        <g>
          <polygon points="72,102 108,102 108,214 72,214" fill={`url(#wall-lit-${segment.id})`} stroke="#94a3b8" strokeOpacity="0.35" strokeWidth="1" />
          <polygon points="108,102 122,108 122,214 108,214" fill={`url(#wall-shade-${segment.id})`} />
          {[0, 1, 2, 3].map((r) => (
            <rect key={r} x="80" y={114 + r * 22} width="20" height="10" rx="1.5" fill={`url(#glass-${segment.id})`} />
          ))}

          <polygon points="222,118 258,118 258,214 222,214" fill={`url(#wall-lit-${segment.id})`} stroke="#94a3b8" strokeOpacity="0.35" strokeWidth="1" />
          <polygon points="258,118 272,124 272,214 258,214" fill={`url(#wall-shade-${segment.id})`} />
          {[0, 1, 2].map((r) => (
            <rect key={r} x="230" y={130 + r * 24} width="20" height="11" rx="1.5" fill={`url(#glass-${segment.id})`} />
          ))}

          <polygon points="116,42 206,42 206,214 116,214" fill={`url(#wall-lit-${segment.id})`} stroke="#64748b" strokeOpacity="0.35" strokeWidth="1.2" />
          <polygon points="206,42 230,52 230,214 206,214" fill={`url(#wall-shade-${segment.id})`} stroke="#64748b" strokeOpacity="0.25" strokeWidth="1" />
          <polygon points="114,42 208,42 230,52 132,52" fill={`url(#roof-slate-${segment.id})`} opacity="0.16" />

          <rect x="142" y="24" width="38" height="18" rx="2" fill={`url(#accent-grad-${segment.id})`} />
          <polygon points="180,24 192,30 192,42 180,42" fill={accentDark} />
          <rect x="148" y="30" width="26" height="5" rx="1" fill="#ffffff" fillOpacity="0.38" />

          {[0, 1, 2, 3, 4].map((row) => (
            <g key={row}>
              <rect x="128" y={56 + row * 25} width="32" height="14" rx="1.5" fill={row === 1 || row === 3 ? `url(#warm-glow-${segment.id})` : `url(#glass-${segment.id})`} />
              <line x1="133" y1={68 + row * 25} x2="145" y2={58 + row * 25} stroke="#ffffff" strokeOpacity="0.45" strokeWidth="1.2" />
              <rect x="126" y={70 + row * 25} width="36" height="2.5" rx="1" fill="#94a3b8" fillOpacity="0.6" />

              <rect x="166" y={56 + row * 25} width="30" height="14" rx="1.5" fill={row === 0 || row === 2 ? `url(#glass-${segment.id})` : `url(#warm-glow-${segment.id})`} />
              <line x1="171" y1={68 + row * 25} x2="183" y2={58 + row * 25} stroke="#ffffff" strokeOpacity="0.45" strokeWidth="1.2" />
              <rect x="164" y={70 + row * 25} width="34" height="2.5" rx="1" fill="#94a3b8" fillOpacity="0.6" />

              <polygon points={`212,${62 + row * 25} 224,${67 + row * 25} 224,${78 + row * 25} 212,${73 + row * 25}`} fill="#334155" fillOpacity="0.28" />
            </g>
          ))}

          <rect x="136" y="182" width="50" height="32" rx="2" fill={`url(#wall-dark-${segment.id})`} />
          <rect x="140" y="186" width="42" height="28" rx="1.5" fill={`url(#warm-glow-${segment.id})`} fillOpacity="0.55" />
          <rect x="128" y="179" width="66" height="5" rx="1.5" fill={`url(#accent-grad-${segment.id})`} />

          <circle cx="62" cy="198" r="13" fill={`url(#foliage-${segment.id})`} />
          <rect x="60" y="206" width="4" height="8" rx="1" fill="#78350f" />
          <circle cx="282" cy="200" r="11" fill={`url(#foliage-${segment.id})`} />
          <rect x="280" y="207" width="3.5" height="7" rx="1" fill="#78350f" />
        </g>
      )}

      {segment.id === "villas" && (
        <g>
          <polygon points="58,128 196,128 196,214 58,214" fill={`url(#wall-lit-${segment.id})`} stroke="#64748b" strokeOpacity="0.3" strokeWidth="1.2" />
          <polygon points="196,128 220,138 220,214 196,214" fill={`url(#wall-shade-${segment.id})`} />

          <polygon points="184,154 278,154 278,214 184,214" fill={`url(#wall-lit-${segment.id})`} stroke="#64748b" strokeOpacity="0.28" strokeWidth="1.2" />
          <polygon points="278,154 294,162 294,214 278,214" fill={`url(#wall-shade-${segment.id})`} />

          <polygon points="48,132 128,84 208,132 198,136 128,94 56,136" fill={`url(#roof-slate-${segment.id})`} />
          <polygon points="128,84 208,132 228,140 150,92" fill={`url(#accent-grad-${segment.id})`} />
          <rect x="176" y="148" width="112" height="7" rx="1.5" fill={`url(#accent-grad-${segment.id})`} />
          <rect x="180" y="155" width="102" height="3" fill="#0f172a" fillOpacity="0.16" />

          <rect x="76" y="138" width="46" height="28" rx="2" fill={`url(#glass-${segment.id})`} stroke="#475569" strokeOpacity="0.4" strokeWidth="1" />
          <line x1="99" y1="138" x2="99" y2="166" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="1.2" />
          <line x1="82" y1="162" x2="102" y2="142" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="1.6" />

          <rect x="134" y="138" width="44" height="28" rx="2" fill={`url(#warm-glow-${segment.id})`} fillOpacity="0.82" stroke="#475569" strokeOpacity="0.35" strokeWidth="1" />
          <rect x="76" y="176" width="48" height="38" rx="2" fill={`url(#wall-dark-${segment.id})`} />
          <rect x="80" y="180" width="40" height="34" rx="1.5" fill={`url(#warm-glow-${segment.id})`} fillOpacity="0.45" />
          <rect x="136" y="176" width="42" height="38" rx="2" fill={`url(#glass-${segment.id})`} />

          <rect x="200" y="168" width="64" height="34" rx="2" fill={`url(#glass-${segment.id})`} stroke="#334155" strokeOpacity="0.4" strokeWidth="1.1" />
          <line x1="221" y1="168" x2="221" y2="202" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="1.2" />
          <line x1="242" y1="168" x2="242" y2="202" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="1.2" />

          <polygon points="116,214 276,214 288,225 104,225" fill={`url(#pool-${segment.id})`} />
          <line x1="132" y1="219" x2="188" y2="219" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="210" y1="221" x2="256" y2="221" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="1.2" strokeLinecap="round" />

          <circle cx="52" cy="194" r="16" fill={`url(#foliage-${segment.id})`} />
          <circle cx="64" cy="202" r="11" fill="#059669" />
          <circle cx="292" cy="196" r="14" fill={`url(#foliage-${segment.id})`} />
        </g>
      )}

      {segment.id === "plots" && (
        <g>
          <polygon points="40,164 172,102 304,164 172,224" fill="#e2e8f0" stroke="#94a3b8" strokeOpacity="0.45" strokeWidth="1.2" />
          <polygon points="40,164 172,224 172,235 40,175" fill="#94a3b8" fillOpacity="0.65" />
          <polygon points="304,164 172,224 172,235 304,175" fill="#64748b" fillOpacity="0.7" />

          <polygon points="104,134 128,123 238,175 214,186" fill="#334155" />
          <line x1="118" y1="129" x2="224" y2="180" stroke="#f8fafc" strokeOpacity="0.65" strokeWidth="1.4" strokeDasharray="6 5" />

          <polygon points="134,121 172,104 226,129 188,147" fill="#dcfce7" stroke="#16a34a" strokeOpacity="0.45" strokeWidth="1.2" />
          <polygon points="196,151 234,133 292,161 254,179" fill="#f1f5f9" stroke="#64748b" strokeOpacity="0.4" strokeWidth="1.2" />
          <polygon points="56,164 114,137 166,162 108,189" fill={accent} fillOpacity="0.18" stroke={accent} strokeWidth="2" />
          <polygon points="116,193 174,166 218,187 160,214" fill="#dbeafe" stroke="#2563eb" strokeOpacity="0.45" strokeWidth="1.2" />

          {[
            [56, 164],
            [114, 137],
            [166, 162],
            [108, 189],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="3.2" fill={accent} stroke="#ffffff" strokeWidth="1.2" />
          ))}

          <circle cx="242" cy="144" r="8" fill={`url(#foliage-${segment.id})`} />
          <circle cx="264" cy="156" r="7" fill="#059669" />
          <circle cx="174" cy="116" r="7" fill={`url(#foliage-${segment.id})`} />

          <m.ellipse
            cx="112"
            cy="163"
            rx="11"
            ry="5"
            fill={accent}
            fillOpacity="0.32"
            animate={reduceMotion ? undefined : { scale: [0.85, 1.15, 0.85], opacity: [0.22, 0.44, 0.22] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "112px 163px" }}
          />

          <m.g
            animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M112 76C95.431 76 82 89.431 82 106C82 126.5 106.8 151.6 110.1 154.9C111.15 155.95 112.85 155.95 113.9 154.9C117.2 151.6 142 126.5 142 106C142 89.431 128.569 76 112 76ZM112 94C105.373 94 100 99.373 100 106C100 112.627 105.373 118 112 118C118.627 118 124 112.627 124 106C124 99.373 118.627 94 112 94Z"
              fill={`url(#accent-grad-${segment.id})`}
            />
            <circle cx="104" cy="96" r="4" fill="#ffffff" fillOpacity="0.3" />
          </m.g>
        </g>
      )}

      {segment.id === "farm-lands" && (
        <g>
          <circle cx="268" cy="70" r="24" fill="#fde68a" fillOpacity="0.55" />
          <circle cx="268" cy="70" r="14" fill="#f59e0b" fillOpacity="0.85" />

          <path d="M36,192 C98,154 164,158 220,180 C258,166 284,168 308,188 L308,214 L36,214 Z" fill="#86efac" fillOpacity="0.45" />
          <path d="M36,200 C106,174 176,184 238,196 C268,188 292,190 308,200 L308,214 L36,214 Z" fill="#22c55e" fillOpacity="0.38" />

          <polygon points="122,130 212,130 212,198 122,198" fill={`url(#wall-lit-${segment.id})`} stroke="#64748b" strokeOpacity="0.3" strokeWidth="1.2" />
          <polygon points="212,130 232,138 232,198 212,198" fill={`url(#wall-shade-${segment.id})`} />
          <polygon points="112,132 167,92 222,132" fill={`url(#accent-grad-${segment.id})`} />
          <polygon points="167,92 222,132 238,139 184,99" fill={accentDark} />

          <rect x="136" y="148" width="24" height="22" rx="2" fill={`url(#warm-glow-${segment.id})`} stroke="#475569" strokeOpacity="0.35" strokeWidth="1" />
          <rect x="174" y="150" width="26" height="48" rx="2" fill={`url(#wall-dark-${segment.id})`} />
          <rect x="178" y="154" width="18" height="44" rx="1.5" fill={`url(#warm-glow-${segment.id})`} fillOpacity="0.55" />

          {[
            [64, 174, 16],
            [92, 182, 13],
            [252, 172, 17],
            [278, 182, 13],
          ].map(([cx, cy, r], idx) => (
            <g key={idx}>
              <rect x={cx - 2} y={cy + r - 4} width="4" height="16" rx="1" fill="#78350f" />
              <circle cx={cx} cy={cy} r={r} fill={`url(#foliage-${segment.id})`} />
              <circle cx={cx - r * 0.28} cy={cy - r * 0.25} r={r * 0.42} fill="#86efac" fillOpacity="0.45" />
            </g>
          ))}

          <ellipse cx="148" cy="212" rx="34" ry="6" fill={`url(#pool-${segment.id})`} fillOpacity="0.7" />
        </g>
      )}

      {segment.id === "commercial" && (
        <g>
          <polygon points="62,92 146,92 146,214 62,214" fill={`url(#wall-lit-${segment.id})`} stroke="#64748b" strokeOpacity="0.32" strokeWidth="1.2" />
          <polygon points="146,92 162,100 162,214 146,214" fill={`url(#wall-shade-${segment.id})`} />

          <polygon points="148,54 248,54 248,214 148,214" fill={`url(#wall-lit-${segment.id})`} stroke="#64748b" strokeOpacity="0.35" strokeWidth="1.2" />
          <polygon points="248,54 274,66 274,214 248,214" fill={`url(#wall-shade-${segment.id})`} />
          <rect x="148" y="48" width="100" height="7" rx="1.5" fill={`url(#accent-grad-${segment.id})`} />
          <polygon points="248,48 274,60 274,66 248,55" fill={accentDark} />

          {[0, 1, 2, 3].map((r) => (
            <g key={r}>
              <rect x="158" y={68 + r * 24} width="80" height="14" rx="1.5" fill={`url(#glass-${segment.id})`} />
              <line x1="170" y1={82 + r * 24} x2="188" y2={68 + r * 24} stroke="#ffffff" strokeOpacity="0.42" strokeWidth="1.8" />
              <line x1="210" y1={82 + r * 24} x2="226" y2={68 + r * 24} stroke="#ffffff" strokeOpacity="0.32" strokeWidth="1.4" />
            </g>
          ))}

          {[0, 1, 2].map((r) => (
            <rect key={r} x="74" y={108 + r * 24} width="58" height="12" rx="1.5" fill={`url(#glass-${segment.id})`} fillOpacity="0.82" />
          ))}

          <polygon points="52,168 258,168 258,214 52,214" fill={`url(#wall-lit-${segment.id})`} stroke={accent} strokeOpacity="0.55" strokeWidth="1.3" />
          <polygon points="258,168 282,178 282,214 258,214" fill={`url(#wall-shade-${segment.id})`} />
          <rect x="52" y="164" width="206" height="6" rx="1.5" fill={`url(#accent-grad-${segment.id})`} />
          <rect x="130" y="180" width="54" height="34" rx="2" fill={`url(#wall-dark-${segment.id})`} />
          <rect x="135" y="184" width="44" height="30" rx="1.5" fill={`url(#warm-glow-${segment.id})`} fillOpacity="0.65" />
          <rect x="68" y="182" width="46" height="24" rx="2" fill={`url(#glass-${segment.id})`} />
          <rect x="198" y="182" width="46" height="24" rx="2" fill={`url(#glass-${segment.id})`} />
        </g>
      )}

      {segment.id === "independent-houses" && (
        <g>
          <polygon points="74,116 238,116 238,214 74,214" fill={`url(#wall-lit-${segment.id})`} stroke="#64748b" strokeOpacity="0.32" strokeWidth="1.2" />
          <polygon points="238,116 264,128 264,214 238,214" fill={`url(#wall-shade-${segment.id})`} />

          <polygon points="62,120 156,64 250,120 240,125 156,74 72,125" fill={`url(#accent-grad-${segment.id})`} />
          <polygon points="156,64 250,120 272,130 178,74" fill={accentDark} />
          <rect x="200" y="64" width="16" height="24" rx="2" fill={`url(#roof-slate-${segment.id})`} />

          <rect x="92" y="128" width="44" height="26" rx="2" fill={`url(#glass-${segment.id})`} stroke="#475569" strokeOpacity="0.4" strokeWidth="1" />
          <line x1="114" y1="128" x2="114" y2="154" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1.2" />
          <rect x="176" y="128" width="44" height="26" rx="2" fill={`url(#warm-glow-${segment.id})`} stroke="#475569" strokeOpacity="0.35" strokeWidth="1" />
          <line x1="198" y1="128" x2="198" y2="154" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1.2" />

          <rect x="86" y="154" width="142" height="5" rx="1.5" fill="#94a3b8" fillOpacity="0.65" />

          <rect x="92" y="170" width="40" height="28" rx="2" fill={`url(#glass-${segment.id})`} />
          <rect x="180" y="170" width="40" height="28" rx="2" fill={`url(#glass-${segment.id})`} />

          <rect x="142" y="168" width="28" height="46" rx="2" fill={`url(#wall-dark-${segment.id})`} />
          <rect x="146" y="172" width="20" height="42" rx="1" fill={`url(#accent-grad-${segment.id})`} />
          <circle cx="161" cy="193" r="2" fill="#fef3c7" />

          <circle cx="56" cy="198" r="14" fill={`url(#foliage-${segment.id})`} />
          <circle cx="278" cy="198" r="13" fill={`url(#foliage-${segment.id})`} />
        </g>
      )}

      {segment.id === "office-spaces" && (
        <g>
          <polygon points="84,56 226,56 226,214 84,214" fill={`url(#wall-lit-${segment.id})`} stroke="#64748b" strokeOpacity="0.35" strokeWidth="1.2" />
          <polygon points="226,56 254,68 254,214 226,214" fill={`url(#wall-shade-${segment.id})`} />

          <rect x="76" y="50" width="158" height="9" rx="2" fill={`url(#accent-grad-${segment.id})`} />
          <polygon points="234,50 256,62 256,70 234,59" fill={accentDark} />

          {[0, 1, 2, 3].map((floor) => (
            <g key={floor}>
              <rect x="78" y={72 + floor * 30} width="154" height="5" rx="1.5" fill="#94a3b8" fillOpacity="0.5" />
              <rect x="96" y={79 + floor * 30} width="36" height="17" rx="1.5" fill={`url(#glass-${segment.id})`} />
              <rect x="138" y={79 + floor * 30} width="36" height="17" rx="1.5" fill={floor === 1 ? `url(#warm-glow-${segment.id})` : `url(#glass-${segment.id})`} />
              <rect x="180" y={79 + floor * 30} width="36" height="17" rx="1.5" fill={`url(#glass-${segment.id})`} />
              <line x1="102" y1={94 + floor * 30} x2="116" y2={80 + floor * 30} stroke="#ffffff" strokeOpacity="0.45" strokeWidth="1.4" />
              <polygon points={`232,${84 + floor * 30} 248,${90 + floor * 30} 248,${102 + floor * 30} 232,${96 + floor * 30}`} fill="#334155" fillOpacity="0.28" />
            </g>
          ))}

          <rect x="128" y="186" width="54" height="28" rx="2" fill={`url(#wall-dark-${segment.id})`} />
          <rect x="132" y="190" width="46" height="24" rx="1.5" fill={`url(#warm-glow-${segment.id})`} fillOpacity="0.5" />
          <circle cx="64" cy="200" r="12" fill={`url(#foliage-${segment.id})`} />
          <circle cx="272" cy="200" r="11" fill={`url(#foliage-${segment.id})`} />
        </g>
      )}

      {segment.id === "retail-shops" && (
        <g>
          <polygon points="56,92 252,92 252,214 56,214" fill={`url(#wall-lit-${segment.id})`} stroke="#64748b" strokeOpacity="0.34" strokeWidth="1.2" />
          <polygon points="252,92 280,104 280,214 252,214" fill={`url(#wall-shade-${segment.id})`} />
          <rect x="54" y="88" width="200" height="6" rx="1.5" fill="#cbd5e1" />

          <rect x="72" y="102" width="164" height="24" rx="3" fill={`url(#accent-grad-${segment.id})`} />
          <rect x="86" y="110" width="84" height="5" rx="2" fill="#ffffff" fillOpacity="0.88" />
          <rect x="86" y="118" width="48" height="3" rx="1.5" fill="#ffffff" fillOpacity="0.45" />
          <circle cx="220" cy="114" r="5" fill="#fef3c7" />

          <polygon points="48,132 260,132 248,154 60,154" fill={`url(#accent-grad-${segment.id})`} fillOpacity="0.92" />
          {[0, 1, 2, 3, 4, 5].map((stripe) => (
            <polygon
              key={stripe}
              points={`${66 + stripe * 32},132 ${82 + stripe * 32},132 ${76 + stripe * 32},154 ${60 + stripe * 32},154`}
              fill="#ffffff"
              fillOpacity="0.22"
            />
          ))}
          <polygon points="60,154 248,154 244,160 64,160" fill="#0f172a" fillOpacity="0.14" />

          <rect x="72" y="164" width="70" height="40" rx="2.5" fill={`url(#glass-${segment.id})`} stroke="#475569" strokeOpacity="0.45" strokeWidth="1.2" />
          <line x1="82" y1="202" x2="112" y2="166" stroke="#ffffff" strokeOpacity="0.48" strokeWidth="2.4" />
          <line x1="98" y1="202" x2="122" y2="174" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="1.5" />
          <rect x="82" y="186" width="16" height="16" rx="1.5" fill="#fef3c7" fillOpacity="0.65" />
          <rect x="104" y="182" width="24" height="20" rx="1.5" fill="#ffffff" fillOpacity="0.32" />

          <rect x="152" y="164" width="38" height="50" rx="2" fill={`url(#wall-dark-${segment.id})`} />
          <rect x="156" y="168" width="30" height="46" rx="1.5" fill={`url(#warm-glow-${segment.id})`} fillOpacity="0.65" />
          <line x1="171" y1="168" x2="171" y2="214" stroke="#1e293b" strokeWidth="1.4" />

          <rect x="198" y="164" width="40" height="40" rx="2.5" fill={`url(#glass-${segment.id})`} stroke="#475569" strokeOpacity="0.45" strokeWidth="1.2" />
          <line x1="206" y1="200" x2="226" y2="168" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="2" />

          <polygon points="258,156 274,162 274,194 258,188" fill={`url(#glass-${segment.id})`} fillOpacity="0.65" />

          <rect x="40" y="202" width="16" height="12" rx="2" fill="#94a3b8" />
          <circle cx="48" cy="197" r="9" fill={`url(#foliage-${segment.id})`} />
        </g>
      )}

      {segment.id === "warehouses" && (
        <g>
          <polygon
            points="52,126 106,96 106,126 160,96 160,126 214,96 254,126 254,214 52,214"
            fill={`url(#wall-lit-${segment.id})`}
            stroke="#64748b"
            strokeOpacity="0.34"
            strokeWidth="1.2"
          />
          <polygon points="254,126 284,136 284,214 254,214" fill={`url(#wall-shade-${segment.id})`} />
          <polygon points="214,96 254,126 284,136 244,106" fill={`url(#accent-grad-${segment.id})`} />

          {[52, 106, 160].map((sx, idx) => (
            <polygon
              key={idx}
              points={`${sx + 4},124 ${sx + 50},99 ${sx + 50},108 ${sx + 4},131`}
              fill={`url(#glass-${segment.id})`}
              fillOpacity="0.82"
            />
          ))}

          <rect x="46" y="138" width="214" height="6" rx="1.5" fill={`url(#accent-grad-${segment.id})`} />

          {[0, 1, 2].map((bay) => {
            const x = 68 + bay * 62;
            return (
              <g key={bay}>
                <rect x={x} y="152" width="46" height="62" rx="2" fill={`url(#wall-dark-${segment.id})`} />
                <rect x={x + 4} y="156" width="38" height="58" rx="1" fill="#cbd5e1" fillOpacity="0.92" />
                {[0, 1, 2, 3, 4].map((slat) => (
                  <line
                    key={slat}
                    x1={x + 6}
                    y1={164 + slat * 10}
                    x2={x + 40}
                    y2={164 + slat * 10}
                    stroke="#64748b"
                    strokeOpacity="0.55"
                    strokeWidth="1.3"
                  />
                ))}
                <rect x={x + 15} y="144" width="16" height="6" rx="1" fill={accent} />
                <rect x={x - 3} y="204" width="4" height="10" rx="1" fill="#f59e0b" />
                <rect x={x + 45} y="204" width="4" height="10" rx="1" fill="#f59e0b" />
              </g>
            );
          })}
        </g>
      )}
    </svg>
  );
}

export function LoginAnimatedIllustration({ compact = false }: { compact?: boolean }) {
  const reduceMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [segmentIndex, setSegmentIndex] = useState(0);
  const [longPaused, setLongPaused] = useState(false);
  const [shortPaused, setShortPaused] = useState(false);
  const [draggingActor, setDraggingActor] = useState<DraggableActor | null>(null);
  const [hoveringStage, setHoveringStage] = useState(false);
  const [layerOrder, setLayerOrder] = useState<DraggableActor[]>(["building", "short", "long"]);

  useEffect(() => {
    if (draggingActor !== null || hoveringStage) return;
    const timer = window.setInterval(() => {
      setSegmentIndex((prev) => (prev + 1) % PROPERTY_SEGMENTS.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [draggingActor, hoveringStage]);

  const activeSegment = PROPERTY_SEGMENTS[segmentIndex];

  const promoteActor = (actor: DraggableActor) => {
    setLayerOrder((prev) => [...prev.filter((item) => item !== actor), actor]);
  };

  const getActorZIndex = (actor: DraggableActor) => 10 + layerOrder.indexOf(actor) * 2;

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 130, damping: 22 });
  const springY = useSpring(mouseY, { stiffness: 130, damping: 22 });

  const pillX = useTransform(springX, [-1, 1], compact ? [-2, 2] : [-4, 4]);
  const pillY = useTransform(springY, [-1, 1], compact ? [1.5, -1.5] : [3.5, -3.5]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (compact || reduceMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handlePointerLeave = () => {
    setHoveringStage(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      className={`relative w-full mx-auto select-none flex flex-col items-center ${
        compact ? "max-w-[380px] gap-2.5" : "max-w-[540px] gap-4"
      }`}
    >
      <div
        ref={stageRef}
        onPointerEnter={() => setHoveringStage(true)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={`relative w-full flex items-center justify-center overflow-visible ${
          compact ? "h-[224px]" : "aspect-[5/4]"
        }`}
      >
        <svg
          viewBox="0 0 460 356"
          fill="none"
          className="absolute inset-0 w-full h-full overflow-visible pointer-events-none"
          aria-hidden="true"
        >
          <line x1="24" y1="96" x2="436" y2="96" stroke="currentColor" strokeOpacity="0.045" strokeWidth="1" />
          <line x1="24" y1="168" x2="436" y2="168" stroke="currentColor" strokeOpacity="0.045" strokeWidth="1" />
          <line x1="24" y1="240" x2="436" y2="240" stroke="currentColor" strokeOpacity="0.045" strokeWidth="1" />
          <line x1="138" y1="24" x2="138" y2="300" stroke="currentColor" strokeOpacity="0.045" strokeWidth="1" />
          <line x1="230" y1="24" x2="230" y2="300" stroke="currentColor" strokeOpacity="0.045" strokeWidth="1" />
          <line x1="322" y1="24" x2="322" y2="300" stroke="currentColor" strokeOpacity="0.045" strokeWidth="1" />

          <path
            d="M42 288H418"
            stroke="currentColor"
            strokeOpacity="0.18"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>

        <m.div
          drag
          dragConstraints={stageRef}
          dragElastic={0.08}
          dragMomentum={false}
          whileHover={reduceMotion ? undefined : { scale: 1.015 }}
          whileDrag={reduceMotion ? undefined : { scale: 1.04 }}
          onPointerDown={() => promoteActor("building")}
          onDragStart={() => {
            promoteActor("building");
            setDraggingActor("building");
          }}
          onDragEnd={() => setDraggingActor(null)}
          aria-label={`Draggable ${activeSegment.label} building illustration`}
          style={{ zIndex: getActorZIndex("building") }}
          className={`relative cursor-grab active:cursor-grabbing touch-none transition-[filter] duration-200 ${
            compact ? "w-[228px] h-[168px] mt-4" : "w-[356px] h-[262px] mt-6"
          } ${
            draggingActor === "building"
              ? "drop-shadow-[0_18px_28px_rgba(15,23,42,0.24)]"
              : "drop-shadow-[0_10px_18px_rgba(15,23,42,0.12)]"
          }`}
        >
          <AnimatePresence mode="wait">
            <m.div
              key={activeSegment.id}
              initial={reduceMotion ? false : { opacity: 0, y: 10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.28, ease: RV_EASE }}
              className="w-full h-full"
            >
              <SegmentArchitectureArtwork
                segment={activeSegment}
                reduceMotion={Boolean(reduceMotion)}
              />
            </m.div>
          </AnimatePresence>
        </m.div>

        <m.div
          drag
          dragConstraints={stageRef}
          dragElastic={0.08}
          dragMomentum={false}
          whileHover={reduceMotion ? undefined : { scale: 1.02 }}
          whileDrag={reduceMotion ? undefined : { scale: 1.05 }}
          onPointerDown={() => promoteActor("short")}
          onDragStart={() => {
            promoteActor("short");
            setDraggingActor("short");
          }}
          onDragEnd={() => setDraggingActor(null)}
          aria-label="Draggable Short video card"
          style={{ zIndex: getActorZIndex("short") }}
          className="absolute left-[2%] top-[7%] cursor-grab active:cursor-grabbing touch-none"
        >
          <m.div
            animate={
              reduceMotion || draggingActor === "short" ? undefined : { y: [0, -4, 0] }
            }
            transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
            className={`relative aspect-[9/15] rounded-[8px] bg-[#0f131f] border border-white/15 flex flex-col justify-between overflow-hidden transition-shadow duration-200 ${
              draggingActor === "short"
                ? "shadow-[0_22px_40px_rgba(15,23,42,0.38)]"
                : "shadow-[0_14px_28px_rgba(15,23,42,0.22)] dark:shadow-[0_16px_34px_rgba(0,0,0,0.52)]"
            } ${compact ? "w-[76px] p-2" : "w-[114px] p-2.5"}`}
          >
            <AnimatePresence mode="wait">
              <m.img
                key={activeSegment.shortImage}
                src={activeSegment.shortImage}
                alt=""
                draggable={false}
                initial={reduceMotion ? false : { opacity: 0.35, scale: 1.04 }}
                animate={{ opacity: 0.72, scale: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0.25 }}
                transition={{ duration: 0.3, ease: RV_EASE }}
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/20 to-black/80 pointer-events-none" />

            <div className="relative z-[1] flex items-center justify-between gap-1">
              <span
                className={`rounded-[2px] bg-[#c81e32] text-white font-bold uppercase tracking-[0.06em] ${
                  compact ? "px-1 py-0.5 text-[7px]" : "px-1.5 py-0.5 text-[8.5px]"
                }`}
              >
                Short
              </span>
              <span
                className={`${
                  compact ? "text-[7px]" : "text-[8.5px]"
                } font-medium text-white/85 tabular`}
              >
                {activeSegment.shortDuration}
              </span>
            </div>

            <div className="relative z-[1] flex-1 flex items-center justify-center">
              <button
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => setShortPaused((v) => !v)}
                aria-label={shortPaused ? "Play short preview" : "Pause short preview"}
                aria-pressed={shortPaused}
                className={`rounded-full bg-white/90 hover:bg-[#c81e32] text-[#11131a] hover:text-white grid place-items-center border-0 shadow-[0_4px_12px_rgba(0,0,0,0.3)] cursor-pointer transition-colors ${
                  compact ? "w-6.5 h-6.5" : "w-8.5 h-8.5"
                }`}
              >
                {shortPaused ? (
                  <PlayArrowRoundedIcon sx={{ fontSize: compact ? 14 : 18 }} />
                ) : (
                  <PauseRoundedIcon sx={{ fontSize: compact ? 13 : 17 }} />
                )}
              </button>
            </div>

            <div className="relative z-[1] space-y-1.5">
              <span
                className={`block font-bold text-white leading-tight truncate ${
                  compact ? "text-[8px]" : "text-[10px]"
                }`}
              >
                {activeSegment.label}
              </span>
              <div className="h-[2.5px] w-full rounded-full bg-white/25 overflow-hidden">
                <m.div
                  key={`${activeSegment.id}-short-prog`}
                  initial={{ scaleX: 0.12 }}
                  animate={
                    reduceMotion || shortPaused ? { scaleX: 0.45 } : { scaleX: [0.12, 1] }
                  }
                  transition={{ duration: 3.2, repeat: Infinity, ease: "linear" }}
                  style={{ transformOrigin: "left" }}
                  className="h-full w-full bg-[#c81e32]"
                />
              </div>
            </div>
          </m.div>
        </m.div>

        <m.div
          drag
          dragConstraints={stageRef}
          dragElastic={0.08}
          dragMomentum={false}
          whileHover={reduceMotion ? undefined : { scale: 1.02 }}
          whileDrag={reduceMotion ? undefined : { scale: 1.04 }}
          onPointerDown={() => promoteActor("long")}
          onDragStart={() => {
            promoteActor("long");
            setDraggingActor("long");
          }}
          onDragEnd={() => setDraggingActor(null)}
          aria-label="Draggable Long video card"
          style={{ zIndex: getActorZIndex("long") }}
          className="absolute right-[1%] top-[6%] cursor-grab active:cursor-grabbing touch-none"
        >
          <m.div
            animate={
              reduceMotion || draggingActor === "long" ? undefined : { y: [0, 4, 0] }
            }
            transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
            className={`relative aspect-[16/10] rounded-[8px] bg-[#0f131f] border border-white/15 flex flex-col justify-between overflow-hidden transition-shadow duration-200 ${
              draggingActor === "long"
                ? "shadow-[0_22px_42px_rgba(15,23,42,0.4)]"
                : "shadow-[0_14px_30px_rgba(15,23,42,0.22)] dark:shadow-[0_18px_36px_rgba(0,0,0,0.54)]"
            } ${compact ? "w-[154px] p-2" : "w-[232px] p-3"}`}
          >
            <AnimatePresence mode="wait">
              <m.img
                key={activeSegment.longImage}
                src={activeSegment.longImage}
                alt=""
                draggable={false}
                initial={reduceMotion ? false : { opacity: 0.35, scale: 1.04 }}
                animate={{ opacity: 0.7, scale: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0.25 }}
                transition={{ duration: 0.32, ease: RV_EASE }}
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/82 pointer-events-none" />

            <div className="relative z-[1] flex items-center justify-between gap-1.5">
              <span
                className={`rounded-[2px] bg-[#c81e32] text-white font-bold uppercase tracking-[0.06em] ${
                  compact ? "px-1.5 py-0.5 text-[7px]" : "px-2 py-0.5 text-[8.5px]"
                }`}
              >
                Long
              </span>
              <span
                className={`${
                  compact ? "text-[7.5px]" : "text-[9px]"
                } font-medium text-white/85 tabular`}
              >
                {activeSegment.longDuration}
              </span>
            </div>

            <div className="relative z-[1] flex-1 flex items-center justify-center">
              <button
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => setLongPaused((v) => !v)}
                aria-label={longPaused ? "Resume long video preview" : "Pause long video preview"}
                aria-pressed={longPaused}
                className={`rounded-full bg-white/90 hover:bg-[#c81e32] text-[#11131a] hover:text-white grid place-items-center border-0 shadow-[0_4px_12px_rgba(0,0,0,0.3)] cursor-pointer transition-colors ${
                  compact ? "w-7.5 h-7.5" : "w-10 h-10"
                }`}
              >
                {longPaused ? (
                  <PlayArrowRoundedIcon sx={{ fontSize: compact ? 16 : 21 }} />
                ) : (
                  <PauseRoundedIcon sx={{ fontSize: compact ? 16 : 21 }} />
                )}
              </button>
            </div>

            <div className="relative z-[1] space-y-1.5">
              <span
                className={`block font-bold text-white leading-tight truncate ${
                  compact ? "text-[9px]" : "text-[11px]"
                }`}
              >
                {activeSegment.tourTitle}
              </span>
              <div className="h-[2.5px] w-full rounded-full bg-white/25 overflow-hidden">
                <m.div
                  key={`${activeSegment.id}-long-prog`}
                  initial={{ scaleX: 0.18 }}
                  animate={
                    reduceMotion || longPaused ? { scaleX: 0.52 } : { scaleX: [0.18, 1] }
                  }
                  transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
                  style={{ transformOrigin: "left" }}
                  className="h-full w-full bg-[#c81e32]"
                />
              </div>
            </div>
          </m.div>
        </m.div>

        <m.div
          style={{ x: pillX, y: pillY, zIndex: 20 }}
          className={`absolute left-1/2 -translate-x-1/2 bottom-[2%] rounded-[8px] bg-white/96 dark:bg-[#1a1f32]/96 backdrop-blur-md border border-[var(--border-subtle)] shadow-[var(--shadow-md)] flex items-center gap-2.5 min-w-0 max-w-[90%] pointer-events-none ${
            compact ? "px-2.5 py-1.5" : "px-3.5 py-2"
          }`}
        >
          <AnimatePresence mode="wait">
            <m.div
              key={activeSegment.id}
              initial={reduceMotion ? false : { opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -5 }}
              transition={{ duration: 0.2, ease: RV_EASE }}
              className="flex items-center gap-2.5 min-w-0"
            >
              <Modern3DTabIcon name={activeSegment.icon3d} size={compact ? 20 : 24} active />
              <div className="min-w-0">
                <strong
                  className={`block font-bold text-[var(--text-primary)] leading-tight whitespace-nowrap ${
                    compact ? "text-[11px]" : "text-[12.5px]"
                  }`}
                >
                  {activeSegment.label}
                </strong>
                {!compact && (
                  <span className="block text-[10.5px] text-[var(--text-tertiary)] leading-tight whitespace-nowrap">
                    {activeSegment.tagline}
                  </span>
                )}
              </div>
            </m.div>
          </AnimatePresence>
        </m.div>
      </div>

      <div className="flex items-center justify-center gap-1.5 flex-wrap">
        {PROPERTY_SEGMENTS.map((item, idx) => {
          const active = idx === segmentIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSegmentIndex(idx)}
              aria-label={`Preview ${item.label}`}
              className={`h-1.5 rounded-[1px] border-0 p-0 cursor-pointer transition-all duration-300 ${
                active
                  ? "w-6 bg-[#c81e32]"
                  : "w-2 bg-black/15 dark:bg-white/20 hover:bg-[#c81e32]/60"
              }`}
            />
          );
        })}
      </div>

      {!compact && (
        <div className="text-center max-w-[400px] space-y-1">
          <h2 className="text-[22px] font-bold text-[var(--text-primary)] leading-snug">
            Every property format, in motion
          </h2>
          <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed">
            From residential flats and villas to plots, farm lands, offices, retail, and warehouses.
          </p>
        </div>
      )}
    </div>
  );
}
