import { m } from "framer-motion";
import { useViewport } from "../../lib/viewport";
import { Brand, Icon, RV_SPRING } from "../common";
import { NavIcon, PRIMARY_NAV, USER_PROFILE, type NavigationProps } from "./data";

export function MobileTopBar({
  headerVisible,
  currentView,
  onOpenLocation,
  onOpenLists,
}: NavigationProps) {
  const { locationLabel } = useViewport();

  return (
    <header
      className={`sticky z-40 h-[var(--mobile-topbar-h)] px-4 ios-glass border-b border-[var(--border-subtle)] flex items-center justify-between gap-2 ${
        headerVisible ? "top-[var(--preview-bar-h)]" : "top-0"
      }`}
    >
      <Brand className="[&_.rv-brand-logo]:h-8" />

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onOpenLists}
          aria-label="Upload Video"
          title="Upload Video"
          className={`group/nav w-9 h-9 rounded-full grid place-items-center transition rv-pressable ${
            currentView === "lists"
              ? "rv-accent-fill text-white border-0"
              : "rv-glass-pill text-[var(--text-primary)]"
          }`}
        >
          <NavIcon name="lists" active={currentView === "lists"} size={19} />
        </button>

        <button
          type="button"
          onClick={onOpenLocation}
          className="inline-flex items-center gap-1.5 h-9 px-3 rounded-full rv-glass-pill text-[12px] font-extrabold text-[var(--text-primary)] max-w-[140px] rv-pressable group"
          aria-label={`Current location: ${locationLabel}. Click to change location.`}
        >
          <Icon
            name="pin"
            size={16}
            className="text-[var(--accent)] shrink-0 group-hover:scale-110 transition-transform"
          />
          <span className="truncate">{locationLabel}</span>
          <Icon
            name="expand"
            size={14}
            className="text-[var(--accent)] shrink-0 group-hover:translate-y-0.5 transition-transform"
          />
        </button>
      </div>
    </header>
  );
}

export function MobileTabBar({
  active,
  currentView,
  onSelectSection,
  onOpenProfile,
  onNotify,
}: NavigationProps) {
  const { isPreviewFrame } = useViewport();
  const [feedItem, ...clusterItems] = PRIMARY_NAV;
  const isFeedActive = !currentView && active === feedItem.id;
  const isNotificationsActive = currentView === "notifications";
  const isProfileActive = currentView === "profile";

  return (
    <nav
      aria-label="Primary"
      className={`${
        isPreviewFrame ? "sticky bottom-3 w-full" : "fixed bottom-3 inset-x-0"
      } z-50 px-3 pb-[env(safe-area-inset-bottom)] flex items-center gap-2 pointer-events-none`}
    >
      <m.button
        type="button"
        whileTap={{ scale: 0.92 }}
        onClick={() => onSelectSection(feedItem.id)}
        aria-label={feedItem.label}
        title={feedItem.label}
        aria-current={isFeedActive ? "page" : undefined}
        className={`group/nav pointer-events-auto w-[48px] h-[48px] rounded-full shrink-0 grid place-items-center transition-all duration-200 ${
          isFeedActive
            ? "rv-accent-fill border border-white/35 scale-[1.03]"
            : "ios-glass-heavy border border-[var(--border-strong)] text-[var(--text-primary)] hover:scale-[1.03]"
        }`}
      >
        <NavIcon name={feedItem.icon} active={isFeedActive} size={23} />
      </m.button>

      <div className="pointer-events-auto flex-1 h-[48px] p-1 rounded-full ios-glass-heavy border border-[var(--border-strong)] grid grid-cols-5 items-center gap-0.5">
        {clusterItems.map((item) => {
          const isActive = !currentView && active === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSection(item.id)}
              aria-current={isActive ? "page" : undefined}
              className={`group/nav relative isolate h-full rounded-full flex flex-col items-center justify-center gap-0.5 border-0 bg-transparent transition rv-pressable ${
                isActive
                  ? "text-white font-bold"
                  : "text-[var(--text-secondary)] font-semibold hover:text-[var(--text-primary)]"
              }`}
            >
              {isActive && (
                <m.span
                  layoutId="ios-floating-tab-pill"
                  transition={RV_SPRING}
                  className="absolute inset-0 z-0 pointer-events-none rounded-full rv-accent-fill"
                />
              )}
              <span className="relative z-10 inline-flex items-center justify-center">
                <NavIcon name={item.icon} active={isActive} size={20} />
              </span>
              <span className="relative z-10 text-[9px] leading-none tracking-[-0.01em] truncate max-w-full px-0.5">
                {item.label}
              </span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={onNotify}
          aria-label="Notifications"
          aria-current={isNotificationsActive ? "page" : undefined}
          className={`group/nav relative isolate h-full rounded-full flex flex-col items-center justify-center gap-0.5 border-0 bg-transparent transition rv-pressable ${
            isNotificationsActive
              ? "text-white font-bold"
              : "text-[var(--text-secondary)] font-semibold hover:text-[var(--text-primary)]"
          }`}
        >
          {isNotificationsActive && (
            <m.span
              layoutId="ios-floating-tab-pill"
              transition={RV_SPRING}
              className="absolute inset-0 z-0 pointer-events-none rounded-full rv-accent-fill"
            />
          )}
          <span className="relative z-10 inline-flex items-center justify-center">
            <NavIcon name="notifications" active={isNotificationsActive} size={20} />
            {!isNotificationsActive && (
              <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
            )}
          </span>
          <span className="relative z-10 text-[9px] leading-none tracking-[-0.01em] truncate max-w-full px-0.5">
            Alerts
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenProfile}
          aria-label="Profile"
          aria-current={isProfileActive ? "page" : undefined}
          className={`relative isolate h-full rounded-full flex flex-col items-center justify-center gap-0.5 border-0 bg-transparent transition rv-pressable ${
            isProfileActive
              ? "text-white font-bold"
              : "text-[var(--text-secondary)] font-semibold hover:text-[var(--text-primary)]"
          }`}
        >
          {isProfileActive && (
            <m.span
              layoutId="ios-floating-tab-pill"
              transition={RV_SPRING}
              className="absolute inset-0 z-0 pointer-events-none rounded-full rv-accent-fill"
            />
          )}
          <span className="relative z-10 inline-flex items-center justify-center">
            <span
              className={`w-[19px] h-[19px] rounded-full text-[8px] font-bold grid place-items-center ${
                isProfileActive ? "bg-white text-[#b81434]" : "rv-accent-fill text-white"
              }`}
            >
              {USER_PROFILE.initials}
            </span>
          </span>
          <span className="relative z-10 text-[9px] leading-none tracking-[-0.01em] truncate max-w-full px-0.5">
            Profile
          </span>
        </button>
      </div>
    </nav>
  );
}
