import { m } from "framer-motion";
import { useUploadStore } from "../../lib/upload-store";
import { useViewport } from "../../lib/viewport";
import { Brand, Icon, PerimeterRedProgress } from "../common";
import { NavIcon, PRIMARY_NAV, USER_PROFILE, type NavigationProps } from "./data";

const FOOTER_SLIDER_TRANSITION = {
  type: "spring",
  stiffness: 155,
  damping: 24,
  mass: 1.1,
} as const;

export function MobileTopBar({
  active,
  headerVisible,
  currentView,
  onSelectSection,
  onOpenLocation,
  onOpenLists,
}: NavigationProps) {
  const { locationLabel } = useViewport();
  const { activeJob } = useUploadStore();
  const showLocation = active === "feed" && !currentView;
  const isExploreActive = !currentView && active === "search";

  return (
    <header
      className={`sticky z-40 h-[var(--mobile-topbar-h)] px-3.5 rv-liquid-bar flex items-center justify-between gap-2 ${
        headerVisible ? "top-[var(--preview-bar-h)]" : "top-0"
      }`}
    >
      <Brand className="[&_.rv-brand-logo]:h-7 shrink-0" />

      <div className="flex items-center gap-1.5 shrink-0">
        {showLocation && (
          <button
            type="button"
            onClick={onOpenLocation}
            className="inline-flex items-center gap-1 h-9 px-2.5 rounded-full rv-glass-pill text-[11.5px] font-bold text-[var(--text-primary)] max-w-[116px] rv-pressable group"
            aria-label={`Current location: ${locationLabel}. Click to change location.`}
          >
            <Icon
              name="pin"
              size={15}
              className="text-[var(--accent)] shrink-0 group-hover:scale-110 transition-transform"
            />
            <span className="truncate">{locationLabel}</span>
            <Icon
              name="expand"
              size={13}
              className="text-[var(--accent)] shrink-0 group-hover:translate-y-0.5 transition-transform"
            />
          </button>
        )}

        <button
          type="button"
          onClick={() => onSelectSection("search")}
          aria-label="Explore"
          title="Explore"
          aria-current={isExploreActive ? "page" : undefined}
          className={`w-9 h-9 rounded-full grid place-items-center transition rv-pressable shrink-0 ${
            isExploreActive
              ? "rv-accent-fill text-white border-0 shadow-[var(--accent-glow)]"
              : "rv-glass-pill border-[var(--border-strong)] text-[var(--text-primary)]"
          }`}
        >
          <NavIcon name="search" active={isExploreActive} size={17} />
        </button>

        <button
          type="button"
          onClick={onOpenLists}
          aria-label="Upload Video"
          title="Upload Video"
          className={`group/nav relative h-9 px-2.5 rounded-full inline-flex items-center gap-1.5 text-[11.5px] font-bold transition rv-pressable ${
            currentView === "lists"
              ? "rv-accent-fill text-white border-0 shadow-[var(--accent-glow)]"
              : "rv-glass-pill border-[var(--accent-border)] text-[var(--text-primary)]"
          }`}
        >
          {activeJob && (
            <PerimeterRedProgress
              progress={activeJob.progress}
              active
              rounded="full"
              strokeWidth={2}
            />
          )}
          <NavIcon name="lists" active size={17} />
          <span className="tabular">{activeJob ? `${activeJob.progress}%` : "Upload"}</span>
        </button>
      </div>
    </header>
  );
}

export function MobileTabBar({
  active,
  currentView,
  onSelectSection,
  onNotify,
  onOpenProfile,
}: NavigationProps) {
  const { isPreviewFrame } = useViewport();
  const [feedItem, ...clusterItems] = PRIMARY_NAV;
  const bottomClusterItems = clusterItems.filter((item) => item.id !== "search");
  const isFeedActive = !currentView && active === feedItem.id;
  const isNotificationsActive = currentView === "notifications";
  const isProfileActive = currentView === "profile";

  return (
    <nav
      aria-label="Primary"
      className={`${
        isPreviewFrame ? "sticky bottom-3 w-full" : "fixed bottom-3 inset-x-0"
      } z-50 px-1.5 pb-[env(safe-area-inset-bottom)] flex items-center gap-1 pointer-events-none`}
    >
      <m.button
        type="button"
        whileTap={{ scale: 0.92 }}
        onClick={() => onSelectSection(feedItem.id)}
        aria-label={feedItem.label}
        title={feedItem.label}
        aria-current={isFeedActive ? "page" : undefined}
        className={`group/nav pointer-events-auto w-[44px] h-[46px] rounded-full shrink-0 grid place-items-center transition-all duration-500 ${
          isFeedActive
            ? "rv-accent-fill border border-white/35 scale-[1.03]"
            : "rv-liquid-dock text-[var(--text-primary)] hover:scale-[1.03]"
        }`}
      >
        <NavIcon name={feedItem.icon} active={isFeedActive} size={22} />
      </m.button>

      <div className="pointer-events-auto flex-1 h-[48px] p-[3px] rounded-full rv-liquid-dock grid grid-flow-col auto-cols-fr items-center gap-0">
        {bottomClusterItems.map((item) => {
          const isActive = !currentView && active === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSection(item.id)}
              aria-label={item.label}
              title={item.label}
              aria-current={isActive ? "page" : undefined}
              className={`group/nav relative isolate h-full rounded-full flex flex-col items-center justify-center gap-0.5 border-0 bg-transparent transition rv-pressable ${
                isActive
                  ? "text-white font-bold"
                  : "text-[var(--text-secondary)] font-medium hover:text-[var(--text-primary)]"
              }`}
            >
              {isActive && (
                <m.span
                  layoutId="ios-floating-tab-pill"
                  transition={FOOTER_SLIDER_TRANSITION}
                  className="absolute inset-0 z-0 pointer-events-none rounded-full rv-accent-fill"
                />
              )}
              <span className="relative z-10 inline-flex items-center justify-center">
                <NavIcon name={item.icon} active={isActive} size={18} />
              </span>
              <span className="relative z-10 text-[8.5px] leading-none tracking-[-0.02em] truncate max-w-full px-0.5">
                {item.shortLabel}
              </span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={onNotify}
          aria-label="Alerts"
          title="Alerts"
          aria-current={isNotificationsActive ? "page" : undefined}
          className={`group/nav relative isolate h-full rounded-full flex flex-col items-center justify-center gap-0.5 border-0 bg-transparent transition rv-pressable ${
            isNotificationsActive
              ? "text-white font-bold"
              : "text-[var(--text-secondary)] font-medium hover:text-[var(--text-primary)]"
          }`}
        >
          {isNotificationsActive && (
            <m.span
              layoutId="ios-floating-tab-pill"
              transition={FOOTER_SLIDER_TRANSITION}
              className="absolute inset-0 z-0 pointer-events-none rounded-full rv-accent-fill"
            />
          )}
          <span className="relative z-10 inline-flex items-center justify-center">
            <NavIcon name="notifications" active={isNotificationsActive} size={18} />
            {!isNotificationsActive && (
              <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
            )}
          </span>
          <span className="relative z-10 text-[8.5px] leading-none tracking-[-0.02em] truncate max-w-full px-0.5">
            Alerts
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenProfile}
          aria-label={`Profile (${USER_PROFILE.name})`}
          title={USER_PROFILE.name}
          aria-current={isProfileActive ? "page" : undefined}
          className={`group/nav relative isolate h-full rounded-full flex flex-col items-center justify-center gap-0.5 border-0 bg-transparent transition rv-pressable ${
            isProfileActive
              ? "text-white font-bold"
              : "text-[var(--text-secondary)] font-medium hover:text-[var(--text-primary)]"
          }`}
        >
          {isProfileActive && (
            <m.span
              layoutId="ios-floating-tab-pill"
              transition={FOOTER_SLIDER_TRANSITION}
              className="absolute inset-0 z-0 pointer-events-none rounded-full rv-accent-fill"
            />
          )}
          <span className="relative z-10 inline-flex items-center justify-center">
            <NavIcon name="user" active={isProfileActive} size={18} />
          </span>
          <span className="relative z-10 text-[8.5px] leading-none tracking-[-0.02em] truncate max-w-full px-0.5">
            Profile
          </span>
        </button>
      </div>
    </nav>
  );
}
