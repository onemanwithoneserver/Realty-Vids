import { Link } from "react-router-dom";
import { getThemeBrandAssets } from "../../lib/assets";
import { getClickBlastOrigin } from "../../lib/viewport";
import { Icon } from "../common";
import type { PreviewBarProps } from "./data";

export function MobilePreviewBar({
  viewMode,
  theme,
  onThemeChange,
  onViewModeChange,
  view,
  onViewChange,
  routes,
  onClose,
}: PreviewBarProps) {
  const brand = getThemeBrandAssets(theme);

  return (
    <header className="sticky top-0 z-[95] h-[var(--preview-bar-h)] px-3 rv-liquid-bar flex items-center justify-between gap-2">
      <Link
        to={`/${theme}/${viewMode}/feed`}
        aria-label="Realty Vids home"
        className="inline-flex items-center no-underline text-[var(--text-primary)] shrink-0"
      ></Link>

      <div className="flex items-center gap-1.5 min-w-0">
        <div className="inline-flex items-center p-0.5 rounded-full rv-glass-pill">
          <button
            type="button"
            aria-label="Desktop viewport"
            onClick={() => onViewModeChange("desktop")}
            className={`w-8 h-8 rounded-full grid place-items-center border-0 transition ${
              viewMode === "desktop"
                ? "bg-[var(--bg-glass-heavy)] text-[var(--text-primary)] shadow-xs"
                : "bg-transparent text-[var(--text-tertiary)]"
            }`}
          >
            <Icon name="desktop" size={18} />
          </button>
          <button
            type="button"
            aria-label="Mobile viewport"
            onClick={() => onViewModeChange("mobile")}
            className={`w-8 h-8 rounded-full grid place-items-center border-0 transition ${
              viewMode === "mobile"
                ? "bg-[var(--bg-glass-heavy)] text-[var(--text-primary)] shadow-xs"
                : "bg-transparent text-[var(--text-tertiary)]"
            }`}
          >
            <Icon name="mobile" size={18} />
          </button>
        </div>

        <select
          aria-label="Navigate to a view"
          value={view}
          onChange={(e) => onViewChange(e.target.value)}
          className="h-9 max-w-[132px] px-2.5 rounded-full rv-glass-pill text-[12px] font-medium text-[var(--text-primary)]"
        >
          {routes.map((page) => (
            <option key={page.path} value={page.path}>
              {page.label}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={(e) =>
            onThemeChange(theme === "light" ? "dark" : "light", getClickBlastOrigin(e))
          }
          aria-label="Toggle theme"
          className="w-9 h-9 rounded-full rv-glass-pill grid place-items-center text-[var(--text-primary)] rv-pressable"
        >
          <Icon name={theme === "light" ? "dark" : "light"} size={19} />
        </button>

        <button
          type="button"
          onClick={onClose}
          aria-label="Hide preview bar"
          className="w-9 h-9 rounded-full rv-glass-pill grid place-items-center text-[var(--text-secondary)] rv-pressable"
        >
          <Icon name="close" size={19} />
        </button>
      </div>
    </header>
  );
}
