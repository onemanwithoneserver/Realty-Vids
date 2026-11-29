import { useState } from "react";
import { m } from "framer-motion";
import { DetailHeader, Icon, PlayButton, RV_SPRING } from "../../components/common";
import {
  getListCategories,
  SAVED_PROJECT_ITEMS,
  SAVED_VIDEO_ITEMS,
  type SavedListsProps,
} from "./data";

export function DesktopSavedLists({
  saved,
  onBack,
  onCreate,
  onProject,
  onVideo,
}: SavedListsProps) {
  const [category, setCategory] = useState("Projects");
  const categories = getListCategories(saved.size);

  return (
    <section className="rv-page">
      <DetailHeader label="YOUR RESEARCH WORKSPACE" onBack={onBack} />

      <div className="ios-card p-6 lg:p-7 mb-7 flex flex-wrap items-end justify-between gap-6">
        <div>
          <span className="ios-eyebrow">My Lists</span>
          <h1 className="ios-large-title text-[38px] xl:text-[44px] mt-1.5">
            Everything worth coming back to.
          </h1>
        </div>
        <button type="button" onClick={onCreate} className="btn-ios-primary">
          <Icon name="plus" size={20} />
          <span>Create Custom List</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        <aside className="lg:col-span-3 ios-card p-3 space-y-1">
          {categories.map((item) => {
            const active = category === item.name;
            return (
              <button
                key={item.name}
                type="button"
                onClick={() => setCategory(item.name)}
                className={`relative isolate w-full h-12 px-3.5 rounded-[var(--radius-md)] flex items-center gap-3 text-left border-0 transition rv-pressable ${
                  active
                    ? "text-white font-bold"
                    : "bg-transparent text-[var(--text-secondary)] font-semibold hover:bg-[var(--bg-glass-tile)] hover:text-[var(--text-primary)]"
                }`}
              >
                {active && (
                  <m.span
                    layoutId="saved-lists-desktop-tab"
                    transition={RV_SPRING}
                    className="absolute inset-0 z-0 pointer-events-none rounded-[var(--radius-md)] rv-accent-fill"
                  />
                )}
                <span className="relative z-10 inline-flex items-center">
                  <Icon name={item.icon} size={20} />
                </span>
                <span className="relative z-10 flex-1 text-[14px]">{item.name}</span>
                <span
                  className={`relative z-10 min-w-[26px] h-6 px-2 rounded-full text-[11px] font-bold grid place-items-center tabular ${
                    active
                      ? "bg-white text-[#b81434]"
                      : "rv-glass-tile text-[var(--text-secondary)]"
                  }`}
                >
                  {item.count}
                </span>
              </button>
            );
          })}
        </aside>

        <div className="lg:col-span-9 ios-card p-7">
          <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-[var(--border-subtle)]">
            <div>
              <span className="ios-eyebrow">Saved {category}</span>
              <h2 className="ios-section-title text-[26px] mt-1">{category}</h2>
            </div>
            <button type="button" onClick={onCreate} className="btn-ios-secondary !min-h-[40px]">
              <Icon name="tune" size={18} />
              <span>Organise</span>
            </button>
          </div>

          {category === "Projects" || category === "Properties" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 rv-stagger">
              {SAVED_PROJECT_ITEMS.slice(0, category === "Properties" ? 2 : 4).map((item) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={onProject}
                  className="group p-3.5 rounded-[var(--radius-md)] rv-glass-tile hover:border-[var(--border-strong)] flex items-center gap-4 text-left transition rv-pressable"
                >
                  <img
                    src={item.image}
                    alt=""
                    className="w-24 h-24 rounded-[8px] object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="ios-eyebrow">
                      {category === "Projects" ? item.badge : "Verified Resale"}
                    </span>
                    <strong className="block mt-1 font-bold text-[17px] text-[var(--text-primary)] truncate group-hover:text-[var(--accent)] transition-colors">
                      {item.title}
                    </strong>
                    <p className="mt-1 ios-meta truncate">{item.meta}</p>
                  </div>
                  <Icon name="chevron" size={20} className="text-[var(--text-tertiary)] shrink-0" />
                </button>
              ))}
            </div>
          ) : category === "Videos" ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 rv-stagger">
              {SAVED_VIDEO_ITEMS.map((vid) => (
                <button
                  key={vid.title}
                  type="button"
                  onClick={onVideo}
                  className="group rounded-[var(--radius-md)] overflow-hidden rv-glass-tile hover:border-[var(--border-strong)] text-left transition hover:-translate-y-1 rv-pressable"
                >
                  <div className="relative aspect-video bg-black overflow-hidden">
                    <img
                      src={vid.image}
                      alt=""
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <span className="absolute inset-0 grid place-items-center">
                      <PlayButton small />
                    </span>
                    <span className="absolute bottom-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-black/55 backdrop-blur-xl border border-white/20 text-white text-[11px] font-semibold tabular">
                      {vid.duration}
                    </span>
                  </div>
                  <div className="p-4">
                    <strong className="block font-bold text-[14px] text-[var(--text-primary)] line-clamp-2 group-hover:text-[var(--accent)] transition-colors">
                      {vid.title}
                    </strong>
                    <small className="block mt-1 ios-caption">{vid.creator} · Saved Film</small>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="py-14 px-6 text-center max-w-md mx-auto">
              <div className="w-16 h-16 mx-auto rounded-[var(--radius-md)] bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent)] grid place-items-center mb-4">
                <Icon
                  name={
                    category === "Searches"
                      ? "search"
                      : category === "Experts"
                        ? "user"
                        : "bookmark"
                  }
                  size={30}
                />
              </div>
              <h3 className="ios-section-title text-[22px]">
                Your saved {category.toLowerCase()} live here
              </h3>
              <p className="mt-2 ios-meta leading-relaxed">
                Keep watching and shortlisting—every {category.toLowerCase().slice(0, -1)} you
                bookmark syncs automatically across desktop and mobile.
              </p>
              <button type="button" onClick={onProject} className="btn-ios-secondary mt-5">
                <span>Explore {category.toLowerCase()}</span>
                <Icon name="arrow" size={18} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
