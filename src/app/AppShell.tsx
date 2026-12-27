import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import {
  AnimatePresence,
  domAnimation,
  LazyMotion,
  m,
  MotionConfig,
  useReducedMotion,
} from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import { Icon, RV_EASE } from "../components/common";
import { OpeningSkeletonOverlay, PageSkeleton } from "../skeleton";
import { AppBottomChrome, AppSideChrome, AppTopChrome } from "../components/navigation";
import PreviewBar from "../components/preview-bar";
import { ActionSheet } from "../components/sheets";
import { ThemeBlastOverlay, type ThemeBlastWave } from "./ThemeBlastOverlay";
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
  getClickBlastOrigin,
  ViewportProvider,
  useViewport,
  type FeedbackAction,
  type FeedbackOptions,
  type ThemeBlastOrigin,
} from "../lib/viewport";
import { isSection, pageRoutes, PATH_VIEWS, VIEW_PATHS } from "./routes";
import {
  getProjectById,
  getRandomProject,
  resolveProjectFromRoute,
  resolveProjectFromVideo,
} from "../lib/project-catalog";
import { getSelectedProjectId, setSelectedProjectId } from "../lib/project-config-store";
import { countUnreadNotifications, useInboxNotificationsStore } from "../lib/notifications-store";
import { recordWatchHistory } from "../lib/activity-store";
import { IMAGES, VIDEOS } from "../lib/assets";

import type { SettingsSectionId } from "../features/18-settings/data";
import VideoFeedHome from "../features/01-feed";
import { FeedReelsSlider } from "../features/01-feed/desktop";
import type { LinkedInVideoPost } from "../features/01-feed/data";
import AcrossTheIndiaHome from "../features/02-across-the-india";
import DiscoverHome from "../features/03-discover";
import VideoOpportunitiesHome from "../features/04-opportunities";
import SearchPage from "../features/05-search";
import VideoInsightsHome from "../features/06-insights";
import NotificationsPage from "../features/07-notifications";
import MyLists from "../features/08-upload-video";

const ProfilePage = lazy(() => import("../features/09-profile"));
const SecondaryResults = lazy(() => import("../features/11-secondary-market"));
const ProjectDetail = lazy(() => import("../features/12-project-detail"));
const ThirdPartyProfile = lazy(() => import("../features/16-third-party-profile"));
const ConnectionsPage = lazy(() => import("../features/17-connections"));
const SettingsPage = lazy(() => import("../features/18-settings"));
const RelatedVideosPage = lazy(() => import("../features/19-related-videos"));
const InsightDetailPage = lazy(() => import("../features/06-insights/detail"));
const RoutesPage = lazy(() => import("../features/routes"));
const LoginPage = lazy(() => import("../features/20-login"));
const CreateAccountPage = lazy(() => import("../features/21-create-account"));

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
  const { isMobile, isPreviewFrame, locationLabel, radiusKm, onShareFeedback, onChangeTheme } =
    useViewport();
  const reduceMotion = useReducedMotion();
  const [notifications] = useInboxNotificationsStore();
  const [mutedNotificationSources, setMutedNotificationSources] = useState<Set<string>>(
    () => new Set(),
  );

  const routePath =
    location.pathname.replace(/^\/(?:light|dark)\/(?:desktop|mobile)(?=\/|$)/, "") || "/feed";
  const routeSection = routePath.slice(1);
  const previousSection = (location.state as { active?: unknown } | null)?.active;
  const fromView = (location.state as { fromView?: View } | null)?.fromView;
  const fromPath = (location.state as { fromPath?: string } | null)?.fromPath;
  const thirdPartyAuthor = (
    location.state as {
      thirdPartyAuthor?: { name: string; role?: string; avatar?: string } | null;
    } | null
  )?.thirdPartyAuthor;
  const settingsSection = (
    location.state as {
      settingsSection?: SettingsSectionId;
    } | null
  )?.settingsSection;
  const insightTag = (location.state as { insightTag?: string } | null)?.insightTag;
  const insightInitialTab = (
    location.state as {
      insightInitialTab?: "overview" | "takeaways" | "images" | "related-videos" | "engage";
    } | null
  )?.insightInitialTab;
  const insightScrollToComments = Boolean(
    (location.state as { insightScrollToComments?: boolean } | null)?.insightScrollToComments,
  );
  const insightOpenVideo = Boolean(
    (location.state as { insightOpenVideo?: boolean } | null)?.insightOpenVideo,
  );
  const isProjectSubRoute = routePath === "/project" || routePath.startsWith("/project/");
  const isInsightDetailRoute =
    routePath === "/insights/read" ||
    routePath.startsWith("/insights/read/") ||
    (routePath.startsWith("/insights/") && routePath.length > "/insights/".length);
  const routeInsightSlug = routePath.startsWith("/insights/read/")
    ? decodeURIComponent(routePath.slice("/insights/read/".length))
    : routePath === "/insights/read"
      ? undefined
      : isInsightDetailRoute
        ? decodeURIComponent(routePath.slice("/insights/".length))
        : undefined;
  const active: Section = isInsightDetailRoute
    ? "insights"
    : isSection(routeSection)
      ? routeSection
      : isSection(previousSection)
        ? previousSection
        : "feed";
  const [, , routePropertyType, routeProjectSlug] = routePath.split("/");
  const view: View = isProjectSubRoute
    ? "project"
    : isInsightDetailRoute
      ? "insight-detail"
      : (PATH_VIEWS[routePath] ?? null);

  useEffect(() => {
    if (view !== "notifications") {
      setMutedNotificationSources((sources) => (sources.size ? new Set() : sources));
    }
  }, [view]);

  useEffect(() => {
    if (!isProjectSubRoute) return;
    const matched = resolveProjectFromRoute(routePropertyType, routeProjectSlug);
    if (matched) {
      setSelectedProjectId(matched.id);
    }
  }, [isProjectSubRoute, routeProjectSlug, routePropertyType]);

  const [saved, setSaved] = useState<Set<string>>(
    () =>
      new Set([
        "short02",
        "short-reel-01",
        "short-reel-02",
        "short-reel-03",
        "short-reel-04",
        "disc-p1",
        "disc-p2",
        "ins-06",
        "ins-07",
        "deal-04",
        "deal-05",
      ]),
  );
  const [sheet, setSheet] = useState<Sheet>(null);
  const [sidebarPinned, setSidebarPinned] = useState(false);
  const [likedReelIds, setLikedReelIds] = useState<Set<string>>(
    () => new Set(["short-reel-01", "disc-p1"]),
  );
  const [reelDeck, setReelDeck] = useState<{
    posts: readonly LinkedInVideoPost[];
    initialIndex: number;
  } | null>(null);

  const toggleLikedReel = useCallback((id: string) => {
    setLikedReelIds((curr) => {
      const next = new Set(curr);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const setView = useCallback(
    (destination: View) => {
      if (!destination) {
        navigate(`/${theme}/${viewMode}/${active}`);
        return;
      }
      if (destination === "project") {
        const selected = getProjectById(getSelectedProjectId());
        navigate(`/${theme}/${viewMode}/project/${selected.propertyType}`, {
          state: { active },
        });
        return;
      }
      navigate(`/${theme}/${viewMode}${VIEW_PATHS[destination]}`, { state: { active } });
    },
    [active, navigate, theme, viewMode],
  );

  const openThirdParty = useCallback(
    (origin: View, author?: { name: string; role?: string; avatar?: string }) => {
      navigate(`/${theme}/${viewMode}${VIEW_PATHS["third-party-profile"]}`, {
        state: {
          active,
          fromView: origin,
          fromPath: location.pathname,
          thirdPartyAuthor: author ?? null,
        },
      });
    },
    [active, location.pathname, navigate, theme, viewMode],
  );

  const openSettings = useCallback(
    (section?: SettingsSectionId, origin?: View) => {
      navigate(`/${theme}/${viewMode}${VIEW_PATHS.settings}`, {
        state: { active, fromView: origin, settingsSection: section },
      });
    },
    [active, navigate, theme, viewMode],
  );

  const openInsight = useCallback(
    (
      slug: string,
      origin?: View,
      openVideoFlag?: boolean,
      options?: {
        initialTab?: "overview" | "takeaways" | "images" | "related-videos" | "engage";
        scrollToComments?: boolean;
      },
    ) => {
      navigate(`/${theme}/${viewMode}/insights/read/${encodeURIComponent(slug)}`, {
        state: {
          active: "insights",
          fromView: origin,
          insightOpenVideo: Boolean(openVideoFlag),
          insightInitialTab: options?.initialTab,
          insightScrollToComments: Boolean(options?.scrollToComments),
        },
      });
    },
    [navigate, theme, viewMode],
  );

  const openSection = (section: Section) => {
    navigate(`/${theme}/${viewMode}/${section}`);
  };

  const openProjectType = useCallback(
    (propertyType: string) => {
      const matched = resolveProjectFromRoute(propertyType);
      if (matched) setSelectedProjectId(matched.id);
      navigate(`/${theme}/${viewMode}/project/${propertyType}`, { state: { active } });
    },
    [active, navigate, theme, viewMode],
  );

  const openRandomProject = useCallback(() => {
    const picked = getRandomProject(getSelectedProjectId());
    setSelectedProjectId(picked.id);
    navigate(`/${theme}/${viewMode}/project/${picked.propertyType}`, { state: { active } });
  }, [active, navigate, theme, viewMode]);

  const openVideo = useCallback(
    (kind: VideoKind, format: VideoFormat = "landscape", selected?: SelectedVideo) => {
      const matched = resolveProjectFromVideo(kind, selected);
      setSelectedProjectId(matched.id);
      const resolvedPoster = selected?.poster || matched.gallery?.[0]?.image || IMAGES.tower;
      const resolvedVideoSrc =
        selected?.videoSrc ||
        (format === "portrait" ? VIDEOS.feedBanner : VIDEOS.discoverPrimary);
      const resolvedTitle = selected?.title || matched.title;
      const resolvedCreator = selected?.creator || matched.builderName;
      const resolvedDuration = format === "portrait" ? "0:50" : "05:30";

      recordWatchHistory({
        targetId: selected?.title ? `${matched.id}-${selected.title}` : matched.id,
        title: resolvedTitle,
        creator: resolvedCreator,
        locationOrMeta: selected?.creatorMeta || matched.location,
        poster: resolvedPoster,
        videoSrc: resolvedVideoSrc,
        duration: resolvedDuration,
        format: format === "portrait" ? "portrait" : "landscape",
        sourceSection:
          kind === "opportunity" ? "Opportunities" : kind === "education" ? "Insights" : "Discover",
        progressPct: 35,
      });

      navigate(`/${theme}/${viewMode}/project/${matched.propertyType}`, {
        state: { active },
      });
    },
    [active, navigate, theme, viewMode],
  );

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
      completedSheet === "filters" &&
      view !== "secondary-results"
    ) {
      setView("secondary-results");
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
    unreadCount: countUnreadNotifications(
      notifications,
      view === "notifications" ? mutedNotificationSources : undefined,
    ),
    savedCount: saved.size,
    headerVisible,
    sidebarPinned,
    onToggleSidebarPin: () => setSidebarPinned((v) => !v),
    onSelectSection: openSection,
    onOpenLists: () => setView("lists"),
    onOpenProfile: () => setView("profile"),
    onLogout: () => {
      onShareFeedback("Signed out of Arjun Kapoor.");
      navigate(`/${theme}/${viewMode}/login`);
    },
    onOpenLocation: () => setSheet("location"),
    onNotify: () => setView("notifications"),
  };

  const skeletonVariant =
    view === "project" || view === "insight-detail"
      ? "detail"
      : view === "profile" || view === "third-party-profile"
        ? "profile"
        : view === "notifications" || view === "connections" || view === "settings"
          ? "list"
          : !view && active === "feed"
            ? "feed"
            : "grid";

  const mainRoutes = (
    <m.main
      key={routePath}
      initial={reduceMotion ? false : { opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.16, ease: RV_EASE }}
      className="flex-1 min-w-0"
    >
      <Suspense fallback={<PageSkeleton variant={skeletonVariant} />}>
        {view === "lists" && (
          <MyLists
            saved={saved}
            onBack={() => setView(null)}
            onCreate={() => setSheet("list")}
            onProject={openRandomProject}
            onVideo={() => openVideo("project")}
            onPublished={() => setView("profile")}
            onConfigureProject={() => openSettings("project-configuration", "lists")}
            onConfigureInsights={() => openSettings("insights-management", "lists")}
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
            onOpenProject={openRandomProject}
            onEnquire={() => openSettings("notifications", "profile")}
          />
        )}
        {view === "notifications" && (
          <NotificationsPage
            mutedSources={mutedNotificationSources}
            setMutedSources={setMutedNotificationSources}
            onBack={() => setView(null)}
            onProject={openRandomProject}
            onProperty={openRandomProject}
            onOpportunity={openRandomProject}
            onExpert={() => openThirdParty("notifications")}
            onVideo={() => openVideo("project")}
          />
        )}
        {view === "secondary-results" && (
          <SecondaryResults
            saved={saved}
            toggle={toggle}
            onBack={() => setView(null)}
            onProperty={openRandomProject}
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
            onEnquire={() => openSettings("notifications", "project")}
            onOpenProfile={(author) => openThirdParty("project", author)}
            onConfigure={() => openSettings("project-configuration", "project")}
          />
        )}
        {view === "third-party-profile" && (
          <ThirdPartyProfile
            author={thirdPartyAuthor}
            onBack={() =>
              fromPath && fromView === "insight-detail"
                ? navigate(fromPath, { state: { active: "insights", insightOpenVideo: true } })
                : setView(fromView === undefined ? "profile" : fromView)
            }
            onPlayVideo={() => openVideo("education")}
            onEnquire={() => openSettings("notifications", "third-party-profile")}
          />
        )}
        {view === "connections" && (
          <ConnectionsPage
            onBack={() => setView("profile")}
            onOpenThirdParty={() => setView("third-party-profile")}
            onEnquire={() => openSettings("notifications", "connections")}
          />
        )}
        {view === "settings" && (
          <SettingsPage
            onBack={() => setView(fromView === undefined ? "profile" : fromView)}
            onEditLocation={() => setSheet("location")}
            initialSection={settingsSection}
            onOpenProject={() => setView("project")}
            onOpenInsight={(slug, options) => openInsight(slug, "settings", true, options)}
            onOpenVideo={openVideo}
            onOpenReelDeck={(posts, initialIndex) => setReelDeck({ posts, initialIndex })}
            onOpenCommentSection={(target) => {
              if (target.sourceSection === "Insights") {
                openInsight(target.insightSlug || "", "settings", false, {
                  initialTab: "engage",
                  scrollToComments: true,
                });
              } else if (target.sourceSection === "Opportunities") {
                openSection("opportunities");
              } else {
                openSection("discover");
              }
            }}
            saved={saved}
            onToggleSave={toggle}
          />
        )}
        {view === "insight-detail" && (
          <InsightDetailPage
            slug={routeInsightSlug}
            initialMediaMode="video"
            initialTab={insightInitialTab}
            scrollToComments={insightScrollToComments}
            saved={saved}
            toggle={toggle}
            onBack={() =>
              fromView === "settings"
                ? openSettings("insights-management", "profile")
                : openSection("insights")
            }
            onOpenInsight={(slug, playVideo) => openInsight(slug, fromView, playVideo)}
            onSelectTag={(tag) =>
              navigate(`/${theme}/${viewMode}/insights`, {
                state: { active: "insights", insightTag: tag },
              })
            }
            onVideo={openVideo}
            onManageInsights={() => openSettings("insights-management", "insight-detail")}
            onOpenAuthor={(author) => openThirdParty("insight-detail", author)}
            onEnquire={() => openSettings("notifications", "insight-detail")}
          />
        )}
        {view === "related-videos" && (
          <RelatedVideosPage
            saved={saved}
            toggle={toggle}
            onBack={() => setView("project")}
            onVideo={(selected) => openVideo("project", "landscape", selected)}
          />
        )}
        {view === "routes" && <RoutesPage onBack={() => setView(null)} />}
        {view === "login" && (
          <LoginPage
            theme={theme}
            onLoginSuccess={(identifier) => {
              onShareFeedback(`Welcome back, ${identifier.split("@")[0] || "member"}.`);
              openSection("feed");
            }}
            onGoToCreateAccount={() => setView("create-account")}
            onForgotPassword={(identifier) =>
              onShareFeedback(`Reset link sent to ${identifier}.`)
            }
          />
        )}
        {view === "create-account" && (
          <CreateAccountPage
            theme={theme}
            onAccountCreated={(fullName) => {
              onShareFeedback(`Account created for ${fullName}.`);
              openSection("feed");
            }}
            onGoToLogin={() => setView("login")}
          />
        )}
        {!view && active === "feed" && (
          <VideoFeedHome
            saved={saved}
            toggle={toggle}
            onVideo={openVideo}
            onProject={openRandomProject}
            onLocation={() => setSheet("location")}
            onCreateFeed={() => setSheet("feed")}
            onOpenThirdParty={() => openThirdParty(null)}
            onOpenOwnProfile={() => setView("profile")}
            previewPaused={false}
          />
        )}
        {!view && active === "across-the-india" && (
          <AcrossTheIndiaHome
            saved={saved}
            toggle={toggle}
            onVideo={openVideo}
            onProject={openRandomProject}
            onProperty={openRandomProject}
            onLocation={() => setSheet("location")}
            onEnquire={() => openSettings("notifications", null)}
            previewPaused={false}
          />
        )}
        {!view && active === "discover" && (
          <DiscoverHome
            saved={saved}
            toggle={toggle}
            onVideo={openVideo}
            onProject={openRandomProject}
            onProperty={openRandomProject}
            onEnquire={() => openSettings("notifications", null)}
            onOpenProfile={(author) => openThirdParty(null, author)}
            previewPaused={false}
          />
        )}
        {!view && active === "opportunities" && (
          <VideoOpportunitiesHome
            saved={saved}
            toggle={toggle}
            onVideo={openVideo}
            onOpportunity={(propertyType) =>
              propertyType ? openProjectType(propertyType) : openRandomProject()
            }
            onEnquire={() => openSettings("notifications", null)}
            previewPaused={false}
          />
        )}
        {!view && active === "search" && (
          <SearchPage
            saved={saved}
            toggle={toggle}
            onVideo={openVideo}
            onProject={openRandomProject}
            onProperty={openRandomProject}
            onLocation={() => setSheet("location")}
            onExpert={() => openThirdParty(null)}
          />
        )}
        {!view && active === "insights" && (
          <VideoInsightsHome
            saved={saved}
            toggle={toggle}
            onVideo={openVideo}
            onOpenInsight={(slug, playVideo) => openInsight(slug, null, playVideo)}
            onManageInsights={() => openSettings("insights-management", null)}
            onOpenAuthor={(author) => openThirdParty(null, author)}
            onEnquire={() => openSettings("notifications", null)}
            initialTag={insightTag}
            previewPaused={false}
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
            onThemeChange={(nextTheme, origin) => onChangeTheme?.(nextTheme, origin)}
            view={routePath}
            onViewChange={(path) => navigate(`/${theme}/${viewMode}${path}`, { state: { active } })}
            onClose={() => setHeaderVisible(false)}
          />
        )}
      </AnimatePresence>

      {isPreviewFrame ? (
        view === "login" || view === "create-account" ? (
          <div className="rv-device-stage">{mainRoutes}</div>
        ) : (
          <>
            <div className="rv-device-stage">
              <AppTopChrome {...navProps} />
              {mainRoutes}
            </div>
            <AppBottomChrome {...navProps} />
          </>
        )
      ) : view === "login" || view === "create-account" ? (
        <div className="min-h-screen flex flex-col">{mainRoutes}</div>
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

      {reelDeck && (
        <FeedReelsSlider
          posts={reelDeck.posts}
          initialIndex={reelDeck.initialIndex}
          likedIds={likedReelIds}
          onToggleLike={toggleLikedReel}
          saved={saved}
          toggle={toggle}
          onProject={() => {
            setReelDeck(null);
            openRandomProject();
          }}
          onOpenThirdParty={() => {
            setReelDeck(null);
            openThirdParty("settings");
          }}
          onClose={() => setReelDeck(null)}
        />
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
              if (target === "property") {
                openProjectType("flats");
              } else {
                setView(target);
              }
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
  const navigate = useNavigate();
  const location = useLocation();
  const [headerVisible, setHeaderVisible] = useState(true);
  const [locationLabel, setLocationLabel] = useState("Hyderabad");
  const [radiusKm, setRadiusKm] = useState(25);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [blastWave, setBlastWave] = useState<ThemeBlastWave | null>(null);
  const toastTimerRef = useRef<number | undefined>(undefined);
  const blastTimerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      if (blastTimerRef.current) window.clearTimeout(blastTimerRef.current);
    };
  }, []);

  const handleThemeChange = useCallback(
    (nextTheme: AppTheme, origin?: ThemeBlastOrigin) => {
      if (nextTheme === theme) return;
      const routePath =
        location.pathname.replace(/^\/(?:light|dark)\/(?:desktop|mobile)(?=\/|$)/, "") || "/feed";
      const existingState = (location.state as Record<string, unknown> | null) ?? {};
      const nextState =
        routePath === "/settings"
          ? { ...existingState, settingsSection: "property-preferences" }
          : existingState;
      const targetUrl = `/${nextTheme}/${viewMode}${routePath}`;

      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

      if (prefersReduced || typeof window === "undefined") {
        navigate(targetUrl, { state: nextState });
        return;
      }

      const resolvedOrigin = origin ?? getClickBlastOrigin();
      const endRadius = Math.hypot(
        Math.max(resolvedOrigin.x, window.innerWidth - resolvedOrigin.x),
        Math.max(resolvedOrigin.y, window.innerHeight - resolvedOrigin.y),
      );

      const doc = document as Document & {
        startViewTransition?: (callback: () => void) => {
          ready: Promise<void>;
          finished: Promise<void>;
        };
      };

      const hasViewTransition = typeof doc.startViewTransition === "function";

      if (blastTimerRef.current) window.clearTimeout(blastTimerRef.current);

      if (hasViewTransition) {
        try {
          const transition = doc.startViewTransition!(() => {
            flushSync(() => {
              setBlastWave({
                id: Date.now(),
                x: resolvedOrigin.x,
                y: resolvedOrigin.y,
                endRadius,
                targetTheme: nextTheme,
                useFallbackCurtain: false,
              });
              navigate(targetUrl, { state: nextState });
            });
          });
          transition.ready
            .then(() => {
              document.documentElement.animate(
                {
                  clipPath: [
                    `circle(0px at ${resolvedOrigin.x}px ${resolvedOrigin.y}px)`,
                    `circle(${endRadius}px at ${resolvedOrigin.x}px ${resolvedOrigin.y}px)`,
                  ],
                  filter: ["brightness(1.16) contrast(1.06)", "brightness(1) contrast(1)"],
                },
                {
                  duration: 660,
                  easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                  pseudoElement: "::view-transition-new(root)",
                },
              );
              document.documentElement.animate(
                {
                  scale: ["1", "0.99"],
                  filter: ["brightness(1)", "brightness(0.86)"],
                },
                {
                  duration: 660,
                  easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                  pseudoElement: "::view-transition-old(root)",
                },
              );
              document.documentElement.animate(
                {
                  scale: ["0.2", `${Math.max(18, Math.round(endRadius / 18))}`],
                  opacity: [0.95, 0.65, 0],
                },
                {
                  duration: 640,
                  easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                  pseudoElement: "::view-transition-group(theme-blast-ring)",
                },
              );
            })
            .catch(() => {});
          blastTimerRef.current = window.setTimeout(() => {
            setBlastWave(null);
          }, 720);
          return;
        } catch {}
      }

      setBlastWave({
        id: Date.now(),
        x: resolvedOrigin.x,
        y: resolvedOrigin.y,
        endRadius,
        targetTheme: nextTheme,
        useFallbackCurtain: true,
      });
      blastTimerRef.current = window.setTimeout(() => {
        setBlastWave(null);
      }, 780);
      navigate(targetUrl, { state: nextState });
    },
    [location.pathname, location.state, navigate, theme, viewMode],
  );

  const handleLocationChange = useCallback((city: string, radius: number) => {
    setLocationLabel(city);
    setRadiusKm(radius);
  }, []);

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
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation}>
        <ViewportProvider
          viewMode={viewMode}
          theme={theme}
          headerVisible={headerVisible}
          locationLabel={locationLabel}
          radiusKm={radiusKm}
          onShareFeedback={showToast}
          onChangeTheme={handleThemeChange}
          onChangeLocation={handleLocationChange}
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
          <ThemeBlastOverlay wave={blastWave} />
        </ViewportProvider>
      </LazyMotion>
    </MotionConfig>
  );
}

let openingSplashShown = false;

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
  const [openingLoading, setOpeningLoading] = useState(() => !openingSplashShown);

  useEffect(() => {
    if (!openingLoading) return;
    openingSplashShown = true;
    const reduced =
      typeof window !== "undefined" &&
      Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
    const timer = window.setTimeout(() => setOpeningLoading(false), reduced ? 180 : 620);
    return () => window.clearTimeout(timer);
  }, [openingLoading]);

  return (
    <div
      data-theme={theme}
      className={`rv-shell ${isPreviewFrame ? "is-preview-backdrop" : ""} ${
        !headerVisible ? "header-hidden" : ""
      }`}
    >
      <OpeningSkeletonOverlay theme={theme} visible={openingLoading} />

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
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18, ease: RV_EASE }}
            role="status"
            className="fixed bottom-24 lg:bottom-7 left-1/2 -translate-x-1/2 z-[150] pl-4 pr-3 py-2.5 rounded-full bg-[#12141e]/92 backdrop-blur-md text-white border border-white/15 shadow-[var(--shadow-lg)] inline-flex items-center gap-3 text-[13px] font-medium whitespace-nowrap max-w-[92vw]"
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
