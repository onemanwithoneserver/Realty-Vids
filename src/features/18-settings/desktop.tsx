import { AnimatePresence, m } from "framer-motion";
import {
  DetailHeader,
  Icon,
  Modern3DTabIcon,
  RV_EASE,
  RV_SPRING,
} from "../../components/common";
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
  getSetting3DIcon,
  useSettingsState,
  type SettingsPageProps,
  type SettingsSectionId,
} from "./data";

function ActiveSettingsPanel({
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
      return <SettingsNotifications onFeedback={onFeedback} />;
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
        />
      );
    case "insights-management":
      return (
        <SettingsInsightsManagement
          onFeedback={onFeedback}
          onPreviewInsight={onOpenInsight}
          saved={saved}
          onToggleSave={onToggleSave}
        />
      );
    case "opportunities-management":
      return (
        <SettingsOpportunitiesManagement
          onFeedback={onFeedback}
          saved={saved}
          onToggleSave={onToggleSave}
        />
      );
  }
}

export function DesktopSettings({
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

  return (
    <section className="rv-page">
      <div className="max-w-[1340px] mx-auto space-y-4">
        <DetailHeader label="SETTINGS" onBack={onBack} />

        <div className="bg-white dark:bg-[var(--bg-elevated)] rounded-[8px] border border-[var(--border-subtle)] shadow-[0_10px_34px_rgba(15,23,42,0.06)] dark:shadow-[0_10px_34px_rgba(0,0,0,0.4)] flex min-h-[660px] overflow-hidden">
          <aside className="w-[290px] lg:w-[310px] shrink-0 bg-[#f8fafc]/80 dark:bg-white/[0.02] border-r border-[var(--border-subtle)] flex flex-col">
            <div className="p-5 pb-3.5 space-y-3.5">
              <h1 className="text-[20px] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                Settings
              </h1>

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
                  className="w-full h-9 pl-8.5 pr-8 rounded-[4px] bg-white dark:bg-white/[0.06] border border-[var(--border-subtle)] focus:border-[#c81e32] text-[12.5px] font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none transition"
                />
                {state.searchQuery && (
                  <button
                    type="button"
                    onClick={() => state.setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full text-[var(--text-tertiary)] hover:text-[var(--text-primary)] grid place-items-center cursor-pointer"
                  >
                    <Icon name="close" size={11} />
                  </button>
                )}
              </div>
            </div>

            <nav
              aria-label="Settings sections"
              className="flex-1 overflow-y-auto px-3 pb-5 space-y-5"
            >
              {state.filteredGroups.length === 0 ? (
                <div className="px-3 py-8 text-center text-[12.5px] text-[var(--text-tertiary)]">
                  No matching settings
                </div>
              ) : (
                state.filteredGroups.map((group) => (
                  <div key={group.title} className="space-y-1">
                    <span className="block px-3 pb-1 text-[10.5px] font-medium uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
                      {group.title}
                    </span>
                    {group.items.map((item) => {
                      const active = state.activeSection === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => state.setActiveSection(item.id)}
                          className={`relative isolate w-full px-3 py-2.5 rounded-[4px] flex items-center gap-3 text-left cursor-pointer transition bg-transparent border-0 ${
                            active
                              ? "text-[#c81e32] font-medium"
                              : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/60 dark:hover:bg-white/[0.04] font-medium"
                          }`}
                        >
                          {active && (
                            <m.span
                              layoutId="desktop-settings-nav-pill"
                              transition={RV_SPRING}
                              className="absolute inset-0 z-0 rounded-[4px] bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] shadow-[0_2px_10px_rgba(15,23,42,0.06)]"
                            />
                          )}
                          <Modern3DTabIcon
                            name={getSetting3DIcon(item.icon)}
                            active={active}
                            size={20}
                            className="relative z-10"
                          />
                          <span className="relative z-10 text-[13px] truncate">
                            {item.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </nav>
          </aside>

          <main className="flex-1 min-w-0 p-6 lg:p-8 overflow-y-auto">
            <AnimatePresence mode="wait">
              <m.div
                key={state.activeSection}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: RV_EASE }}
              >
                <ActiveSettingsPanel
                  section={state.activeSection}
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
                />
              </m.div>
            </AnimatePresence>
          </main>
        </div>
      </div>
    </section>
  );
}
