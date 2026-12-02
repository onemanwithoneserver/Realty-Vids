import { useState } from "react";
import { m } from "framer-motion";
import { DetailHeader, Icon, RV_SPRING } from "../../components/common";
import { ProfileAccount } from "./account";
import { ProfileActivity } from "./activity";
import { PROFILE_SECTIONS, PROFILE_SUMMARY_STATS, type ProfilePageProps } from "./data";
import { ProfilePreferences } from "./preferences";

export function MobileProfile({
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
    <section className="rv-page-mobile">
      <DetailHeader label="Profile" onBack={onBack} />

      <div className="ios-card p-5">
        <div className="flex items-center gap-3.5">
          <div className="w-16 h-16 rounded-full rv-accent-fill text-white font-extrabold text-[22px] grid place-items-center shrink-0 ring-4 ring-[var(--accent-soft)] shadow-[var(--accent-glow)]">
            AK
          </div>
          <div className="min-w-0 flex-1">
            <span className="rv-badge-verified">
              <Icon name="verified" size={14} />
              Verified Buyer
            </span>
            <h1 className="ios-large-title text-[26px] mt-1 truncate">Arjun Kapoor</h1>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 mt-4">
          {PROFILE_SUMMARY_STATS.map((stat) => (
            <div key={stat.label} className="p-2.5 rounded-[8px] rv-glass-tile text-center">
              <strong className="block font-extrabold text-[15px] text-[var(--text-primary)] tabular">
                {stat.value}
              </strong>
              <span className="block ios-label mt-0.5">{stat.label}</span>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onEnquire}
          className="btn-ios-primary w-full mt-4 !min-h-[42px] !text-[13px]"
        >
          Message Advisor
        </button>
      </div>

      <div
        className="-mx-5 px-5 scroll-px-5 flex gap-2 overflow-x-auto no-scrollbar my-4 py-1"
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
              className={`relative isolate min-h-[34px] px-3.5 rounded-full text-[12px] font-semibold shrink-0 transition rv-pressable ${
                active
                  ? "text-white font-bold border-0"
                  : "rv-glass-pill text-[var(--text-secondary)]"
              }`}
            >
              {active && (
                <m.span
                  layoutId="profile-mobile-tab"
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

      <div className="space-y-4">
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
      </div>
    </section>
  );
}
