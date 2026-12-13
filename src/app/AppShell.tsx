import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  domAnimation,
  LazyMotion,
  m,
  useReducedMotion,
} from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import { Icon } from "../components/common";
import { AppBottomChrome, AppSideChrome, AppTopChrome } from "../components/navigation";
import PreviewBar from "../components/preview-bar";
import { ActionSheet } from "../components/sheets";
import { InlineExpandedPlayer } from "../components/video-stage";
import type {
  AppTheme,
  Section,
  SelectedVideo,
  Sheet,
  VideoFormat,
  VideoKind,
  View,
  ViewMode,
} from "../lib/types";
import {
  ViewportProvider,
  useViewport,
  type FeedbackAction,
  type FeedbackOptions,
} from "../lib/viewport";
import { isSection, pageRoutes, PATH_VIEWS, VIEW_PATHS } from "./routes";

import VideoFeedHome from "../features/01-feed";
import AcrossTheIndiaHome from "../features/02-across-the-india";
import DiscoverHome from "../features/03-discover";
import VideoOpportunitiesHome from "../features/04-opportunities";
import SearchPage from "../features/05-search";
import VideoInsightsHome from "../features/06-insights";
import NotificationsPage from "../features/07-notifications";
import MyLists from "../features/08-upload-video";

const ProfilePage = lazy(() => import("../features/09-profile"));
const PrimaryResults = lazy(() => import("../features/10-primary-market"));
const SecondaryResults = lazy(() => import("../features/11-secondary-market"));
const ProjectDetail = lazy(() => import("../features/12-project-detail"));
const PropertyDetail = lazy(() => import("../features/13-property-detail"));
const OpportunityDetail = lazy(() => import("../features/14-opportunity-detail"));
const ExpertProfile = lazy(() => import("../features/15-expert-profile"));
const ThirdPartyProfile = lazy(() => import("../features/16-third-party-profile"));
const ConnectionsPage = lazy(() => import("../features/17-connections"));
const SettingsPage = lazy(() => import("../features/18-settings"));
const RoutesPage = lazy(() => import("../features/routes"));

function ShellLayout({
  theme,
  viewMode,
  headerVisible,
  setHeaderVisible,
  onLocationApplied,
}: {
  theme: AppTheme;
  viewMode: ViewMode;
  headerVisible: boolean;
  setHeaderVisible: React.Dispatch<React.SetStateAction<boolean>>;
  onLocationApplied: (city: string, radius: number) => void;
}) {
  const location = useLocation();
  const navigate = useNavigate();
  const { isMobile, isPreviewFrame, locationLabel, radiusKm, onShareFeedback } = useViewport();
  const reduceMotion = useReducedMotion();

  const routePath =
    location.pathname.replace(/^\/(?:light|dark)\/(?:desktop|mobile)(?=\/|$)/, "") || "/feed";
  const routeSection = routePath.slice(1);
  const previousSection = (location.state as { active?: unknown } | null)?.active;
  const fromView = (location.state as { fromView?: View } | null)?.fromView;
  const settingsSection = (
    location.state as {
      settingsSection?: "project-configuration";
    } | null
  )?.settingsSection;
  const active: Section = isSection(routeSection)
    ? routeSection
    : isSection(previousSection)
      ? previousSection
      : "feed";
  const view: View = PATH_VIEWS[routePath] ?? null;

  const [saved, setSaved] = useState<Set<string>>(() => new Set(["short02"]));
  const [inlineVideo, setInlineVideo] = useState<{
    kind: VideoKind;
    format: VideoFormat;
    selected?: SelectedVideo;
  } | null>(null);
  const [sheet, setSheet] = useState<Sheet>(null);
  const [sidebarPinned, setSidebarPinned] = useState(false);
  const browsingScroll = useRef(0);
  const inlinePlayerRef = useRef<HTMLDivElement>(null);

  const setView = useCallback(
    (destination: View) => {
      if (!destination) {
        navigate(`/${theme}/${viewMode}/${active}`);
        return;
      }
      navigate(`/${theme}/${viewMode}${VIEW_PATHS[destination]}`, { state: { active } });
    },
    [active, navigate, theme, viewMode],
  );

  const openThirdParty = useCallback(
    (origin: View) => {
      navigate(`/${theme}/${viewMode}${VIEW_PATHS["third-party-profile"]}`, {
        state: { active, fromView: origin },
      });
    },
    [active, navigate, theme, viewMode],
  );

  const openSettings = useCallback(
    (section?: "project-configuration", origin?: View) => {
      navigate(`/${theme}/${viewMode}${VIEW_PATHS.settings}`, {
        state: { active, fromView: origin, settingsSection: section },
      });
    },
    [active, navigate, theme, viewMode],
  );

  const openSection = (section: Section) => {
    setInlineVideo(null);
    navigate(`/${theme}/${viewMode}/${section}`);
  };

  const openVideo = (
    kind: VideoKind,
    format: VideoFormat = "landscape",
    selected?: SelectedVideo,
  ) => {
    browsingScroll.current = window.scrollY;
    setInlineVideo({ kind, format, selected });
    window.requestAnimationFrame(() =>
      inlinePlayerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
    );
  };

  const closeInlineVideo = () => {
    setInlineVideo(null);
    window.requestAnimationFrame(() => window.scrollTo({ top: browsingScroll.current }));
  };

  const openInlineDetail = (destination: "project" | "property" | "expert") => {
    setInlineVideo(null);
    setView(destination);
  };

  const handleSheetSuccess = (
    message: string,
    locationUpdate?: { city: string; radius: number },
  ) => {
    const completedSheet = sheet;
    setSheet(null);
    if (locationUpdate) {
      onLocationApplied(locationUpdate.city, locationUpdate.radius);
    }
    if (
      (completedSheet === "location" || completedSheet === "filters") &&
      view !== "primary-results" &&
      view !== "secondary-results"
    ) {
      setView("primary-results");
    }
    onShareFeedback(message);
  };

  const toggle = (id: string) => {
    setSaved((current) => {
      const next = new Set(current);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [active, view]);

  useEffect(() => {
    const listener = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setInlineVideo(null);
        navigate(`/${theme}/${viewMode}/search`);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "m") {
        e.preventDefault();
        setHeaderVisible((v) => !v);
      }
    };
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, [navigate, setHeaderVisible, theme, viewMode]);

  const navProps = {
    active,
    currentView: view,
    savedCount: saved.size,
    headerVisible,
    sidebarPinned,
    onToggleSidebarPin: () => setSidebarPinned((v) => !v),
    onSelectSection: openSection,
    onOpenLists: () => setView("lists"),
    onOpenProfile: () => setView("profile"),
    onLogout: () => onShareFeedback("Signed out of Arjun Kapoor."),
    onOpenLocation: () => setSheet("location"),
    onNotify: () => setView("notifications"),
  };

  const mainRoutes = (
    <m.main
      key={location.pathname}
      initial={reduceMotion ? false : { opacity: 0.88, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.13, ease: [0.22, 1, 0.36, 1] }}
      className="flex-1 min-w-0"
    >
      <Suspense fallback={null}>
        {inlineVideo && (
          <div ref={inlinePlayerRef}>
            <InlineExpandedPlayer
              kind={inlineVideo.kind}
              format={inlineVideo.format}
              selected={inlineVideo.selected}
              saved={saved}
              toggle={toggle}
              onClose={closeInlineVideo}
              onProject={() => openInlineDetail("project")}
              onProperty={() => openInlineDetail("property")}
              onExpert={() => openInlineDetail("expert")}
              onEnquire={() => setSheet("enquiry")}
              onSelectRelated={(kind) => setInlineVideo({ kind, format: "landscape" })}
            />
          </div>
        )}

        {view === "lists" && (
          <MyLists
            saved={saved}
            onBack={() => setView(null)}
            onCreate={() => setSheet("list")}
            onProject={() => setView("project")}
            onVideo={() => openVideo("project")}
            onPublished={() => setView("profile")}
          />
        )}
        {view === "profile" && (
          <ProfilePage
            saved={saved}
            onBack={() => setView(null)}
            onEditLocation={() => setSheet("location")}
            onOpenLists={() => setView("lists")}
            onOpenThirdParty={() => setView("third-party-profile")}
            onOpenConnections={() => setView("connections")}
            onOpenSettings={() => setView("settings")}
            onPlayVideo={() => openVideo("project")}
            onOpenProject={() => setView("project")}
            onEnquire={() => setSheet("enquiry")}
          />
        )}
        {view === "notifications" && (
          <NotificationsPage
            onBack={() => setView(null)}
            onProject={() => setView("project")}
            onProperty={() => setView("property")}
            onOpportunity={() => setView("opportunity")}
            onExpert={() => setView("expert")}
            onVideo={() => openVideo("project")}
          />
        )}
        {view === "primary-results" && (
          <PrimaryResults
            saved={saved}
            toggle={toggle}
            onBack={() => setView(null)}
            onProject={() => setView("project")}
            onVideo={(selected) => openVideo("project", "landscape", selected)}
            onFilters={() => setSheet("filters")}
            onEnquire={() => setSheet("enquiry")}
            onConfigure={() => openSettings("project-configuration", "primary-results")}
          />
        )}
        {view === "secondary-results" && (
          <SecondaryResults
            saved={saved}
            toggle={toggle}
            onBack={() => setView(null)}
            onProperty={() => setView("property")}
            onVideo={() => openVideo("property")}
            onFilters={() => setSheet("filters")}
          />
        )}
        {view === "project" && (
          <ProjectDetail
            saved={saved}
            toggle={toggle}
            onBack={() => setView(null)}
            onVideo={(selected) => openVideo("project", "landscape", selected)}
            onEnquire={() => setSheet("enquiry")}
            onConfigure={() => openSettings("project-configuration", "project")}
            onOpenListing={() => setView("primary-results")}
          />
        )}
        {view === "property" && (
          <PropertyDetail
            saved={saved}
            toggle={toggle}
            onBack={() => setView(null)}
            onVideo={() => openVideo("property")}
            onEnquire={() => setSheet("enquiry")}
          />
        )}
        {view === "opportunity" && (
          <OpportunityDetail
            saved={saved}
            toggle={toggle}
            onBack={() => setView(null)}
            onEnquire={() => setSheet("enquiry")}
          />
        )}
        {view === "expert" && (
          <ExpertProfile
            saved={saved}
            toggle={toggle}
            onBack={() => setView(null)}
            onVideo={() => openVideo("education")}
            onConsult={() => setSheet("enquiry")}
          />
        )}
        {view === "third-party-profile" && (
          <ThirdPartyProfile
            onBack={() => setView(fromView === undefined ? "profile" : fromView)}
            onPlayVideo={() => openVideo("education")}
            onEnquire={() => setSheet("enquiry")}
          />
        )}
        {view === "connections" && (
          <ConnectionsPage
            onBack={() => setView("profile")}
            onOpenThirdParty={() => setView("third-party-profile")}
            onEnquire={() => setSheet("enquiry")}
          />
        )}
        {view === "settings" && (
          <SettingsPage
            onBack={() => setView(fromView === undefined ? "profile" : fromView)}
            onEditLocation={() => setSheet("location")}
            initialSection={settingsSection}
            onOpenListing={() => setView("primary-results")}
            onOpenProject={() => setView("project")}
          />
        )}
        {view === "routes" && <RoutesPage onBack={() => setView(null)} />}
        {!view && active === "feed" && (
          <VideoFeedHome
            saved={saved}
            toggle={toggle}
            onVideo={openVideo}
            onProject={() => setView("project")}
            onLocation={() => setSheet("location")}
            onCreateFeed={() => setSheet("feed")}
            onOpenThirdParty={() => openThirdParty(null)}
            onOpenOwnProfile={() => setView("profile")}
            previewPaused={Boolean(inlineVideo)}
          />
        )}
        {!view && active === "across-the-india" && (
          <AcrossTheIndiaHome
            saved={saved}
            toggle={toggle}
            onVideo={openVideo}
            onProject={() => setView("project")}
            onProperty={() => setView("property")}
            onLocation={() => setSheet("location")}
            onEnquire={() => setSheet("enquiry")}
            previewPaused={Boolean(inlineVideo)}
          />
        )}
        {!view && active === "discover" && (
          <DiscoverHome
            saved={saved}
            toggle={toggle}
            onVideo={openVideo}
            onProject={() => setView("project")}
            onProperty={() => setView("property")}
            onEnquire={() => setSheet("enquiry")}
            previewPaused={Boolean(inlineVideo)}
          />
        )}
        {!view && active === "opportunities" && (
          <VideoOpportunitiesHome
            saved={saved}
            toggle={toggle}
            onVideo={openVideo}
            onOpportunity={() => setView("opportunity")}
            onEnquire={() => setSheet("enquiry")}
            previewPaused={Boolean(inlineVideo)}
          />
        )}
        {!view && active === "search" && (
          <SearchPage
            saved={saved}
            toggle={toggle}
            onVideo={openVideo}
            onProject={() => setView("project")}
            onProperty={() => setView("property")}
            onLocation={() => setSheet("location")}
            onExpert={() => setView("expert")}
          />
        )}
        {!view && active === "insights" && (
          <VideoInsightsHome
            saved={saved}
            toggle={toggle}
            onVideo={openVideo}
            onExpert={() => setView("expert")}
            previewPaused={Boolean(inlineVideo)}
          />
        )}
      </Suspense>
    </m.main>
  );

  return (
    <>
      <AnimatePresence initial={false}>
        {headerVisible && (
          <PreviewBar
            key="preview-bar"
            viewMode={viewMode}
            theme={theme}
            routes={pageRoutes}
            onViewModeChange={(nextMode) =>
              navigate(`/${theme}/${nextMode}${routePath}`, { state: { active } })
            }
            onThemeChange={(nextTheme) =>
              navigate(`/${nextTheme}/${viewMode}${routePath}`, { state: { active } })
            }
            view={routePath}
            onViewChange={(path) => navigate(`/${theme}/${viewMode}${path}`, { state: { active } })}
            onClose={() => setHeaderVisible(false)}
          />
        )}
      </AnimatePresence>

      {isPreviewFrame ? (
        <div className="rv-device-stage">
          <AppTopChrome {...navProps} />
          {mainRoutes}
          <AppBottomChrome {...navProps} />
        </div>
      ) : isMobile ? (
        <div className="min-h-screen flex flex-col">
          <AppTopChrome {...navProps} />
          {mainRoutes}
          <AppBottomChrome {...navProps} />
        </div>
      ) : (
        <div className="rv-desktop-workspace">
          <AppSideChrome {...navProps} />
          <div className={`rv-desktop-main ${sidebarPinned ? "is-sidebar-pinned" : ""}`}>
            <AppTopChrome {...navProps} />
            {mainRoutes}
          </div>
        </div>
      )}

      <AnimatePresence>
        {sheet && (
          <ActionSheet
            key={sheet}
            type={sheet}
            initialCity={locationLabel}
            initialRadius={radiusKm}
            close={() => setSheet(null)}
            onSuccess={handleSheetSuccess}
            onSearchNavigate={(target) => {
              if (target === "location") {
                setSheet("location");
                return;
              }
              setSheet(null);
              setView(target);
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
}

interface ToastState {
  message: string;
  action?: FeedbackAction;
}

export default function AppShell({ theme, viewMode }: { theme: AppTheme; viewMode: ViewMode }) {
  const [headerVisible, setHeaderVisible] = useState(true);
  const [locationLabel, setLocationLabel] = useState("Mumbai");
  const [radiusKm, setRadiusKm] = useState(25);
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimerRef = useRef<number | undefined>(undefined);

  const showToast = useCallback((message: string, options?: FeedbackOptions) => {
    setToast({ message, action: options?.action });
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    const duration = options?.durationMs ?? (options?.action ? 7000 : 3200);
    toastTimerRef.current = window.setTimeout(() => setToast(null), duration);
  }, []);

  const handleToastAction = useCallback(() => {
    const fn = toast?.action?.onAction;
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    setToast(null);
    fn?.();
  }, [toast]);

  return (
    <LazyMotion features={domAnimation}>
      <ViewportProvider
        viewMode={viewMode}
        theme={theme}
        headerVisible={headerVisible}
        locationLabel={locationLabel}
        radiusKm={radiusKm}
        onShareFeedback={showToast}
      >
        <ShellOuter
          theme={theme}
          viewMode={viewMode}
          headerVisible={headerVisible}
          setHeaderVisible={setHeaderVisible}
          toast={toast}
          onToastAction={handleToastAction}
          onLocationApplied={(city, radius) => {
            setLocationLabel(city);
            setRadiusKm(radius);
          }}
        />
      </ViewportProvider>
    </LazyMotion>
  );
}

function ShellOuter({
  theme,
  viewMode,
  headerVisible,
  setHeaderVisible,
  toast,
  onToastAction,
  onLocationApplied,
}: {
  theme: AppTheme;
  viewMode: ViewMode;
  headerVisible: boolean;
  setHeaderVisible: React.Dispatch<React.SetStateAction<boolean>>;
  toast: ToastState | null;
  onToastAction: () => void;
  onLocationApplied: (city: string, radius: number) => void;
}) {
  const { isPreviewFrame } = useViewport();

  return (
    <div
      data-theme={theme}
      className={`rv-shell ${isPreviewFrame ? "is-preview-backdrop" : ""} ${
        !headerVisible ? "header-hidden" : ""
      }`}
    >

      <div className="rv-ambient-canvas" aria-hidden="true">
        <span className="rv-ambient-orb rv-ambient-orb-1" />
        <span className="rv-ambient-orb rv-ambient-orb-2" />
        <span className="rv-ambient-orb rv-ambient-orb-3" />
        <span className="rv-ambient-orb rv-ambient-orb-4" />
      </div>

      <ShellLayout
        theme={theme}
        viewMode={viewMode}
        headerVisible={headerVisible}
        setHeaderVisible={setHeaderVisible}
        onLocationApplied={onLocationApplied}
      />

      <AnimatePresence>
        {toast && (
          <m.div
            key={toast.message}
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 460, damping: 32 }}
            role="status"
            className="fixed bottom-24 lg:bottom-7 left-1/2 -translate-x-1/2 z-[150] pl-4 pr-3 py-2.5 rounded-full bg-[#12141e]/88 backdrop-blur-2xl text-white border border-white/22 shadow-[0_18px_48px_rgba(0,0,0,0.38),inset_0_1px_0_rgba(255,255,255,0.22)] inline-flex items-center gap-3 text-[13px] font-medium whitespace-nowrap max-w-[92vw]"
          >
            <span className="w-5 h-5 rounded-full bg-white text-[#0d7a3e] grid place-items-center shrink-0">
              <Icon name="check" size={12} />
            </span>
            <span className="truncate pr-1">{toast.message}</span>
            {toast.action && (
              <button
                type="button"
                onClick={onToastAction}
                className="h-7 px-3 rounded-full bg-white text-[#c81e32] hover:bg-[#fff5f6] text-[11.5px] font-bold inline-flex items-center gap-1 cursor-pointer transition shrink-0"
              >
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 7v6h6" />
                  <path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13" />
                </svg>
                <span>{toast.action.label}</span>
              </button>
            )}
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
