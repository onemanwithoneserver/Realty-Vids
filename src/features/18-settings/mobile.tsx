import { useEffect, useRef, useState, type MutableRefObject } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Icon, Modern3DTabIcon, RV_EASE } from "../../components/common";
import { useViewport } from "../../lib/viewport";
import { SettingsEditProfile } from "./01-edit-profile";
import { SettingsNotifications } from "./02-notifications";
import { SettingsPrivacyBlocked } from "./03-privacy-blocked";
import { SettingsMessagesEnquiries } from "./04-messages-enquiries";
import { SettingsPropertyPreferences } from "./05-property-preferences";
import { SettingsReraVerification } from "./06-rera-verification";
import { SettingsProjectConfiguration } from "./07-project-configuration";
import { SettingsInsightsManagement } from "./08-insights-management";
import { SettingsOpportunitiesManagement } from "./09-opportunities-management";
import { SettingsActivity } from "./10-activity";
import { SettingsAuthentication } from "./11-authentication";
import type { SelectedVideo, VideoFormat, VideoKind } from "../../lib/types";
import {
  ALL_SETTINGS_ITEMS,
  getSetting3DIcon,
  useSettingsState,
  type SettingsPageProps,
  type SettingsSectionId,
} from "./data";

function MobileSettingsDetail({
  section,
  locationLabel,
  radiusKm,
  onEditLocation,
  onFeedback,
  onOpenListing,
  onOpenProject,
  onOpenInsight,
  onOpenVideo,
  onOpenReelDeck,
  onOpenCommentSection,
  saved,
  onToggleSave,
  backHandlerRef,
  headerAddRef,
  onBrowseModeChange,
}: {
  section: SettingsSectionId;
  locationLabel: string;
  radiusKm: number;
  onEditLocation: () => void;
  onFeedback: (msg: string) => void;
  onOpenListing?: () => void;
  onOpenProject?: () => void;
  onOpenInsight?: SettingsPageProps["onOpenInsight"];
  onOpenVideo?: SettingsPageProps["onOpenVideo"];
  onOpenReelDeck?: SettingsPageProps["onOpenReelDeck"];
  onOpenCommentSection?: SettingsPageProps["onOpenCommentSection"];
  saved?: Set<string>;
  onToggleSave?: (id: string) => void;
  backHandlerRef: MutableRefObject<(() => boolean) | null>;
  headerAddRef: MutableRefObject<(() => void) | null>;
  onBrowseModeChange: (isBrowse: boolean) => void;
}) {
  switch (section) {
    case "edit-profile":
      return <SettingsEditProfile onFeedback={onFeedback} />;
    case "authentication":
      return <SettingsAuthentication onFeedback={onFeedback} />;
    case "saved":
    case "history":
    case "comments":
    case "polls":
      return (
        <SettingsActivity
          sectionMode={section}
          saved={saved}
          onToggleSave={onToggleSave}
          onOpenVideo={onOpenVideo}
          onOpenInsight={onOpenInsight}
          onOpenReelDeck={onOpenReelDeck}
          onOpenCommentSection={onOpenCommentSection}
          onFeedback={onFeedback}
        />
      );
    case "notifications":
      return (
        <SettingsNotifications
          onFeedback={onFeedback}
          backHandlerRef={backHandlerRef}
          headerAddRef={headerAddRef}
          onBrowseModeChange={onBrowseModeChange}
        />
      );
    case "privacy-blocked":
      return <SettingsPrivacyBlocked onFeedback={onFeedback} />;
    case "messages-enquiries":
      return <SettingsMessagesEnquiries onFeedback={onFeedback} />;
    case "property-preferences":
      return (
        <SettingsPropertyPreferences
          locationLabel={locationLabel}
          radiusKm={radiusKm}
          onEditLocation={onEditLocation}
          onFeedback={onFeedback}
        />
      );
    case "rera-verification":
      return <SettingsReraVerification onFeedback={onFeedback} />;
    case "project-configuration":
      return (
        <SettingsProjectConfiguration
          onFeedback={onFeedback}
          onPreviewListing={onOpenListing}
          onPreviewProject={onOpenProject}
          backHandlerRef={backHandlerRef}
          headerAddRef={headerAddRef}
          onBrowseModeChange={onBrowseModeChange}
        />
      );
    case "insights-management":
      return (
        <SettingsInsightsManagement
          onFeedback={onFeedback}
          onPreviewInsight={onOpenInsight}
          saved={saved}
          onToggleSave={onToggleSave}
          backHandlerRef={backHandlerRef}
          headerAddRef={headerAddRef}
          onBrowseModeChange={onBrowseModeChange}
        />
      );
    case "opportunities-management":
      return (
        <SettingsOpportunitiesManagement
          onFeedback={onFeedback}
          saved={saved}
          onToggleSave={onToggleSave}
          backHandlerRef={backHandlerRef}
          headerAddRef={headerAddRef}
          onBrowseModeChange={onBrowseModeChange}
        />
      );
  }
}

export function MobileSettings({
  onBack,
  onEditLocation,
  initialSection,
  onOpenListing,
  onOpenProject,
  onOpenInsight,
  onOpenVideo,
  onOpenReelDeck,
  onOpenCommentSection,
  saved,
  onToggleSave,
}: SettingsPageProps) {
  const { locationLabel, radiusKm, onShareFeedback } = useViewport();
  const state = useSettingsState(initialSection);
  const detailBackRef = useRef<(() => boolean) | null>(null);
  const headerAddRef = useRef<(() => void) | null>(null);
  const [showProjectAdd, setShowProjectAdd] = useState(true);

  const activeMeta = state.mobileDetail
    ? ALL_SETTINGS_ITEMS.find((item) => item.id === state.mobileDetail) ?? null
    : null;

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [state.mobileDetail]);

  return (
    <section className="rv-page-mobile !pt-0 !px-0 !pb-[calc(var(--mobile-tabbar-h)/2+6px)] min-h-full bg-white dark:bg-[var(--bg-elevated)]">
      <header className="rv-mobile-sticky-tabs px-2.5 py-2 bg-white/95 dark:bg-[var(--bg-elevated)]/95 backdrop-blur-md flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => {
              if (detailBackRef.current?.()) {
                return;
              }
              if (state.mobileDetail) {
                state.setMobileDetail(null);
              } else {
                onBack();
              }
            }}
            aria-label={state.mobileDetail ? "Back to settings" : "Back"}
            className="w-8 h-8 rounded-full bg-[#f4f6f9] dark:bg-white/[0.08] text-[var(--text-primary)] grid place-items-center shrink-0 active:scale-95 transition"
          >
            <Icon name="back" size={14} />
          </button>
          <h1 className="text-[17px] font-bold tracking-[-0.015em] text-[var(--text-primary)] truncate">
            {activeMeta ? activeMeta.label : "Settings"}
          </h1>
        </div>

        {(state.mobileDetail === "project-configuration" ||
          state.mobileDetail === "notifications" ||
          state.mobileDetail === "insights-management" ||
          state.mobileDetail === "opportunities-management") &&
          showProjectAdd && (
          <button
            type="button"
            onClick={() => headerAddRef.current?.()}
            className="h-8 px-3 rounded-full text-[12px] font-medium inline-flex items-center gap-1 shrink-0 transition rv-pressable bg-[#c81e32] text-white shadow-[0_3px_10px_rgba(200,30,50,0.22)]"
          >
            <Icon name="plus" size={13} />
            <span>Add</span>
          </button>
        )}
      </header>

      <AnimatePresence mode="wait">
        {state.mobileDetail ? (
          <m.div
            key={`mobile-detail-${state.mobileDetail}`}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.18, ease: RV_EASE }}
            className="px-2.5 pt-1 pb-2"
          >
            <MobileSettingsDetail
              section={state.mobileDetail}
              locationLabel={locationLabel}
              radiusKm={radiusKm}
              onEditLocation={onEditLocation}
              onFeedback={onShareFeedback}
              onOpenListing={onOpenListing}
              onOpenProject={onOpenProject}
              onOpenInsight={onOpenInsight}
              onOpenVideo={onOpenVideo}
              onOpenReelDeck={onOpenReelDeck}
              onOpenCommentSection={onOpenCommentSection}
              saved={saved}
              onToggleSave={onToggleSave}
              backHandlerRef={detailBackRef}
              headerAddRef={headerAddRef}
              onBrowseModeChange={setShowProjectAdd}
            />
          </m.div>
        ) : (
          <m.div
            key="mobile-settings-menu"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: RV_EASE }}
            className="px-2.5 pt-1 pb-2 space-y-3"
          >
            <div className="relative">
              <Icon
                name="search"
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] pointer-events-none"
              />
              <input
                value={state.searchQuery}
                onChange={(e) => state.setSearchQuery(e.target.value)}
                placeholder="Search settings..."
                aria-label="Search settings"
                className="w-full h-9.5 pl-8.5 pr-8 rounded-[4px] bg-[#f4f6f9] dark:bg-white/[0.06] border border-transparent focus:bg-white dark:focus:bg-[#141724] focus:border-[#c81e32] text-[13px] font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none transition"
              />
              {state.searchQuery && (
                <button
                  type="button"
                  onClick={() => state.setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full text-[var(--text-tertiary)] grid place-items-center"
                >
                  <Icon name="close" size={11} />
                </button>
              )}
            </div>

            {state.filteredGroups.length === 0 ? (
              <div className="py-8 text-center text-[13px] text-[var(--text-tertiary)]">
                No matching settings
              </div>
            ) : (
              <div className="space-y-3.5">
                {state.filteredGroups.map((group) => (
                  <div key={group.title} className="space-y-1.5">
                    <span className="block px-1 text-[10.5px] font-medium uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
                      {group.title}
                    </span>
                    <div className="rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.04] divide-y divide-[var(--border-subtle)] overflow-hidden">
                      {group.items.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => state.setMobileDetail(item.id)}
                          className="w-full px-3 py-2.5 flex items-center gap-3 text-left active:bg-[#eef2f6] dark:active:bg-white/[0.07] transition"
                        >
                          <Modern3DTabIcon
                            name={getSetting3DIcon(item.icon)}
                            active
                            size={22}
                          />
                          <div className="min-w-0 flex-1">
                            <span className="block text-[13.5px] font-medium text-[var(--text-primary)] truncate">
                              {item.label}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </m.div>
        )}
      </AnimatePresence>
    </section>
  );
}
