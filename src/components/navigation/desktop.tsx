import { useEffect, useState } from "react";
import { m } from "framer-motion";
import { useViewport } from "../../lib/viewport";
import { Brand, Icon, RV_SPRING } from "../common";
import { NavIcon, PRIMARY_NAV, USER_PROFILE, type NavigationProps } from "./data";

export function DesktopSidebar({
  active,
  currentView,
  savedCount,
  headerVisible,
  sidebarPinned = false,
  onToggleSidebarPin,
  onSelectSection,
  onOpenLists,
  onOpenProfile,
  onNotify,
}: NavigationProps) {
  const [hovered, setHovered] = useState(false);
  const expanded = sidebarPinned || hovered;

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
      className={`fixed left-0 bottom-0 z-40 px-3 py-5 bg-[var(--bg-sidebar)] backdrop-blur-2xl border-r border-[var(--border-subtle)] shadow-[var(--glass-inner-glow)] flex flex-col justify-between overflow-x-hidden transition-[width,top,box-shadow] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        headerVisible ? "top-[var(--preview-bar-h)]" : "top-0"
      } ${
        expanded
          ? "w-[var(--sidebar-w)] shadow-[var(--shadow-lg),var(--glass-inner-glow)]"
          : "w-[var(--sidebar-collapsed-w)]"
      }`}
    >
      <div>
        <div
          className={`flex items-center mb-6 h-10 ${
            expanded ? "justify-between px-2" : "justify-center"
          }`}
        >
          {expanded ? <Brand /> : <Brand compact />}
          {expanded && onToggleSidebarPin && (
            <button
              type="button"
              onClick={onToggleSidebarPin}
              aria-label={sidebarPinned ? "Auto-collapse sidebar on hover" : "Keep sidebar open"}
              title={sidebarPinned ? "Auto-collapse on hover" : "Pin sidebar open"}
              className={`group/nav w-8 h-8 rounded-[8px] grid place-items-center border transition shrink-0 ${
                sidebarPinned
                  ? "bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)]"
                  : "bg-transparent border-transparent text-[var(--text-tertiary)] hover:bg-[var(--bg-chip)] hover:text-[var(--text-primary)]"
              }`}
            >
              <NavIcon name="collapse" active={sidebarPinned} size={19} />
            </button>
          )}
        </div>

        <nav aria-label="Primary navigation" className="space-y-1.5">
          <div
            className={`px-3 overflow-hidden transition-all duration-200 ${
              expanded ? "h-6 opacity-100" : "h-0 opacity-0"
            }`}
          >
            <span className="block text-[11px] font-bold tracking-[0.14em] uppercase text-[var(--text-tertiary)] whitespace-nowrap">
              Explore
            </span>
          </div>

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
                className={`group/nav relative isolate w-full h-12 rounded-[8px] flex items-center border-0 transition-colors ${
                  expanded ? "px-3 gap-3.5 justify-start" : "justify-center px-0"
                } ${
                  isActive
                    ? "text-white font-bold"
                    : "bg-transparent text-[var(--text-secondary)] font-semibold hover:bg-[var(--bg-glass-tile)] hover:text-[var(--text-primary)]"
                }`}
              >
                {isActive && (
                  <m.span
                    layoutId="desktop-sidebar-pill"
                    transition={RV_SPRING}
                    className="absolute inset-0 z-0 pointer-events-none rounded-[8px] rv-accent-fill"
                  />
                )}
                <span className="relative z-10 inline-flex items-center justify-center shrink-0">
                  <NavIcon name={item.icon} active={isActive} size={24} />
                </span>
                {expanded && (
                  <span className="relative z-10 flex-1 text-left text-[14px] tracking-[-0.01em] whitespace-nowrap truncate">
                    {item.label}
                  </span>
                )}
              </button>
            );
          })}

          <div
            className={`px-3 overflow-hidden transition-all duration-200 ${
              expanded ? "pt-5 pb-1 opacity-100" : "h-3 pt-2 pb-0 opacity-0"
            }`}
          >
            <span className="block text-[11px] font-bold tracking-[0.14em] uppercase text-[var(--text-tertiary)] whitespace-nowrap">
              Your Workspace
            </span>
          </div>
          {!expanded && <div className="mx-3 my-2 border-t border-[var(--border-subtle)]" />}

          <button
            type="button"
            onClick={onOpenLists}
            title={!expanded ? `My Lists (${savedCount + 7})` : undefined}
            aria-label="My Lists"
            className={`group/nav relative isolate w-full h-12 rounded-[8px] flex items-center border-0 transition-colors ${
              expanded ? "px-3 gap-3.5 justify-start" : "justify-center px-0"
            } ${
              currentView === "lists"
                ? "text-white font-bold"
                : "bg-transparent text-[var(--text-secondary)] font-semibold hover:bg-[var(--bg-glass-tile)] hover:text-[var(--text-primary)]"
            }`}
          >
            {currentView === "lists" && (
              <m.span
                layoutId="desktop-sidebar-pill"
                transition={RV_SPRING}
                className="absolute inset-0 z-0 pointer-events-none rounded-[8px] rv-accent-fill"
              />
            )}
            <span className="relative z-10 inline-flex items-center justify-center shrink-0">
              <NavIcon name="lists" active={currentView === "lists"} size={24} />
              {!expanded && savedCount + 7 > 0 && (
                <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full rv-save-fill text-white text-[10px] font-bold grid place-items-center tabular">
                  {savedCount + 7}
                </span>
              )}
            </span>
            {expanded && (
              <>
                <span className="relative z-10 flex-1 text-left text-[14px] whitespace-nowrap">
                  My Lists
                </span>
                <span
                  className={`relative z-10 min-w-[24px] h-6 px-2 rounded-full text-[11px] font-bold grid place-items-center tabular ${
                    currentView === "lists"
                      ? "bg-white text-[#b81434]"
                      : "rv-glass-tile text-[var(--text-primary)]"
                  }`}
                >
                  {savedCount + 7}
                </span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onNotify}
            title={!expanded ? "Notifications" : undefined}
            aria-label="Notifications"
            className={`group/nav relative isolate w-full h-12 rounded-[8px] flex items-center border-0 transition-colors ${
              expanded ? "px-3 gap-3.5 justify-start" : "justify-center px-0"
            } ${
              currentView === "notifications"
                ? "text-white font-bold"
                : "bg-transparent text-[var(--text-secondary)] font-semibold hover:bg-[var(--bg-glass-tile)] hover:text-[var(--text-primary)]"
            }`}
          >
            {currentView === "notifications" && (
              <m.span
                layoutId="desktop-sidebar-pill"
                transition={RV_SPRING}
                className="absolute inset-0 z-0 pointer-events-none rounded-[8px] rv-accent-fill"
              />
            )}
            <span className="relative z-10 inline-flex items-center justify-center shrink-0">
              <NavIcon name="notifications" active={currentView === "notifications"} size={24} />
              {!expanded && (
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[var(--accent)] ring-2 ring-[var(--bg-page)]" />
              )}
            </span>
            {expanded && (
              <>
                <span className="relative z-10 flex-1 text-left text-[14px] whitespace-nowrap">
                  Notifications
                </span>
                <span
                  className={`relative z-10 w-2.5 h-2.5 rounded-full shrink-0 ${
                    currentView === "notifications" ? "bg-white" : "bg-[var(--accent)]"
                  }`}
                />
              </>
            )}
          </button>
        </nav>
      </div>

      <button
        type="button"
        onClick={onOpenProfile ?? onOpenLists}
        title={!expanded ? USER_PROFILE.name : undefined}
        className={`w-full rounded-[8px] border flex items-center text-left transition rv-pressable ${
          currentView === "profile"
            ? "bg-[var(--accent-soft)] border-[var(--accent-border)] backdrop-blur-xl shadow-xs"
            : "rv-glass-tile hover:border-[var(--border-strong)]"
        } ${expanded ? "p-2.5 gap-3 justify-start" : "p-1.5 justify-center"}`}
      >
        <div className="w-10 h-10 rounded-full rv-accent-fill text-white font-bold text-[13px] grid place-items-center shrink-0">
          {USER_PROFILE.initials}
        </div>
        {expanded && (
          <>
            <div className="min-w-0 flex-1">
              <strong className="block text-[13px] font-bold text-[var(--text-primary)] truncate">
                {USER_PROFILE.name}
              </strong>
              <span className="block text-[11px] text-[var(--text-tertiary)] truncate">
                {USER_PROFILE.role}
              </span>
            </div>
            <Icon name="chevron" size={18} className="text-[var(--text-tertiary)] shrink-0" />
          </>
        )}
      </button>
    </aside>
  );
}

export function DesktopTopbar({ headerVisible, onOpenLocation }: NavigationProps) {
  const { locationLabel } = useViewport();

  return (
    <header
      className={`h-[var(--topbar-h)] px-8 flex items-center justify-between gap-4 transition-colors ${
        headerVisible ? "pt-1" : ""
      }`}
    >
      <button
        type="button"
        onClick={onOpenLocation}
        className="inline-flex items-center gap-2 h-9 px-3.5 rounded-full rv-glass-pill hover:border-[var(--accent-border)] shrink-0 rv-pressable group"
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
