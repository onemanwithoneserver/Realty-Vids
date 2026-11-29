import { useId } from "react";
import { m } from "framer-motion";
import type { Section, View } from "../../lib/types";

export type NavIconId =
  | "feed"
  | "discover"
  | "search"
  | "insights"
  | "lists"
  | "notifications"
  | "collapse";

export interface NavItem {
  id: Section;
  icon: NavIconId;
  label: string;
  subtitle: string;
}

export const PRIMARY_NAV: readonly NavItem[] = [
  { id: "feed", icon: "feed", label: "My Feed", subtitle: "Curated stream" },
  { id: "discover", icon: "discover", label: "Discover", subtitle: "Primary & resale" },
  {
    id: "search",
    icon: "search",
    label: "Search",
    subtitle: "Explore grid",
  },
  { id: "insights", icon: "insights", label: "Insights", subtitle: "Market fluency" },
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
    case "discover":
      return (
        <g fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7">
          <circle cx="12" cy="12" r="10" />
          <path d="M13.024 14.5601C13.5166 14.363 13.763 14.2645 13.9562 14.095C14.0055 14.0518 14.0518 14.0055 14.095 13.9562C14.2645 13.763 14.363 13.5166 14.5601 13.024C15.484 10.7142 15.946 9.5593 15.4977 8.89964C15.3914 8.74324 15.2565 8.60834 15.1001 8.50206C14.4405 8.0538 13.2856 8.51575 10.9758 9.43966C10.4831 9.63673 10.2368 9.73527 10.0435 9.90474C9.99429 9.94792 9.94792 9.99429 9.90474 10.0435C9.73527 10.2368 9.63673 10.4831 9.43967 10.9758C8.51575 13.2856 8.0538 14.4405 8.50206 15.1001C8.60834 15.2565 8.74324 15.3914 8.89964 15.4977C9.5593 15.946 10.7142 15.484 13.024 14.5601Z" />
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
          <path d="M12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22Z" />
          <path strokeLinejoin="round" d="M6 15.8L7.14286 17L10 14" />
          <path strokeLinejoin="round" d="M6 8.8L7.14286 10L10 7" />
          <path d="M13 9L18 9" />
          <path d="M13 16L18 16" />
        </g>
      );
    case "notifications":
      return (
        <g fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7">
          <path d="M18.7491 9.70957V9.00496C18.7491 5.13623 15.7274 2 12 2C8.27256 2 5.25087 5.13623 5.25087 9.00496V9.70957C5.25087 10.5552 5.00972 11.3818 4.5578 12.0854L3.45036 13.8095C2.43882 15.3843 3.21105 17.5249 4.97036 18.0229C9.57274 19.3257 14.4273 19.3257 19.0296 18.0229C20.789 17.5249 21.5612 15.3843 20.5496 13.8095L19.4422 12.0854C18.9903 11.3818 18.7491 10.5552 18.7491 9.70957Z" />
          <path d="M7.5 19C8.15503 20.7478 9.92246 22 12 22C14.0775 22 15.845 20.7478 16.5 19" />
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

function ThreeDIconBody({ name, uid }: { name: NavIconId; uid: string }) {
  switch (name) {
    case "feed":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-roof`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ff9a76" />
              <stop offset="55%" stopColor="#f43f5e" />
              <stop offset="100%" stopColor="#be123c" />
            </linearGradient>
            <linearGradient id={`${uid}-wall`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#ffd6dc" />
            </linearGradient>
            <linearGradient id={`${uid}-door`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fde047" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>
          </defs>
          <path
            d="M4 10.6C4 9.95 4.32 9.34 4.86 8.97L10.86 4.86C11.55 4.39 12.45 4.39 13.14 4.86L19.14 8.97C19.68 9.34 20 9.95 20 10.6V17.5C20 19.16 18.66 20.5 17 20.5H7C5.34 20.5 4 19.16 4 17.5V10.6Z"
            fill={`url(#${uid}-wall)`}
            stroke="rgba(190,18,60,0.22)"
            strokeWidth="0.6"
          />
          <path
            d="M2.6 10.8C2.1 10.2 2.2 9.3 2.84 8.85L10.7 3.3C11.48 2.75 12.52 2.75 13.3 3.3L21.16 8.85C21.8 9.3 21.9 10.2 21.4 10.8C20.92 11.38 20.06 11.45 19.45 11.02L12 5.75L4.55 11.02C3.94 11.45 3.08 11.38 2.6 10.8Z"
            fill={`url(#${uid}-roof)`}
          />
          <rect x="9.5" y="13.2" width="5" height="7.3" rx="2" fill={`url(#${uid}-door)`} />
          <ellipse cx="12" cy="5.4" rx="2.4" ry="0.6" fill="rgba(255,255,255,0.45)" />
        </>
      );
    case "discover":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-ring`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#67e8f9" />
              <stop offset="50%" stopColor="#0ea5e9" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </linearGradient>
            <radialGradient id={`${uid}-face`} cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#dbeafe" />
            </radialGradient>
            <linearGradient id={`${uid}-needle`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fb7185" />
              <stop offset="100%" stopColor="#e11d48" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12" r="10" fill={`url(#${uid}-ring)`} />
          <circle cx="12" cy="12" r="7.4" fill={`url(#${uid}-face)`} />
          <path d="M15.8 8.2L13.4 13.4L8.2 15.8L10.6 10.6L15.8 8.2Z" fill={`url(#${uid}-needle)`} />
          <path d="M8.2 15.8L10.6 10.6L13.4 13.4L8.2 15.8Z" fill="#1e3a8a" opacity="0.85" />
          <circle cx="12" cy="12" r="1.25" fill="#ffffff" />
          <path
            d="M6.8 6.4C8.4 5.1 10.5 4.7 12.6 5"
            stroke="rgba(255,255,255,0.65)"
            strokeWidth="1.2"
            strokeLinecap="round"
            fill="none"
          />
        </>
      );
    case "search":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-lens`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e0f2fe" />
              <stop offset="55%" stopColor="#7dd3fc" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>
            <linearGradient id={`${uid}-handle`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fda4af" />
              <stop offset="50%" stopColor="#f43f5e" />
              <stop offset="100%" stopColor="#be123c" />
            </linearGradient>
          </defs>
          <path
            d="M15.8 15.8L20.4 20.4"
            stroke={`url(#${uid}-handle)`}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle cx="10.5" cy="10.5" r="7.2" fill={`url(#${uid}-lens)`} />
          <circle cx="10.5" cy="10.5" r="5.1" fill="rgba(255,255,255,0.82)" />
          <path
            d="M7.6 7.8C8.6 6.8 10 6.3 11.5 6.5"
            stroke="rgba(255,255,255,0.95)"
            strokeWidth="1.4"
            strokeLinecap="round"
            fill="none"
          />
        </>
      );
    case "insights":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-orb`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#c084fc" />
              <stop offset="50%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#4f46e5" />
            </linearGradient>
            <linearGradient id={`${uid}-tri`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#e0e7ff" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12" r="10" fill={`url(#${uid}-orb)`} />
          <path
            d="M7.2 6.6C8.8 5.2 11 4.6 13.2 5"
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="1.4"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M10 8.8C10 8 10.9 7.5 11.6 7.9L16.3 10.8C17 11.2 17 12.2 16.3 12.6L11.6 15.5C10.9 15.9 10 15.4 10 14.6V8.8Z"
            fill={`url(#${uid}-tri)`}
          />
        </>
      );
    case "lists":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-card`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#60a5fa" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </linearGradient>
            <linearGradient id={`${uid}-tick`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6ee7b7" />
              <stop offset="100%" stopColor="#10b981" />
            </linearGradient>
          </defs>
          <rect x="3" y="3" width="18" height="18" rx="5" fill={`url(#${uid}-card)`} />
          <path
            d="M6.4 9L7.6 10.2L10.2 7.4"
            stroke={`url(#${uid}-tick)`}
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <rect x="12" y="8" width="5.8" height="1.8" rx="0.9" fill="#ffffff" />
          <path
            d="M6.4 15.2L7.6 16.4L10.2 13.6"
            stroke={`url(#${uid}-tick)`}
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <rect x="12" y="14.2" width="5.8" height="1.8" rx="0.9" fill="rgba(255,255,255,0.88)" />
        </>
      );
    case "notifications":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-bell`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fde047" />
              <stop offset="55%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#ea580c" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="19.5" r="2.2" fill="#b45309" />
          <path
            d="M12 3.2C8.7 3.2 6 5.9 6 9.3V11.1C6 12.1 5.6 13.1 4.9 13.9L3.9 15.1C3.2 15.9 3.7 17.2 4.8 17.4C9.5 18.4 14.5 18.4 19.2 17.4C20.3 17.2 20.8 15.9 20.1 15.1L19.1 13.9C18.4 13.1 18 12.1 18 11.1V9.3C18 5.9 15.3 3.2 12 3.2Z"
            fill={`url(#${uid}-bell)`}
          />
          <path
            d="M9.2 6.8C9.8 5.8 10.8 5.2 12 5"
            stroke="rgba(255,255,255,0.65)"
            strokeWidth="1.3"
            strokeLinecap="round"
            fill="none"
          />
        </>
      );
    case "collapse":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-panel`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>
            <linearGradient id={`${uid}-rail`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#2563eb" />
            </linearGradient>
          </defs>
          <rect x="2.5" y="3.5" width="19" height="17" rx="4.5" fill={`url(#${uid}-panel)`} />
          <rect x="4" y="5" width="5.2" height="14" rx="2.5" fill={`url(#${uid}-rail)`} />
          <rect x="10.8" y="6" width="8.5" height="12" rx="2" fill="rgba(255,255,255,0.85)" />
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

  return (
    <m.svg
      key={`${name}-${active ? "3d" : "normal"}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`shrink-0 ${active ? "drop-shadow-[0_2px_6px_rgba(0,0,0,0.3)]" : ""} ${className}`}
      initial={active ? { scale: 0.65, rotate: -14, opacity: 0.45 } : { scale: 0.94, opacity: 0.8 }}
      animate={
        active
          ? { scale: [0.65, 1.2, 1], rotate: [-14, 6, 0], opacity: 1 }
          : { scale: 1, rotate: 0, opacity: 1 }
      }
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {active ? <ThreeDIconBody name={name} uid={uid} /> : <NormalOutlineBody name={name} />}
    </m.svg>
  );
}
