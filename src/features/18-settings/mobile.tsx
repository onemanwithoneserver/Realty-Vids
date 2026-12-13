import { Icon } from "../../components/common";
import { useViewport } from "../../lib/viewport";
import { SettingsEditProfile } from "./01-edit-profile";
import { SettingsNotifications } from "./02-notifications";
import { SettingsPrivacyBlocked } from "./03-privacy-blocked";
import { SettingsMessagesEnquiries } from "./04-messages-enquiries";
import { SettingsPropertyPreferences } from "./05-property-preferences";
import { SettingsReraVerification } from "./06-rera-verification";
import { SettingsProjectConfiguration } from "./07-project-configuration";
import {
  ALL_SETTINGS_ITEMS,
  useSettingsState,
  type SettingsMenuItem,
  type SettingsPageProps,
  type SettingsSectionId,
} from "./data";

function MobileSettingsGlyph({ icon }: { icon: SettingsMenuItem["icon"] }) {
  switch (icon) {
    case "user":
      return <Icon name="user" size={16} />;
    case "bell":
      return <Icon name="bell" size={16} />;
    case "mail":
      return <Icon name="mail" size={16} />;
    case "verified":
      return <Icon name="verified" size={16} />;
    case "lock":
      return (
        <svg
          width="16"
          height="16"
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
          width="16"
          height="16"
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
          width="16"
          height="16"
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

function MobileSettingsDetail({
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

export function MobileSettings({
  onBack,
  onEditLocation,
  initialSection,
  onOpenListing,
  onOpenProject,
}: SettingsPageProps) {
  const { locationLabel, radiusKm, onShareFeedback } = useViewport();
  const state = useSettingsState(initialSection);

  const activeMeta = state.mobileDetail
    ? ALL_SETTINGS_ITEMS.find((item) => item.id === state.mobileDetail) ?? null
    : null;

  return (
    <section className="rv-page-mobile !pt-0 !px-0 min-h-full bg-white dark:bg-[var(--bg-elevated)]">
      <header className="sticky top-0 z-10 px-4 py-3 bg-white dark:bg-[var(--bg-elevated)] border-b border-[var(--border-subtle)] flex items-center gap-3">
        <button
          type="button"
          onClick={() => {
            if (state.mobileDetail) {
              state.setMobileDetail(null);
            } else {
              onBack();
            }
          }}
          aria-label={state.mobileDetail ? "Back to settings" : "Back"}
          className="w-8 h-8 rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[var(--text-primary)] grid place-items-center shrink-0"
        >
          <Icon name="back" size={14} />
        </button>
        <h1 className="text-[17px] font-bold text-[var(--text-primary)] truncate">
          {activeMeta ? activeMeta.label : "Settings"}
        </h1>
      </header>

      {state.mobileDetail ? (
        <div className="p-4">
          <MobileSettingsDetail
            section={state.mobileDetail}
            locationLabel={locationLabel}
            radiusKm={radiusKm}
            onEditLocation={onEditLocation}
            onFeedback={onShareFeedback}
            onOpenListing={onOpenListing}
            onOpenProject={onOpenProject}
          />
        </div>
      ) : (
        <div className="p-4 space-y-5">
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
              className="w-full h-10 pl-9 pr-8 rounded-full bg-[#f1f5f9] dark:bg-white/[0.07] border border-transparent focus:border-[var(--accent-border)] text-[13px] font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none"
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
            <div className="space-y-5">
              {state.filteredGroups.map((group) => (
                <div key={group.title} className="space-y-1.5">
                  <span className="block px-1 text-[11px] font-bold text-[var(--text-tertiary)]">
                    {group.title}
                  </span>
                  <div className="divide-y divide-[var(--border-subtle)] rounded-[4px] border border-[var(--border-subtle)] overflow-hidden">
                    {group.items.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => state.setMobileDetail(item.id)}
                        className="w-full px-3.5 py-3 flex items-center justify-between gap-3 text-left bg-white dark:bg-[var(--bg-elevated)] active:bg-[#f8fafc] dark:active:bg-white/[0.04]"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="text-[var(--text-primary)] shrink-0">
                            <MobileSettingsGlyph icon={item.icon} />
                          </span>
                          <div className="min-w-0">
                            <strong className="block text-[13.5px] font-bold text-[var(--text-primary)] truncate">
                              {item.label}
                            </strong>
                            <span className="block text-[11.5px] text-[var(--text-secondary)] truncate">
                              {item.subtitle}
                            </span>
                          </div>
                        </div>
                        <Icon
                          name="chevron"
                          size={16}
                          className="text-[var(--text-tertiary)] shrink-0"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
