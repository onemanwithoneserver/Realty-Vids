import { useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import { Icon, PlayButton, ResultsHeader, RV_EASE } from "../../components/common";
import { PRIMARY_MAP_MARKERS, PRIMARY_PROJECTS, type PrimaryResultsProps } from "./data";

export function DesktopPrimaryMarket({
  saved,
  toggle,
  onBack,
  onProject,
  onVideo,
  onFilters,
}: PrimaryResultsProps) {
  const reduceMotion = useReducedMotion();
  const [moveSearch, setMoveSearch] = useState(true);

  return (
    <section className="rv-page">
      <ResultsHeader
        market="Primary Market"
        count="42 projects"
        onBack={onBack}
        onFilters={onFilters}
      />

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-7 items-start">
        <div className="xl:col-span-7 space-y-5 rv-stagger">
          {PRIMARY_PROJECTS.map((proj) => {
            const isSaved = saved.has(proj.id);
            return (
              <m.article
                key={proj.id}
                onClick={onProject}
                whileHover={reduceMotion ? undefined : { y: -3 }}
                transition={{ duration: 0.22, ease: RV_EASE }}
                className="group ios-card ios-card-interactive overflow-hidden grid grid-cols-1 md:grid-cols-12 cursor-pointer"
              >
                <div className="md:col-span-5 relative aspect-[4/3] md:aspect-auto bg-black overflow-hidden">
                  <img
                    src={proj.image}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/25 pointer-events-none" />
                  <span className="rv-badge-glass absolute top-3 left-3 !bg-[var(--accent-fill)]/90 !border-white/30">
                    {proj.status}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onVideo();
                    }}
                    className="absolute bottom-3 left-3 h-9 pl-1.5 pr-3.5 rounded-full bg-black/55 backdrop-blur-xl border border-white/30 text-white text-[12px] font-semibold inline-flex items-center gap-2 hover:bg-[var(--accent-fill)] shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] transition tabular"
                  >
                    <span className="scale-75 -ml-1">
                      <PlayButton small />
                    </span>
                    <span>{proj.videos}</span>
                  </button>
                </div>

                <div className="md:col-span-7 p-6 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="ios-eyebrow">
                        {proj.place} · By {proj.builder}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggle(proj.id);
                        }}
                        className={`rv-save-pill inline-flex items-center gap-1.5 h-8 px-3 rounded-full text-[12px] font-semibold shrink-0 rv-pressable ${
                          isSaved ? "is-saved" : ""
                        }`}
                      >
                        <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={16} />
                        <span>{isSaved ? "Saved" : "Save"}</span>
                      </button>
                    </div>
                    <h2 className="mt-1.5 font-extrabold text-[22px] tracking-[-0.02em] text-[var(--text-primary)] group-hover:text-[var(--accent)] transition">
                      {proj.title}
                    </h2>
                    <p className="mt-1 font-bold text-[18px] text-[var(--text-primary)] tabular">
                      {proj.price}
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-2 p-3 rounded-[var(--radius-md)] rv-glass-tile">
                    <div>
                      <small className="block ios-label">Config</small>
                      <strong className="text-[12px] font-bold text-[var(--text-primary)] tabular">
                        {proj.config}
                      </strong>
                    </div>
                    <div>
                      <small className="block ios-label">Status</small>
                      <strong className="text-[12px] font-bold text-[var(--text-primary)]">
                        {proj.status}
                      </strong>
                    </div>
                    <div>
                      <small className="block ios-label">Possession</small>
                      <strong className="text-[12px] font-bold text-[var(--text-primary)] tabular">
                        {proj.possession}
                      </strong>
                    </div>
                  </div>

                  <div className="flex items-center justify-end">
                    <span className="h-9 px-4 rounded-[4px] rv-glass-tile group-hover:bg-[var(--accent)] group-hover:border-transparent text-[var(--text-primary)] group-hover:text-white inline-flex items-center gap-2 text-[12px] font-bold transition-all duration-200">
                      <span>Explore project dossier</span>
                      <Icon name="arrow" size={16} />
                    </span>
                  </div>
                </div>
              </m.article>
            );
          })}
        </div>

        <aside className="xl:col-span-5 sticky top-[calc(var(--preview-bar-h)+var(--topbar-h)+24px)]">
          <div className="rv-radar-map h-[540px] p-5 flex flex-col justify-between">
            <span className="rv-radar-ring w-44 h-44" />
            <span className="rv-radar-ring w-80 h-80 opacity-60" />

            <div className="flex items-center justify-between relative z-10">
              <span className="px-3 py-1.5 rounded-full ios-glass-heavy border border-[var(--border-subtle)] text-[11px] font-bold uppercase tracking-wider text-[var(--text-primary)]">
                Interactive Market Map
              </span>
              <button
                type="button"
                onClick={() => setMoveSearch((v) => !v)}
                className={`px-3 py-1.5 rounded-full text-[12px] font-semibold border transition inline-flex items-center gap-1.5 rv-pressable ${
                  moveSearch
                    ? "rv-accent-fill border-transparent text-white"
                    : "rv-glass-pill text-[var(--text-secondary)]"
                }`}
              >
                {moveSearch && <Icon name="check" size={14} />}
                <span>Search as map moves</span>
              </button>
            </div>

            {PRIMARY_MAP_MARKERS.map((marker) => (
              <button
                key={marker.area}
                type="button"
                onClick={onProject}
                style={{ left: `${marker.left}%`, top: `${marker.top}%` }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 z-10 px-3 py-1.5 rounded-full ios-glass-heavy hover:bg-[var(--accent-fill)] hover:text-white border border-[var(--accent-border)] shadow-md inline-flex items-center gap-1.5 text-[12px] font-bold text-[var(--text-primary)] transition rv-pressable"
              >
                <Icon name="apartment" size={16} />
                <span>{marker.area}</span>
                <span className="px-1.5 py-0.5 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] group-hover:bg-white/20 group-hover:text-white text-[11px] transition tabular">
                  {marker.count}
                </span>
              </button>
            ))}

            <div className="relative z-10 p-4 rounded-[var(--radius-md)] ios-glass-heavy border border-[var(--border-strong)] flex items-center justify-between gap-3">
              <div>
                <strong className="block text-[14px] font-bold text-[var(--text-primary)] tabular">
                  42 verified projects in view
                </strong>
                <span className="ios-meta">Select a cluster pin to inspect project films</span>
              </div>
              <button
                type="button"
                onClick={onFilters}
                className="btn-ios-secondary !min-h-[38px] !px-3.5 !text-[12px] shrink-0"
              >
                Refine
              </button>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
