import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m } from "framer-motion";
import { useUploadStore } from "../../lib/upload-store";
import { useViewport } from "../../lib/viewport";
import {
  DetailHeader,
  Icon,
  PlayButton,
  RV_EASE,
  RV_SPRING,
  ShaderUploadButton,
} from "../../components/common";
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

function ProfileSwitchRow({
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
      className="w-full p-3.5 rounded-[4px] rv-glass-tile hover:border-[var(--border-strong)] flex items-center justify-between gap-4 text-left transition cursor-pointer"
    >
      <div className="min-w-0">
        <strong className="block text-[13.5px] font-bold text-[var(--text-primary)]">
          {label}
        </strong>
        <span className="block text-[11.5px] text-[var(--text-secondary)] mt-0.5">{hint}</span>
      </div>
      <span
        className={`w-11 h-6 rounded-full p-0.5 transition-colors shrink-0 flex items-center ${
          checked ? "rv-accent-fill justify-end" : "bg-[var(--bg-chip-hover)] justify-start"
        }`}
      >
        <span className="w-5 h-5 rounded-full bg-white shadow-sm" />
      </span>
    </button>
  );
}

export function EditProfileModal({
  isOpen,
  name,
  handle,
  bio,
  budget,
  onSave,
  onClose,
}: {
  isOpen: boolean;
  name: string;
  handle: string;
  bio: string;
  budget: string;
  onSave: (next: { name: string; handle: string; bio: string; budget: string }) => void;
  onClose: () => void;
}) {
  const [draftName, setDraftName] = useState(name);
  const [draftHandle, setDraftHandle] = useState(handle);
  const [draftBio, setDraftBio] = useState(bio);
  const [draftBudget, setDraftBudget] = useState(budget);

  useEffect(() => {
    if (!isOpen) return;
    setDraftName(name);
    setDraftHandle(handle);
    setDraftBio(bio);
    setDraftBudget(budget);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [bio, budget, handle, isOpen, name, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          onClick={onClose}
          className="fixed inset-0 z-[220] bg-black/55 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Edit profile"
        >
          <m.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 6 }}
            transition={{ duration: 0.16, ease: RV_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[460px] ios-glass-heavy rounded-[4px] border border-[var(--border-strong)] shadow-[var(--shadow-xl)] overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-[var(--border-subtle)] flex items-center justify-between gap-3">
              <div>
                <span className="ios-eyebrow">Profile Identity</span>
                <h2 className="font-extrabold text-[18px] text-[var(--text-primary)] mt-0.5">
                  Edit Profile
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="w-8 h-8 rounded-full rv-glass-tile grid place-items-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <Icon name="close" size={16} />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                onSave({
                  name: draftName,
                  handle: draftHandle,
                  bio: draftBio,
                  budget: draftBudget,
                });
              }}
              className="p-5 space-y-4"
            >
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-1.5">
                  Full Name
                </label>
                <input
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  className="w-full h-10 px-3.5 rounded-[4px] rv-glass-tile border-[var(--border-strong)] focus:border-[var(--accent)] focus:outline-none text-[13.5px] font-semibold text-[var(--text-primary)]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-1.5">
                  Username Handle
                </label>
                <input
                  value={draftHandle}
                  onChange={(e) => setDraftHandle(e.target.value)}
                  className="w-full h-10 px-3.5 rounded-[4px] rv-glass-tile border-[var(--border-strong)] focus:border-[var(--accent)] focus:outline-none text-[13.5px] font-semibold text-[var(--text-primary)]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-1.5">
                  Bio
                </label>
                <textarea
                  rows={3}
                  value={draftBio}
                  onChange={(e) => setDraftBio(e.target.value)}
                  className="w-full p-3 rounded-[4px] rv-glass-tile border-[var(--border-strong)] focus:border-[var(--accent)] focus:outline-none text-[13px] text-[var(--text-primary)] resize-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-1.5">
                  Target Budget & Configuration
                </label>
                <input
                  value={draftBudget}
                  onChange={(e) => setDraftBudget(e.target.value)}
                  className="w-full h-10 px-3.5 rounded-[4px] rv-glass-tile border-[var(--border-strong)] focus:border-[var(--accent)] focus:outline-none text-[13px] font-semibold text-[var(--text-primary)]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-ios-secondary !min-h-[38px] px-4 text-[12.5px]"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-ios-primary !min-h-[38px] px-5 text-[12.5px]">
                  Save Changes
                </button>
              </div>
            </form>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

export function DesktopProfile({
  saved,
  onBack,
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

  const historyGroups = (["Today", "This Week"] as const)
    .map((group) => ({
      group,
      items: profile.historyItems.filter((item) => item.group === group),
    }))
    .filter((entry) => entry.items.length > 0);

  return (
    <section className="rv-page">
      <div className="max-w-[980px] mx-auto space-y-6">
        <DetailHeader label="PROFILE" onBack={onBack} />

        <div className="ios-card p-6 lg:p-8 space-y-7">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-7">
            <div className="relative shrink-0">
              <div className="p-[3.5px] rounded-full bg-gradient-to-tr from-[#fde047] via-[#f43f5e] to-[#9333ea] shadow-[var(--accent-glow)]">
                <div className="p-[3px] rounded-full bg-[var(--bg-app)]">
                  <div className="w-24 h-24 lg:w-28 lg:h-28 rounded-full rv-accent-fill text-white font-extrabold text-[32px] grid place-items-center select-none">
                    {profile.initials}
                  </div>
                </div>
              </div>
              <span
                title="Verified Buyer"
                className="absolute bottom-1 right-1 w-7 h-7 rounded-full bg-[var(--bg-app)] border border-[var(--border-subtle)] grid place-items-center shadow-sm"
              >
                <Icon name="verified" size={18} className="text-[var(--emerald)]" />
              </span>
            </div>

            <div className="flex-1 min-w-0 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h1 className="font-extrabold text-[22px] lg:text-[25px] tracking-[-0.025em] text-[var(--text-primary)]">
                    {profile.handle}
                  </h1>
                  <span className="rv-badge-verified !py-0.5 !px-2.5 !text-[10.5px]">
                    <Icon name="verified" size={13} />
                    Verified Buyer
                  </span>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={() => profile.setEditOpen(true)}
                    className="h-9 px-4 rounded-[4px] rv-glass-tile hover:border-[var(--accent-border)] text-[12.5px] font-bold text-[var(--text-primary)] transition rv-pressable cursor-pointer"
                  >
                    Edit Profile
                  </button>
                  <button
                    type="button"
                    onClick={() => onShareFeedback(`Copied link to ${profile.handle}`)}
                    className="h-9 px-3.5 rounded-[4px] rv-glass-tile hover:border-[var(--accent-border)] text-[12.5px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 transition rv-pressable cursor-pointer"
                  >
                    <Icon name="share" size={15} />
                    <span>Share</span>
                  </button>
                  <ShaderUploadButton
                    size="md"
                    label="Upload"
                    onClick={onOpenLists}
                  />
                  <button
                    type="button"
                    onClick={() => profile.setActiveTab("settings")}
                    aria-label="Open settings"
                    title="Settings"
                    className={`w-9 h-9 rounded-[4px] grid place-items-center transition rv-pressable cursor-pointer ${
                      profile.activeTab === "settings"
                        ? "rv-accent-fill text-white border-0"
                        : "rv-glass-tile text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <Icon name="settings" size={18} />
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-6 lg:gap-9 flex-wrap">
                <button
                  type="button"
                  onClick={() => profile.setActiveTab("reels")}
                  className="bg-transparent border-0 p-0 text-left cursor-pointer group"
                >
                  <strong className="text-[17px] font-extrabold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors tabular">
                    {allProfileReels.length}
                  </strong>{" "}
                  <span className="text-[13.5px] text-[var(--text-secondary)]">reels</span>
                </button>
                <button
                  type="button"
                  onClick={() => profile.setActiveTab("connections")}
                  className="bg-transparent border-0 p-0 text-left cursor-pointer group"
                >
                  <strong className="text-[17px] font-extrabold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors tabular">
                    {profile.connectedCount}
                  </strong>{" "}
                  <span className="text-[13.5px] text-[var(--text-secondary)]">connections</span>
                </button>
                <button
                  type="button"
                  onClick={() => profile.setActiveTab("saved")}
                  className="bg-transparent border-0 p-0 text-left cursor-pointer group"
                >
                  <strong className="text-[17px] font-extrabold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors tabular">
                    {totalSavedCount}
                  </strong>{" "}
                  <span className="text-[13.5px] text-[var(--text-secondary)]">saved</span>
                </button>
                <button
                  type="button"
                  onClick={() => profile.setActiveTab("history")}
                  className="bg-transparent border-0 p-0 text-left cursor-pointer group"
                >
                  <strong className="text-[17px] font-extrabold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors tabular">
                    {profile.historyItems.length}
                  </strong>{" "}
                  <span className="text-[13.5px] text-[var(--text-secondary)]">watched</span>
                </button>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <strong className="text-[15px] font-extrabold text-[var(--text-primary)]">
                    {profile.displayName}
                  </strong>
                  <span className="text-[12px] font-semibold text-[var(--accent)]">
                    · {profile.buyingIntent}
                  </span>
                </div>
                <p className="text-[13.5px] text-[var(--text-secondary)] leading-relaxed max-w-2xl">
                  {profile.bio}
                </p>
                <div className="flex items-center gap-2 flex-wrap pt-1">
                  <button
                    type="button"
                    onClick={onEditLocation}
                    className="h-7 px-2.5 rounded-full rv-glass-pill hover:border-[var(--accent-border)] text-[11.5px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 transition cursor-pointer"
                  >
                    <Icon name="pin" size={13} className="text-[var(--accent)]" />
                    <span>
                      {locationLabel} · {radiusKm} km
                    </span>
                  </button>
                  <span className="h-7 px-2.5 rounded-full rv-glass-pill text-[11.5px] font-semibold text-[var(--text-secondary)] inline-flex items-center">
                    {profile.budgetRange}
                  </span>
                  <button
                    type="button"
                    onClick={onEnquire}
                    className="h-7 px-3 rounded-full bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[11.5px] font-bold text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white inline-flex items-center gap-1 transition cursor-pointer"
                  >
                    <Icon name="mail" size={13} />
                    <span>Message Advisor</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-[var(--border-subtle)]">
            <div className="flex items-center gap-5 overflow-x-auto no-scrollbar pb-1">
              {PROFILE_HIGHLIGHTS.map((hl) => (
                <button
                  key={hl.id}
                  type="button"
                  onClick={() => profile.setActiveTab(hl.tab)}
                  className="group flex flex-col items-center gap-1.5 shrink-0 bg-transparent border-0 p-0 cursor-pointer rv-pressable"
                >
                  <span className="p-[2.5px] rounded-full bg-gradient-to-tr from-[var(--border-strong)] via-[var(--accent-border)] to-[var(--accent)]/60 group-hover:from-[#fde047] group-hover:via-[#f43f5e] group-hover:to-[#9333ea] transition">
                    <span className="block p-[2px] rounded-full bg-[var(--bg-app)]">
                      <img
                        src={hl.image}
                        alt={hl.label}
                        className="w-16 h-16 rounded-full object-cover group-hover:scale-105 transition duration-300"
                      />
                    </span>
                  </span>
                  <span className="text-[11.5px] font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                    {hl.label}
                  </span>
                  <span className="text-[10px] text-[var(--text-tertiary)] -mt-1">{hl.count}</span>
                </button>
              ))}

              <button
                type="button"
                onClick={onOpenLists}
                className="group flex flex-col items-center gap-1.5 shrink-0 bg-transparent border-0 p-0 cursor-pointer rv-pressable"
              >
                <span className="w-[70px] h-[70px] rounded-full rv-glass-tile border border-dashed border-[var(--border-strong)] group-hover:border-[var(--accent)] grid place-items-center text-[var(--text-secondary)] group-hover:text-[var(--accent)] transition">
                  <Icon name="plus" size={24} />
                </span>
                <span className="text-[11.5px] font-bold text-[var(--text-secondary)] group-hover:text-[var(--accent)]">
                  New Reel
                </span>
                <span className="text-[10px] text-[var(--text-tertiary)] -mt-1">Studio</span>
              </button>
            </div>
          </div>
        </div>

        <div
          className="ios-card px-3 py-2 flex items-center justify-center gap-2 overflow-x-auto no-scrollbar"
          role="tablist"
          aria-label="Profile sections"
        >
          {PROFILE_TABS.map((tab) => {
            const active = profile.activeTab === tab.id;
            const count =
              tab.id === "saved"
                ? profile.savedItems.length
                : tab.id === "history"
                  ? profile.historyItems.length
                  : tab.id === "connections"
                    ? profile.connectedCount
                    : null;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => profile.setActiveTab(tab.id)}
                className={`relative isolate h-10 px-4 rounded-[4px] inline-flex items-center gap-2 text-[13px] font-bold transition shrink-0 cursor-pointer ${
                  active
                    ? "text-white"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-glass-tile)]"
                }`}
              >
                {active && (
                  <m.span
                    layoutId="ig-profile-desktop-tab"
                    transition={RV_SPRING}
                    className="absolute inset-0 z-0 rounded-[4px] rv-accent-fill shadow-[var(--accent-glow)]"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-2">
                  <Icon name={tab.icon} size={17} />
                  <span>{tab.label}</span>
                  {count !== null && (
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[10px] font-extrabold tabular ${
                        active
                          ? "bg-white/25 text-white"
                          : "bg-[var(--bg-subtle)] text-[var(--text-secondary)]"
                      }`}
                    >
                      {count}
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>

        {profile.activeTab === "reels" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <span className="ios-eyebrow">Creator Grid</span>
                <h2 className="ios-section-title text-[20px] mt-0.5">Your Reels & Tours</h2>
              </div>
              <button
                type="button"
                onClick={onOpenLists}
                className="h-9 px-4 rounded-full rv-glass-pill hover:border-[var(--accent-border)] text-[12px] font-bold text-[var(--accent)] inline-flex items-center gap-1.5 cursor-pointer rv-pressable"
              >
                <Icon name="plus" size={16} />
                <span>Upload New Reel</span>
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5">
              {allProfileReels.map((reel) => (
                <article
                  key={reel.id}
                  onClick={onPlayVideo}
                  className="group relative aspect-[4/5] rounded-[4px] overflow-hidden bg-black border border-[var(--border-subtle)] hover:border-[var(--accent-border)] shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-lg)] cursor-pointer transition-all duration-200"
                >
                  <img
                    src={reel.image}
                    alt={reel.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/15 to-black/30" />

                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="rv-badge-glass">
                      {reel.pinned ? "Pinned · " : ""}
                      {reel.tag}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-black/55 backdrop-blur-md text-[10.5px] font-bold text-white tabular">
                      {reel.duration}
                    </span>
                  </div>

                  <span className="absolute inset-0 grid place-items-center pointer-events-none">
                    <PlayButton small />
                  </span>

                  <div className="absolute inset-x-3 bottom-3 p-2.5 rounded-[4px] bg-black/45 backdrop-blur-xl border border-white/20 space-y-1">
                    <strong className="block text-[13px] font-extrabold text-white leading-snug line-clamp-2 group-hover:text-[#ffa3aa] transition-colors">
                      {reel.title}
                    </strong>
                    <div className="flex items-center justify-between text-[11px] text-white/80 font-semibold tabular">
                      <span className="truncate">{reel.location}</span>
                      <span className="inline-flex items-center gap-2 shrink-0">
                        <span className="inline-flex items-center gap-0.5">
                          <Icon name="eye" size={12} />
                          {reel.views}
                        </span>
                        <span className="inline-flex items-center gap-0.5">
                          <Icon name="heartFilled" size={11} className="text-[#f43f5e]" />
                          {reel.likes}
                        </span>
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {profile.activeTab === "saved" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 flex-wrap">
                {["All", "Shortlist", "Walkthroughs", "Price Drops"].map((col) => {
                  const active = profile.savedFilter === col;
                  return (
                    <button
                      key={col}
                      type="button"
                      onClick={() => profile.setSavedFilter(col)}
                      className={`h-8 px-3.5 rounded-full text-[12px] font-bold transition cursor-pointer ${
                        active
                          ? "rv-accent-fill text-white border-0"
                          : "rv-glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {col}
                    </button>
                  );
                })}
              </div>

              {profile.savedItems.length === 0 && (
                <button
                  type="button"
                  onClick={profile.restoreSavedItems}
                  className="text-[12px] font-bold text-[var(--accent)] hover:underline bg-transparent border-0 p-0 cursor-pointer"
                >
                  Restore Saved Items
                </button>
              )}
            </div>

            {profile.filteredSaved.length === 0 ? (
              <div className="ios-card p-10 text-center space-y-3">
                <span className="w-12 h-12 mx-auto rounded-full bg-[var(--accent-soft)] text-[var(--accent)] grid place-items-center">
                  <Icon name="bookmark" size={22} />
                </span>
                <h3 className="ios-section-title text-[18px]">No saved items in this collection</h3>
                <button
                  type="button"
                  onClick={profile.restoreSavedItems}
                  className="btn-ios-primary !min-h-[38px] px-4 text-[12.5px] mx-auto"
                >
                  Restore Sample Shortlist
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {profile.filteredSaved.map((item) => (
                  <article
                    key={item.id}
                    onClick={onOpenProject}
                    className="group ios-card ios-card-interactive overflow-hidden flex flex-col justify-between cursor-pointer"
                  >
                    <div>
                      <div className="relative aspect-[16/10] bg-black overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />
                        <span className="rv-badge-glass absolute top-3 left-3">{item.badge}</span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            profile.removeSavedItem(item.id);
                          }}
                          aria-label={`Remove ${item.title} from saved`}
                          title="Remove from saved"
                          className="absolute top-3 right-3 w-8 h-8 rounded-full rv-save-fill border border-white/50 text-white grid place-items-center cursor-pointer"
                        >
                          <Icon name="bookmarkFilled" size={15} />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onPlayVideo();
                          }}
                          aria-label={`Play ${item.title}`}
                          className="absolute inset-0 grid place-items-center bg-transparent border-0 cursor-pointer"
                        >
                          <PlayButton small />
                        </button>
                      </div>

                      <div className="p-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className="ios-eyebrow">{item.collection}</span>
                          <strong className="text-[13.5px] font-extrabold text-[var(--accent)] tabular">
                            {item.price}
                          </strong>
                        </div>
                        <h3 className="mt-1 font-extrabold text-[16px] text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors truncate">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-[12px] text-[var(--text-secondary)] truncate">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="px-4 py-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onEnquire();
                        }}
                        className="text-[12px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] bg-transparent border-0 p-0 cursor-pointer"
                      >
                        Enquire
                      </button>
                      <span className="h-8 px-3 rounded-[4px] rv-glass-tile group-hover:bg-[var(--accent)] group-hover:border-transparent text-[var(--text-primary)] group-hover:text-white group-hover:shadow-[var(--accent-glow)] text-[11.5px] font-bold inline-flex items-center gap-1 transition-all duration-200">
                        <span>Inspect</span>
                        <Icon name="arrow" size={13} />
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {profile.activeTab === "history" && (
          <div className="ios-card p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
              <div>
                <span className="ios-eyebrow">Watch & Activity Log</span>
                <h2 className="ios-section-title text-[21px] mt-0.5">Recently Watched</h2>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={() => {
                    profile.setPauseHistory((v) => !v);
                    onShareFeedback(
                      profile.pauseHistory ? "Watch history resumed" : "Watch history paused",
                    );
                  }}
                  className={`h-9 px-3.5 rounded-full text-[12px] font-bold inline-flex items-center gap-1.5 transition cursor-pointer ${
                    profile.pauseHistory
                      ? "bg-[var(--amber-soft)] text-[var(--amber)] border border-[var(--amber)]/35"
                      : "rv-glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <Icon name={profile.pauseHistory ? "pause" : "clock"} size={14} />
                  <span>{profile.pauseHistory ? "History Paused" : "Pause History"}</span>
                </button>

                {profile.historyItems.length > 0 ? (
                  <button
                    type="button"
                    onClick={profile.clearHistory}
                    className="h-9 px-3.5 rounded-full rv-glass-pill hover:border-[var(--accent-border)] text-[12px] font-bold text-[var(--accent)] cursor-pointer"
                  >
                    Clear All
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={profile.restoreHistory}
                    className="h-9 px-3.5 rounded-full rv-accent-fill text-white text-[12px] font-bold border-0 cursor-pointer"
                  >
                    Restore History
                  </button>
                )}
              </div>
            </div>

            {historyGroups.length === 0 ? (
              <div className="py-12 text-center space-y-2.5">
                <span className="w-12 h-12 mx-auto rounded-full rv-glass-tile text-[var(--text-tertiary)] grid place-items-center">
                  <Icon name="clock" size={22} />
                </span>
                <h3 className="ios-section-title text-[18px]">Watch history is empty</h3>
                <p className="ios-meta">
                  Reels, walkthroughs and economist briefings you watch appear here for quick
                  resume.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                {historyGroups.map(({ group, items }) => (
                  <div key={group} className="space-y-2.5">
                    <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--text-tertiary)]">
                      {group}
                    </span>
                    <div className="space-y-2.5">
                      {items.map((entry) => (
                        <div
                          key={entry.id}
                          onClick={onPlayVideo}
                          className="group p-3 rounded-[4px] rv-glass-tile hover:border-[var(--accent-border)] flex items-center gap-4 transition cursor-pointer"
                        >
                          <div className="relative w-32 aspect-video rounded-[4px] overflow-hidden bg-black shrink-0">
                            <img
                              src={entry.image}
                              alt={entry.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                            />
                            <span className="absolute inset-0 bg-black/25 grid place-items-center">
                              <span className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md border border-white/40 group-hover:bg-[var(--accent-fill)] group-hover:border-white/75 group-hover:scale-110 text-white grid place-items-center transition-all duration-200">
                                <Icon name="playTriangle" size={16} />
                              </span>
                            </span>
                            <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded-[4px] bg-black/70 text-[9.5px] font-bold text-white tabular">
                              {entry.duration}
                            </span>
                            <div className="absolute inset-x-0 bottom-0 h-1 bg-white/25">
                              <div
                                style={{ width: `${entry.progressPct}%` }}
                                className="h-full bg-[var(--accent)]"
                              />
                            </div>
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2 text-[11px] text-[var(--text-tertiary)] font-semibold">
                              <span className="text-[var(--accent)] font-bold uppercase">
                                {entry.kind}
                              </span>
                              <span>·</span>
                              <span>{entry.location}</span>
                              <span>·</span>
                              <span>{entry.watchedAt}</span>
                            </div>
                            <strong className="block mt-0.5 text-[14.5px] font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors truncate">
                              {entry.title}
                            </strong>
                            <span className="block mt-0.5 text-[12px] text-[var(--text-secondary)]">
                              {entry.creator} ·{" "}
                              {entry.progressPct === 100
                                ? "Watched"
                                : `${entry.progressPct}% watched`}
                            </span>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <span className="h-8 px-3 rounded-[4px] rv-glass-pill group-hover:bg-[var(--accent)] group-hover:border-transparent text-[var(--text-primary)] group-hover:text-white text-[11.5px] font-bold inline-flex items-center gap-1 transition-all duration-200">
                              <span>{entry.progressPct === 100 ? "Rewatch" : "Resume"}</span>
                              <Icon name="arrow" size={13} />
                            </span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                profile.removeHistoryItem(entry.id);
                              }}
                              aria-label="Remove from history"
                              className="w-8 h-8 rounded-full rv-glass-pill text-[var(--text-tertiary)] hover:text-[var(--accent)] grid place-items-center cursor-pointer"
                            >
                              <Icon name="close" size={14} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {profile.activeTab === "connections" && (
          <div className="ios-card p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4">
              <div>
                <span className="ios-eyebrow">Your Network</span>
                <h2 className="ios-section-title text-[21px] mt-0.5">
                  Connected Advisors, Developers & Creators
                </h2>
              </div>

              <div className="h-9 w-64 px-3 rounded-full rv-glass-tile border-[var(--border-strong)] focus-within:border-[var(--accent)] flex items-center gap-2">
                <Icon name="search" size={15} className="text-[var(--accent)] shrink-0" />
                <input
                  value={profile.connectionSearch}
                  onChange={(e) => profile.setConnectionSearch(e.target.value)}
                  placeholder="Search connections…"
                  className="flex-1 bg-transparent border-0 focus:outline-none text-[12.5px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              {["All", "Advisors", "Developers", "Creators"].map((cat) => {
                const active = profile.connectionFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => profile.setConnectionFilter(cat)}
                    className={`h-8 px-3.5 rounded-full text-[12px] font-bold transition cursor-pointer ${
                      active
                        ? "rv-accent-fill text-white border-0"
                        : "rv-glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {profile.filteredConnections.map((person) => (
                <div
                  key={person.id}
                  className="p-4 rounded-[4px] rv-glass-tile hover:border-[var(--accent-border)] flex items-center justify-between gap-3.5 transition"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      style={{ backgroundImage: person.tone }}
                      className="w-12 h-12 rounded-full text-white font-extrabold text-[14px] grid place-items-center shrink-0 shadow-xs"
                    >
                      {person.initials}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <strong className="text-[14px] font-extrabold text-[var(--text-primary)] truncate">
                          {person.name}
                        </strong>
                        {person.verified && (
                          <Icon
                            name="verified"
                            size={14}
                            className="text-[var(--emerald)] shrink-0"
                          />
                        )}
                      </div>
                      <span className="block text-[11.5px] font-semibold text-[var(--text-secondary)] truncate">
                        {person.role} · {person.city}
                      </span>
                      <span className="block text-[10.5px] text-[var(--text-tertiary)] truncate">
                        {person.handle} · {person.mutualNote}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => profile.toggleConnection(person.id)}
                      className={`h-8 px-3 rounded-[4px] text-[11.5px] font-bold transition cursor-pointer rv-pressable ${
                        person.connected
                          ? "rv-glass-pill text-[var(--text-primary)] hover:border-[var(--accent-border)]"
                          : "rv-accent-fill text-white border-0"
                      }`}
                    >
                      {person.connected ? "Connected" : "Connect"}
                    </button>
                    <button
                      type="button"
                      onClick={onEnquire}
                      aria-label={`Message ${person.name}`}
                      title={`Message ${person.name}`}
                      className="w-8 h-8 rounded-[4px] rv-glass-pill text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] grid place-items-center transition cursor-pointer"
                    >
                      <Icon name="mail" size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {profile.activeTab === "settings" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <aside className="lg:col-span-4 ios-card p-3 space-y-1">
              <div className="px-3 py-2">
                <span className="ios-eyebrow">Settings Center</span>
                <h2 className="font-extrabold text-[17px] text-[var(--text-primary)] mt-0.5">
                  Preferences & Sync
                </h2>
              </div>

              {SETTINGS_CATEGORIES.map((cat) => {
                const active = profile.settingsCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => profile.setSettingsCategory(cat.id)}
                    className={`w-full p-3 rounded-[4px] flex items-center gap-3 text-left transition cursor-pointer ${
                      active
                        ? "rv-accent-fill text-white shadow-[var(--accent-glow)]"
                        : "bg-transparent hover:bg-[var(--bg-glass-tile)] text-[var(--text-primary)]"
                    }`}
                  >
                    <span
                      className={`w-9 h-9 rounded-[4px] grid place-items-center shrink-0 ${
                        active ? "bg-white/20 text-white" : "rv-glass-tile text-[var(--accent)]"
                      }`}
                    >
                      <Icon name={cat.icon} size={18} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <strong className="block text-[13px] font-bold truncate">{cat.label}</strong>
                      <span
                        className={`block text-[11px] truncate ${
                          active ? "text-white/85" : "text-[var(--text-tertiary)]"
                        }`}
                      >
                        {cat.hint}
                      </span>
                    </div>
                    <Icon
                      name="chevron"
                      size={16}
                      className={active ? "text-white" : "text-[var(--text-tertiary)]"}
                    />
                  </button>
                );
              })}
            </aside>

            <div className="lg:col-span-8 ios-card p-6 space-y-5">
              {profile.settingsCategory === "account" && (
                <>
                  <div className="flex items-center justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
                    <div>
                      <span className="ios-eyebrow">Account & Intent</span>
                      <h3 className="ios-section-title text-[20px] mt-0.5">
                        Buyer Identity & Search Region
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => profile.setEditOpen(true)}
                      className="btn-ios-secondary !min-h-[36px] px-4 text-[12px]"
                    >
                      Edit Bio
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-[4px] rv-glass-tile">
                      <span className="ios-label block">Handle</span>
                      <strong className="block mt-1 text-[14px] font-bold text-[var(--text-primary)]">
                        {profile.handle}
                      </strong>
                    </div>
                    <div className="p-3.5 rounded-[4px] rv-glass-tile">
                      <span className="ios-label block">Target Budget</span>
                      <strong className="block mt-1 text-[14px] font-bold text-[var(--text-primary)]">
                        {profile.budgetRange}
                      </strong>
                    </div>
                  </div>

                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-2">
                      Primary Buying Intent
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {BUYING_INTENT_OPTIONS.map((intent) => {
                        const active = profile.buyingIntent === intent;
                        return (
                          <button
                            key={intent}
                            type="button"
                            onClick={() => {
                              profile.setBuyingIntent(intent);
                              onShareFeedback(`Intent updated to ${intent}`);
                            }}
                            className={`h-9 px-3.5 rounded-full text-[12px] font-bold transition cursor-pointer ${
                              active
                                ? "rv-accent-fill text-white border-0"
                                : "rv-glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                            }`}
                          >
                            {intent}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="p-4 rounded-[4px] rv-glass-tile flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="w-10 h-10 rounded-[4px] bg-[var(--accent-soft)] text-[var(--accent)] grid place-items-center">
                        <Icon name="pin" size={19} />
                      </span>
                      <div>
                        <strong className="block text-[13.5px] font-bold text-[var(--text-primary)]">
                          Default Search Area: {locationLabel}
                        </strong>
                        <span className="block text-[12px] text-[var(--text-secondary)]">
                          Active radius: {radiusKm} km across verified projects & resales
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={onEditLocation}
                      className="h-9 px-3.5 rounded-[4px] rv-glass-pill hover:border-[var(--accent-border)] text-[12px] font-bold text-[var(--accent)] cursor-pointer"
                    >
                      Change Area
                    </button>
                  </div>

                  <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onShareFeedback("Exported profile & saved shortlist JSON")}
                      className="h-9 px-3.5 rounded-[4px] rv-glass-tile text-[12px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      Download My Data
                    </button>
                    <button
                      type="button"
                      onClick={() => onShareFeedback(`Signed out of ${profile.handle}`)}
                      className="h-9 px-4 rounded-[4px] bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent)] text-[12px] font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Icon name="logout" size={15} />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </>
              )}

              {profile.settingsCategory === "privacy" && (
                <>
                  <div className="pb-4 border-b border-[var(--border-subtle)]">
                    <span className="ios-eyebrow">Privacy & History Controls</span>
                    <h3 className="ios-section-title text-[20px] mt-0.5">
                      Control Visibility & Activity
                    </h3>
                  </div>
                  <div className="space-y-2.5">
                    <ProfileSwitchRow
                      label="Private Shortlist Mode"
                      hint="Keep your saved projects and collections visible only to you"
                      checked={profile.privacySettings.privateShortlist}
                      onToggle={() =>
                        profile.setPrivacySettings((p) => ({
                          ...p,
                          privateShortlist: !p.privateShortlist,
                        }))
                      }
                    />
                    <ProfileSwitchRow
                      label="Pause Watch History"
                      hint="Stop recording newly watched tours in your History tab"
                      checked={profile.pauseHistory}
                      onToggle={() => profile.setPauseHistory((v) => !v)}
                    />
                    <ProfileSwitchRow
                      label="Direct Advisor Messages"
                      hint="Allow verified advisors you connect with to share unit sheets"
                      checked={profile.privacySettings.allowAdvisorDms}
                      onToggle={() =>
                        profile.setPrivacySettings((p) => ({
                          ...p,
                          allowAdvisorDms: !p.allowAdvisorDms,
                        }))
                      }
                    />
                    <ProfileSwitchRow
                      label="Hide Like & View Counts"
                      hint="Keep engagement counters hidden on your uploaded reels"
                      checked={profile.privacySettings.hideCounts}
                      onToggle={() =>
                        profile.setPrivacySettings((p) => ({ ...p, hideCounts: !p.hideCounts }))
                      }
                    />
                    <ProfileSwitchRow
                      label="Show Active Status"
                      hint="Let connected advisors see when you are online"
                      checked={profile.privacySettings.showOnlineStatus}
                      onToggle={() =>
                        profile.setPrivacySettings((p) => ({
                          ...p,
                          showOnlineStatus: !p.showOnlineStatus,
                        }))
                      }
                    />
                  </div>
                </>
              )}

              {profile.settingsCategory === "notifications" && (
                <>
                  <div className="pb-4 border-b border-[var(--border-subtle)]">
                    <span className="ios-eyebrow">Alerts & Digests</span>
                    <h3 className="ios-section-title text-[20px] mt-0.5">
                      Notification Preferences
                    </h3>
                  </div>

                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-2">
                      Digest Cadence
                    </span>
                    <div className="inline-flex items-center p-1 rounded-full rv-glass-tile gap-1">
                      {DIGEST_CADENCE_OPTIONS.map((cadence) => {
                        const active = profile.alertSettings.cadence === cadence;
                        return (
                          <button
                            key={cadence}
                            type="button"
                            onClick={() => profile.setAlertSettings((a) => ({ ...a, cadence }))}
                            className={`h-8 px-4 rounded-full text-[12px] font-bold transition cursor-pointer ${
                              active
                                ? "rv-accent-fill text-white border-0"
                                : "bg-transparent text-[var(--text-secondary)]"
                            }`}
                          >
                            {cadence}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <ProfileSwitchRow
                      label="Verified Price Drop Alerts"
                      hint="Notify immediately when benchmarked deals drop below area comps"
                      checked={profile.alertSettings.priceDrops}
                      onToggle={() =>
                        profile.setAlertSettings((a) => ({ ...a, priceDrops: !a.priceDrops }))
                      }
                    />
                    <ProfileSwitchRow
                      label="New RERA Tower Launches"
                      hint="Early walkthrough access in your saved cities & radius"
                      checked={profile.alertSettings.newLaunches}
                      onToggle={() =>
                        profile.setAlertSettings((a) => ({ ...a, newLaunches: !a.newLaunches }))
                      }
                    />
                    <ProfileSwitchRow
                      label="Connected Creator Reels"
                      hint="Alert when Rhea Mehta, Studio Ardete or Mira Shah upload"
                      checked={profile.alertSettings.creatorReels}
                      onToggle={() =>
                        profile.setAlertSettings((a) => ({ ...a, creatorReels: !a.creatorReels }))
                      }
                    />
                    <ProfileSwitchRow
                      label="Quarterly RERA Filing Updates"
                      hint="Track possession dates and construction milestones on shortlisted towers"
                      checked={profile.alertSettings.reraFilings}
                      onToggle={() =>
                        profile.setAlertSettings((a) => ({ ...a, reraFilings: !a.reraFilings }))
                      }
                    />
                  </div>
                </>
              )}

              {profile.settingsCategory === "connected" && (
                <>
                  <div className="pb-4 border-b border-[var(--border-subtle)]">
                    <span className="ios-eyebrow">Connected Services & Sync</span>
                    <h3 className="ios-section-title text-[20px] mt-0.5">
                      Integrations & Concierge Channels
                    </h3>
                  </div>

                  <div className="space-y-3">
                    {profile.services.map((svc) => (
                      <div
                        key={svc.id}
                        className="p-4 rounded-[4px] rv-glass-tile flex items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <span
                            className={`w-10 h-10 rounded-[4px] grid place-items-center shrink-0 ${
                              svc.connected
                                ? "rv-accent-fill text-white"
                                : "bg-[var(--bg-subtle)] text-[var(--text-tertiary)]"
                            }`}
                          >
                            <Icon name={svc.icon} size={19} />
                          </span>
                          <div className="min-w-0">
                            <strong className="block text-[13.5px] font-bold text-[var(--text-primary)] truncate">
                              {svc.name}
                            </strong>
                            <span className="block text-[11.5px] text-[var(--text-secondary)]">
                              {svc.description}
                            </span>
                            <span
                              className={`block text-[10.5px] font-bold mt-0.5 ${
                                svc.connected
                                  ? "text-[var(--emerald)]"
                                  : "text-[var(--text-tertiary)]"
                              }`}
                            >
                              {svc.statusLabel}
                            </span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => profile.toggleService(svc.id)}
                          className={`h-9 px-3.5 rounded-[4px] text-[12px] font-bold shrink-0 transition cursor-pointer rv-pressable ${
                            svc.connected
                              ? "rv-glass-pill text-[var(--text-primary)] hover:border-[var(--accent-border)]"
                              : "rv-accent-fill text-white border-0"
                          }`}
                        >
                          {svc.connected ? "Connected" : "Connect"}
                        </button>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {profile.settingsCategory === "playback" && (
                <>
                  <div className="pb-4 border-b border-[var(--border-subtle)]">
                    <span className="ios-eyebrow">Video & Playback</span>
                    <h3 className="ios-section-title text-[20px] mt-0.5">
                      Streaming Quality & Feed Behaviour
                    </h3>
                  </div>
                  <div className="space-y-2.5">
                    <ProfileSwitchRow
                      label="Autoplay Reels on Feed"
                      hint="Begin smooth video playback as you open the Reels slider"
                      checked={profile.playbackSettings.autoplayReels}
                      onToggle={() =>
                        profile.setPlaybackSettings((p) => ({
                          ...p,
                          autoplayReels: !p.autoplayReels,
                        }))
                      }
                    />
                    <ProfileSwitchRow
                      label="4K HDR Architectural Streaming"
                      hint="Prefer highest bitrate walkthroughs on Wi-Fi connections"
                      checked={profile.playbackSettings.hdStreaming}
                      onToggle={() =>
                        profile.setPlaybackSettings((p) => ({
                          ...p,
                          hdStreaming: !p.hdStreaming,
                        }))
                      }
                    />
                    <ProfileSwitchRow
                      label="Start Reels Muted"
                      hint="Keep audio muted until you tap the speaker control"
                      checked={profile.playbackSettings.startMuted}
                      onToggle={() =>
                        profile.setPlaybackSettings((p) => ({
                          ...p,
                          startMuted: !p.startMuted,
                        }))
                      }
                    />
                    <ProfileSwitchRow
                      label="Cellular Data Saver"
                      hint="Reduce preload size when browsing on mobile networks"
                      checked={profile.playbackSettings.dataSaver}
                      onToggle={() =>
                        profile.setPlaybackSettings((p) => ({ ...p, dataSaver: !p.dataSaver }))
                      }
                    />
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>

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
