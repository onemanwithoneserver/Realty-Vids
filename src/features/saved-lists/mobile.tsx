import { useState } from "react";
import { m } from "framer-motion";
import { DetailHeader, Icon, PlayButton, RV_SPRING } from "../../components/common";
import {
  getListCategories,
  SAVED_PROJECT_ITEMS,
  SAVED_VIDEO_ITEMS,
  type SavedListsProps,
} from "./data";

export function MobileSavedLists({ saved, onBack, onCreate, onProject, onVideo }: SavedListsProps) {
  const [category, setCategory] = useState("Projects");
  const categories = getListCategories(saved.size);

  return (
    <section className="rv-page-mobile">
      <DetailHeader label="My Lists" onBack={onBack} />

      <div className="ios-card p-4 mb-3 flex items-start justify-between gap-3">
        <div>
          <span className="ios-eyebrow">Research Workspace</span>
          <h1 className="ios-large-title text-[30px] mt-1">My Lists</h1>
        </div>
        <button
          type="button"
          onClick={onCreate}
          className="btn-ios-primary !min-h-[38px] !px-3.5 !text-[12px] mt-1 shrink-0"
        >
          <Icon name="plus" size={17} />
          <span>New List</span>
        </button>
      </div>

      <div className="-mx-5 px-5 scroll-px-5 flex gap-2 overflow-x-auto no-scrollbar my-3.5 py-1">
        {categories.map((item) => {
          const active = category === item.name;
          return (
            <button
              key={item.name}
              type="button"
              onClick={() => setCategory(item.name)}
              className={`relative isolate min-h-[36px] px-3.5 rounded-full inline-flex items-center gap-1.5 text-[12px] font-semibold shrink-0 transition tabular rv-pressable ${
                active
                  ? "text-white font-bold border-0"
                  : "rv-glass-pill text-[var(--text-secondary)]"
              }`}
            >
              {active && (
                <m.span
                  layoutId="saved-lists-mobile-tab"
                  transition={RV_SPRING}
                  className="absolute inset-0 z-0 pointer-events-none rounded-full rv-accent-fill"
                />
              )}
              <span className="relative z-10">{item.name}</span>
              <span
                className={`relative z-10 ${
                  active ? "text-white/90" : "text-[var(--text-tertiary)]"
                }`}
              >
                ({item.count})
              </span>
            </button>
          );
        })}
      </div>

      {category === "Projects" || category === "Properties" ? (
        <div className="space-y-3.5 rv-stagger">
          {SAVED_PROJECT_ITEMS.slice(0, category === "Properties" ? 2 : 4).map((item) => (
            <button
              key={item.title}
              type="button"
              onClick={onProject}
              className="w-full ios-card p-3.5 flex items-center gap-3.5 text-left rv-pressable"
            >
              <img
                src={item.image}
                alt=""
                className="w-20 h-20 rounded-[8px] object-cover shrink-0"
              />
              <div className="flex-1 min-w-0">
                <span className="ios-eyebrow">{item.badge}</span>
                <strong className="block font-bold text-[15px] text-[var(--text-primary)] truncate mt-0.5">
                  {item.title}
                </strong>
                <p className="ios-caption truncate mt-0.5">{item.meta}</p>
              </div>
              <Icon name="chevron" size={19} className="text-[var(--text-tertiary)] shrink-0" />
            </button>
          ))}
        </div>
      ) : category === "Videos" ? (
        <div className="space-y-3 rv-stagger">
          {SAVED_VIDEO_ITEMS.map((vid) => (
            <button
              key={vid.title}
              type="button"
              onClick={onVideo}
              className="w-full ios-card overflow-hidden text-left rv-pressable"
            >
              <div className="relative aspect-video bg-black">
                <img src={vid.image} alt="" className="w-full h-full object-cover" />
                <span className="absolute inset-0 grid place-items-center">
                  <PlayButton small />
                </span>
                <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-black/55 backdrop-blur-xl border border-white/20 text-white text-[11px] font-semibold tabular">
                  {vid.duration}
                </span>
              </div>
              <div className="p-3.5">
                <strong className="block font-bold text-[14px] text-[var(--text-primary)]">
                  {vid.title}
                </strong>
                <span className="block mt-1 ios-caption">{vid.creator}</span>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="ios-card p-7 text-center">
          <div className="w-14 h-14 mx-auto rounded-[var(--radius-md)] bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent)] grid place-items-center mb-3">
            <Icon name="bookmark" size={28} />
          </div>
          <h3 className="font-bold text-[17px] text-[var(--text-primary)]">
            Saved {category.toLowerCase()}
          </h3>
          <p className="mt-1 ios-meta">Items you save while exploring appear automatically here.</p>
          <button type="button" onClick={onProject} className="btn-ios-secondary mt-4 w-full">
            Explore {category.toLowerCase()}
          </button>
        </div>
      )}
    </section>
  );
}
