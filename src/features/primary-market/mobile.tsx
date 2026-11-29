import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Icon, ResultsHeader, RV_EASE } from "../../components/common";
import { PRIMARY_PROJECTS, type PrimaryResultsProps } from "./data";

export function MobilePrimaryMarket({
  saved,
  toggle,
  onBack,
  onProject,
  onVideo,
  onFilters,
}: PrimaryResultsProps) {
  const [showMap, setShowMap] = useState(false);

  return (
    <section className="rv-page-mobile">
      <ResultsHeader
        market="Primary Market"
        count="42 projects"
        onBack={onBack}
        onFilters={onFilters}
      />

      <button
        type="button"
        onClick={() => setShowMap((v) => !v)}
        className="w-full mb-4 p-3.5 rounded-[var(--radius-md)] rv-glass-tile border-[var(--border-strong)] flex items-center justify-between text-[13px] font-bold text-[var(--text-primary)] rv-pressable"
      >
        <span className="inline-flex items-center gap-2">
          <Icon name="pin" size={19} className="text-[var(--accent)]" />
          <span>{showMap ? "Hide Market Map" : "View 42 Projects on Map"}</span>
        </span>
        <Icon
          name="expand"
          size={20}
          className={showMap ? "rotate-180 transition" : "transition"}
        />
      </button>

      <AnimatePresence initial={false}>
        {showMap && (
          <m.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: RV_EASE }}
            className="overflow-hidden mb-4"
          >
            <div className="rv-radar-map h-48 p-3 flex items-center justify-center">
              <span className="rv-radar-ring w-32 h-32" />
              <button
                type="button"
                onClick={onProject}
                className="btn-ios-primary !min-h-[38px] !text-[12px] relative z-10"
              >
                <Icon name="pin" size={16} />
                <span>Explore Worli Cluster (14)</span>
              </button>
            </div>
          </m.div>
        )}
      </AnimatePresence>

      <div className="space-y-4 rv-stagger">
        {PRIMARY_PROJECTS.map((proj) => {
          const isSaved = saved.has(proj.id);
          return (
            <article
              key={proj.id}
              onClick={onProject}
              className="ios-card overflow-hidden cursor-pointer rv-pressable"
            >
              <div className="relative aspect-[16/10] bg-black">
                <img src={proj.image} alt="" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/25 pointer-events-none" />
                <span className="rv-badge-glass absolute top-3 left-3 !bg-[var(--accent-fill)]/90">
                  {proj.status}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggle(proj.id);
                  }}
                  aria-label="Save project"
                  className={`absolute top-3 right-3 w-10 h-10 rounded-full grid place-items-center backdrop-blur-xl border transition-all duration-200 ${
                    isSaved
                      ? "rv-save-fill border-white/60 shadow-[var(--save-glow)] scale-105"
                      : "bg-black/45 border-white/30 text-white"
                  }`}
                >
                  <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={19} />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onVideo();
                  }}
                  className="absolute bottom-3 left-3 h-8 px-3 rounded-full bg-black/55 backdrop-blur-xl text-white text-[11px] font-semibold inline-flex items-center gap-1.5 border border-white/25 tabular"
                >
                  <Icon name="play" size={16} />
                  <span>{proj.videos}</span>
                </button>
              </div>
              <div className="p-4">
                <span className="ios-eyebrow">
                  {proj.place} · {proj.builder}
                </span>
                <div className="flex items-baseline justify-between gap-2 mt-1">
                  <h2 className="font-bold text-[18px] text-[var(--text-primary)]">{proj.title}</h2>
                  <strong className="text-[15px] font-extrabold text-[var(--accent)] shrink-0 tabular">
                    {proj.price}
                  </strong>
                </div>
                <p className="mt-1.5 ios-caption tabular">
                  {proj.config} · Possession {proj.possession}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
