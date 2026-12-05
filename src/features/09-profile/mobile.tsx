import { useMemo } from "react";
import { m } from "framer-motion";
import { useUploadStore } from "../../lib/upload-store";
import { useViewport } from "../../lib/viewport";
import { Icon, RV_SPRING } from "../../components/common";
import {
  BUYING_INTENT_OPTIONS,
  DIGEST_CADENCE_OPTIONS,
  PROFILE_HIGHLIGHTS,
  PROFILE_REELS,
  PROFILE_TABS,
  SETTINGS_CATEGORIES,
  useInstagramProfile,
  type ProfilePageProps,
} from "./data";
import { EditProfileModal } from "./desktop";

function MobileSwitchRow({
  label,
  hint,
  checked,
  onToggle,
}: {
  label: string;
  hint: string;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onToggle}
      className="w-full p-3 rounded-[4px] rv-glass-tile flex items-center justify-between gap-3 text-left"
    >
      <div className="min-w-0">
        <strong className="block text-[13px] font-bold text-[var(--text-primary)]">{label}</strong>
        <span className="block text-[11px] text-[var(--text-secondary)] mt-0.5">{hint}</span>
      </div>
      <span
        className={`w-10 h-6 rounded-full p-0.5 transition-colors shrink-0 flex items-center ${
          checked ? "rv-accent-fill justify-end" : "bg-[var(--bg-chip-hover)] justify-start"
        }`}
      >
        <span className="w-5 h-5 rounded-full bg-white shadow-sm" />
      </span>
    </button>
  );
}

export function MobileProfile({
  saved,
  onEditLocation,
  onOpenLists,
  onPlayVideo,
  onOpenProject,
  onEnquire,
}: ProfilePageProps) {
  const { locationLabel, radiusKm, onShareFeedback } = useViewport();
  const { publishedFilms } = useUploadStore();
  const profile = useInstagramProfile(onShareFeedback);
  const totalSavedCount = profile.savedItems.length + saved.size;

  const allProfileReels = useMemo(() => {
    const uploadedReels = publishedFilms.map((film) => ({
      id: film.id,
      title: film.title,
      location: film.shortAddress,
      image: film.poster,
      views: film.hideCounts ? "Private" : "Just Live",
      likes: "1",
      duration: film.duration,
      tag: film.topic,
      pinned: true,
    }));
    return [...uploadedReels, ...PROFILE_REELS];
  }, [publishedFilms]);

  return (
    <section className="rv-page-mobile !pt-1.5">
      <div className="ios-card px-3.5 py-2.5 mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <strong className="text-[15px] font-extrabold text-[var(--text-primary)] truncate">
            {profile.handle}
          </strong>
          <Icon name="verified" size={15} className="text-[var(--emerald)] shrink-0" />
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onOpenLists}
            aria-label="Upload video"
            className="w-8 h-8 rounded-[4px] rv-glass-tile grid place-items-center text-[var(--accent)]"
          >
            <Icon name="plus" size={18} />
          </button>
          <button
            type="button"
            onClick={() => profile.setActiveTab("settings")}
            aria-label="Open settings"
            className={`w-8 h-8 rounded-[4px] grid place-items-center ${
              profile.activeTab === "settings"
                ? "rv-accent-fill text-white border-0"
                : "rv-glass-tile text-[var(--text-primary)]"
            }`}
          >
            <Icon name="settings" size={17} />
          </button>
        </div>
      </div>

      <div className="ios-card p-4 space-y-3.5">
        <div className="flex items-center gap-4">
          <div className="relative shrink-0">
            <div className="p-[3px] rounded-full bg-gradient-to-tr from-[#fde047] via-[#f43f5e] to-[#9333ea]">
              <div className="p-[2px] rounded-full bg-[var(--bg-app)]">
                <div className="w-[74px] h-[74px] rounded-full rv-accent-fill text-white font-extrabold text-[24px] grid place-items-center">
                  {profile.initials}
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 grid grid-cols-3 gap-1.5 text-center">
            <button
              type="button"
              onClick={() => profile.setActiveTab("reels")}
              className="p-1.5 rounded-[4px] bg-transparent border-0"
            >
              <strong className="block text-[16px] font-extrabold text-[var(--text-primary)] tabular">
                {allProfileReels.length}
              </strong>
              <span className="block text-[11px] text-[var(--text-secondary)]">Reels</span>
            </button>
            <button
              type="button"
              onClick={() => profile.setActiveTab("connections")}
              className="p-1.5 rounded-[4px] bg-transparent border-0"
            >
              <strong className="block text-[16px] font-extrabold text-[var(--text-primary)] tabular">
                {profile.connectedCount}
              </strong>
              <span className="block text-[11px] text-[var(--text-secondary)]">Network</span>
            </button>
            <button
              type="button"
              onClick={() => profile.setActiveTab("saved")}
              className="p-1.5 rounded-[4px] bg-transparent border-0"
            >
              <strong className="block text-[16px] font-extrabold text-[var(--text-primary)] tabular">
                {totalSavedCount}
              </strong>
              <span className="block text-[11px] text-[var(--text-secondary)]">Saved</span>
            </button>
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-1.5 flex-wrap">
            <h1 className="text-[15px] font-extrabold text-[var(--text-primary)]">
              {profile.displayName}
            </h1>
            <span className="text-[11px] font-bold text-[var(--accent)]">
              · {profile.buyingIntent}
            </span>
          </div>
          <p className="text-[12.5px] text-[var(--text-secondary)] leading-snug">{profile.bio}</p>
          <button
            type="button"
            onClick={onEditLocation}
            className="mt-1 h-7 px-2.5 rounded-full rv-glass-pill text-[11px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1"
          >
            <Icon name="pin" size={12} className="text-[var(--accent)]" />
            <span>
              {locationLabel} · {radiusKm} km · {profile.budgetRange}
            </span>
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => profile.setEditOpen(true)}
            className="h-9 rounded-[4px] rv-glass-tile text-[12px] font-bold text-[var(--text-primary)]"
          >
            Edit Profile
          </button>
          <button
            type="button"
            onClick={() => onShareFeedback(`Shared ${profile.handle}`)}
            className="h-9 rounded-[4px] rv-glass-tile text-[12px] font-bold text-[var(--text-primary)]"
          >
            Share
          </button>
          <button
            type="button"
            onClick={onEnquire}
            className="h-9 rounded-[4px] rv-accent-fill text-white text-[12px] font-bold border-0"
          >
            Advisor
          </button>
        </div>

        <div className="-mx-1 px-1 pt-2 border-t border-[var(--border-subtle)] flex items-center gap-3.5 overflow-x-auto no-scrollbar">
          {PROFILE_HIGHLIGHTS.map((hl) => (
            <button
              key={hl.id}
              type="button"
              onClick={() => profile.setActiveTab(hl.tab)}
              className="flex flex-col items-center gap-1 shrink-0 bg-transparent border-0 p-0"
            >
              <span className="p-[2px] rounded-full bg-gradient-to-tr from-[var(--border-strong)] via-[var(--accent-border)] to-[var(--accent)]/60">
                <span className="block p-[2px] rounded-full bg-[var(--bg-app)]">
                  <img
                    src={hl.image}
                    alt={hl.label}
                    className="w-14 h-14 rounded-full object-cover"
                  />
                </span>
              </span>
              <span className="text-[10.5px] font-bold text-[var(--text-primary)]">{hl.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div
        className="my-3 p-1 rounded-[4px] ios-card grid grid-cols-5 gap-1"
        role="tablist"
        aria-label="Profile tabs"
      >
        {PROFILE_TABS.map((tab) => {
          const active = profile.activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => profile.setActiveTab(tab.id)}
              className={`relative isolate py-2 rounded-[4px] flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold transition ${
                active ? "text-white" : "text-[var(--text-secondary)]"
              }`}
            >
              {active && (
                <m.span
                  layoutId="ig-profile-mobile-tab"
                  transition={RV_SPRING}
                  className="absolute inset-0 z-0 rounded-[4px] rv-accent-fill"
                />
              )}
              <span className="relative z-10">
                <Icon name={tab.icon} size={17} />
              </span>
              <span className="relative z-10 truncate max-w-full px-0.5">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {profile.activeTab === "reels" && (
        <div className="grid grid-cols-3 gap-1.5">
          {allProfileReels.map((reel) => (
            <article
              key={reel.id}
              onClick={onPlayVideo}
              className="group relative aspect-[9/14] rounded-[4px] overflow-hidden bg-black border border-[var(--border-subtle)] cursor-pointer"
            >
              <img src={reel.image} alt={reel.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
              <span className="absolute bottom-1.5 left-1.5 text-[10px] font-bold text-white inline-flex items-center gap-0.5 tabular">
                <Icon name="playTriangle" size={12} />
                {reel.views}
              </span>
            </article>
          ))}
        </div>
      )}

      {profile.activeTab === "saved" && (
        <div className="space-y-3">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {["All", "Shortlist", "Walkthroughs", "Price Drops"].map((col) => {
              const active = profile.savedFilter === col;
              return (
                <button
                  key={col}
                  type="button"
                  onClick={() => profile.setSavedFilter(col)}
                  className={`h-8 px-3 rounded-full text-[11.5px] font-bold shrink-0 ${
                    active
                      ? "rv-accent-fill text-white border-0"
                      : "rv-glass-pill text-[var(--text-secondary)]"
                  }`}
                >
                  {col}
                </button>
              );
            })}
          </div>

          <div className="space-y-3">
            {profile.filteredSaved.map((item) => (
              <article
                key={item.id}
                onClick={onOpenProject}
                className="group ios-card p-3 flex items-center gap-3 cursor-pointer"
              >
                <div className="relative w-24 aspect-[4/3] rounded-[4px] overflow-hidden bg-black shrink-0">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  <span className="absolute inset-0 bg-black/25 grid place-items-center">
                    <span className="w-7 h-7 rounded-full bg-white/25 backdrop-blur-md group-hover:bg-[var(--accent-fill)] text-white grid place-items-center transition">
                      <Icon name="playTriangle" size={14} />
                    </span>
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <span className="ios-eyebrow">{item.collection}</span>
                  <strong className="block text-[14px] font-bold text-[var(--text-primary)] truncate">
                    {item.title}
                  </strong>
                  <span className="block text-[11px] text-[var(--text-secondary)] truncate">
                    {item.subtitle}
                  </span>
                  <strong className="block mt-0.5 text-[12.5px] font-extrabold text-[var(--accent)] tabular">
                    {item.price}
                  </strong>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    profile.removeSavedItem(item.id);
                  }}
                  aria-label="Unsave"
                  className="w-8 h-8 rounded-full rv-save-fill text-white grid place-items-center shrink-0"
                >
                  <Icon name="bookmarkFilled" size={14} />
                </button>
              </article>
            ))}
          </div>
        </div>
      )}

      {profile.activeTab === "history" && (
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => profile.setPauseHistory((v) => !v)}
              className={`h-8 px-3 rounded-full text-[11.5px] font-bold ${
                profile.pauseHistory
                  ? "bg-[var(--amber-soft)] text-[var(--amber)]"
                  : "rv-glass-pill text-[var(--text-secondary)]"
              }`}
            >
              {profile.pauseHistory ? "History Paused" : "Pause History"}
            </button>
            {profile.historyItems.length > 0 ? (
              <button
                type="button"
                onClick={profile.clearHistory}
                className="text-[12px] font-bold text-[var(--accent)] bg-transparent border-0 p-0"
              >
                Clear All
              </button>
            ) : (
              <button
                type="button"
                onClick={profile.restoreHistory}
                className="text-[12px] font-bold text-[var(--accent)] bg-transparent border-0 p-0"
              >
                Restore
              </button>
            )}
          </div>

          <div className="space-y-2.5">
            {profile.historyItems.map((entry) => (
              <div
                key={entry.id}
                onClick={onPlayVideo}
                className="group ios-card p-3 flex items-center gap-3 cursor-pointer"
              >
                <div className="relative w-24 aspect-video rounded-[4px] overflow-hidden bg-black shrink-0">
                  <img src={entry.image} alt={entry.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-x-0 bottom-0 h-1 bg-white/25">
                    <div
                      style={{ width: `${entry.progressPct}%` }}
                      className="h-full bg-[var(--accent)]"
                    />
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <span className="block text-[10px] font-bold uppercase text-[var(--accent)]">
                    {entry.kind} · {entry.watchedAt}
                  </span>
                  <strong className="block text-[13px] font-bold text-[var(--text-primary)] line-clamp-2 leading-snug">
                    {entry.title}
                  </strong>
                  <span className="block text-[11px] text-[var(--text-tertiary)]">
                    {entry.creator} · {entry.progressPct}%
                  </span>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    profile.removeHistoryItem(entry.id);
                  }}
                  aria-label="Remove item"
                  className="w-7 h-7 rounded-full rv-glass-tile text-[var(--text-tertiary)] grid place-items-center shrink-0"
                >
                  <Icon name="close" size={13} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {profile.activeTab === "connections" && (
        <div className="space-y-3">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {["All", "Advisors", "Developers", "Creators"].map((cat) => {
              const active = profile.connectionFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => profile.setConnectionFilter(cat)}
                  className={`h-8 px-3 rounded-full text-[11.5px] font-bold shrink-0 ${
                    active
                      ? "rv-accent-fill text-white border-0"
                      : "rv-glass-pill text-[var(--text-secondary)]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="space-y-2.5">
            {profile.filteredConnections.map((person) => (
              <div
                key={person.id}
                className="ios-card p-3 flex items-center justify-between gap-2.5"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    style={{ backgroundImage: person.tone }}
                    className="w-10 h-10 rounded-full text-white font-extrabold text-[12px] grid place-items-center shrink-0"
                  >
                    {person.initials}
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1">
                      <strong className="text-[13px] font-bold text-[var(--text-primary)] truncate">
                        {person.name}
                      </strong>
                      {person.verified && (
                        <Icon
                          name="verified"
                          size={13}
                          className="text-[var(--emerald)] shrink-0"
                        />
                      )}
                    </div>
                    <span className="block text-[11px] text-[var(--text-secondary)] truncate">
                      {person.role}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => profile.toggleConnection(person.id)}
                  className={`h-8 px-3 rounded-[4px] text-[11px] font-bold shrink-0 ${
                    person.connected
                      ? "rv-glass-pill text-[var(--text-primary)]"
                      : "rv-accent-fill text-white border-0"
                  }`}
                >
                  {person.connected ? "Connected" : "Connect"}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {profile.activeTab === "settings" && (
        <div className="space-y-3">
          <div className="-mx-3 px-3 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {SETTINGS_CATEGORIES.map((cat) => {
              const active = profile.settingsCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => profile.setSettingsCategory(cat.id)}
                  className={`h-8 px-3 rounded-full text-[11.5px] font-bold shrink-0 inline-flex items-center gap-1.5 ${
                    active
                      ? "rv-accent-fill text-white border-0"
                      : "rv-glass-pill text-[var(--text-secondary)]"
                  }`}
                >
                  <Icon name={cat.icon} size={14} />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          <div className="ios-card p-4 space-y-3">
            {profile.settingsCategory === "account" && (
              <>
                <span className="ios-eyebrow block">Buying Intent</span>
                <div className="flex flex-wrap gap-1.5">
                  {BUYING_INTENT_OPTIONS.map((intent) => (
                    <button
                      key={intent}
                      type="button"
                      onClick={() => profile.setBuyingIntent(intent)}
                      className={`h-8 px-3 rounded-full text-[11.5px] font-bold ${
                        profile.buyingIntent === intent
                          ? "rv-accent-fill text-white border-0"
                          : "rv-glass-pill text-[var(--text-secondary)]"
                      }`}
                    >
                      {intent}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={onEditLocation}
                  className="w-full p-3 rounded-[4px] rv-glass-tile flex items-center justify-between text-[12.5px] font-bold text-[var(--text-primary)]"
                >
                  <span>
                    Search Area: {locationLabel} ({radiusKm} km)
                  </span>
                  <span className="text-[var(--accent)]">Change</span>
                </button>
                <button
                  type="button"
                  onClick={() => onShareFeedback(`Signed out of ${profile.handle}`)}
                  className="w-full h-10 rounded-[4px] bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent)] text-[12.5px] font-bold inline-flex items-center justify-center gap-1.5"
                >
                  <Icon name="logout" size={15} />
                  <span>Sign Out</span>
                </button>
              </>
            )}

            {profile.settingsCategory === "privacy" && (
              <>
                <MobileSwitchRow
                  label="Private Shortlist Mode"
                  hint="Visible only to you"
                  checked={profile.privacySettings.privateShortlist}
                  onToggle={() =>
                    profile.setPrivacySettings((p) => ({
                      ...p,
                      privateShortlist: !p.privateShortlist,
                    }))
                  }
                />
                <MobileSwitchRow
                  label="Pause Watch History"
                  hint="Stop logging watched reels"
                  checked={profile.pauseHistory}
                  onToggle={() => profile.setPauseHistory((v) => !v)}
                />
                <MobileSwitchRow
                  label="Direct Advisor Messages"
                  hint="Receive verified unit sheets"
                  checked={profile.privacySettings.allowAdvisorDms}
                  onToggle={() =>
                    profile.setPrivacySettings((p) => ({
                      ...p,
                      allowAdvisorDms: !p.allowAdvisorDms,
                    }))
                  }
                />
              </>
            )}

            {profile.settingsCategory === "notifications" && (
              <>
                <div className="flex items-center gap-1.5">
                  {DIGEST_CADENCE_OPTIONS.map((cadence) => (
                    <button
                      key={cadence}
                      type="button"
                      onClick={() => profile.setAlertSettings((a) => ({ ...a, cadence }))}
                      className={`flex-1 h-8 rounded-full text-[11.5px] font-bold ${
                        profile.alertSettings.cadence === cadence
                          ? "rv-accent-fill text-white border-0"
                          : "rv-glass-pill text-[var(--text-secondary)]"
                      }`}
                    >
                      {cadence}
                    </button>
                  ))}
                </div>
                <MobileSwitchRow
                  label="Price Drop Alerts"
                  hint="Below-comp verified deals"
                  checked={profile.alertSettings.priceDrops}
                  onToggle={() =>
                    profile.setAlertSettings((a) => ({ ...a, priceDrops: !a.priceDrops }))
                  }
                />
                <MobileSwitchRow
                  label="New RERA Launches"
                  hint="Early walkthrough drops"
                  checked={profile.alertSettings.newLaunches}
                  onToggle={() =>
                    profile.setAlertSettings((a) => ({ ...a, newLaunches: !a.newLaunches }))
                  }
                />
              </>
            )}

            {profile.settingsCategory === "connected" && (
              <div className="space-y-2.5">
                {profile.services.map((svc) => (
                  <div
                    key={svc.id}
                    className="p-3 rounded-[4px] rv-glass-tile flex items-center justify-between gap-2.5"
                  >
                    <div className="min-w-0">
                      <strong className="block text-[13px] font-bold text-[var(--text-primary)] truncate">
                        {svc.name}
                      </strong>
                      <span className="block text-[11px] text-[var(--text-secondary)] truncate">
                        {svc.statusLabel}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => profile.toggleService(svc.id)}
                      className={`h-8 px-3 rounded-[4px] text-[11px] font-bold shrink-0 ${
                        svc.connected
                          ? "rv-glass-pill text-[var(--text-primary)]"
                          : "rv-accent-fill text-white border-0"
                      }`}
                    >
                      {svc.connected ? "Connected" : "Connect"}
                    </button>
                  </div>
                ))}
              </div>
            )}

            {profile.settingsCategory === "playback" && (
              <>
                <MobileSwitchRow
                  label="Autoplay Reels"
                  hint="Smooth playback on slider open"
                  checked={profile.playbackSettings.autoplayReels}
                  onToggle={() =>
                    profile.setPlaybackSettings((p) => ({
                      ...p,
                      autoplayReels: !p.autoplayReels,
                    }))
                  }
                />
                <MobileSwitchRow
                  label="4K HDR Streaming"
                  hint="Highest bitrate on Wi-Fi"
                  checked={profile.playbackSettings.hdStreaming}
                  onToggle={() =>
                    profile.setPlaybackSettings((p) => ({
                      ...p,
                      hdStreaming: !p.hdStreaming,
                    }))
                  }
                />
                <MobileSwitchRow
                  label="Start Reels Muted"
                  hint="Mute audio until tapped"
                  checked={profile.playbackSettings.startMuted}
                  onToggle={() =>
                    profile.setPlaybackSettings((p) => ({
                      ...p,
                      startMuted: !p.startMuted,
                    }))
                  }
                />
              </>
            )}
          </div>
        </div>
      )}

      <EditProfileModal
        isOpen={profile.editOpen}
        name={profile.displayName}
        handle={profile.handle}
        bio={profile.bio}
        budget={profile.budgetRange}
        onSave={profile.saveProfileDetails}
        onClose={() => profile.setEditOpen(false)}
      />
    </section>
  );
}
