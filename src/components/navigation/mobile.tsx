import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { getThemeBrandAssets } from "../../lib/assets";
import { useUploadStore } from "../../lib/upload-store";
import { useViewport } from "../../lib/viewport";
import { Icon, PerimeterRedProgress, RV_EASE } from "../common";
import { NavIcon, PRIMARY_NAV, USER_PROFILE, type NavigationProps } from "./data";

const FOOTER_SLIDER_TRANSITION = {
  type: "spring",
  stiffness: 380,
  damping: 32,
  mass: 0.85,
} as const;

function useMobileLogoInFooter(threshold = 44) {
  const [inFooter, setInFooter] = useState(false);

  useEffect(() => {
    const sync = () => {
      const next = window.scrollY > threshold;
      setInFooter((prev) => (prev === next ? prev : next));
    };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync, { passive: true });
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [threshold]);

  return inFooter;
}

export function MobileTopBar({
  active,
  currentView,
  onSelectSection,
  onOpenLocation,
  onOpenLists,
}: NavigationProps) {
  const { locationLabel, theme } = useViewport();
  const { activeJob } = useUploadStore();
  const inFooter = useMobileLogoInFooter(44);
  const brand = getThemeBrandAssets(theme);
  const isFeedActive = !currentView && active === "feed";

  return (
    <header className="relative z-30 h-[var(--mobile-topbar-h)] px-3 rv-liquid-bar flex items-center justify-between gap-2 shrink-0">
      <div className="flex items-center gap-2 min-w-0 flex-1">
        <AnimatePresence initial={false}>
          {!inFooter && (
            <m.button
              key="mobile-top-logo"
              type="button"
              initial={{ opacity: 0, y: 10, scale: 0.88, width: 0 }}
              animate={{ opacity: 1, y: 0, scale: 1, width: "auto" }}
              exit={{ opacity: 0, y: 12, scale: 0.85, width: 0 }}
              transition={{ duration: 0.22, ease: RV_EASE }}
              onClick={() => onSelectSection("feed")}
              aria-label="Realty Vids Home"
              aria-current={isFeedActive ? "page" : undefined}
              className="inline-flex items-center shrink-0 overflow-hidden bg-transparent border-0 p-0 cursor-pointer rv-pressable"
            >
              <span className="rv-brand-logo h-7">
                <img src={brand.logo} alt="Realty Vids" />
              </span>
            </m.button>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={onOpenLocation}
          className="inline-flex items-center gap-1 h-9 px-2.5 rounded-full rv-glass-pill text-[11.5px] font-bold text-[var(--text-primary)] max-w-[144px] min-w-0 rv-pressable group shrink"
          aria-label={`Current location: ${locationLabel}. Click to change location.`}
        >
          <Icon
            name="pin"
            size={17}
            className="text-[var(--accent)] shrink-0"
          />
          <span className="truncate">{locationLabel}</span>
          <Icon
            name="expand"
            size={14}
            className="text-[var(--accent)] shrink-0"
          />
        </button>
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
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
          <NavIcon name="lists" active size={19} />
          <span className="tabular">{activeJob ? `${activeJob.progress}%` : "Upload"}</span>
        </button>
      </div>
    </header>
  );
}

export function MobileTabBar({
  active,
  currentView,
  unreadCount,
  onSelectSection,
  onNotify,
  onOpenProfile,
}: NavigationProps) {
  const { isPreviewFrame, theme } = useViewport();
  const inFooter = useMobileLogoInFooter(44);
  const [feedItem, ...clusterItems] = PRIMARY_NAV;
  const isFeedActive = !currentView && active === feedItem.id;
  const isNotificationsActive = currentView === "notifications";
  const isProfileActive = currentView === "profile";
  const logoSymbolSrc = isFeedActive
    ? getThemeBrandAssets("dark").symbol
    : getThemeBrandAssets(theme).symbol;

  const handleFooterLogoClick = () => {
    onSelectSection(feedItem.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav
      aria-label="Primary"
      className={`${
        isPreviewFrame ? "fixed bottom-3 inset-x-0 mx-auto w-full max-w-[430px]" : "fixed bottom-3 inset-x-0"
      } z-50 px-1.5 pb-[env(safe-area-inset-bottom)] flex items-center gap-1.5 pointer-events-none`}
    >
      <AnimatePresence initial={false}>
        {inFooter && (
          <m.button
            key="mobile-footer-logo"
            type="button"
            initial={{ opacity: 0, y: -14, scale: 0.72, width: 0 }}
            animate={{ opacity: 1, y: 0, scale: 1, width: 50 }}
            exit={{ opacity: 0, y: -12, scale: 0.72, width: 0 }}
            transition={{ duration: 0.24, ease: RV_EASE }}
            whileTap={{ scale: 0.92 }}
            onClick={handleFooterLogoClick}
            aria-label={feedItem.label}
            title="Realty Vids"
            aria-current={isFeedActive ? "page" : undefined}
            className={`group/nav pointer-events-auto h-[50px] rounded-full shrink-0 grid place-items-center overflow-hidden transition-colors duration-200 ${
              isFeedActive
                ? "rv-accent-fill border border-white/25"
                : "rv-liquid-dock text-[var(--text-primary)]"
            }`}
          >
            <img
              src={logoSymbolSrc}
              alt="Realty Vids"
              className="w-[30px] h-[30px] object-contain"
            />
          </m.button>
        )}
      </AnimatePresence>

      <m.div
        layout
        transition={{ duration: 0.24, ease: RV_EASE }}
        className="pointer-events-auto flex-1 h-[52px] p-[3px] rounded-full rv-liquid-dock grid grid-flow-col auto-cols-fr items-center gap-0"
      >
        {clusterItems.map((item) => {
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
                <NavIcon name={item.icon} active={isActive} size={22} />
              </span>
              <span className="relative z-10 text-[9.5px] leading-none tracking-[-0.02em] truncate max-w-full px-0.5">
                {item.shortLabel}
              </span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={onNotify}
          aria-label={`Alerts (${unreadCount} unread)`}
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
            <NavIcon name="notifications" active={isNotificationsActive} size={22} />
            {unreadCount > 0 && (
              <span aria-hidden="true" className="absolute -top-1 -right-2 min-w-[16px] h-4 px-0.5 rounded-full bg-[#b91c1c] text-white text-[9px] leading-none font-bold grid place-items-center ring-1 ring-white tabular">
                {unreadCount > 99 ? "99+" : unreadCount}
              </span>
            )}
          </span>
          <span className="relative z-10 text-[9.5px] leading-none tracking-[-0.02em] truncate max-w-full px-0.5">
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
            <NavIcon name="user" active={isProfileActive} size={22} />
          </span>
          <span className="relative z-10 text-[9.5px] leading-none tracking-[-0.02em] truncate max-w-full px-0.5">
            Profile
          </span>
        </button>
      </m.div>
    </nav>
  );
}
