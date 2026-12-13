import { DetailHeader, Icon } from "../../components/common";
import { useViewport } from "../../lib/viewport";
import { SettingsEditProfile } from "./01-edit-profile";
import { SettingsNotifications } from "./02-notifications";
import { SettingsPrivacyBlocked } from "./03-privacy-blocked";
import { SettingsMessagesEnquiries } from "./04-messages-enquiries";
import { SettingsPropertyPreferences } from "./05-property-preferences";
import { SettingsReraVerification } from "./06-rera-verification";
import { SettingsProjectConfiguration } from "./07-project-configuration";
import {
  useSettingsState,
  type SettingsMenuItem,
  type SettingsPageProps,
  type SettingsSectionId,
} from "./data";

function SettingsNavGlyph({ icon }: { icon: SettingsMenuItem["icon"] }) {
  switch (icon) {
    case "user":
      return <Icon name="user" size={17} />;
    case "bell":
      return <Icon name="bell" size={17} />;
    case "mail":
      return <Icon name="mail" size={17} />;
    case "verified":
      return <Icon name="verified" size={17} />;
    case "lock":
      return (
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="4" y="11" width="16" height="10" rx="2" />
          <path d="M8 11V7a4 4 0 0 1 8 0v4" />
        </svg>
      );
    case "sliders":
      return (
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <line x1="4" y1="6" x2="20" y2="6" />
          <circle cx="9" cy="6" r="2" fill="currentColor" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <circle cx="15" cy="12" r="2" fill="currentColor" />
          <line x1="4" y1="18" x2="20" y2="18" />
          <circle cx="10" cy="18" r="2" fill="currentColor" />
        </svg>
      );
    case "layers":
      return (
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 12 12 17 22 12" />
          <polyline points="2 17 12 22 22 17" />
        </svg>
      );
  }
}

function ActiveSettingsPanel({
  section,
  locationLabel,
  radiusKm,
  onEditLocation,
  onFeedback,
  onOpenListing,
  onOpenProject,
}: {
  section: SettingsSectionId;
  locationLabel: string;
  radiusKm: number;
  onEditLocation: () => void;
  onFeedback: (msg: string) => void;
  onOpenListing?: () => void;
  onOpenProject?: () => void;
}) {
  switch (section) {
    case "edit-profile":
      return <SettingsEditProfile onFeedback={onFeedback} />;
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
  }
}

export function DesktopSettings({
  onBack,
  onEditLocation,
  initialSection,
  onOpenListing,
  onOpenProject,
}: SettingsPageProps) {
  const { locationLabel, radiusKm, onShareFeedback } = useViewport();
  const state = useSettingsState(initialSection);

  return (
    <section className="rv-page">
      <div className="max-w-[1200px] mx-auto space-y-4">
        <DetailHeader label="SETTINGS" onBack={onBack} />

        <div className="bg-white dark:bg-[var(--bg-elevated)] rounded-[4px] border border-[var(--border-subtle)] shadow-[var(--shadow-sm)] flex min-h-[640px] overflow-hidden">
          <aside className="w-[300px] lg:w-[320px] shrink-0 border-r border-[var(--border-subtle)] flex flex-col">
            <div className="p-5 pb-3 space-y-3.5">
              <h1 className="text-[20px] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                Settings
              </h1>

              <div className="relative">
                <Icon
                  name="search"
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] pointer-events-none"
                />
                <input
                  value={state.searchQuery}
                  onChange={(e) => state.setSearchQuery(e.target.value)}
                  placeholder="Search"
                  aria-label="Search settings"
                  className="w-full h-9 pl-9 pr-8 rounded-full bg-[#f1f5f9] dark:bg-white/[0.07] border border-transparent focus:border-[var(--accent-border)] text-[13px] font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none transition"
                />
                {state.searchQuery && (
                  <button
                    type="button"
                    onClick={() => state.setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full text-[var(--text-tertiary)] hover:text-[var(--text-primary)] grid place-items-center cursor-pointer"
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
                <div className="px-3 py-6 text-center text-[12.5px] text-[var(--text-tertiary)]">
                  No matching settings
                </div>
              ) : (
                state.filteredGroups.map((group) => (
                  <div key={group.title} className="space-y-1">
                    <span className="block px-3 pb-1 text-[11px] font-bold text-[var(--text-tertiary)]">
                      {group.title}
                    </span>
                    {group.items.map((item) => {
                      const active = state.activeSection === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => state.setActiveSection(item.id)}
                          className={`w-full px-3 py-2.5 rounded-[4px] flex items-center gap-3 text-left cursor-pointer transition ${
                            active
                              ? "bg-[#f1f5f9] dark:bg-white/10 text-[var(--text-primary)] font-bold"
                              : "text-[var(--text-secondary)] hover:bg-[#f8fafc] dark:hover:bg-white/[0.04] hover:text-[var(--text-primary)] font-medium"
                          }`}
                        >
                          <span
                            className={`shrink-0 ${
                              active ? "text-[var(--accent)]" : "text-[var(--text-secondary)]"
                            }`}
                          >
                            <SettingsNavGlyph icon={item.icon} />
                          </span>
                          <span className="text-[13.5px] truncate">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </nav>
          </aside>

          <main className="flex-1 min-w-0 p-6 lg:p-8 overflow-y-auto">
            <ActiveSettingsPanel
              section={state.activeSection}
              locationLabel={locationLabel}
              radiusKm={radiusKm}
              onEditLocation={onEditLocation}
              onFeedback={onShareFeedback}
              onOpenListing={onOpenListing}
              onOpenProject={onOpenProject}
            />
          </main>
        </div>
      </div>
    </section>
  );
}
