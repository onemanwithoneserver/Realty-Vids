import { useLocation, useNavigate } from "react-router-dom";
import { Icon } from "../components/common";

export const page = { path: "/routes", label: "Routes" } as const;

interface FeatureRoute {
  folder: string;
  label: string;
  path: string;
}

interface FeatureRouteGroup {
  title: string;
  items: readonly FeatureRoute[];
}

const FEATURE_ROUTE_GROUPS: readonly FeatureRouteGroup[] = [
  {
    title: "Main Sections",
    items: [
      { folder: "01-feed", label: "Feed", path: "/feed" },
      { folder: "02-across-the-india", label: "Across the India", path: "/across-the-india" },
      { folder: "03-discover", label: "Discover", path: "/discover" },
      { folder: "04-opportunities", label: "Opportunities", path: "/opportunities" },
      { folder: "05-search", label: "Search", path: "/search" },
      { folder: "06-insights", label: "Insights", path: "/insights" },
      { folder: "06-insights/detail", label: "Insights · Read", path: "/insights/read" },
    ],
  },
  {
    title: "Project Detail · Residential & Land",
    items: [
      { folder: "12-project-detail", label: "Project Detail", path: "/project" },
      { folder: "12-project-detail", label: "Project · Flats", path: "/project/flats" },
      { folder: "12-project-detail", label: "Project · Plots", path: "/project/plots" },
      { folder: "12-project-detail", label: "Project · Farm Lands", path: "/project/farm-lands" },
      { folder: "12-project-detail", label: "Project · Villas", path: "/project/villas" },
      {
        folder: "12-project-detail",
        label: "Project · Independent House",
        path: "/project/independent-houses",
      },
    ],
  },
  {
    title: "Project Detail · Commercial & Industrial",
    items: [
      { folder: "12-project-detail", label: "Project · Commercial", path: "/project/commercial" },
      { folder: "12-project-detail", label: "Project · Office Space", path: "/project/office-spaces" },
      { folder: "12-project-detail", label: "Project · Retail Shop", path: "/project/retail-shops" },
      { folder: "12-project-detail", label: "Project · Warehouse", path: "/project/warehouses" },
    ],
  },
  {
    title: "Marketplace & Media",
    items: [
      { folder: "11-secondary-market", label: "Secondary Market", path: "/secondary-results" },
      { folder: "19-related-videos", label: "Related Videos", path: "/related-videos" },
      { folder: "08-upload-video", label: "Upload Video", path: "/lists" },
    ],
  },
  {
    title: "Account & Network",
    items: [
      { folder: "07-notifications", label: "Notifications", path: "/notifications" },
      { folder: "09-profile", label: "Profile", path: "/profile" },
      { folder: "16-third-party-profile", label: "3rd Party Profile", path: "/third-party-profile" },
      { folder: "17-connections", label: "My Network", path: "/connections" },
      { folder: "18-settings", label: "Settings", path: "/settings" },
      { folder: "20-login", label: "Login", path: "/login" },
      { folder: "21-create-account", label: "Create Account", path: "/create-account" },
      { folder: "routes.tsx", label: "Routes", path: "/routes" },
    ],
  },
];

const TOTAL_ROUTES = FEATURE_ROUTE_GROUPS.reduce((sum, group) => sum + group.items.length, 0);

export default function RoutesPage({ onBack }: { onBack: () => void }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [, theme = "light", viewMode = "desktop"] = pathname.split("/");
  const basePrefix = `/${theme === "dark" ? "dark" : "light"}/${
    viewMode === "mobile" ? "mobile" : "desktop"
  }`;

  return (
    <section className="rv-page space-y-4">
      <header className="flex items-center gap-3">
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
            {TOTAL_ROUTES} routes under src/features/
          </p>
        </div>
      </header>

      <div className="space-y-4">
        {FEATURE_ROUTE_GROUPS.map((group) => (
          <div key={group.title} className="space-y-2">
            <span className="block px-0.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--text-tertiary)]">
              {group.title}
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2.5">
              {group.items.map((item) => {
                const fullPath = `${basePrefix}${item.path}`;
                return (
                  <button
                    key={item.path}
                    type="button"
                    onClick={() => navigate(fullPath)}
                    className="group text-left bg-white dark:bg-[var(--bg-elevated)] rounded-[4px] border border-[var(--border-subtle)] hover:border-[var(--accent-border)] px-3.5 py-3 transition cursor-pointer rv-pressable flex items-center justify-between gap-3 shadow-[var(--shadow-xs)]"
                  >
                    <div className="min-w-0">
                      <strong className="block text-[13.5px] font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] truncate">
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
          </div>
        ))}
      </div>
    </section>
  );
}
