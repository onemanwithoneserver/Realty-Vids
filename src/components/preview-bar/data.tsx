import type { AppTheme, PageRouteMeta, ViewMode } from "../../lib/types";
import type { ThemeBlastOrigin } from "../../lib/viewport";

export interface PreviewBarProps {
  viewMode: ViewMode;
  theme: AppTheme;
  onThemeChange: (theme: AppTheme, origin?: ThemeBlastOrigin) => void;
  onViewModeChange: (mode: ViewMode) => void;
  view: string;
  onViewChange: (view: string) => void;
  routes: readonly PageRouteMeta[];
  onClose?: () => void;
}
