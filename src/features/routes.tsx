import { useLocation, useNavigate } from "react-router-dom";
import { Icon } from "../components/common";

export const page = { path: "/routes", label: "Routes" } as const;

const FEATURE_ROUTES = [
  { folder: "01-feed", label: "Feed", path: "/feed" },
  { folder: "02-across-the-india", label: "Across the India", path: "/across-the-india" },
  { folder: "03-discover", label: "Discover", path: "/discover" },
  { folder: "04-opportunities", label: "Opportunities", path: "/opportunities" },
  { folder: "05-search", label: "Explore", path: "/search" },
  { folder: "06-insights", label: "Insights", path: "/insights" },
  { folder: "07-notifications", label: "Notifications", path: "/notifications" },
  { folder: "08-upload-video", label: "Upload Video", path: "/lists" },
  { folder: "09-profile", label: "Profile", path: "/profile" },
  { folder: "10-primary-market", label: "Primary Market", path: "/primary-results" },
  { folder: "11-secondary-market", label: "Secondary Market", path: "/secondary-results" },
  { folder: "12-project-detail", label: "Project Detail", path: "/project" },
  { folder: "13-property-detail", label: "Property Detail", path: "/property" },
  { folder: "14-opportunity-detail", label: "Opportunity Detail", path: "/opportunity" },
  { folder: "15-expert-profile", label: "Expert Profile", path: "/expert" },
  {
    folder: "16-third-party-profile",
    label: "3rd Party Profile",
    path: "/third-party-profile",
  },
  {
    folder: "17-connections",
    label: "My Network",
    path: "/connections",
  },
  {
    folder: "18-settings",
    label: "Settings",
    path: "/settings",
  },
  { folder: "routes.tsx", label: "Routes", path: "/routes" },
] as const;

export default function RoutesPage({ onBack }: { onBack: () => void }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [, theme = "light", viewMode = "desktop"] = pathname.split("/");
  const basePrefix = `/${theme === "dark" ? "dark" : "light"}/${
    viewMode === "mobile" ? "mobile" : "desktop"
  }`;

  return (
    <section className="rv-page space-y-5">
      <header className="flex items-center gap-3 pb-1">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
          className="w-9 h-9 rounded-full rv-glass-pill grid place-items-center text-[var(--text-primary)] hover:border-[var(--accent-border)] hover:text-[var(--accent)] transition rv-pressable cursor-pointer shrink-0"
        >
          <Icon name="back" size={14} />
        </button>
        <div>
          <h1 className="ios-large-title text-[26px] md:text-[32px] leading-tight">Routes</h1>
          <p className="text-[12.5px] text-[var(--text-secondary)]">
            {FEATURE_ROUTES.length} routes under src/features/
          </p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
        {FEATURE_ROUTES.map((item) => {
          const fullPath = `${basePrefix}${item.path}`;
          return (
            <button
              key={item.path}
              type="button"
              onClick={() => navigate(fullPath)}
              className="group text-left bg-white dark:bg-[var(--bg-elevated)] rounded-[4px] border border-[var(--border-subtle)] hover:border-[var(--accent-border)] p-3.5 transition cursor-pointer rv-pressable flex items-center justify-between gap-3 shadow-[var(--shadow-xs)]"
            >
              <div className="min-w-0">
                <strong className="block text-[14px] font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] truncate">
                  {item.label}
                </strong>
                <code className="block text-[11.5px] font-medium text-[var(--accent)] truncate mt-0.5">
                  {fullPath}
                </code>
                <span className="block text-[11px] text-[var(--text-tertiary)] truncate mt-0.5">
                  src/features/{item.folder}
                </span>
              </div>
              <Icon
                name="arrow"
                size={14}
                className="text-[var(--text-tertiary)] group-hover:text-[var(--accent)] shrink-0"
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}
