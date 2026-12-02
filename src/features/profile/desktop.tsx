import { useState } from "react";
import { m } from "framer-motion";
import { DetailHeader, GlassReveal, Icon, RV_SPRING } from "../../components/common";
import { ProfileAccount } from "./account";
import { ProfileActivity } from "./activity";
import { PROFILE_SECTIONS, PROFILE_SUMMARY_STATS, type ProfilePageProps } from "./data";
import { ProfilePreferences } from "./preferences";

export function DesktopProfile({
  saved,
  onBack,
  onEditLocation,
  onOpenLists,
  onPlayVideo,
  onOpenProject,
  onEnquire,
}: ProfilePageProps) {
  const [tab, setTab] = useState<string>("All");

  return (
    <section className="rv-page is-narrow">
      <DetailHeader label="YOUR PROFILE" onBack={onBack} />

      <div className="ios-card p-7 flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-5 flex-wrap">
          <div className="w-20 h-20 rounded-full rv-accent-fill text-white font-extrabold text-[26px] grid place-items-center shrink-0 ring-4 ring-[var(--accent-soft)] shadow-[var(--accent-glow)]">
            AK
          </div>
          <div>
            <span className="rv-badge-verified">
              <Icon name="verified" size={15} />
              Verified Buyer · Mumbai
            </span>
            <h1 className="ios-large-title text-[36px] mt-1.5">Arjun Kapoor</h1>
            <p className="mt-1 ios-meta">
              Personalised video discovery, saved collections and advisor preferences.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          {PROFILE_SUMMARY_STATS.map((stat) => (
            <div key={stat.label} className="ios-stat min-w-[110px]">
              <span className="block ios-label">{stat.label}</span>
              <strong className="ios-stat-value">{stat.value}</strong>
            </div>
          ))}
          <button type="button" onClick={onEnquire} className="btn-ios-primary ml-1">
            <span>Message Advisor</span>
          </button>
        </div>
      </div>

      <div
        className="flex items-center gap-2 overflow-x-auto no-scrollbar my-6 py-1"
        role="tablist"
        aria-label="Profile sections"
      >
        {PROFILE_SECTIONS.map((item) => {
          const active = tab === item;
          return (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item)}
              className={`relative isolate h-9 px-4 rounded-full text-[13px] font-semibold inline-flex items-center gap-1.5 transition shrink-0 rv-pressable cursor-pointer ${
                active
                  ? "text-white font-bold border-0"
                  : "rv-glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {active && (
                <m.span
                  layoutId="profile-desktop-tab"
                  transition={RV_SPRING}
                  className="absolute inset-0 z-0 pointer-events-none rounded-full rv-accent-fill"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-1.5">
                {active && (
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.85)]"
                    aria-hidden="true"
                  />
                )}
                {item}
              </span>
            </button>
          );
        })}
      </div>

      <GlassReveal className="space-y-6">
        {(tab === "All" || tab === "Account") && <ProfileAccount onEditLocation={onEditLocation} />}
        {(tab === "All" || tab === "Activity") && (
          <ProfileActivity
            savedCount={saved.size}
            onOpenLists={onOpenLists}
            onPlayVideo={onPlayVideo}
            onOpenProject={onOpenProject}
          />
        )}
        {(tab === "All" || tab === "Preferences") && <ProfilePreferences />}
      </GlassReveal>
    </section>
  );
}
