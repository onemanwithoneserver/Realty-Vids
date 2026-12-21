import { useId } from "react";
import { m, useReducedMotion } from "framer-motion";
import type { Section, View } from "../../lib/types";

export type NavIconId =
  | "feed"
  | "across-the-india"
  | "discover"
  | "opportunities"
  | "search"
  | "insights"
  | "lists"
  | "notifications"
  | "user"
  | "collapse";

export interface NavItem {
  id: Section;
  icon: NavIconId;
  label: string;
  shortLabel: string;
  subtitle: string;
}

export const PRIMARY_NAV: readonly NavItem[] = [
  { id: "feed", icon: "feed", label: "For You", shortLabel: "For You", subtitle: "Reels & tours" },
  {
    id: "discover",
    icon: "discover",
    label: "Discover",
    shortLabel: "Discover",
    subtitle: "Primary & resale",
  },
  {
    id: "opportunities",
    icon: "opportunities",
    label: "Opportunities",
    shortLabel: "Deals",
    subtitle: "Verified returns",
  },
  {
    id: "insights",
    icon: "insights",
    label: "Insights",
    shortLabel: "Insights",
    subtitle: "Knowledge bank",
  },
  {
    id: "search",
    icon: "search",
    label: "Explore",
    shortLabel: "Explore",
    subtitle: "Visual search",
  },
] as const;

export const USER_PROFILE = {
  initials: "AK",
  name: "Arjun Kapoor",
  role: "Verified Buyer · Mumbai",
} as const;

export interface NavigationProps {
  active: Section;
  currentView: View;
  savedCount: number;
  headerVisible: boolean;
  sidebarPinned?: boolean;
  onToggleSidebarPin?: () => void;
  onSelectSection: (section: Section) => void;
  onOpenLists: () => void;
  onOpenProfile?: () => void;
  onLogout?: () => void;
  onOpenLocation: () => void;
  onNotify: () => void;
}

function NormalOutlineBody({ name }: { name: NavIconId }) {
  switch (name) {
    case "feed":
      return (
        <g fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7">
          <path d="M7.88403 3.86687L5.88403 5.10813C3.98695 6.28551 3.0384 6.87421 2.5192 7.82274C2 8.77128 2 9.91549 2 12.2039V13.725C2 17.6258 2 19.5763 3.17157 20.7881C4.34315 22 6.22876 22 10 22H14C17.7712 22 19.6569 22 20.8284 20.7881C22 19.5763 22 17.6258 22 13.725V12.2039C22 9.91549 22 8.77128 21.4808 7.82274C20.9616 6.87421 20.0131 6.28551 18.116 5.10812L16.116 3.86687C14.1106 2.62229 13.1079 2 12 2C10.8921 2 9.88939 2.62229 7.88403 3.86687Z" />
          <path d="M12 15L12 18" />
        </g>
      );
    case "across-the-india":
      return (
        <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7">
          <path d="M3 6.5L8.5 4L15.5 7L21 4.5V17.5L15.5 20L8.5 17L3 19.5V6.5Z" />
          <path d="M8.5 4V17" />
          <path d="M15.5 7V20" />
          <circle cx="12" cy="11.5" r="2" />
        </g>
      );
    case "discover":
      return (
        <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7">
          <circle cx="12" cy="12" r="9.5" />
          <polygon points="15.8 8.2 13.7 13.7 8.2 15.8 10.3 10.3 15.8 8.2" />
        </g>
      );
    case "opportunities":
      return (
        <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
          <rect x="3" y="3" width="18" height="18" rx="4.5" />
          <path d="M7 15.5L10.4 11.8L13.1 13.9L17 8.8" />
          <path d="M14.2 8.8H17V11.6" />
        </g>
      );
    case "search":
      return (
        <g fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8">
          <circle cx="11" cy="11" r="7.5" />
          <path d="M16.5 16.5L21 21" />
        </g>
      );
    case "insights":
      return (
        <g fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7">
          <circle cx="12" cy="12" r="10" />
          <path d="M9 9.21316L9 14.7868C9 15.7105 9.93371 16.2944 10.6935 15.8458L15.4137 13.059C16.1954 12.5974 16.1954 11.4026 15.4137 10.941L10.6935 8.15419C9.93371 7.70561 9 8.28947 9 9.21316Z" />
        </g>
      );
    case "lists":
      return (
        <g fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <path d="M12 8V16" />
          <path d="M8 12H16" />
        </g>
      );
    case "notifications":
      return (
        <g fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7">
          <path d="M18.7491 9.70957V9.00496C18.7491 5.13623 15.7274 2 12 2C8.27256 2 5.25087 5.13623 5.25087 9.00496V9.70957C5.25087 10.5552 5.00972 11.3818 4.5578 12.0854L3.45036 13.8095C2.43882 15.3843 3.21105 17.5249 4.97036 18.0229C9.57274 19.3257 14.4273 19.3257 19.0296 18.0229C20.789 17.5249 21.5612 15.3843 20.5496 13.8095L19.4422 12.0854C18.9903 11.3818 18.7491 10.5552 18.7491 9.70957Z" />
          <path d="M7.5 19C8.15503 20.7478 9.92246 22 12 22C14.0775 22 15.845 20.7478 16.5 19" />
        </g>
      );
    case "user":
      return (
        <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7">
          <circle cx="12" cy="8" r="3.5" />
          <path d="M4.8 20C5.35 16.05 8.15 13.5 12 13.5C15.85 13.5 18.65 16.05 19.2 20" />
        </g>
      );
    case "collapse":
      return (
        <g fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7">
          <path d="M10 21H14C17.7712 21 19.6569 21 20.8284 19.8284C22 18.6569 22 16.7712 22 13V11C22 7.22876 22 5.34315 20.8284 4.17157C19.6569 3 17.7712 3 14 3H10C6.22876 3 4.34315 3 3.17157 4.17157C2 5.34315 2 7.22876 2 11V13C2 16.7712 2 18.6569 3.17157 19.8284C4.34315 21 6.22876 21 10 21Z" />
          <path d="M9 21L9 3" />
        </g>
      );
  }
}

function ThreeDIconBody({
  name,
  uid,
  animateParts,
}: {
  name: NavIconId;
  uid: string;
  animateParts: boolean;
}) {
  switch (name) {
    case "feed":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-wall`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#f1f5f9" />
            </linearGradient>
            <linearGradient id={`${uid}-side`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>
            <linearGradient id={`${uid}-roof`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fef9c3" />
              <stop offset="52%" stopColor="#fde047" />
              <stop offset="100%" stopColor="#facc15" />
            </linearGradient>
            <linearGradient id={`${uid}-roof-side`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fde047" />
              <stop offset="100%" stopColor="#eab308" />
            </linearGradient>
            <linearGradient id={`${uid}-door`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>
          <path
            d="M4 10.6L10.2 5.4L16.4 10.6V18.8C16.4 19.75 15.65 20.5 14.7 20.5H5.7C4.75 20.5 4 19.75 4 18.8V10.6Z"
            fill={`url(#${uid}-wall)`}
          />
          <path
            d="M16.4 10.6L20.2 9.4V17.6C20.2 18.45 19.65 19.2 18.85 19.5L15.6 20.42C16.1 20.1 16.4 19.5 16.4 18.8V10.6Z"
            fill={`url(#${uid}-side)`}
          />
          <path d="M17.5 12.2L19.1 11.7V15.2L17.5 15.7V12.2Z" fill="#334155" />
          <path
            d="M4 11.3L10.2 6.2L16.4 11.3V12.4L10.2 7.3L4 12.4V11.3Z"
            fill="rgba(15,23,42,0.14)"
          />
          <m.g
            style={{ transformOrigin: "10.2px 20.5px", transformBox: "view-box" }}
            initial={animateParts ? { scaleY: 0.6, opacity: 0.7 } : false}
            animate={{ scaleY: 1, opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          >
            <path
              d="M8.1 20.5V15.8C8.1 14.55 9.05 13.6 10.2 13.6C11.35 13.6 12.3 14.55 12.3 15.8V20.5H8.1Z"
              fill="#7f1d1d"
            />
            <path
              d="M8.65 20.5V15.9C8.65 14.95 9.35 14.2 10.2 14.2C11.05 14.2 11.75 14.95 11.75 15.9V20.5H8.65Z"
              fill={`url(#${uid}-door)`}
            />
            <circle cx="11.05" cy="17.4" r="0.42" fill="#ffffff" />
          </m.g>
          <circle cx="10.2" cy="10.3" r="1.2" fill="#0284c7" />
          <path
            d="M9.5 9.8C9.8 9.45 10.35 9.35 10.8 9.6"
            stroke="#ffffff"
            strokeWidth="0.65"
            strokeLinecap="round"
            fill="none"
          />
          <m.g
            style={{ transformOrigin: "11px 7px", transformBox: "view-box" }}
            initial={animateParts ? { y: -2.6, scale: 1.06 } : false}
            animate={{ y: 0, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            <path
              d="M10.2 3.8L13.9 3.6L21.1 8.8C21.6 9.15 21.65 9.85 21.2 10.3C20.8 10.7 20.2 10.75 19.7 10.45L16.9 9.7L10.2 3.8Z"
              fill={`url(#${uid}-roof-side)`}
            />
            <path
              d="M2.7 10.5C2.25 9.95 2.35 9.15 2.9 8.7L9.45 3.65C9.9 3.3 10.5 3.3 10.95 3.65L17.5 8.7C18.05 9.15 18.15 9.95 17.7 10.5C17.25 11.02 16.5 11.1 15.95 10.68L10.2 6.1L4.45 10.68C3.9 11.1 3.15 11.02 2.7 10.5Z"
              fill={`url(#${uid}-roof)`}
            />
            <path
              d="M3.6 9.2L10.1 4.15L13.4 3.95"
              stroke="#ffffff"
              strokeWidth="0.7"
              strokeLinecap="round"
              fill="none"
              opacity="0.9"
            />
          </m.g>
        </>
      );
    case "across-the-india":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-map-l`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>
            <linearGradient id={`${uid}-map-m`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
            <linearGradient id={`${uid}-map-r`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fde047" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>
            <linearGradient id={`${uid}-pin`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fb7185" />
              <stop offset="100%" stopColor="#9f1239" />
            </linearGradient>
          </defs>
          <path d="M3 7.2L8.8 4.8V17.4L3 19.8V7.2Z" fill={`url(#${uid}-map-l)`} stroke="#0f172a" strokeOpacity="0.28" strokeWidth="0.6" />
          <path d="M8.8 4.8L15.2 7.2V19.8L8.8 17.4V4.8Z" fill={`url(#${uid}-map-m)`} stroke="#0f172a" strokeOpacity="0.28" strokeWidth="0.6" />
          <path d="M15.2 7.2L21 4.8V17.4L15.2 19.8V7.2Z" fill={`url(#${uid}-map-r)`} stroke="#0f172a" strokeOpacity="0.28" strokeWidth="0.6" />
          <m.g
            initial={animateParts ? { y: -3.5, scale: 0.85 } : false}
            animate={animateParts ? { y: [-3.5, 0.5, 0], scale: 1 } : { y: 0, scale: 1 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <path
              d="M12 4.3C9.8 4.3 8 6.1 8 8.3C8 11.2 12 15.4 12 15.4C12 15.4 16 11.2 16 8.3C16 6.1 14.2 4.3 12 4.3Z"
              fill={`url(#${uid}-pin)`}
              stroke="#ffffff"
              strokeWidth="0.8"
            />
            <circle cx="12" cy="8.3" r="1.5" fill="#ffffff" />
          </m.g>
        </>
      );
    case "discover":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-comp-ring`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>
            <radialGradient id={`${uid}-comp-face`} cx="35%" cy="30%" r="72%">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#0f172a" />
            </radialGradient>
            <linearGradient id={`${uid}-needle-n`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fb7185" />
              <stop offset="100%" stopColor="#e11d48" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12.7" r="9.4" fill="#64748b" />
          <circle cx="12" cy="12" r="9.4" fill={`url(#${uid}-comp-ring)`} stroke="#0f172a" strokeOpacity="0.28" strokeWidth="0.7" />
          <circle cx="12" cy="12" r="7.1" fill={`url(#${uid}-comp-face)`} />
          <m.g
            style={{ transformOrigin: "12px 12px", transformBox: "view-box" }}
            initial={animateParts ? { rotate: -38 } : false}
            animate={animateParts ? { rotate: [-38, 12, -4, 0] } : { rotate: 0 }}
            transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1] }}
          >
            <polygon points="16.4 7.6 13.7 13.7 10.3 10.3" fill={`url(#${uid}-needle-n)`} />
            <polygon points="7.6 16.4 10.3 10.3 13.7 13.7" fill="#38bdf8" />
            <circle cx="12" cy="12" r="1.3" fill="#ffffff" />
          </m.g>
        </>
      );
    case "opportunities":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-opp-card`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#1e293b" />
            </linearGradient>
            <linearGradient id={`${uid}-opp-b1`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>
            <linearGradient id={`${uid}-opp-b2`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
            <linearGradient id={`${uid}-opp-arr`} x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#facc15" />
              <stop offset="100%" stopColor="#fde047" />
            </linearGradient>
          </defs>
          <rect x="2.6" y="3.4" width="18.8" height="18.2" rx="4.6" fill="#020617" fillOpacity="0.45" />
          <rect x="2.6" y="2.6" width="18.8" height="18.2" rx="4.6" fill={`url(#${uid}-opp-card)`} stroke="#ffffff" strokeOpacity="0.55" strokeWidth="0.9" />
          <rect x="5.4" y="13.6" width="2.8" height="4.4" rx="0.9" fill={`url(#${uid}-opp-b1)`} />
          <rect x="10.2" y="11.2" width="2.8" height="6.8" rx="0.9" fill={`url(#${uid}-opp-b2)`} />
          <rect x="15" y="8.4" width="2.8" height="9.6" rx="0.9" fill="#f43f5e" />
          <m.g
            initial={animateParts ? { y: 2.2, opacity: 0.7 } : false}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <path
              d="M5.6 10.8L9.8 7.6L12.6 9.5L17.4 5.4"
              stroke={`url(#${uid}-opp-arr)`}
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <path
              d="M14.7 5.2H17.6V8.1"
              stroke="#fde047"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </m.g>
        </>
      );
    case "search":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-ring`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="55%" stopColor="#f1f5f9" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>
            <radialGradient id={`${uid}-lens`} cx="32%" cy="28%" r="74%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="36%" stopColor="#bae6fd" />
              <stop offset="74%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#0284c7" />
            </radialGradient>
            <linearGradient id={`${uid}-handle`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fef9c3" />
              <stop offset="52%" stopColor="#fde047" />
              <stop offset="100%" stopColor="#facc15" />
            </linearGradient>
            <clipPath id={`${uid}-lensclip`}>
              <circle cx="10.2" cy="10.2" r="4.85" />
            </clipPath>
          </defs>
          <m.g
            style={{ transformOrigin: "12px 12px", transformBox: "view-box" }}
            initial={animateParts ? { rotate: -22 } : false}
            animate={animateParts ? { rotate: [-22, 9, -3, 0] } : { rotate: 0 }}
            transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
          >
            <path
              d="M14.3 14.3L15.8 15.8"
              stroke="#e2e8f0"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M15.7 16.3L20.2 20.8"
              stroke="#eab308"
              strokeWidth="3.6"
              strokeLinecap="round"
            />
            <path
              d="M15.5 15.5L20.1 20.1"
              stroke={`url(#${uid}-handle)`}
              strokeWidth="3.4"
              strokeLinecap="round"
            />
            <path
              d="M15.7 15.1L19.6 19"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="0.9"
              strokeLinecap="round"
            />
            <circle cx="10.2" cy="10.9" r="7.2" fill="#cbd5e1" />
            <circle cx="10.2" cy="10.2" r="7.2" fill={`url(#${uid}-ring)`} />
            <circle cx="10.2" cy="10.2" r="4.9" fill={`url(#${uid}-lens)`} />
            <circle
              cx="10.2"
              cy="10.2"
              r="4.85"
              fill="none"
              stroke="rgba(2,132,199,0.45)"
              strokeWidth="0.6"
            />
            {animateParts && (
              <g clipPath={`url(#${uid}-lensclip)`}>
                <g transform="rotate(28 10.2 10.2)">
                  <m.rect
                    x="5"
                    y="3"
                    width="3.2"
                    height="15"
                    rx="1.6"
                    fill="rgba(255,255,255,0.72)"
                    initial={{ x: -7, opacity: 0.9 }}
                    animate={{ x: 13, opacity: 0 }}
                    transition={{ duration: 0.65, delay: 0.12, ease: "easeOut" }}
                  />
                </g>
              </g>
            )}
            <path
              d="M7.1 8.4C7.7 7.1 9 6.3 10.5 6.3"
              stroke="#ffffff"
              strokeWidth="1.25"
              strokeLinecap="round"
              fill="none"
            />
          </m.g>
        </>
      );
    case "insights":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-orb`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="55%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>
            <linearGradient id={`${uid}-dish`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#c7d2fe" />
              <stop offset="48%" stopColor="#eef2ff" />
              <stop offset="100%" stopColor="#ffffff" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12.9" r="9.5" fill="#cbd5e1" />
          <circle cx="12" cy="12" r="9.5" fill={`url(#${uid}-orb)`} />
          <path
            d="M6.3 6.8C8.2 4.8 11 4.1 13.8 4.6"
            stroke="#ffffff"
            strokeWidth="1.2"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="12" cy="12" r="7.1" fill={`url(#${uid}-dish)`} />
          <m.g
            style={{ transformOrigin: "12.5px 12px", transformBox: "view-box" }}
            initial={animateParts ? { scale: 0.52, x: -1.6 } : false}
            animate={
              animateParts ? { scale: [0.52, 1.2, 0.96, 1], x: [-1.6, 0.9, 0] } : { scale: 1, x: 0 }
            }
            transition={{ duration: 0.56, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <path
              d="M10.1 9.1C10.1 8.45 10.8 8.05 11.35 8.38L16.75 11.85C17.25 12.17 17.25 12.83 16.75 13.15L11.35 16.62C10.8 16.95 10.1 16.55 10.1 15.9V9.1Z"
              fill="rgba(67,56,202,0.22)"
            />
            <path
              d="M9.9 8.7C9.9 8.05 10.6 7.65 11.15 7.98L16.55 11.45C16.9 11.68 16.9 12 16.9 12H9.9V8.7Z"
              fill="#6366f1"
            />
            <path
              d="M9.9 12H16.9C16.9 12 16.9 12.32 16.55 12.55L11.15 16.02C10.6 16.35 9.9 15.95 9.9 15.3V12Z"
              fill="#4338ca"
            />
            <path
              d="M10.7 8.9L14.5 11.3"
              stroke="rgba(255,255,255,0.65)"
              strokeWidth="0.9"
              strokeLinecap="round"
              fill="none"
            />
          </m.g>
        </>
      );
    case "lists":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-ig-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fde047" />
              <stop offset="42%" stopColor="#f43f5e" />
              <stop offset="100%" stopColor="#9333ea" />
            </linearGradient>
            <linearGradient id={`${uid}-ig-card`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#f8fafc" />
            </linearGradient>
          </defs>
          <rect x="2.8" y="3.5" width="18.4" height="18.4" rx="5.4" fill="rgba(15,23,42,0.22)" />
          <rect x="2.8" y="2.6" width="18.4" height="18.4" rx="5.4" fill={`url(#${uid}-ig-bg)`} />
          <rect x="4.5" y="4.3" width="15" height="15" rx="4" fill={`url(#${uid}-ig-card)`} />
          <m.g
            style={{ transformOrigin: "12px 11.8px", transformBox: "view-box" }}
            initial={animateParts ? { scale: 0.45, rotate: -45 } : false}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <path
              d="M12 7.8V15.8M8 11.8H16"
              stroke="#e11d48"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </m.g>
        </>
      );
    case "notifications":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-bell`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fef9c3" />
              <stop offset="52%" stopColor="#fde047" />
              <stop offset="100%" stopColor="#facc15" />
            </linearGradient>
            <linearGradient id={`${uid}-clapper`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fffbeb" />
              <stop offset="100%" stopColor="#fde047" />
            </linearGradient>
          </defs>
          <m.g
            style={{ transformOrigin: "12px 3.4px", transformBox: "view-box" }}
            initial={animateParts ? { rotate: 0 } : false}
            animate={animateParts ? { rotate: [0, -22, 17, -11, 6, -2, 0] } : { rotate: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <m.ellipse
              cx="12"
              cy="19.3"
              rx="2.3"
              ry="1.9"
              fill={`url(#${uid}-clapper)`}
              initial={animateParts ? { x: 0 } : false}
              animate={animateParts ? { x: [0, 1.5, -1.2, 0.8, -0.4, 0] } : { x: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            />
            <circle cx="12" cy="3.6" r="1.4" fill="#fef9c3" />
            <path
              d="M12 4.1C8.4 4.1 5.9 6.7 5.9 10.3V12.1C5.9 13.1 5.45 14.1 4.7 14.9L3.8 15.8C3.2 16.5 3.65 17.7 4.65 17.9C9.4 18.8 14.6 18.8 19.35 17.9C20.35 17.7 20.8 16.5 20.2 15.8L19.3 14.9C18.55 14.1 18.1 13.1 18.1 12.1V10.3C18.1 6.7 15.6 4.1 12 4.1Z"
              fill={`url(#${uid}-bell)`}
            />
            <path
              d="M4.4 17.3C9.3 18.4 14.7 18.4 19.6 17.3"
              stroke="#fef9c3"
              strokeWidth="1.2"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M7.8 17.4Q12 18.1 16.2 17.4"
              stroke="#b45309"
              strokeWidth="1.1"
              strokeLinecap="round"
              fill="none"
              opacity="0.65"
            />
            <path
              d="M8.6 7.4C8.2 8.7 8.1 10.3 8.1 12C8.1 13 7.7 13.9 7.1 14.7"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="1.3"
              strokeLinecap="round"
              fill="none"
            />
          </m.g>
        </>
      );
    case "user":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-user`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#fee2e2" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="8" r="4" fill={`url(#${uid}-user)`} stroke="#9f1239" strokeWidth="0.7" />
          <path
            d="M4.5 20C5.2 16.1 8.1 13.5 12 13.5C15.9 13.5 18.8 16.1 19.5 20Z"
            fill={`url(#${uid}-user)`}
            stroke="#9f1239"
            strokeWidth="0.7"
            strokeLinejoin="round"
          />
        </>
      );
    case "collapse":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-panel`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#f1f5f9" />
            </linearGradient>
            <linearGradient id={`${uid}-screen`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#f8fafc" />
            </linearGradient>
            <linearGradient id={`${uid}-rail`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f43f5e" />
              <stop offset="100%" stopColor="#be123c" />
            </linearGradient>
          </defs>
          <rect x="2.5" y="4.3" width="19" height="17" rx="4" fill="#cbd5e1" />
          <rect
            x="2.5"
            y="3.5"
            width="19"
            height="17"
            rx="4"
            fill={`url(#${uid}-panel)`}
            stroke="rgba(15,23,42,0.28)"
            strokeWidth="0.8"
          />
          <rect x="10.8" y="5.3" width="8.9" height="13.4" rx="2.2" fill={`url(#${uid}-screen)`} />
          <m.g
            initial={animateParts ? { x: -2.4, opacity: 0.7 } : false}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <rect x="4.1" y="5.1" width="5.5" height="13.8" rx="2.2" fill={`url(#${uid}-rail)`} />
            <rect x="5.2" y="7.2" width="3.3" height="1.3" rx="0.65" fill="#ffffff" />
            <rect
              x="5.2"
              y="9.8"
              width="2.5"
              height="1.3"
              rx="0.65"
              fill="rgba(255,255,255,0.75)"
            />
          </m.g>
        </>
      );
  }
}

export function NavIcon({
  name,
  active = false,
  size = 24,
  className = "",
}: {
  name: NavIconId;
  active?: boolean;
  size?: number;
  className?: string;
}) {
  const rawId = useId();
  const uid = rawId.replace(/:/g, "");
  const reduceMotion = useReducedMotion();

  if (!active) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={`shrink-0 ${className}`}
      >
        <NormalOutlineBody name={name} />
      </svg>
    );
  }

  return (
    <span className="inline-flex items-center justify-center transition-transform duration-200 group-hover/nav:scale-110 group-hover/nav:-rotate-3">
      <m.svg
        key={`${name}-3d`}
        width={size}
        height={size}
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={`shrink-0 drop-shadow-[0_2px_5px_rgba(15,23,42,0.42)] ${className}`}
        initial={
          reduceMotion
            ? false
            : {
                scale: 0.86,
                opacity: 0.8,
              }
        }
        animate={{
          scale: 1,
          opacity: 1,
        }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      >
        <ThreeDIconBody name={name} uid={uid} animateParts={!reduceMotion} />
      </m.svg>
    </span>
  );
}
