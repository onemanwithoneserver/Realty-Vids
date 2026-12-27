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
  | "industryUpdates"
  | "farmLands"
  | "independentHouses"
  | "officeSpaces"
  | "retailShops"
  | "warehouses"
  | "settingsProfile"
  | "settingsNotifications"
  | "settingsPrivacy"
  | "settingsMessages"
  | "settingsPreferences"
  | "settingsVerification"
  | "settingsProjectConfig"
  | "settingsInsights"
  | "settingsOpportunities"
  | "settingsSaved"
  | "settingsHistory"
  | "settingsComments"
  | "settingsPolls"
  | "settingsAuthentication"
  | "projectVideos"
  | "relatedVideos"
  | "projectInfo"
  | "tabOverview"
  | "tabFloorPlans"
  | "tabGallery"
  | "tabPricing"
  | "tabPlotGrid"
  | "tabAmenities"
  | "tabApprovals"
  | "tabDocuments"
  | "tabBuilder"
  | "tabConnectivity"
  | "tabEvents";

const RIM_STROKE = "rgba(15,23,42,0.34)";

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
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <linearGradient id={`${uid}-pm-a`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#0369a1" />
            </linearGradient>
            <linearGradient id={`${uid}-pm-g`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fde047" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>
          </defs>
          <rect x="3.8" y="6" width="8.6" height="14.5" rx="1.8" fill={`url(#${uid}-pm-a)`} stroke={RIM_STROKE} strokeWidth="0.7" />
          <rect x="10.8" y="3.5" width="9.2" height="17" rx="1.8" fill={`url(#${uid}-pm-b)`} stroke="#ffffff" strokeOpacity="0.4" strokeWidth="0.7" />
          <rect x="5.8" y="8.6" width="2.2" height="2.2" rx="0.6" fill="#ffffff" />
          <rect x="5.8" y="12.4" width="2.2" height="2.2" rx="0.6" fill="#ffffff" />
          <rect x="12.8" y="6.4" width="2.2" height="2.2" rx="0.6" fill="#38bdf8" />
          <rect x="16" y="6.4" width="2.2" height="2.2" rx="0.6" fill="#7dd3fc" />
          <rect x="12.8" y="10.2" width="2.2" height="2.2" rx="0.6" fill="#38bdf8" />
          <rect x="16" y="10.2" width="2.2" height="2.2" rx="0.6" fill="#7dd3fc" />
          <circle cx="17.5" cy="17.5" r="3.5" fill={`url(#${uid}-pm-g)`} stroke="#78350f" strokeWidth="0.6" />
          <path d="M17.5 15.8V19.2M15.8 17.5H19.2" stroke="#451a03" strokeWidth="1.4" strokeLinecap="round" />
        </>
      );

    case "secondaryMarket":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-sm-w`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>
            <linearGradient id={`${uid}-sm-r`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>
            <linearGradient id={`${uid}-sm-k`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fde047" />
              <stop offset="100%" stopColor="#ca8a04" />
            </linearGradient>
          </defs>
          <path d="M4.5 11.2L11 5.6L17.5 11.2V19C17.5 19.8 16.8 20.5 16 20.5H6C5.2 20.5 4.5 19.8 4.5 19V11.2Z" fill={`url(#${uid}-sm-w)`} stroke={RIM_STROKE} strokeWidth="0.8" />
          <path d="M3.2 10.6L11 4L18.8 10.6" stroke={`url(#${uid}-sm-r)`} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <rect x="9" y="14" width="4" height="6.5" rx="1" fill="#047857" />
          <circle cx="17.8" cy="16.5" r="3.4" fill={`url(#${uid}-sm-k)`} stroke="#78350f" strokeWidth="0.6" />
          <path d="M16.4 16.5L17.5 17.6L19.4 15.3" stroke="#451a03" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </>
      );

    case "allProperties":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-ap-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e11d48" />
              <stop offset="100%" stopColor="#881337" />
            </linearGradient>
          </defs>
          <rect x="2.8" y="4.8" width="18.4" height="15.2" rx="4" fill="#4c0519" />
          <rect x="2.8" y="3.8" width="18.4" height="15.2" rx="4" fill={`url(#${uid}-ap-bg)`} stroke="#ffffff" strokeOpacity="0.45" strokeWidth="0.8" />
          <path d="M9.8 8.1L16.3 11.4L9.8 14.7V8.1Z" fill="#ffffff" />
        </>
      );

    case "flats":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-fl-main`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <linearGradient id={`${uid}-fl-glass`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#7dd3fc" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>
          </defs>
          <rect x="5" y="4.5" width="14" height="16.5" rx="2.5" fill="#020617" fillOpacity="0.4" />
          <rect x="5" y="3.5" width="14" height="16.5" rx="2.5" fill={`url(#${uid}-fl-main)`} stroke="#ffffff" strokeOpacity="0.4" strokeWidth="0.8" />
          <rect x="7.5" y="6.2" width="3.5" height="2.8" rx="0.7" fill={`url(#${uid}-fl-glass)`} />
          <rect x="13" y="6.2" width="3.5" height="2.8" rx="0.7" fill={`url(#${uid}-fl-glass)`} />
          <rect x="7.5" y="10.8" width="3.5" height="2.8" rx="0.7" fill={`url(#${uid}-fl-glass)`} />
          <rect x="13" y="10.8" width="3.5" height="2.8" rx="0.7" fill={`url(#${uid}-fl-glass)`} />
          <rect x="10.2" y="15.2" width="3.6" height="4.8" rx="0.8" fill="#fb7185" />
        </>
      );

    case "villas":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-vl-roof`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#facc15" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>
            <linearGradient id={`${uid}-vl-wall`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>
          </defs>
          <path d="M4.2 11.4L12 5L19.8 11.4V19.2C19.8 20 19.1 20.6 18.3 20.6H5.7C4.9 20.6 4.2 20 4.2 19.2V11.4Z" fill={`url(#${uid}-vl-wall)`} stroke={RIM_STROKE} strokeWidth="0.8" />
          <path d="M2.6 11.2L12 3.8L21.4 11.2" stroke={`url(#${uid}-vl-roof)`} strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M9.6 20.6V15.4C9.6 14.1 10.7 13.2 12 13.2C13.3 13.2 14.4 14.1 14.4 15.4V20.6Z" fill="#047857" />
          <circle cx="12" cy="9.4" r="1.4" fill="#0284c7" />
        </>
      );

    case "openPlots":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-op-land`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>
            <linearGradient id={`${uid}-op-pin`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f43f5e" />
              <stop offset="100%" stopColor="#9f1239" />
            </linearGradient>
          </defs>
          <path d="M3 16.5L9.2 13.5L15 15.8L21 13V19.2L15 21.2L9.2 19L3 21.2V16.5Z" fill={`url(#${uid}-op-land)`} stroke={RIM_STROKE} strokeWidth="0.7" />
          <path d="M12 3.2C9.4 3.2 7.3 5.3 7.3 7.9C7.3 11.5 12 16.4 12 16.4C12 16.4 16.7 11.5 16.7 7.9C16.7 5.3 14.6 3.2 12 3.2Z" fill={`url(#${uid}-op-pin)`} stroke="#ffffff" strokeWidth="0.7" />
          <circle cx="12" cy="8" r="1.8" fill="#ffffff" />
        </>
      );

    case "commercial":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-cm-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#3730a3" />
            </linearGradient>
            <linearGradient id={`${uid}-cm-top`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fde047" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>
          </defs>
          <rect x="8" y="4" width="8" height="4" rx="1.5" stroke={`url(#${uid}-cm-top)`} strokeWidth="2.1" fill="none" />
          <rect x="3.2" y="7.5" width="17.6" height="13.2" rx="3.2" fill="#1e1b4b" />
          <rect x="3.2" y="6.8" width="17.6" height="13" rx="3.2" fill={`url(#${uid}-cm-bg)`} stroke="#ffffff" strokeOpacity="0.38" strokeWidth="0.7" />
          <path d="M3.4 12.2H20.6" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" />
          <rect x="10.2" y="10.8" width="3.6" height="2.8" rx="0.9" fill={`url(#${uid}-cm-top)`} />
        </>
      );

    case "hotDeals":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-hd-a`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fde047" />
              <stop offset="55%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#c81e32" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12" r="9.4" fill={active ? "#ffffff" : "#0f172a"} stroke={RIM_STROKE} strokeWidth="0.7" />
          <path d="M12 4.6L14.2 9.8L19.4 12L14.2 14.2L12 19.4L9.8 14.2L4.6 12L9.8 9.8L12 4.6Z" fill={`url(#${uid}-hd-a)`} />
          <circle cx="12" cy="12" r="1.7" fill="#ffffff" />
        </>
      );

    case "earlyLaunches":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-el-rim`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
            <linearGradient id={`${uid}-el-dial`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e0f2fe" />
              <stop offset="100%" stopColor="#7dd3fc" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12.7" r="9.2" fill="#020617" fillOpacity="0.35" />
          <circle cx="12" cy="12" r="9.2" fill={`url(#${uid}-el-rim)`} stroke="#ffffff" strokeOpacity="0.45" strokeWidth="0.8" />
          <circle cx="12" cy="12" r="6.8" fill={`url(#${uid}-el-dial)`} />
          <path d="M12 7.8V12.2L15.1 14" stroke="#0c4a6e" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="12" cy="12" r="1.3" fill="#c81e32" />
        </>
      );

    case "investmentPicks":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-ip-orb`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#1e293b" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12.7" r="9.2" fill="#020617" fillOpacity="0.35" />
          <circle cx="12" cy="12" r="9.2" fill={`url(#${uid}-ip-orb)`} stroke="#ffffff" strokeOpacity="0.45" strokeWidth="0.8" />
          <path d="M6.8 14.8L10.3 11.4L13 13.8L17.4 8.8" stroke="#34d399" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M14.2 8.8H17.4V12" stroke="#fde047" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </>
      );

    case "specialOffers":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-so-b`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#facc15" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>
          </defs>
          <path d="M6 4.8C6 3.8 6.8 3 7.8 3H16.2C17.2 3 18 3.8 18 4.8V21L12 17.2L6 21V4.8Z" fill={`url(#${uid}-so-b)`} stroke="#78350f" strokeWidth="0.7" />
          <path d="M9.3 8.8L11.1 10.6L14.9 6.7" stroke="#451a03" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </>
      );

    case "rentalIncome":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-ri-w`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>
            <linearGradient id={`${uid}-ri-c`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>
          </defs>
          <path d="M4.2 11L12 4.6L19.8 11V19.2C19.8 20 19.1 20.6 18.3 20.6H5.7C4.9 20.6 4.2 20 4.2 19.2V11Z" fill={`url(#${uid}-ri-w)`} stroke={RIM_STROKE} strokeWidth="0.8" />
          <path d="M2.8 10.8L12 3.6L21.2 10.8" stroke="#d97706" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="12" cy="14.5" r="3.8" fill={`url(#${uid}-ri-c)`} />
          <text x="12" y="16.2" textAnchor="middle" fontSize="5.4" fontWeight="700" fill="#ffffff">₹</text>
        </>
      );

    case "readyToMove":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-rm-g`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12.7" r="9.2" fill="#064e3b" />
          <circle cx="12" cy="12" r="9.2" fill={`url(#${uid}-rm-g)`} stroke="#ffffff" strokeOpacity="0.45" strokeWidth="0.8" />
          <path d="M8.1 12.2L10.8 14.9L16.1 9.3" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </>
      );

    case "learn":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-ln-orb`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#4f46e5" />
              <stop offset="100%" stopColor="#312e81" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12.7" r="9.2" fill="#1e1b4b" />
          <circle cx="12" cy="12" r="9.2" fill={`url(#${uid}-ln-orb)`} stroke="#ffffff" strokeOpacity="0.45" strokeWidth="0.8" />
          <path d="M9.8 8.3L16.6 12L9.8 15.7V8.3Z" fill="#ffffff" />
        </>
      );

    case "marketUpdates":
      return (
        <>
          <rect x="2.6" y="2.8" width="18.8" height="18.4" rx="4" fill="#0f172a" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="0.8" />
          <rect x="5.4" y="13" width="3.2" height="5.4" rx="1" fill="#facc15" />
          <rect x="10.4" y="9.4" width="3.2" height="9" rx="1" fill="#38bdf8" />
          <rect x="15.4" y="5.8" width="3.2" height="12.6" rx="1" fill="#34d399" />
        </>
      );

    case "expertAdvice":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-ea-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3730a3" />
              <stop offset="100%" stopColor="#1e1b4b" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12.7" r="9.2" fill="#0f172a" />
          <circle cx="12" cy="12" r="9.2" fill={`url(#${uid}-ea-bg)`} stroke="#ffffff" strokeOpacity="0.45" strokeWidth="0.8" />
          <circle cx="12" cy="9.2" r="2.8" fill="#fde047" />
          <path d="M7.4 17.6C8.1 14.8 9.8 13.6 12 13.6C14.2 13.6 15.9 14.8 16.6 17.6" fill="#7dd3fc" />
        </>
      );

    case "localityInsights":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-li-p`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f43f5e" />
              <stop offset="100%" stopColor="#9f1239" />
            </linearGradient>
          </defs>
          <path d="M3.5 16.5L9 14L15 16.2L20.5 13.8V19L15 21L9 18.8L3.5 21V16.5Z" fill="#10b981" stroke={RIM_STROKE} strokeWidth="0.7" />
          <path d="M12 3.4C9.5 3.4 7.5 5.4 7.5 7.9C7.5 11.4 12 16.2 12 16.2C12 16.2 16.5 11.4 16.5 7.9C16.5 5.4 14.5 3.4 12 3.4Z" fill={`url(#${uid}-li-p)`} stroke="#ffffff" strokeWidth="0.7" />
          <circle cx="12" cy="7.9" r="1.7" fill="#ffffff" />
        </>
      );

    case "expertTalks":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-et-a`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#6b21a8" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12" r="9.4" fill="#0f172a" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="0.8" />
          <rect x="9.2" y="5.2" width="5.6" height="8.4" rx="2.8" fill={`url(#${uid}-et-a)`} stroke="#ffffff" strokeWidth="0.6" />
          <path d="M7.2 11.6C7.2 14.3 9.3 16.4 12 16.4C14.7 16.4 16.8 14.3 16.8 11.6" stroke="#ffffff" strokeWidth="1.7" strokeLinecap="round" fill="none" />
          <path d="M12 16.4V19M9.5 19H14.5" stroke="#fde047" strokeWidth="1.7" strokeLinecap="round" fill="none" />
        </>
      );

    case "industryUpdates":
      return (
        <>
          <rect x="3.8" y="4.6" width="16.4" height="16.2" rx="3.2" fill="#020617" fillOpacity="0.35" />
          <rect x="3.8" y="3.8" width="16.4" height="16.2" rx="3.2" fill="#1e293b" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="0.8" />
          <rect x="6.8" y="7.4" width="10.4" height="2.2" rx="1" fill="#38bdf8" />
          <rect x="6.8" y="11.1" width="7.4" height="2" rx="1" fill="#34d399" />
          <rect x="6.8" y="14.6" width="8.8" height="2" rx="1" fill="#facc15" />
        </>
      );

    case "farmLands":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-fm-sky`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fde047" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
            <linearGradient id={`${uid}-fm-h1`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#4ade80" />
              <stop offset="100%" stopColor="#16a34a" />
            </linearGradient>
            <linearGradient id={`${uid}-fm-h2`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#15803d" />
              <stop offset="100%" stopColor="#14532d" />
            </linearGradient>
          </defs>
          <circle cx="17.2" cy="6.6" r="3" fill={`url(#${uid}-fm-sky)`} stroke="#ffffff" strokeOpacity="0.5" strokeWidth="0.6" />
          <rect x="7.4" y="10.5" width="2" height="5" rx="0.8" fill="#78350f" />
          <circle cx="8.4" cy="8.2" r="3.8" fill="#16a34a" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="0.6" />
          <circle cx="6.2" cy="9.6" r="2.3" fill="#22c55e" />
          <path d="M2.6 15.8C6 12.6 11.4 12.6 15.8 15.4L21.4 13.6V19.6C21.4 20.6 20.6 21.2 19.6 21.2H4.4C3.4 21.2 2.6 20.6 2.6 19.6V15.8Z" fill={`url(#${uid}-fm-h1)`} stroke={RIM_STROKE} strokeWidth="0.7" />
          <path d="M2.6 18.2C7.6 15.4 13.6 16.4 21.4 15V19.6C21.4 20.6 20.6 21.2 19.6 21.2H4.4C3.4 21.2 2.6 20.6 2.6 19.6V18.2Z" fill={`url(#${uid}-fm-h2)`} />
          <path d="M5.2 18.8C9.2 17.6 13.2 17.6 18.6 17" stroke="#bbf7d0" strokeWidth="0.9" strokeLinecap="round" fill="none" />
        </>
      );

    case "independentHouses":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-ih-r`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f43f5e" />
              <stop offset="100%" stopColor="#9f1239" />
            </linearGradient>
            <linearGradient id={`${uid}-ih-w`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fff7ed" />
              <stop offset="100%" stopColor="#fed7aa" />
            </linearGradient>
          </defs>
          <rect x="14.8" y="4.8" width="2.8" height="5" rx="0.6" fill="#be123c" stroke={RIM_STROKE} strokeWidth="0.6" />
          <rect x="4.6" y="10.4" width="14.8" height="10.2" rx="1.6" fill={`url(#${uid}-ih-w)`} stroke={RIM_STROKE} strokeWidth="0.7" />
          <path d="M2.8 11L12 3.8L21.2 11H2.8Z" fill={`url(#${uid}-ih-r)`} stroke="#ffffff" strokeOpacity="0.4" strokeWidth="0.7" />
          <rect x="7" y="12.6" width="3.4" height="3.2" rx="0.7" fill="#38bdf8" stroke="#0369a1" strokeWidth="0.6" />
          <rect x="12.4" y="14.2" width="4.4" height="6.4" rx="0.9" fill="#9f1239" />
          <circle cx="15.8" cy="17.4" r="0.6" fill="#fde047" />
          <rect x="3.2" y="19.6" width="17.6" height="2" rx="1" fill="#16a34a" />
        </>
      );

    case "officeSpaces":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-os-a`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#1e3a8a" />
            </linearGradient>
            <linearGradient id={`${uid}-os-b`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#60a5fa" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </linearGradient>
          </defs>
          <path d="M12 2.4V5.2" stroke="#1e3a8a" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="3.2" y="9.2" width="7.2" height="11.4" rx="1.4" fill={`url(#${uid}-os-b)`} stroke={RIM_STROKE} strokeWidth="0.7" />
          <rect x="9" y="4.8" width="9.8" height="15.8" rx="1.6" fill={`url(#${uid}-os-a)`} stroke="#ffffff" strokeOpacity="0.4" strokeWidth="0.7" />
          <rect x="11.4" y="7.4" width="5" height="1.6" rx="0.5" fill="#bae6fd" />
          <rect x="11.4" y="10.4" width="5" height="1.6" rx="0.5" fill="#bae6fd" />
          <rect x="11.4" y="13.4" width="5" height="1.6" rx="0.5" fill="#7dd3fc" />
          <rect x="5" y="11.6" width="2.4" height="1.8" rx="0.5" fill="#e0f2fe" />
          <rect x="5" y="14.8" width="2.4" height="1.8" rx="0.5" fill="#e0f2fe" />
          <rect x="12.6" y="17.2" width="2.6" height="3.4" rx="0.6" fill="#fde047" />
          <rect x="2.6" y="20" width="18.8" height="1.4" rx="0.7" fill="#0f172a" />
        </>
      );

    case "retailShops":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-rs-b`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f5f3ff" />
              <stop offset="100%" stopColor="#ddd6fe" />
            </linearGradient>
            <linearGradient id={`${uid}-rs-g`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#a78bfa" />
              <stop offset="100%" stopColor="#6d28d9" />
            </linearGradient>
          </defs>
          <rect x="4.2" y="9" width="15.6" height="11.4" rx="1.6" fill={`url(#${uid}-rs-b)`} stroke={RIM_STROKE} strokeWidth="0.7" />
          <path d="M3 5.2H21L20 9.6C19.8 10.6 18.8 11.2 17.8 11.2C16.8 11.2 16 10.5 15.8 9.6C15.5 10.6 14.6 11.2 13.6 11.2C12.6 11.2 11.8 10.5 11.6 9.6C11.3 10.6 10.4 11.2 9.4 11.2C8.4 11.2 7.6 10.5 7.4 9.6C7.1 10.6 6.2 11.2 5.2 11.2C4.2 11.2 3.3 10.5 3.1 9.6L3 5.2Z" fill="#7c3aed" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="0.6" />
          <path d="M6.8 5.2H10.2L9.6 9.8H7.2L6.8 5.2Z" fill="#f9a8d4" />
          <path d="M13.6 5.2H17L16.4 9.8H14L13.6 5.2Z" fill="#f9a8d4" />
          <rect x="6.4" y="13.2" width="6.2" height="4.4" rx="0.8" fill={`url(#${uid}-rs-g)`} stroke="#4c1d95" strokeWidth="0.6" />
          <rect x="14.2" y="13.2" width="3.6" height="7.2" rx="0.7" fill="#4c1d95" />
          <rect x="3" y="20" width="18" height="1.5" rx="0.75" fill="#4c1d95" />
        </>
      );

    case "warehouses":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-wh-r`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#475569" />
              <stop offset="100%" stopColor="#1e293b" />
            </linearGradient>
            <linearGradient id={`${uid}-wh-c`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fb923c" />
              <stop offset="100%" stopColor="#c2410c" />
            </linearGradient>
          </defs>
          <path d="M2.8 9.2L12 4.2L21.2 9.2V19.6C21.2 20.4 20.5 21 19.7 21H4.3C3.5 21 2.8 20.4 2.8 19.6V9.2Z" fill={`url(#${uid}-wh-r)`} stroke="#ffffff" strokeOpacity="0.35" strokeWidth="0.7" />
          <path d="M1.8 9.8L12 3.4L22.2 9.8" stroke="#f97316" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <rect x="6.4" y="11.6" width="11.2" height="9.4" rx="1" fill="#e2e8f0" stroke={RIM_STROKE} strokeWidth="0.6" />
          <path d="M6.8 14H17.2M6.8 16.4H17.2M6.8 18.8H17.2" stroke="#64748b" strokeWidth="1" />
          <rect x="8.6" y="15.8" width="4.4" height="4.4" rx="0.7" fill={`url(#${uid}-wh-c)`} stroke="#7c2d12" strokeWidth="0.6" />
          <rect x="13.8" y="17" width="3" height="3.2" rx="0.6" fill="#fbbf24" stroke="#78350f" strokeWidth="0.5" />
        </>
      );

    case "settingsProfile":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-sp-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </linearGradient>
            <linearGradient id={`${uid}-sp-pen`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fde047" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>
          </defs>
          <rect x="2.8" y="3.4" width="17.2" height="17.2" rx="4.4" fill="#1e3a8a" />
          <rect x="2.8" y="2.6" width="17.2" height="17.2" rx="4.4" fill={`url(#${uid}-sp-bg)`} stroke="#ffffff" strokeOpacity="0.4" strokeWidth="0.7" />
          <circle cx="11.4" cy="8.4" r="2.7" fill="#ffffff" />
          <path d="M6.4 16.4C7.1 13.7 9 12.5 11.4 12.5C13.8 12.5 15.7 13.7 16.4 16.4" fill="#dbeafe" />
          <circle cx="18.2" cy="17.8" r="3.4" fill={`url(#${uid}-sp-pen)`} stroke="#78350f" strokeWidth="0.6" />
          <path d="M16.9 19.1L17.4 17.5L19 15.9L19.9 16.8L18.3 18.4L16.9 19.1Z" fill="#451a03" />
        </>
      );

    case "settingsNotifications":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-sn-bell`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fde047" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>
          </defs>
          <path d="M10.2 18.4C10.5 19.5 11.2 20.2 12 20.2C12.8 20.2 13.5 19.5 13.8 18.4" stroke="#92400e" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <path d="M12 3.2V4.6" stroke="#b45309" strokeWidth="2" strokeLinecap="round" />
          <path d="M6.5 10.6C6.5 7.4 8.9 5 12 5C15.1 5 17.5 7.4 17.5 10.6V14.2L19.4 16.6C19.7 17 19.4 17.6 18.9 17.6H5.1C4.6 17.6 4.3 17 4.6 16.6L6.5 14.2V10.6Z" fill={`url(#${uid}-sn-bell)`} stroke="#78350f" strokeWidth="0.7" />
          <circle cx="17.8" cy="6.2" r="3" fill="#e11d48" stroke="#ffffff" strokeWidth="0.9" />
        </>
      );

    case "settingsPrivacy":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-spr-b`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>
          </defs>
          <path d="M7.6 10.4V7.8C7.6 5.4 9.6 3.6 12 3.6C14.4 3.6 16.4 5.4 16.4 7.8V10.4" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          <rect x="4.8" y="10.4" width="14.4" height="10.8" rx="3" fill="#064e3b" />
          <rect x="4.8" y="9.6" width="14.4" height="10.6" rx="3" fill={`url(#${uid}-spr-b)`} stroke="#ffffff" strokeOpacity="0.4" strokeWidth="0.7" />
          <circle cx="12" cy="14" r="1.5" fill="#fde047" />
          <path d="M12 15.2V17.4" stroke="#fde047" strokeWidth="1.7" strokeLinecap="round" />
        </>
      );

    case "settingsMessages":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-smg-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#6d28d9" />
            </linearGradient>
          </defs>
          <rect x="2.8" y="5.6" width="18.4" height="13.6" rx="3.2" fill="#3b0764" />
          <rect x="2.8" y="4.8" width="18.4" height="13.4" rx="3.2" fill={`url(#${uid}-smg-bg)`} stroke="#ffffff" strokeOpacity="0.42" strokeWidth="0.7" />
          <path d="M4.6 7.4L12 12.6L19.4 7.4" stroke="#ffffff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="18.4" cy="6.2" r="2.6" fill="#34d399" stroke="#ffffff" strokeWidth="0.8" />
        </>
      );

    case "settingsPreferences":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-spf-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#14b8a6" />
              <stop offset="100%" stopColor="#0f766e" />
            </linearGradient>
            <linearGradient id={`${uid}-spf-play`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fb7185" />
              <stop offset="100%" stopColor="#c81e32" />
            </linearGradient>
          </defs>
          <rect x="2.6" y="4.2" width="18" height="16.2" rx="4" fill="#134e4a" />
          <rect x="2.6" y="3.4" width="18" height="16.2" rx="4" fill={`url(#${uid}-spf-bg)`} stroke="#ffffff" strokeOpacity="0.45" strokeWidth="0.7" />
          <rect x="5.6" y="7.6" width="12" height="2.2" rx="1.1" fill="#ffffff" fillOpacity="0.38" />
          <circle cx="9.2" cy="8.7" r="2" fill="#ffffff" stroke="#0f766e" strokeWidth="0.6" />
          <rect x="5.6" y="13" width="12" height="2.2" rx="1.1" fill="#ffffff" fillOpacity="0.38" />
          <circle cx="14.2" cy="14.1" r="2" fill="#fde047" stroke="#92400e" strokeWidth="0.6" />
          <circle cx="18.4" cy="6.2" r="3.2" fill={`url(#${uid}-spf-play)`} stroke="#ffffff" strokeWidth="0.8" />
          <path d="M17.5 4.9L19.8 6.2L17.5 7.5V4.9Z" fill="#ffffff" />
        </>
      );

    case "settingsVerification":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-sv-s`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0ea5e9" />
              <stop offset="100%" stopColor="#0369a1" />
            </linearGradient>
          </defs>
          <path d="M12 2.8L19.6 5.8V11.6C19.6 16.4 16.4 20.1 12 21.6C7.6 20.1 4.4 16.4 4.4 11.6V5.8L12 2.8Z" fill="#0c4a6e" transform="translate(0 0.7)" />
          <path d="M12 2.4L19.6 5.4V11.2C19.6 16 16.4 19.7 12 21.2C7.6 19.7 4.4 16 4.4 11.2V5.4L12 2.4Z" fill={`url(#${uid}-sv-s)`} stroke="#ffffff" strokeOpacity="0.45" strokeWidth="0.7" />
          <path d="M8.5 11.8L10.9 14.2L15.7 9.2" stroke="#fde047" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </>
      );

    case "settingsProjectConfig":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-spc-building`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#3730a3" />
            </linearGradient>
          </defs>
          <path d="M3.5 20.5V6L10.5 2.8L17.5 6V20.5Z" fill="#1e1b4b" transform="translate(0 0.7)" />
          <path d="M3.5 20.5V6L10.5 2.8L17.5 6V20.5Z" fill={`url(#${uid}-spc-building)`} stroke="#ffffff" strokeOpacity="0.55" strokeWidth="0.7" strokeLinejoin="round" />
          <path d="M7 8H8.5M12.5 8H14M7 11.5H8.5M12.5 11.5H14M7 15H8.5" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M9.2 20.5V17H11.8V20.5" fill="#c7d2fe" />
          <circle cx="17.4" cy="17.1" r="4.7" fill="#1e1b4b" />
          <circle cx="17.4" cy="16.7" r="4.5" fill="#e0e7ff" stroke="#ffffff" strokeWidth="0.7" />
          <path d="M17.4 13.8V19.6M14.5 16.7H20.3M15.35 14.65L19.45 18.75M19.45 14.65L15.35 18.75" stroke="#4338ca" strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="17.4" cy="16.7" r="1.5" fill="#4338ca" stroke="#e0e7ff" strokeWidth="0.7" />
        </>
      );

    case "settingsInsights":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-si-page`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#0369a1" />
            </linearGradient>
          </defs>
          <rect x="3.5" y="3.6" width="17" height="17.5" rx="2.5" fill="#075985" />
          <rect x="3.5" y="2.8" width="17" height="17.5" rx="2.5" fill={`url(#${uid}-si-page)`} stroke="#ffffff" strokeOpacity="0.55" strokeWidth="0.7" />
          <rect x="6" y="5.5" width="12" height="4.5" rx="1" fill="#e0f2fe" />
          <path d="M6.5 17V14.5M9.5 17V12.5M12.5 17V14M15.5 17V11.5" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M6 19H18" stroke="#bae6fd" strokeWidth="1" strokeLinecap="round" />
        </>
      );

    case "settingsOpportunities":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-sop-card`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>
            <linearGradient id={`${uid}-sop-play`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fb7185" />
              <stop offset="100%" stopColor="#c81e32" />
            </linearGradient>
          </defs>
          <rect x="2.8" y="3.8" width="16.2" height="16.6" rx="3.4" fill="#064e3b" />
          <rect x="2.8" y="3" width="16.2" height="16.6" rx="3.4" fill={`url(#${uid}-sop-card)`} stroke="#ffffff" strokeOpacity="0.45" strokeWidth="0.7" />
          <path d="M6 14.2L9.4 10.6L12 12.6L16 7.8" stroke="#fde047" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M13.3 7.8H16V10.5" stroke="#fde047" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="17" cy="16.6" r="4.6" fill="#881337" />
          <circle cx="17" cy="16.2" r="4.4" fill={`url(#${uid}-sop-play)`} stroke="#ffffff" strokeWidth="0.8" />
          <path d="M15.8 14.3L19.2 16.2L15.8 18.1V14.3Z" fill="#ffffff" />
        </>
      );

    case "settingsSaved":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-ssv-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fb7185" />
              <stop offset="100%" stopColor="#c81e32" />
            </linearGradient>
          </defs>
          <path d="M5.5 3.6H18.5C19.6 3.6 20.5 4.5 20.5 5.6V21.2L12 16.7L3.5 21.2V5.6C3.5 4.5 4.4 3.6 5.5 3.6Z" fill="#881337" transform="translate(0 0.7)" />
          <path d="M5.5 3H18.5C19.6 3 20.5 3.9 20.5 5V20.6L12 16.1L3.5 20.6V5C3.5 3.9 4.4 3 5.5 3Z" fill={`url(#${uid}-ssv-bg)`} stroke="#ffffff" strokeOpacity="0.5" strokeWidth="0.7" />
          <path d="M10.2 7.8L15 10.6L10.2 13.4V7.8Z" fill="#ffffff" />
        </>
      );

    case "settingsHistory":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-shs-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12.5" r="8.6" fill="#78350f" />
          <circle cx="12" cy="11.7" r="8.6" fill={`url(#${uid}-shs-bg)`} stroke="#ffffff" strokeOpacity="0.5" strokeWidth="0.7" />
          <path d="M12 7.4V12L15.2 13.8" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </>
      );

    case "settingsComments":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-scm-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#3730a3" />
            </linearGradient>
          </defs>
          <path d="M4.2 5.2H19.8C20.9 5.2 21.8 6.1 21.8 7.2V16.6C21.8 17.7 20.9 18.6 19.8 18.6H9.6L5.4 21.6V18.6H4.2C3.1 18.6 2.2 17.7 2.2 16.6V7.2C2.2 6.1 3.1 5.2 4.2 5.2Z" fill="#1e1b4b" transform="translate(0 0.7)" />
          <path d="M4.2 4.4H19.8C20.9 4.4 21.8 5.3 21.8 6.4V15.8C21.8 16.9 20.9 17.8 19.8 17.8H9.6L5.4 20.8V17.8H4.2C3.1 17.8 2.2 16.9 2.2 15.8V6.4C2.2 5.3 3.1 4.4 4.2 4.4Z" fill={`url(#${uid}-scm-bg)`} stroke="#ffffff" strokeOpacity="0.5" strokeWidth="0.7" />
          <path d="M7.2 9.4H16.8M7.2 13H13.4" stroke="#ffffff" strokeWidth="1.9" strokeLinecap="round" />
        </>
      );

    case "settingsPolls":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-spl-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#6d28d9" />
            </linearGradient>
            <linearGradient id={`${uid}-spl-badge`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
          </defs>
          <rect x="2.8" y="4.2" width="16.4" height="16.4" rx="3.8" fill="#4c1d95" transform="translate(0 0.7)" />
          <rect x="2.8" y="3.4" width="16.4" height="16.4" rx="3.8" fill={`url(#${uid}-spl-bg)`} stroke="#ffffff" strokeOpacity="0.55" strokeWidth="0.7" />
          <rect x="5.4" y="7" width="11.2" height="2.4" rx="1.2" fill="#ffffff" />
          <rect x="5.4" y="10.8" width="7.8" height="2.4" rx="1.2" fill="#e9d5ff" />
          <rect x="5.4" y="14.6" width="9.4" height="2.4" rx="1.2" fill="#ddd6fe" />
          <circle cx="17.4" cy="17" r="4.4" fill="#064e3b" />
          <circle cx="17.4" cy="16.4" r="4.4" fill={`url(#${uid}-spl-badge)`} stroke="#ffffff" strokeWidth="0.85" />
          <path d="M15.6 16.4L16.9 17.7L19.4 15.1" stroke="#ffffff" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </>
      );

    case "settingsAuthentication":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-sau-sh`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>
          </defs>
          <path d="M12 3.1L19.2 6.2V11.6C19.2 16.2 16.1 19.7 12 21.2C7.9 19.7 4.8 16.2 4.8 11.6V6.2L12 3.1Z" fill="#064e3b" transform="translate(0 0.6)" />
          <path d="M12 2.5L19.2 5.6V11C19.2 15.6 16.1 19.1 12 20.6C7.9 19.1 4.8 15.6 4.8 11V5.6L12 2.5Z" fill={`url(#${uid}-sau-sh)`} stroke="#ffffff" strokeOpacity="0.55" strokeWidth="0.7" strokeLinejoin="round" />
          <rect x="8.8" y="10.4" width="6.4" height="5.2" rx="1.3" fill="#ffffff" />
          <path d="M10.1 10.4V9C10.1 7.9 10.95 7.1 12 7.1C13.05 7.1 13.9 7.9 13.9 9V10.4" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          <rect x="11.35" y="12.1" width="1.3" height="2" rx="0.5" fill="#047857" />
        </>
      );

    case "projectVideos":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-pv-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ef4444" />
              <stop offset="100%" stopColor="#991b1b" />
            </linearGradient>
            <linearGradient id={`${uid}-pv-top`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect x="2.6" y="5.6" width="18.8" height="14.2" rx="3.4" fill="#7f1d1d" transform="translate(0 0.8)" />
          <rect x="2.6" y="4.8" width="18.8" height="14.2" rx="3.4" fill={`url(#${uid}-pv-bg)`} stroke="#ffffff" strokeOpacity="0.55" strokeWidth="0.7" />
          <rect x="3.3" y="5.3" width="17.4" height="5.5" rx="2.6" fill={`url(#${uid}-pv-top)`} />
          <path d="M10.1 9.1L15.6 11.9L10.1 14.7V9.1Z" fill="#ffffff" stroke="#ffffff" strokeWidth="0.6" strokeLinejoin="round" />
        </>
      );

    case "relatedVideos":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-rv-back`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <linearGradient id={`${uid}-rv-front`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f43f5e" />
              <stop offset="100%" stopColor="#be123c" />
            </linearGradient>
          </defs>
          <rect x="5" y="3.2" width="14" height="10" rx="2.4" fill={`url(#${uid}-rv-back)`} stroke="#ffffff" strokeOpacity="0.35" strokeWidth="0.6" />
          <rect x="2.8" y="7.4" width="18.4" height="12.6" rx="3" fill="#881337" transform="translate(0 0.7)" />
          <rect x="2.8" y="6.7" width="18.4" height="12.6" rx="3" fill={`url(#${uid}-rv-front)`} stroke="#ffffff" strokeOpacity="0.55" strokeWidth="0.7" />
          <path d="M10.2 10.4L15.2 13L10.2 15.6V10.4Z" fill="#ffffff" stroke="#ffffff" strokeWidth="0.6" strokeLinejoin="round" />
        </>
      );

    case "projectInfo":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-pi-back`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <linearGradient id={`${uid}-pi-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>
            <linearGradient id={`${uid}-pi-bar`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e11d48" />
              <stop offset="100%" stopColor="#9f1239" />
            </linearGradient>
          </defs>
          <rect x="6" y="4.8" width="14.2" height="16.4" rx="2.6" fill={`url(#${uid}-pi-back)`} fillOpacity="0.9" />
          <rect x="3.8" y="3.1" width="14.8" height="17.2" rx="2.8" fill={`url(#${uid}-pi-bg)`} stroke="#94a3b8" strokeOpacity="0.65" strokeWidth="0.7" />
          <rect x="5.8" y="5.4" width="10.8" height="3.2" rx="1.1" fill={`url(#${uid}-pi-bar)`} />
          <path d="M6.2 11.4H16M6.2 14.3H16M6.2 17.2H12.4" stroke="#1e293b" strokeWidth="1.65" strokeLinecap="round" />
        </>
      );

    case "tabOverview":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-to-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1e3a8a" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <linearGradient id={`${uid}-to-ac`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fb7185" />
              <stop offset="100%" stopColor="#c81e32" />
            </linearGradient>
          </defs>
          <rect x="3.2" y="4.2" width="17.6" height="16.4" rx="3.2" fill="#020617" fillOpacity="0.35" />
          <rect x="3.2" y="3.4" width="17.6" height="16.4" rx="3.2" fill={`url(#${uid}-to-bg)`} stroke="#ffffff" strokeOpacity="0.45" strokeWidth="0.7" />
          <rect x="5.6" y="6" width="6.2" height="5.2" rx="1.2" fill={`url(#${uid}-to-ac)`} />
          <path d="M13.6 7.2H18.2M13.6 10H18.2" stroke="#93c5fd" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M5.8 14H18.2M5.8 16.8H14.6" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="1.6" strokeLinecap="round" />
        </>
      );

    case "tabFloorPlans":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-tfp-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0284c7" />
              <stop offset="100%" stopColor="#0369a1" />
            </linearGradient>
          </defs>
          <rect x="3" y="4" width="18" height="16.8" rx="2.8" fill="#0c4a6e" />
          <rect x="3" y="3.2" width="18" height="16.8" rx="2.8" fill={`url(#${uid}-tfp-bg)`} stroke="#ffffff" strokeOpacity="0.5" strokeWidth="0.7" />
          <rect x="5.6" y="5.8" width="12.8" height="11.6" rx="1" fill="none" stroke="#ffffff" strokeWidth="1.5" />
          <path d="M5.6 11.4H12.4V17.4M12.4 5.8V9.2" stroke="#bae6fd" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M14.4 11.4H18.4" stroke="#fde047" strokeWidth="1.5" strokeLinecap="round" />
        </>
      );

    case "tabGallery":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-tg-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#5b21b6" />
            </linearGradient>
          </defs>
          <rect x="4.6" y="3.2" width="16.4" height="13.4" rx="2.6" fill="#4c1d95" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="0.6" />
          <rect x="3" y="6.6" width="16.4" height="13.8" rx="2.8" fill={`url(#${uid}-tg-bg)`} stroke="#ffffff" strokeOpacity="0.5" strokeWidth="0.7" />
          <circle cx="7.4" cy="10.8" r="1.6" fill="#fde047" />
          <path d="M5.2 18L9.6 13.6L12.4 16L14.8 14.2L17.4 18H5.2Z" fill="#a7f3d0" />
        </>
      );

    case "tabPricing":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-tpr-c`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>
            <linearGradient id={`${uid}-tpr-g`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fde047" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>
          </defs>
          <ellipse cx="14.5" cy="16.8" rx="6" ry="3.2" fill={`url(#${uid}-tpr-g)`} stroke="#78350f" strokeWidth="0.6" />
          <circle cx="10.5" cy="11.4" r="7.4" fill="#064e3b" transform="translate(0 0.6)" />
          <circle cx="10.5" cy="10.8" r="7.4" fill={`url(#${uid}-tpr-c)`} stroke="#ffffff" strokeOpacity="0.5" strokeWidth="0.7" />
          <text x="10.5" y="13.5" textAnchor="middle" fontSize="8.4" fontWeight="700" fill="#ffffff">₹</text>
        </>
      );

    case "tabPlotGrid":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-tpg-l`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#22c55e" />
              <stop offset="100%" stopColor="#15803d" />
            </linearGradient>
          </defs>
          <path d="M4.2 6.8L19.8 4.4V17.4L4.2 19.8V6.8Z" fill="#14532d" transform="translate(0 0.7)" />
          <path d="M4.2 6.2L19.8 3.8V16.8L4.2 19.2V6.2Z" fill={`url(#${uid}-tpg-l)`} stroke="#ffffff" strokeOpacity="0.5" strokeWidth="0.7" strokeLinejoin="round" />
          <path d="M12 5V18M4.2 12.7L19.8 10.3" stroke="#dcfce7" strokeWidth="1.3" />
          <circle cx="4.2" cy="6.2" r="1.5" fill="#fde047" />
          <circle cx="19.8" cy="3.8" r="1.5" fill="#fde047" />
          <circle cx="19.8" cy="16.8" r="1.5" fill="#fde047" />
          <circle cx="4.2" cy="19.2" r="1.5" fill="#fde047" />
        </>
      );

    case "tabAmenities":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-tam-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#14b8a6" />
              <stop offset="100%" stopColor="#0f766e" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12.7" r="9.2" fill="#134e4a" />
          <circle cx="12" cy="12" r="9.2" fill={`url(#${uid}-tam-bg)`} stroke="#ffffff" strokeOpacity="0.5" strokeWidth="0.7" />
          <path d="M12 5.4L13.6 9.4L17.6 11L13.6 12.6L12 16.6L10.4 12.6L6.4 11L10.4 9.4L12 5.4Z" fill="#fde047" />
          <path d="M6.4 16.2C8.2 15.1 10 17.1 12 16C14 14.9 15.8 16.9 17.6 15.8" stroke="#ccfbf1" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </>
      );

    case "tabApprovals":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-tap-sh`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#059669" />
              <stop offset="100%" stopColor="#065f46" />
            </linearGradient>
          </defs>
          <path d="M12 3.2L19.4 6V11.8C19.4 16.3 16.2 19.7 12 21.2C7.8 19.7 4.6 16.3 4.6 11.8V6L12 3.2Z" fill="#064e3b" transform="translate(0 0.6)" />
          <path d="M12 2.6L19.4 5.4V11.2C19.4 15.7 16.2 19.1 12 20.6C7.8 19.1 4.6 15.7 4.6 11.2V5.4L12 2.6Z" fill={`url(#${uid}-tap-sh)`} stroke="#ffffff" strokeOpacity="0.55" strokeWidth="0.7" />
          <path d="M8.6 11.6L11 14L15.8 9.1" stroke="#fde047" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </>
      );

    case "tabDocuments":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-tdc-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#c2410c" />
            </linearGradient>
          </defs>
          <rect x="6.2" y="3" width="13.4" height="16.2" rx="2.4" fill="#7c2d12" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="0.6" />
          <rect x="4.4" y="4.8" width="13.4" height="16.4" rx="2.6" fill={`url(#${uid}-tdc-bg)`} stroke="#ffffff" strokeOpacity="0.55" strokeWidth="0.7" />
          <path d="M7.2 9.4H14.8M7.2 12.8H14.8M7.2 16.2H12.2" stroke="#ffffff" strokeWidth="1.7" strokeLinecap="round" />
        </>
      );

    case "tabBuilder":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-tbd-hat`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#facc15" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>
          </defs>
          <rect x="3.5" y="13.4" width="17" height="7" rx="2" fill="#1e293b" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="0.7" />
          <path d="M5.4 13.4C5.4 8.6 8.3 5.4 12 5.4C15.7 5.4 18.6 8.6 18.6 13.4H5.4Z" fill={`url(#${uid}-tbd-hat)`} stroke="#78350f" strokeWidth="0.7" />
          <rect x="10.8" y="3.8" width="2.4" height="5.4" rx="1" fill="#fef08a" />
          <rect x="4" y="12.6" width="16" height="2" rx="1" fill="#b45309" />
          <path d="M8 16.9H16" stroke="#93c5fd" strokeWidth="1.6" strokeLinecap="round" />
        </>
      );

    case "tabConnectivity":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-tcn-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#1e293b" />
            </linearGradient>
          </defs>
          <rect x="2.8" y="3.4" width="18.4" height="17.2" rx="4" fill={`url(#${uid}-tcn-bg)`} stroke="#ffffff" strokeOpacity="0.45" strokeWidth="0.7" />
          <path d="M6.6 15.8C8.6 11 15.4 13 17.4 8.2" stroke="#38bdf8" strokeWidth="2.1" strokeLinecap="round" fill="none" />
          <circle cx="6.6" cy="15.8" r="2.2" fill="#34d399" stroke="#ffffff" strokeWidth="0.6" />
          <circle cx="17.4" cy="8.2" r="2.2" fill="#fb7185" stroke="#ffffff" strokeWidth="0.6" />
        </>
      );

    case "tabEvents":
      return (
        <>
          <defs>
            <linearGradient id={`${uid}-tev-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ec4899" />
              <stop offset="100%" stopColor="#9d174d" />
            </linearGradient>
          </defs>
          <rect x="2.8" y="6.8" width="18.4" height="13.4" rx="3" fill="#500724" transform="translate(0 0.7)" />
          <rect x="2.8" y="6.2" width="18.4" height="13.4" rx="3" fill={`url(#${uid}-tev-bg)`} stroke="#ffffff" strokeOpacity="0.5" strokeWidth="0.7" />
          <path d="M8.4 6.2L9.8 3.8H14.2L15.6 6.2Z" fill="#f472b6" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="0.6" />
          <circle cx="12" cy="12.9" r="3.8" fill="#fdf2f8" stroke="#831843" strokeWidth="0.9" />
          <circle cx="12" cy="12.9" r="1.8" fill="#9d174d" />
          <circle cx="17.5" cy="9.1" r="1" fill="#fde047" />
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
      className={`shrink-0 drop-shadow-[0_2px_5px_rgba(15,23,42,0.4)] ${className}`}
      initial={reduceMotion ? false : { scale: active ? 0.92 : 1 }}
      animate={{ scale: active ? 1.06 : 1 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
    >
      <Tab3DIconBody name={name} uid={uid} active={active} />
    </m.svg>
  );
}
