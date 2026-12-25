import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { AppTheme, ViewMode } from "./types";

export interface FeedbackAction {
  label: string;
  onAction: () => void;
}

export interface FeedbackOptions {
  action?: FeedbackAction;
  durationMs?: number;
}

export interface ThemeBlastOrigin {
  x: number;
  y: number;
}

export function getClickBlastOrigin(
  e?: { clientX?: number; clientY?: number; currentTarget?: EventTarget | null },
): ThemeBlastOrigin {
  if (typeof window === "undefined") return { x: 0, y: 0 };
  if (
    e &&
    typeof e.clientX === "number" &&
    typeof e.clientY === "number" &&
    (e.clientX > 0 || e.clientY > 0)
  ) {
    return { x: e.clientX, y: e.clientY };
  }
  const el = e?.currentTarget as HTMLElement | null | undefined;
  if (el?.getBoundingClientRect) {
    const rect = el.getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  }
  return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
}

interface ViewportContextValue {
  viewMode: ViewMode;
  theme: AppTheme;
  isMobile: boolean;
  isPreviewFrame: boolean;
  headerVisible: boolean;
  locationLabel: string;
  radiusKm: number;
  onShareFeedback: (message: string, options?: FeedbackOptions) => void;
  onChangeTheme?: (nextTheme: AppTheme, origin?: ThemeBlastOrigin) => void;
  onChangeLocation?: (city: string, radius: number) => void;
}

const ViewportContext = createContext<ViewportContextValue>({
  viewMode: "desktop",
  theme: "light",
  isMobile: false,
  isPreviewFrame: false,
  headerVisible: true,
  locationLabel: "Hyderabad",
  radiusKm: 25,
  onShareFeedback: () => {},
});

export function ViewportProvider({
  viewMode,
  theme,
  headerVisible,
  locationLabel,
  radiusKm,
  onShareFeedback,
  onChangeTheme,
  onChangeLocation,
  children,
}: {
  viewMode: ViewMode;
  theme: AppTheme;
  headerVisible: boolean;
  locationLabel: string;
  radiusKm: number;
  onShareFeedback: (message: string, options?: FeedbackOptions) => void;
  onChangeTheme?: (nextTheme: AppTheme, origin?: ThemeBlastOrigin) => void;
  onChangeLocation?: (city: string, radius: number) => void;
  children: ReactNode;
}) {
  const [narrowScreen, setNarrowScreen] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 920 : false,
  );

  useEffect(() => {
    const query = window.matchMedia("(max-width: 919px)");
    const update = () => setNarrowScreen(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const isMobile = viewMode === "mobile" || narrowScreen;
  const isPreviewFrame = viewMode === "mobile" && !narrowScreen;

  return (
    <ViewportContext.Provider
      value={{
        viewMode,
        theme,
        isMobile,
        isPreviewFrame,
        headerVisible,
        locationLabel,
        radiusKm,
        onShareFeedback,
        onChangeTheme,
        onChangeLocation,
      }}
    >
      {children}
    </ViewportContext.Provider>
  );
}

export function useViewport() {
  return useContext(ViewportContext);
}

export function useIsMobile(): boolean {
  return useContext(ViewportContext).isMobile;
}
