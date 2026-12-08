import { useState } from "react";
import { m } from "framer-motion";
import { YARDSTACK_ASSETS } from "../../lib/assets";
import { useUploadStore } from "../../lib/upload-store";
import { useViewport } from "../../lib/viewport";
import { Brand, Icon, PerimeterRedProgress, RV_SPRING } from "../common";
import { NavIcon, PRIMARY_NAV, USER_PROFILE, type NavigationProps } from "./data";

export function DesktopSidebar({
  active,
  currentView,
  headerVisible,
  sidebarPinned = false,
  onToggleSidebarPin,
  onSelectSection,
  onOpenLists,
  onOpenProfile,
  onNotify,
}: NavigationProps) {
  const { theme } = useViewport();
  const { activeJob } = useUploadStore();
  const [hovered, setHovered] = useState(false);

  const expanded = sidebarPinned || hovered;
  const yardStackLogo = YARDSTACK_ASSETS[theme];

  const rowBaseClass = `group/nav relative isolate w-full h-11 rounded-[4px] flex items-center border-0 transition-colors cursor-pointer ${
    expanded ? "px-3 gap-3.5 justify-start" : "justify-center px-0"
  }`;

  const rowIdleClass =
    "bg-transparent text-[var(--text-primary)] font-medium hover:bg-black/[0.05] dark:hover:bg-white/[0.08]";
  const rowActiveClass = "text-[var(--text-primary)] font-bold";

  return (
    <aside
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setHovered(false);
        }
      }}
      aria-expanded={expanded}
      className={`fixed left-0 bottom-0 z-40 px-3 pt-6 pb-5 bg-[var(--bg-sidebar)] backdrop-blur-3xl border-r border-[var(--border-subtle)] shadow-[var(--glass-inner-glow),0_12px_40px_rgba(15,20,36,0.08)] flex flex-col justify-between overflow-x-hidden overflow-y-auto no-scrollbar transition-[width,top,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        headerVisible ? "top-[var(--preview-bar-h)]" : "top-0"
      } ${
        expanded
          ? "w-[var(--sidebar-w)] shadow-[var(--shadow-xl),var(--glass-inner-glow)]"
          : "w-[var(--sidebar-collapsed-w)]"
      }`}
    >
      <div
        className={`shrink-0 flex items-center h-10 ${
          expanded ? "justify-between px-2.5" : "justify-center"
        }`}
      >
        {expanded ? <Brand /> : <Brand compact />}
        {expanded && onToggleSidebarPin && (
          <button
            type="button"
            onClick={onToggleSidebarPin}
            aria-label={sidebarPinned ? "Auto-collapse sidebar on hover" : "Keep sidebar open"}
            title={sidebarPinned ? "Auto-collapse on hover" : "Pin sidebar open"}
            className={`w-8 h-8 rounded-[4px] grid place-items-center border transition shrink-0 cursor-pointer ${
              sidebarPinned
                ? "bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)]"
                : "bg-transparent border-transparent text-[var(--text-tertiary)] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] hover:text-[var(--text-primary)]"
            }`}
          >
            <NavIcon name="collapse" active={sidebarPinned} size={19} />
          </button>
        )}
      </div>

      <nav aria-label="Primary navigation" className="my-auto py-3 space-y-1">
          {PRIMARY_NAV.map((item) => {
            const isActive = !currentView && active === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSection(item.id)}
                title={!expanded ? item.label : undefined}
                aria-label={item.label}
                aria-current={isActive ? "page" : undefined}
                className={`${rowBaseClass} ${isActive ? rowActiveClass : rowIdleClass}`}
              >
                {isActive && (
                  <m.span
                    layoutId="desktop-sidebar-pill"
                    transition={RV_SPRING}
                    className="absolute inset-0 z-0 pointer-events-none rounded-[4px] bg-black/[0.06] dark:bg-white/[0.11]"
                  />
                )}
                <span className="relative z-10 inline-flex items-center justify-center shrink-0 transition-transform duration-150 group-hover/nav:scale-105">
                  <NavIcon name={item.icon} active={isActive} size={24} />
                </span>
                {expanded && (
                  <span className="relative z-10 flex-1 text-left text-[15px] tracking-[-0.01em] whitespace-nowrap truncate">
                    {item.label}
                  </span>
                )}
              </button>
            );
          })}

          <button
            type="button"
            onClick={onNotify}
            title={!expanded ? "Alerts" : undefined}
            aria-label="Alerts (4 unread)"
            aria-current={currentView === "notifications" ? "page" : undefined}
            className={`${rowBaseClass} ${
              currentView === "notifications" ? rowActiveClass : rowIdleClass
            }`}
          >
            {currentView === "notifications" && (
              <m.span
                layoutId="desktop-sidebar-pill"
                transition={RV_SPRING}
                className="absolute inset-0 z-0 pointer-events-none rounded-[4px] bg-black/[0.06] dark:bg-white/[0.11]"
              />
            )}
            <span className="relative z-10 inline-flex items-center justify-center shrink-0 transition-transform duration-150 group-hover/nav:scale-105">
              <NavIcon name="notifications" active={currentView === "notifications"} size={24} />
              <span className="absolute -top-1 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#ff3040] text-white text-[10px] font-extrabold grid place-items-center ring-2 ring-[var(--bg-page)] tabular">
                4
              </span>
            </span>
            {expanded && (
              <span className="relative z-10 flex-1 text-left text-[15px] tracking-[-0.01em] whitespace-nowrap truncate">
                Alerts
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenLists}
            title={!expanded ? "Upload Video" : undefined}
            aria-label="Upload Video"
            aria-current={currentView === "lists" ? "page" : undefined}
            className={`${rowBaseClass} ${currentView === "lists" ? rowActiveClass : rowIdleClass}`}
          >
            {activeJob && (
              <PerimeterRedProgress
                progress={activeJob.progress}
                active
                rounded="4px"
                strokeWidth={2}
              />
            )}
            {currentView === "lists" && (
              <m.span
                layoutId="desktop-sidebar-pill"
                transition={RV_SPRING}
                className="absolute inset-0 z-0 pointer-events-none rounded-[4px] bg-black/[0.06] dark:bg-white/[0.11]"
              />
            )}
            <span className="relative z-10 inline-flex items-center justify-center shrink-0 transition-transform duration-150 group-hover/nav:scale-105">
              <NavIcon name="lists" active={currentView === "lists" || Boolean(activeJob)} size={24} />
            </span>
            {expanded && (
              <>
                <span className="relative z-10 flex-1 text-left text-[15px] tracking-[-0.01em] whitespace-nowrap truncate">
                  {activeJob ? "Uploading…" : "Upload Video"}
                </span>
                {activeJob && (
                  <span className="relative z-10 text-[11px] font-extrabold text-[#c81e32] dark:text-[#ff7a85] tabular">
                    {activeJob.progress}%
                  </span>
                )}
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenProfile ?? onOpenLists}
            title={!expanded ? USER_PROFILE.name : undefined}
            aria-label={`Profile (${USER_PROFILE.name})`}
            aria-current={currentView === "profile" ? "page" : undefined}
            className={`${rowBaseClass} ${
              currentView === "profile" ? rowActiveClass : rowIdleClass
            }`}
          >
            {currentView === "profile" && (
              <m.span
                layoutId="desktop-sidebar-pill"
                transition={RV_SPRING}
                className="absolute inset-0 z-0 pointer-events-none rounded-[4px] bg-black/[0.06] dark:bg-white/[0.11]"
              />
            )}
            <span
              className={`relative z-10 w-6 h-6 rounded-full rv-accent-fill text-white font-extrabold text-[10px] grid place-items-center shrink-0 transition-transform duration-150 group-hover/nav:scale-105 ${
                currentView === "profile" ? "ring-2 ring-[var(--text-primary)] ring-offset-1 ring-offset-[var(--bg-page)]" : ""
              }`}
            >
              {USER_PROFILE.initials}
            </span>
            {expanded && (
              <span className="relative z-10 flex-1 text-left text-[15px] tracking-[-0.01em] whitespace-nowrap truncate">
                Profile
              </span>
            )}
          </button>
      </nav>

      {/* <div className="shrink-0 pt-2">
        <div
          title={!expanded ? "Also from Yard Stack" : undefined}
          aria-label="Also from Yard Stack"
          className={`w-full rounded-[4px] flex ${
            expanded
              ? "px-3 py-2 flex-col items-start gap-1 text-left"
              : "h-11 items-center justify-center px-0"
          }`}
        >
          {expanded ? (
            <>
              <span className="text-[11px] font-semibold tracking-[0.04em] text-[var(--text-tertiary)] leading-none">
                Also from
              </span>
              <span className="inline-flex items-center justify-center w-[156px] h-[30px] overflow-hidden">
                <img
                  src={yardStackLogo}
                  alt="Yard Stack"
                  className={`w-full h-auto max-w-none shrink-0 ${
                    theme === "dark" ? "invert opacity-90" : ""
                  }`}
                />
              </span>
            </>
          ) : (
            <span className="inline-flex items-center justify-center w-[52px] h-[16px] overflow-hidden">
              <img
                src={yardStackLogo}
                alt="Yard Stack"
                className={`w-full h-auto max-w-none shrink-0 ${
                  theme === "dark" ? "invert opacity-90" : ""
                }`}
              />
            </span>
          )}
        </div>
      </div> */}
    </aside>
  );
}

export function DesktopTopbar({ headerVisible, onOpenLocation }: NavigationProps) {
  const { locationLabel } = useViewport();

  return (
    <header
      className={`h-[var(--topbar-h)] px-8 flex items-center justify-between gap-4 transition-colors ${headerVisible ? "pt-1" : ""
        }`}
    >
      <button
        type="button"
        onClick={onOpenLocation}
        className="inline-flex items-center gap-2 h-9 px-3.5 rounded-full rv-glass-pill hover:border-[var(--accent-border)] shrink-0 rv-pressable group cursor-pointer"
        aria-label={`Current location: ${locationLabel}. Click to change location.`}
      >
        <Icon
          name="pin"
          size={18}
          className="text-[var(--accent)] shrink-0 group-hover:scale-110 transition-transform"
        />
        <span className="text-[14px] font-extrabold text-[var(--text-primary)] tracking-tight">
          {locationLabel}
        </span>
        <Icon
          name="expand"
          size={15}
          className="text-[var(--accent)] shrink-0 group-hover:translate-y-0.5 transition-transform"
        />
      </button>
    </header>
  );
}
