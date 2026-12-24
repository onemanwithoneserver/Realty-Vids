import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import PauseRoundedIcon from "@mui/icons-material/PauseRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import { Modern3DTabIcon, RV_EASE, type Tab3DIconId } from "../../components/common";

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

interface PropertySegmentScene {
  id: SegmentId;
  label: string;
  tagline: string;
  accent: string;
  icon3d: Tab3DIconId;
}

const PROPERTY_SEGMENTS: readonly PropertySegmentScene[] = [
  {
    id: "flats",
    label: "Flats",
    tagline: "Skyline apartments & vertical living",
    accent: "#c81e32",
    icon3d: "flats",
  },
  {
    id: "villas",
    label: "Villas",
    tagline: "Private courtyards & deck estates",
    accent: "#0d7a3e",
    icon3d: "villas",
  },
  {
    id: "plots",
    label: "Plots",
    tagline: "Clear-title demarcated layouts",
    accent: "#1d4ed8",
    icon3d: "openPlots",
  },
  {
    id: "farm-lands",
    label: "Farm Lands",
    tagline: "Managed orchards & green retreats",
    accent: "#15803d",
    icon3d: "farmLands",
  },
  {
    id: "commercial",
    label: "Commercial Properties",
    tagline: "Mixed-use hubs & business plazas",
    accent: "#b45309",
    icon3d: "commercial",
  },
  {
    id: "independent-houses",
    label: "Independent Houses",
    tagline: "Freehold triplex & G+2 bungalows",
    accent: "#be123c",
    icon3d: "independentHouses",
  },
  {
    id: "office-spaces",
    label: "Office Spaces",
    tagline: "Grade-A floors & corporate campuses",
    accent: "#0e7490",
    icon3d: "officeSpaces",
  },
  {
    id: "retail-shops",
    label: "Retail Shops",
    tagline: "High-street fronts & corner bays",
    accent: "#6d28d9",
    icon3d: "retailShops",
  },
  {
    id: "warehouses",
    label: "Warehouses",
    tagline: "Industrial parks & logistics bays",
    accent: "#c2410c",
    icon3d: "warehouses",
  },
] as const;

function SegmentArchitectureArtwork({
  segment,
  reduceMotion,
}: {
  segment: PropertySegmentScene;
  reduceMotion: boolean;
}) {
  const accent = segment.accent;

  switch (segment.id) {
    case "flats":
      return (
        <g>
          <rect x="132" y="138" width="52" height="148" rx="3" fill="var(--bg-elevated)" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.3" />
          <rect x="176" y="76" width="84" height="210" rx="4" fill="var(--bg-elevated)" stroke="currentColor" strokeOpacity="0.34" strokeWidth="1.5" />
          <rect x="252" y="156" width="56" height="130" rx="3" fill="var(--bg-elevated)" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1.3" />
          <rect x="206" y="54" width="24" height="22" rx="2" fill={accent} fillOpacity="0.18" stroke={accent} strokeWidth="1.3" />
          {[0, 1, 2, 3, 4].map((row) => (
            <g key={row}>
              <rect x="190" y={94 + row * 28} width="22" height="12" rx="2" fill={row % 2 === 0 ? accent : "#1d4ed8"} fillOpacity={row % 2 === 0 ? 0.78 : 0.35} />
              <rect x="222" y={94 + row * 28} width="24" height="12" rx="2" fill={row % 2 === 1 ? "#0d7a3e" : "#f59e0b"} fillOpacity="0.55" />
            </g>
          ))}
          {[0, 1, 2].map((row) => (
            <rect key={row} x="144" y={156 + row * 28} width="20" height="10" rx="2" fill="currentColor" fillOpacity="0.14" />
          ))}
          <rect x="202" y="246" width="32" height="40" rx="2" fill={accent} fillOpacity="0.2" />
        </g>
      );

    case "villas":
      return (
        <g>
          <path d="M98 286V174L168 134L238 174V286" fill="var(--bg-elevated)" stroke="currentColor" strokeOpacity="0.32" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M226 286V198H332V286" fill="var(--bg-elevated)" stroke="currentColor" strokeOpacity="0.26" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M88 178L168 128L248 178" stroke={accent} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="220" y="192" width="120" height="8" rx="2" fill={accent} fillOpacity="0.82" />
          <rect x="144" y="220" width="48" height="66" rx="2" fill={accent} fillOpacity="0.16" stroke={accent} strokeOpacity="0.55" strokeWidth="1.3" />
          <rect x="248" y="218" width="60" height="36" rx="3" fill="#0e7490" fillOpacity="0.2" stroke="#0e7490" strokeOpacity="0.4" strokeWidth="1.2" />
          <rect x="142" y="286" width="176" height="8" rx="2" fill="#0e7490" fillOpacity="0.28" />
        </g>
      );

    case "plots":
      return (
        <g>
          <path
            d="M110 218L216 158L244 173M110 218L218 278L246 262"
            stroke="currentColor"
            strokeOpacity="0.62"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line x1="128" y1="228" x2="137" y2="223" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="146" y1="238" x2="155" y2="233" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="164" y1="248" x2="173" y2="243" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="182" y1="258" x2="191" y2="253" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="200" y1="268" x2="209" y2="263" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />

          <path
            d="M214 186C209 183 209 179 214 176L238 163C243 160 251 160 256 163L282 178C287 181 287 186 281 188L248 201C243 203 236 202 231 199L214 186Z"
            fill="var(--bg-elevated)"
            stroke="currentColor"
            strokeOpacity="0.48"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          <path
            d="M142 217C137 214 137 209 143 206L187 182C192 179 199 179 204 182L236 200C241 203 241 208 236 211L207 234C202 237 195 238 189 235L142 217Z"
            fill={accent}
            fillOpacity="0.14"
            stroke={accent}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />

          <path
            d="M206 248C201 245 201 240 207 237L238 218C243 215 250 216 254 220L272 236C276 240 275 245 269 248L238 264C233 267 226 266 221 263L206 248Z"
            fill="var(--bg-elevated)"
            stroke="currentColor"
            strokeOpacity="0.48"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          <path
            d="M254 209C250 205 251 200 257 197L292 184C298 182 306 183 312 187L348 212C354 216 353 224 346 228L294 252C288 255 280 253 276 247L254 209Z"
            fill="#0d7a3e"
            fillOpacity="0.1"
            stroke="currentColor"
            strokeOpacity="0.52"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          <m.path
            d="M180 214L188 209L196 214L188 219L180 214Z"
            fill={accent}
            fillOpacity="0.32"
            animate={reduceMotion ? undefined : { scale: [0.85, 1.15, 0.85], opacity: [0.22, 0.45, 0.22] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "188px 214px" }}
          />

          <m.g
            animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M188 124C171.431 124 158 137.431 158 154C158 174.5 182.8 199.6 186.1 202.9C187.15 203.95 188.85 203.95 189.9 202.9C193.2 199.6 218 174.5 218 154C218 137.431 204.569 124 188 124ZM188 142C181.373 142 176 147.373 176 154C176 160.627 181.373 166 188 166C194.627 166 200 160.627 200 154C200 147.373 194.627 142 188 142Z"
              fill="#f59e0b"
            />
          </m.g>
        </g>
      );

    case "farm-lands":
      return (
        <g>
          <path d="M76 266C136 226 206 230 264 256C306 238 346 240 384 266V286H76V266Z" fill="#15803d" fillOpacity="0.14" stroke="#15803d" strokeOpacity="0.4" strokeWidth="1.4" />
          <path d="M164 250V182L204 152L244 182V250" fill="var(--bg-elevated)" stroke="currentColor" strokeOpacity="0.32" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M156 184L204 146L252 184" stroke={accent} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="190" y="206" width="28" height="44" rx="2" fill={accent} fillOpacity="0.2" stroke={accent} strokeOpacity="0.55" strokeWidth="1.2" />
          <rect x="98" y="206" width="18" height="44" rx="3" fill="#15803d" fillOpacity="0.35" />
          <rect x="122" y="218" width="14" height="32" rx="3" fill="#15803d" fillOpacity="0.25" />
          <rect x="288" y="202" width="20" height="46" rx="3" fill="#15803d" fillOpacity="0.35" />
          <rect x="316" y="214" width="14" height="34" rx="3" fill="#15803d" fillOpacity="0.24" />
        </g>
      );

    case "commercial":
      return (
        <g>
          <rect x="108" y="120" width="94" height="166" rx="4" fill="var(--bg-elevated)" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.4" />
          <rect x="196" y="92" width="112" height="194" rx="4" fill="var(--bg-elevated)" stroke="currentColor" strokeOpacity="0.36" strokeWidth="1.5" />
          <rect x="94" y="232" width="228" height="54" rx="3" fill="var(--bg-elevated)" stroke={accent} strokeOpacity="0.5" strokeWidth="1.4" />
          {[0, 1, 2, 3].map((row) => (
            <rect key={row} x="210" y={110 + row * 26} width="84" height="12" rx="2" fill={accent} fillOpacity={0.18 + row * 0.12} />
          ))}
          {[0, 1, 2].map((row) => (
            <rect key={row} x="122" y={138 + row * 26} width="58" height="10" rx="2" fill="#1d4ed8" fillOpacity="0.22" />
          ))}
          <rect x="180" y="246" width="56" height="40" rx="2" fill={accent} fillOpacity="0.22" />
        </g>
      );

    case "independent-houses":
      return (
        <g>
          <rect x="116" y="168" width="184" height="118" rx="3" fill="var(--bg-elevated)" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.5" />
          <path d="M104 172L208 110L312 172" stroke={accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="132" y="128" width="62" height="40" rx="2" fill="var(--bg-elevated)" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.2" />
          <rect x="242" y="108" width="16" height="24" rx="2" fill={accent} fillOpacity="0.25" />
          <rect x="136" y="194" width="44" height="30" rx="2" fill="#1d4ed8" fillOpacity="0.2" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1.1" />
          <rect x="234" y="194" width="44" height="30" rx="2" fill={accent} fillOpacity="0.2" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1.1" />
          <rect x="190" y="222" width="36" height="64" rx="2" fill={accent} fillOpacity="0.24" stroke={accent} strokeOpacity="0.6" strokeWidth="1.3" />
        </g>
      );

    case "office-spaces":
      return (
        <g>
          <rect x="128" y="88" width="158" height="198" rx="6" fill="var(--bg-elevated)" stroke="currentColor" strokeOpacity="0.32" strokeWidth="1.5" />
          {[0, 1, 2, 3, 4].map((floor) => (
            <g key={floor}>
              <rect x="118" y={108 + floor * 32} width="178" height="7" rx="2" fill={floor === 0 ? accent : "currentColor"} fillOpacity={floor === 0 ? 0.85 : 0.16} />
              <rect x="144" y={118 + floor * 32} width="34" height="14" rx="1.5" fill={accent} fillOpacity="0.22" />
              <rect x="190" y={118 + floor * 32} width="34" height="14" rx="1.5" fill="#1d4ed8" fillOpacity="0.2" />
              <rect x="236" y={118 + floor * 32} width="34" height="14" rx="1.5" fill="#0d7a3e" fillOpacity="0.2" />
            </g>
          ))}
          <rect x="176" y="252" width="62" height="34" rx="2" fill={accent} fillOpacity="0.18" />
        </g>
      );

    case "retail-shops":
      return (
        <g>
          <rect x="96" y="138" width="224" height="148" rx="4" fill="var(--bg-elevated)" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.5" />
          <rect x="112" y="152" width="192" height="22" rx="3" fill={accent} fillOpacity="0.88" />
          <path d="M88 184H328L318 206H98L88 184Z" fill={accent} fillOpacity="0.22" stroke={accent} strokeWidth="1.4" strokeLinejoin="round" />
          <rect x="116" y="218" width="76" height="48" rx="3" fill="#1d4ed8" fillOpacity="0.16" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.2" />
          <rect x="206" y="218" width="44" height="68" rx="2" fill={accent} fillOpacity="0.2" stroke={accent} strokeOpacity="0.55" strokeWidth="1.2" />
          <rect x="262" y="218" width="38" height="48" rx="3" fill="#0d7a3e" fillOpacity="0.16" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.2" />
        </g>
      );

    case "warehouses":
      return (
        <g>
          <path d="M88 286V176L148 144V176L208 144V176L268 144L328 176V286" fill="var(--bg-elevated)" stroke="currentColor" strokeOpacity="0.32" strokeWidth="1.5" strokeLinejoin="round" />
          <rect x="108" y="212" width="54" height="74" rx="2" fill={accent} fillOpacity="0.16" stroke={accent} strokeOpacity="0.55" strokeWidth="1.3" />
          <rect x="180" y="212" width="54" height="74" rx="2" fill={accent} fillOpacity="0.16" stroke={accent} strokeOpacity="0.55" strokeWidth="1.3" />
          <rect x="252" y="212" width="54" height="74" rx="2" fill={accent} fillOpacity="0.16" stroke={accent} strokeOpacity="0.55" strokeWidth="1.3" />
          {[0, 1, 2].map((slat) => (
            <g key={slat}>
              <line x1="114" y1={228 + slat * 14} x2="156" y2={228 + slat * 14} stroke={accent} strokeOpacity="0.55" strokeWidth="1.5" />
              <line x1="186" y1={228 + slat * 14} x2="228" y2={228 + slat * 14} stroke={accent} strokeOpacity="0.55" strokeWidth="1.5" />
              <line x1="258" y1={228 + slat * 14} x2="300" y2={228 + slat * 14} stroke={accent} strokeOpacity="0.55" strokeWidth="1.5" />
            </g>
          ))}
        </g>
      );
  }
}

export function LoginAnimatedIllustration({ compact = false }: { compact?: boolean }) {
  const reduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [segmentIndex, setSegmentIndex] = useState(0);
  const [longPaused, setLongPaused] = useState(false);
  const [frontCard, setFrontCard] = useState<"short" | "long">("long");

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSegmentIndex((prev) => (prev + 1) % PROPERTY_SEGMENTS.length);
    }, 2500);
    return () => window.clearInterval(timer);
  }, []);

  const activeSegment = PROPERTY_SEGMENTS[segmentIndex];

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  const cardX = useTransform(springX, [-1, 1], compact ? [-2, 2] : [-5, 5]);
  const cardY = useTransform(springY, [-1, 1], compact ? [2, -2] : [5, -5]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (compact || reduceMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative w-full mx-auto select-none flex flex-col items-center ${
        compact ? "max-w-[380px] gap-2.5" : "max-w-[540px] gap-4"
      }`}
    >
      <div
        className={`relative w-full flex items-center justify-center overflow-visible ${
          compact ? "h-[212px]" : "aspect-[5/4]"
        }`}
      >
        <svg
          viewBox="0 0 460 356"
          fill="none"
          className="w-full h-full overflow-visible"
          aria-hidden="true"
        >
          <line x1="24" y1="96" x2="436" y2="96" stroke="currentColor" strokeOpacity="0.045" strokeWidth="1" />
          <line x1="24" y1="168" x2="436" y2="168" stroke="currentColor" strokeOpacity="0.045" strokeWidth="1" />
          <line x1="24" y1="240" x2="436" y2="240" stroke="currentColor" strokeOpacity="0.045" strokeWidth="1" />
          <line x1="138" y1="24" x2="138" y2="300" stroke="currentColor" strokeOpacity="0.045" strokeWidth="1" />
          <line x1="230" y1="24" x2="230" y2="300" stroke="currentColor" strokeOpacity="0.045" strokeWidth="1" />
          <line x1="322" y1="24" x2="322" y2="300" stroke="currentColor" strokeOpacity="0.045" strokeWidth="1" />

          <rect x="64" y="286" width="332" height="10" rx="2" fill="currentColor" fillOpacity="0.06" />
          <path
            d="M42 286H418"
            stroke="currentColor"
            strokeOpacity="0.24"
            strokeWidth="1.6"
            strokeLinecap="round"
          />

          <AnimatePresence mode="wait">
            <m.g
              key={activeSegment.id}
              initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -10, scale: 0.97 }}
              transition={{ duration: 0.34, ease: RV_EASE }}
            >
              <SegmentArchitectureArtwork segment={activeSegment} reduceMotion={Boolean(reduceMotion)} />
            </m.g>
          </AnimatePresence>
        </svg>

        <m.div
          drag
          dragConstraints={containerRef}
          dragElastic={0.08}
          dragMomentum={false}
          whileDrag={reduceMotion ? undefined : { scale: 1.04 }}
          onPointerDown={() => setFrontCard("short")}
          aria-label="Draggable Short video card"
          style={{ zIndex: frontCard === "short" ? 12 : 10 }}
          className="absolute left-[2%] top-[8%] cursor-grab active:cursor-grabbing touch-none"
        >
          <m.div
            animate={reduceMotion ? undefined : { y: [0, -5, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
            className={`aspect-[9/15] rounded-[8px] bg-[#111116] dark:bg-[#1a1f32] flex flex-col justify-between shadow-[0_20px_44px_rgba(15,23,42,0.24)] dark:shadow-[0_24px_52px_rgba(0,0,0,0.52)] ${
              compact ? "w-[74px] p-2" : "w-[112px] p-2.5"
            }`}
          >
            <div className="flex items-center justify-between gap-1">
              <span
                className={`rounded-[2px] bg-[#c81e32] text-white font-bold uppercase tracking-[0.06em] ${
                  compact ? "px-1 py-0.5 text-[7px]" : "px-1.5 py-0.5 text-[8.5px]"
                }`}
              >
                Short
              </span>
              <span className={`${compact ? "text-[7px]" : "text-[8.5px]"} font-medium text-white/60 tabular`}>
                0:45
              </span>
            </div>

            <div className="flex-1 flex items-center justify-center">
              <m.span
                animate={reduceMotion ? undefined : { scale: [1, 1.08, 1] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                className={`rounded-[4px] bg-white/14 text-white grid place-items-center ${
                  compact ? "w-6.5 h-6.5" : "w-9 h-9"
                }`}
              >
                <PlayArrowRoundedIcon sx={{ fontSize: compact ? 15 : 20 }} />
              </m.span>
            </div>

            <div className="space-y-1">
              <div className="h-1 w-3/4 rounded-[1px] bg-white/35" />
              <div className="h-1 w-1/2 rounded-[1px] bg-white/18" />
            </div>
          </m.div>
        </m.div>

        <m.div
          drag
          dragConstraints={containerRef}
          dragElastic={0.08}
          dragMomentum={false}
          whileDrag={reduceMotion ? undefined : { scale: 1.03 }}
          onPointerDown={() => setFrontCard("long")}
          aria-label="Draggable Long video card"
          style={{ zIndex: frontCard === "long" ? 12 : 10 }}
          className="absolute right-[1%] top-[7%] cursor-grab active:cursor-grabbing touch-none"
        >
          <m.div
            animate={reduceMotion ? undefined : { y: [0, 5, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
            className={`relative aspect-[16/10] rounded-[8px] bg-[#111116] dark:bg-[#1a1f32] flex flex-col justify-between overflow-hidden shadow-[0_22px_48px_rgba(15,23,42,0.24)] dark:shadow-[0_24px_54px_rgba(0,0,0,0.54)] ${
              compact ? "w-[152px] p-2" : "w-[228px] p-3"
            }`}
          >
            <svg
              viewBox="0 0 220 136"
              fill="none"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              <path
                d="M0 116H36V82H58V116H74V58L104 40L134 58V116H152V70H182V116H196V86H220"
                stroke="#ffffff"
                strokeOpacity="0.1"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <rect x="96" y="68" width="5" height="5" rx="1" fill="#c81e32" fillOpacity="0.5" />
              <rect x="107" y="68" width="5" height="5" rx="1" fill="#f59e0b" fillOpacity="0.4" />
              <rect x="164" y="80" width="5" height="5" rx="1" fill="#0d7a3e" fillOpacity="0.45" />
            </svg>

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
                } font-medium text-white/60 tabular`}
              >
                08:12
              </span>
            </div>

            <div className="relative z-[1] flex-1 flex items-center justify-center">
              <m.button
                type="button"
                animate={reduceMotion || longPaused ? undefined : { scale: [1, 1.06, 1] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => setLongPaused((v) => !v)}
                aria-label={longPaused ? "Resume long video preview" : "Pause long video preview"}
                aria-pressed={longPaused}
                className={`rounded-[4px] bg-white/14 hover:bg-[#c81e32] text-white grid place-items-center border-0 cursor-pointer transition-colors ${
                  compact ? "w-8 h-8" : "w-11 h-11"
                }`}
              >
                {longPaused ? (
                  <PlayArrowRoundedIcon sx={{ fontSize: compact ? 18 : 23 }} />
                ) : (
                  <PauseRoundedIcon sx={{ fontSize: compact ? 18 : 23 }} />
                )}
              </m.button>
            </div>

            <div className="relative z-[1] space-y-1">
              <span
                className={`block font-bold text-white/90 leading-tight truncate ${
                  compact ? "text-[9px]" : "text-[11px]"
                }`}
              >
                Full Project Tour
              </span>
              <div className="h-1 w-2/5 rounded-[1px] bg-white/22" />
            </div>
          </m.div>
        </m.div>

        <m.div
          style={{ x: cardX, y: cardY }}
          className={`absolute left-1/2 -translate-x-1/2 bottom-[4%] rounded-[8px] bg-white dark:bg-[#1a1f32] shadow-[0_14px_34px_rgba(15,23,42,0.14)] dark:shadow-[0_16px_38px_rgba(0,0,0,0.48)] flex items-center gap-2.5 min-w-0 max-w-[90%] ${
            compact ? "px-2.5 py-1.5" : "px-3.5 py-2"
          }`}
        >
          <AnimatePresence mode="wait">
            <m.div
              key={activeSegment.id}
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: RV_EASE }}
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
