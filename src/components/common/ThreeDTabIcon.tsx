import { useId } from "react";
import { m, useReducedMotion } from "framer-motion";

export type Tab3DIconId =
  | "primaryMarket"
  | "secondaryMarket"
  | "allProperties"
  | "flats"
  | "villas"
  | "openPlots"
  | "commercial"
  | "hotDeals"
  | "earlyLaunches"
  | "investmentPicks"
  | "specialOffers"
  | "rentalIncome"
  | "readyToMove"
  | "learn"
  | "marketUpdates"
  | "expertAdvice"
  | "localityInsights"
  | "expertTalks"
  | "industryUpdates";

function Tab3DIconBody({
  name,
  uid,
  active,
}: {
  name: Tab3DIconId;
  uid: string;
  active: boolean;
}) {
  switch (name) {
    case "primaryMarket":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-pm-b`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>
            <linearGradient id={`${uid}-pm-a`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fb7185" />
              <stop offset="100%" stopColor="#c81e32" />
            </linearGradient>
            <linearGradient id={`${uid}-pm-g`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>
          <rect x="4" y="6" width="9" height="14.5" rx="1.8" fill={`url(#${uid}-pm-a)`} />
          <rect x="11" y="3.5" width="9" height="17" rx="1.8" fill={`url(#${uid}-pm-b)`} />
          <rect x="6" y="8.5" width="2.2" height="2.2" rx="0.6" fill="#fff1f2" />
          <rect x="6" y="12.2" width="2.2" height="2.2" rx="0.6" fill="#fff1f2" />
          <rect x="13" y="6.5" width="2.2" height="2.2" rx="0.6" fill="#0284c7" />
          <rect x="16.2" y="6.5" width="2.2" height="2.2" rx="0.6" fill="#38bdf8" />
          <rect x="13" y="10.2" width="2.2" height="2.2" rx="0.6" fill="#0284c7" />
          <rect x="16.2" y="10.2" width="2.2" height="2.2" rx="0.6" fill="#38bdf8" />
          <circle cx="17.5" cy="17.5" r="3.4" fill={`url(#${uid}-pm-g)`} />
          <path d="M17.5 15.8V19.2M15.8 17.5H19.2" stroke="#78350f" strokeWidth="1.2" strokeLinecap="round" />
        </>
      );

    case "secondaryMarket":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-sm-w`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>
            <linearGradient id={`${uid}-sm-r`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6ee7b7" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
            <linearGradient id={`${uid}-sm-k`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fde047" />
              <stop offset="100%" stopColor="#eab308" />
            </linearGradient>
          </defs>
          <path d="M4.5 11.2L11 5.6L17.5 11.2V19C17.5 19.8 16.8 20.5 16 20.5H6C5.2 20.5 4.5 19.8 4.5 19V11.2Z" fill={`url(#${uid}-sm-w)`} />
          <path d="M3.2 10.6L11 4L18.8 10.6" stroke={`url(#${uid}-sm-r)`} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <rect x="9" y="14" width="4" height="6.5" rx="1" fill="#059669" />
          <circle cx="17.8" cy="16.5" r="3.2" fill={`url(#${uid}-sm-k)`} />
          <path d="M16.5 16.5L17.5 17.5L19.4 15.4" stroke="#78350f" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </>
      );

    case "allProperties":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-ap-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fb7185" />
              <stop offset="100%" stopColor="#c81e32" />
            </linearGradient>
            <linearGradient id={`${uid}-ap-sh`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#f1f5f9" />
            </linearGradient>
          </defs>
          <rect x="2.8" y="4.8" width="18.4" height="15.2" rx="4" fill="#9f1239" />
          <rect x="2.8" y="3.8" width="18.4" height="15.2" rx="4" fill={`url(#${uid}-ap-bg)`} />
          <path d="M9.8 8.2L16.1 11.4L9.8 14.6V8.2Z" fill={`url(#${uid}-ap-sh)`} />
          <path d="M5.5 6.2H11" stroke="rgba(255,255,255,0.55)" strokeWidth="1.1" strokeLinecap="round" />
        </>
      );

    case "flats":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-fl-main`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>
            <linearGradient id={`${uid}-fl-glass`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#7dd3fc" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>
          </defs>
          <rect x="5" y="4.5" width="14" height="16.5" rx="2.5" fill="#94a3b8" />
          <rect x="5" y="3.5" width="14" height="16.5" rx="2.5" fill={`url(#${uid}-fl-main)`} />
          <rect x="7.5" y="6.2" width="3.5" height="2.8" rx="0.7" fill={`url(#${uid}-fl-glass)`} />
          <rect x="13" y="6.2" width="3.5" height="2.8" rx="0.7" fill={`url(#${uid}-fl-glass)`} />
          <rect x="7.5" y="10.8" width="3.5" height="2.8" rx="0.7" fill={`url(#${uid}-fl-glass)`} />
          <rect x="13" y="10.8" width="3.5" height="2.8" rx="0.7" fill={`url(#${uid}-fl-glass)`} />
          <rect x="10.2" y="15.2" width="3.6" height="4.8" rx="0.8" fill="#c81e32" />
        </>
      );

    case "villas":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-vl-roof`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fde047" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
            <linearGradient id={`${uid}-vl-wall`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>
          </defs>
          <path d="M4.2 11.4L12 5L19.8 11.4V19.2C19.8 20 19.1 20.6 18.3 20.6H5.7C4.9 20.6 4.2 20 4.2 19.2V11.4Z" fill={`url(#${uid}-vl-wall)`} />
          <path d="M2.6 11.2L12 3.8L21.4 11.2" stroke={`url(#${uid}-vl-roof)`} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M9.6 20.6V15.4C9.6 14.1 10.7 13.2 12 13.2C13.3 13.2 14.4 14.1 14.4 15.4V20.6Z" fill="#059669" />
          <circle cx="12" cy="9.4" r="1.3" fill="#38bdf8" />
        </>
      );

    case "openPlots":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-op-land`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6ee7b7" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
            <linearGradient id={`${uid}-op-pin`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fb7185" />
              <stop offset="100%" stopColor="#c81e32" />
            </linearGradient>
          </defs>
          <path d="M3 16.5L9.2 13.5L15 15.8L21 13V19.2L15 21.2L9.2 19L3 21.2V16.5Z" fill={`url(#${uid}-op-land)`} />
          <path d="M12 3.2C9.4 3.2 7.3 5.3 7.3 7.9C7.3 11.5 12 16.4 12 16.4C12 16.4 16.7 11.5 16.7 7.9C16.7 5.3 14.6 3.2 12 3.2Z" fill={`url(#${uid}-op-pin)`} />
          <circle cx="12" cy="8" r="1.8" fill="#ffffff" />
        </>
      );

    case "commercial":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-cm-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#818cf8" />
              <stop offset="100%" stopColor="#4338ca" />
            </linearGradient>
            <linearGradient id={`${uid}-cm-top`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="100%" stopColor="#facc15" />
            </linearGradient>
          </defs>
          <rect x="8" y="4" width="8" height="4" rx="1.5" stroke={`url(#${uid}-cm-top)`} strokeWidth="2" fill="none" />
          <rect x="3.2" y="7.5" width="17.6" height="13.2" rx="3.2" fill="#312e81" />
          <rect x="3.2" y="6.8" width="17.6" height="13" rx="3.2" fill={`url(#${uid}-cm-bg)`} />
          <path d="M3.4 12.2H20.6" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />
          <rect x="10.2" y="10.8" width="3.6" height="2.8" rx="0.9" fill={`url(#${uid}-cm-top)`} />
        </>
      );

    case "hotDeals":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-hd-a`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="50%" stopColor="#fb7185" />
              <stop offset="100%" stopColor="#e11d48" />
            </linearGradient>
          </defs>
          <path d="M12 2.4L14.9 9.1L21.6 12L14.9 14.9L12 21.6L9.1 14.9L2.4 12L9.1 9.1L12 2.4Z" fill={active ? "#ffffff" : `url(#${uid}-hd-a)`} />
          <circle cx="12" cy="12" r="2" fill={active ? "#c81e32" : "#ffffff"} />
        </>
      );

    case "earlyLaunches":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-el-rim`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>
            <linearGradient id={`${uid}-el-dial`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e0f2fe" />
              <stop offset="100%" stopColor="#7dd3fc" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12.7" r="9.2" fill="#94a3b8" />
          <circle cx="12" cy="12" r="9.2" fill={`url(#${uid}-el-rim)`} />
          <circle cx="12" cy="12" r="6.8" fill={`url(#${uid}-el-dial)`} />
          <path d="M12 7.8V12.2L15.1 14" stroke="#0369a1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="12" cy="12" r="1.2" fill="#c81e32" />
        </>
      );

    case "investmentPicks":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-ip-orb`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>
            <linearGradient id={`${uid}-ip-arr`} x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12.7" r="9.2" fill="#cbd5e1" />
          <circle cx="12" cy="12" r="9.2" fill={`url(#${uid}-ip-orb)`} />
          <path d="M6.8 14.8L10.3 11.4L13 13.8L17.4 8.8" stroke={`url(#${uid}-ip-arr)`} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M14.2 8.8H17.4V12" stroke="#047857" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </>
      );

    case "specialOffers":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-so-b`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fde047" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>
          <path d="M6 4.8C6 3.8 6.8 3 7.8 3H16.2C17.2 3 18 3.8 18 4.8V21L12 17.2L6 21V4.8Z" fill={`url(#${uid}-so-b)`} />
          <path d="M9.5 8.5L11.2 10.2L14.8 6.6" stroke="#78350f" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </>
      );

    case "rentalIncome":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-ri-w`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>
            <linearGradient id={`${uid}-ri-c`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6ee7b7" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
          </defs>
          <path d="M4.2 11L12 4.6L19.8 11V19.2C19.8 20 19.1 20.6 18.3 20.6H5.7C4.9 20.6 4.2 20 4.2 19.2V11Z" fill={`url(#${uid}-ri-w)`} />
          <path d="M2.8 10.8L12 3.6L21.2 10.8" stroke="#f59e0b" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="12" cy="14.5" r="3.6" fill={`url(#${uid}-ri-c)`} />
          <text x="12" y="16.1" textAnchor="middle" fontSize="5" fontWeight="800" fill="#ffffff">₹</text>
        </>
      );

    case "readyToMove":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-rm-g`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6ee7b7" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12.7" r="9.2" fill="#047857" />
          <circle cx="12" cy="12" r="9.2" fill={`url(#${uid}-rm-g)`} />
          <path d="M8.2 12.2L10.8 14.8L16 9.4" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </>
      );

    case "learn":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-ln-orb`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>
            <linearGradient id={`${uid}-ln-p`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#818cf8" />
              <stop offset="100%" stopColor="#4338ca" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12.7" r="9.2" fill="#cbd5e1" />
          <circle cx="12" cy="12" r="9.2" fill={`url(#${uid}-ln-orb)`} />
          <path d="M9.8 8.4L16.5 12L9.8 15.6V8.4Z" fill={`url(#${uid}-ln-p)`} />
        </>
      );

    case "marketUpdates":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-mu-a`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fde047" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
            <linearGradient id={`${uid}-mu-b`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>
            <linearGradient id={`${uid}-mu-c`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6ee7b7" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
          </defs>
          <rect x="4" y="13" width="4" height="7" rx="1.2" fill={`url(#${uid}-mu-a)`} />
          <rect x="10" y="9" width="4" height="11" rx="1.2" fill={`url(#${uid}-mu-b)`} />
          <rect x="16" y="4.5" width="4" height="15.5" rx="1.2" fill={`url(#${uid}-mu-c)`} />
        </>
      );

    case "expertAdvice":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-ea-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12.7" r="9.2" fill="#cbd5e1" />
          <circle cx="12" cy="12" r="9.2" fill={`url(#${uid}-ea-bg)`} />
          <circle cx="12" cy="9.2" r="2.8" fill="#4f46e5" />
          <path d="M7.4 17.6C8.1 14.8 9.8 13.6 12 13.6C14.2 13.6 15.9 14.8 16.6 17.6" fill="#6366f1" />
        </>
      );

    case "localityInsights":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-li-p`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fb7185" />
              <stop offset="100%" stopColor="#c81e32" />
            </linearGradient>
          </defs>
          <path d="M3.5 16.5L9 14L15 16.2L20.5 13.8V19L15 21L9 18.8L3.5 21V16.5Z" fill="#86efac" />
          <path d="M12 3.4C9.5 3.4 7.5 5.4 7.5 7.9C7.5 11.4 12 16.2 12 16.2C12 16.2 16.5 11.4 16.5 7.9C16.5 5.4 14.5 3.4 12 3.4Z" fill={`url(#${uid}-li-p)`} />
          <circle cx="12" cy="7.9" r="1.7" fill="#ffffff" />
        </>
      );

    case "expertTalks":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-et-a`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#c084fc" />
              <stop offset="100%" stopColor="#7c3aed" />
            </linearGradient>
          </defs>
          <rect x="8.8" y="3.5" width="6.4" height="10.2" rx="3.2" fill={`url(#${uid}-et-a)`} />
          <path d="M6.4 11.5C6.4 14.6 8.9 17.1 12 17.1C15.1 17.1 17.6 14.6 17.6 11.5" stroke="#ffffff" strokeWidth="1.9" strokeLinecap="round" fill="none" />
          <path d="M12 17.1V20.5M9 20.5H15" stroke="#fde047" strokeWidth="1.9" strokeLinecap="round" fill="none" />
        </>
      );

    case "industryUpdates":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-iu-card`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>
          </defs>
          <rect x="4" y="4.8" width="16" height="16" rx="3.2" fill="#94a3b8" />
          <rect x="4" y="4" width="16" height="16" rx="3.2" fill={`url(#${uid}-iu-card)`} />
          <rect x="7" y="7.5" width="10" height="2.1" rx="1" fill="#0284c7" />
          <rect x="7" y="11.2" width="7.2" height="1.9" rx="0.95" fill="#10b981" />
          <rect x="7" y="14.7" width="8.6" height="1.9" rx="0.95" fill="#f59e0b" />
        </>
      );
  }
}

export function Modern3DTabIcon({
  name,
  active = false,
  size = 24,
  className = "",
}: {
  name: Tab3DIconId;
  active?: boolean;
  size?: number;
  className?: string;
}) {
  const rawId = useId();
  const uid = rawId.replace(/:/g, "");
  const reduceMotion = useReducedMotion();

  return (
    <m.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`shrink-0 drop-shadow-[0_2px_4px_rgba(24,8,16,0.28)] ${className}`}
      initial={reduceMotion ? false : { scale: active ? 0.92 : 1 }}
      animate={{ scale: active ? 1.06 : 1 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
    >
      <Tab3DIconBody name={name} uid={uid} active={active} />
    </m.svg>
  );
}
