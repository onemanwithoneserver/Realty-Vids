import { useEffect, useState } from "react";
import { m } from "framer-motion";
import { useViewport } from "../../lib/viewport";
import { Brand, Icon, RV_SPRING } from "../common";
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
      className={`fixed left-0 bottom-0 z-40 px-3 py-5 bg-[var(--bg-sidebar)] backdrop-blur-3xl border-r border-[var(--border-subtle)] shadow-[var(--glass-inner-glow),0_12px_40px_rgba(15,20,36,0.08)] flex flex-col justify-between overflow-x-hidden transition-[width,top,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        headerVisible ? "top-[var(--preview-bar-h)]" : "top-0"
      } ${
        expanded
          ? "w-[var(--sidebar-w)] shadow-[var(--shadow-xl),var(--glass-inner-glow)]"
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
            className={`px-2.5 overflow-hidden transition-all duration-200 ${
              expanded ? "h-6 mb-1 opacity-100" : "h-0 mb-0 opacity-0"
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]/80 shrink-0" />
              <span className="text-[10.5px] font-bold tracking-[0.14em] uppercase text-[var(--text-tertiary)] whitespace-nowrap">
                Discover
              </span>
              <span className="flex-1 h-px bg-gradient-to-r from-[var(--border-strong)]/70 to-transparent" />
            </div>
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
                className={`group/nav relative isolate w-full h-11 rounded-[8px] flex items-center border-0 transition-colors cursor-pointer ${
                  expanded ? "px-3 gap-3 justify-start" : "justify-center px-0"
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
                  <NavIcon name={item.icon} active={isActive} size={22} />
                </span>
                {expanded && (
                  <span className="relative z-10 flex-1 text-left text-[13.5px] tracking-[-0.01em] whitespace-nowrap truncate">
                    {item.label}
                  </span>
                )}
              </button>
            );
          })}

          <div
            className={`px-2.5 overflow-hidden transition-all duration-200 ${
              expanded ? "pt-4 pb-1 opacity-100" : "h-3 pt-2 pb-0 opacity-0"
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--text-tertiary)]/70 shrink-0" />
              <span className="text-[10.5px] font-bold tracking-[0.14em] uppercase text-[var(--text-tertiary)] whitespace-nowrap">
                Activity
              </span>
              <span className="flex-1 h-px bg-gradient-to-r from-[var(--border-strong)]/70 to-transparent" />
            </div>
          </div>
          {!expanded && <div className="mx-3 my-2 border-t border-[var(--border-subtle)]" />}

          <button
            type="button"
            onClick={onNotify}
            title={!expanded ? "Alerts" : undefined}
            aria-label="Alerts"
            className={`group/nav relative isolate w-full h-11 rounded-[8px] flex items-center border-0 transition-colors cursor-pointer ${
              expanded ? "px-3 gap-3 justify-start" : "justify-center px-0"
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
              <NavIcon name="notifications" active={currentView === "notifications"} size={22} />
              {!expanded && (
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[var(--accent)] ring-2 ring-[var(--bg-page)]" />
              )}
            </span>
            {expanded && (
              <>
                <span className="relative z-10 flex-1 text-left text-[13.5px] tracking-[-0.01em] whitespace-nowrap">
                  Alerts
                </span>
                <span
                  className={`relative z-10 min-w-[20px] h-5 px-1.5 rounded-full text-[10.5px] font-extrabold grid place-items-center tabular ${
                    currentView === "notifications"
                      ? "bg-white/25 text-white"
                      : "bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)]"
                  }`}
                >
                  4
                </span>
              </>
            )}
          </button>

          <div
            className={`px-2.5 overflow-hidden transition-all duration-200 ${
              expanded ? "pt-4 pb-1.5 opacity-100" : "h-3 pt-2 pb-0 opacity-0"
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f43f5e] shrink-0" />
              <span className="text-[10.5px] font-bold tracking-[0.14em] uppercase text-[var(--text-tertiary)] whitespace-nowrap">
                Creator Studio
              </span>
              <span className="flex-1 h-px bg-gradient-to-r from-[var(--border-strong)]/70 to-transparent" />
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenLists}
            title={!expanded ? "Upload Video" : undefined}
            aria-label="Upload Video"
            className={`group/nav relative isolate w-full rounded-[8px] border transition-all duration-200 rv-pressable cursor-pointer overflow-hidden ${
              expanded ? "p-3 text-left" : "h-12 grid place-items-center p-0"
            } ${
              currentView === "lists"
                ? "text-white border-transparent shadow-[var(--accent-glow)]"
                : "rv-glass-tile border-[var(--accent-border)]/70 hover:border-[var(--accent)] hover:shadow-[var(--shadow-md)]"
            }`}
          >
            {currentView === "lists" ? (
              <m.span
                layoutId="desktop-sidebar-pill"
                transition={RV_SPRING}
                className="absolute inset-0 z-0 pointer-events-none rounded-[8px] rv-accent-fill"
              />
            ) : (
              <span
                aria-hidden="true"
                className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-br from-[#f43f5e]/12 via-transparent to-[#9333ea]/10 opacity-80 group-hover/nav:opacity-100 transition-opacity"
              />
            )}

            {expanded ? (
              <div className="relative z-10 flex items-center gap-3">
                <span
                  className={`w-10 h-10 rounded-[8px] grid place-items-center shrink-0 transition-transform duration-200 group-hover/nav:scale-105 ${
                    currentView === "lists"
                      ? "bg-white/20 border border-white/30"
                      : "bg-gradient-to-br from-[#fde047]/20 via-[#f43f5e]/18 to-[#9333ea]/20 border border-[var(--accent-border)]"
                  }`}
                >
                  <NavIcon name="lists" active size={23} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1.5">
                    <strong
                      className={`text-[13.5px] font-extrabold tracking-[-0.01em] truncate ${
                        currentView === "lists" ? "text-white" : "text-[var(--text-primary)]"
                      }`}
                    >
                      Upload Video
                    </strong>
                    <span
                      className={`px-1.5 py-0.5 rounded-[4px] text-[9.5px] font-extrabold uppercase tracking-wider shrink-0 ${
                        currentView === "lists"
                          ? "bg-white/25 text-white"
                          : "rv-accent-fill text-white"
                      }`}
                    >
                      + New
                    </span>
                  </div>
                  <span
                    className={`block text-[11px] font-medium truncate mt-0.5 ${
                      currentView === "lists" ? "text-white/85" : "text-[var(--text-secondary)]"
                    }`}
                  >
                    Reels, tours & stories
                  </span>
                </div>
              </div>
            ) : (
              <span className="relative z-10 inline-flex items-center justify-center">
                <NavIcon name="lists" active size={24} />
              </span>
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

export function DesktopTopbar({ headerVisible, onOpenLocation, onSelectSection }: NavigationProps) {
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

      <button
        type="button"
        onClick={() => onSelectSection("search")}
        aria-label="Quick search"
        className="hidden sm:inline-flex items-center gap-2.5 h-9 px-3.5 rounded-full rv-glass-pill hover:border-[var(--accent-border)] text-[12.5px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition rv-pressable cursor-pointer"
      >
        <Icon name="search" size={15} className="text-[var(--accent)] shrink-0" />
        <span>Search reels, cities & projects…</span>
        <kbd className="px-1.5 py-0.5 rounded-[4px] bg-[var(--bg-chip)] text-[10px] font-bold text-[var(--text-tertiary)]">
          ⌘K
        </kbd>
      </button>
    </header>
  );
}
