import type { ProfileTabId } from "../data";

export interface ProfileTabIconProps {
  id: ProfileTabId;
  outlineIcon: "shortVideo" | "longVideo" | "user";
  active: boolean;
  size?: number;
}

export function Profile3DIconBody({ id }: { id: ProfileTabId }) {
  switch (id) {
    case "reels":
      return (
        <>
          <rect x="6.5" y="3.6" width="12" height="17.8" rx="3" fill="#4c0519" />
          <rect
            x="5.5"
            y="2.6"
            width="12"
            height="17.8"
            rx="3"
            fill="#c81e32"
            stroke="#ffffff"
            strokeOpacity="0.5"
            strokeWidth="0.8"
          />
          <rect x="9.4" y="4.5" width="4.2" height="1.1" rx="0.55" fill="#fda4af" />
          <path d="M9.8 8.6L14.8 11.5L9.8 14.4V8.6Z" fill="#ffffff" />
        </>
      );

    case "long":
      return (
        <>
          <rect x="3.5" y="5.6" width="17.5" height="13.8" rx="3.4" fill="#020617" fillOpacity="0.45" />
          <rect
            x="2.8"
            y="4.6"
            width="17.5"
            height="13.8"
            rx="3.4"
            fill="#1e293b"
            stroke="#ffffff"
            strokeOpacity="0.45"
            strokeWidth="0.8"
          />
          <rect x="6.8" y="7.5" width="9.5" height="8" rx="2.2" fill="#c81e32" />
          <path d="M10.2 9.4L13.9 11.5L10.2 13.6V9.4Z" fill="#ffffff" />
        </>
      );

    case "about":
      return (
        <>
          <rect x="4.5" y="4" width="15.8" height="17" rx="3.4" fill="#020617" fillOpacity="0.4" />
          <rect
            x="3.7"
            y="3"
            width="15.8"
            height="17"
            rx="3.4"
            fill="#1e293b"
            stroke="#ffffff"
            strokeOpacity="0.45"
            strokeWidth="0.8"
          />
          <circle
            cx="11.6"
            cy="8.9"
            r="2.7"
            fill="#c81e32"
            stroke="#ffffff"
            strokeOpacity="0.7"
            strokeWidth="0.7"
          />
          <path
            d="M6.9 16.8C6.9 14.3 9 12.8 11.6 12.8C14.2 12.8 16.3 14.3 16.3 16.8"
            fill="#38bdf8"
          />
        </>
      );
  }
}
