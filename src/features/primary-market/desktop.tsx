import { useMemo, useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import {
  GlassReveal,
  Icon,
  PlayButton,
  ResultsHeader,
  RV_EASE,
  RV_SPRING,
} from "../../components/common";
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
  const [selectedCorridor, setSelectedCorridor] = useState<string>("All");

  const visibleProjects = useMemo(() => {
    if (selectedCorridor === "All") return PRIMARY_PROJECTS;
    const key = selectedCorridor.toLowerCase();
    const matches = PRIMARY_PROJECTS.filter((p) => p.place.toLowerCase().includes(key));
    return matches.length > 0 ? matches : PRIMARY_PROJECTS;
  }, [selectedCorridor]);

  return (
    <section className="rv-page">
      <ResultsHeader
        market="Primary Market"
        count="42 projects"
        onBack={onBack}
        onFilters={onFilters}
      />

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-7 items-start">
        <GlassReveal className="xl:col-span-7 space-y-5 rv-stagger">
          {visibleProjects.map((proj) => {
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
                    className="absolute bottom-3 left-3 h-9 pl-1.5 pr-3.5 rounded-full bg-black/55 group-hover:bg-[var(--accent-fill)] group-hover:border-transparent group-hover:shadow-[var(--accent-glow)] backdrop-blur-xl border border-white/30 text-white text-[12px] font-semibold inline-flex items-center gap-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] transition-all duration-200 tabular cursor-pointer"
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
                        className={`rv-save-pill inline-flex items-center gap-1.5 h-8 px-3 rounded-full text-[12px] font-semibold shrink-0 rv-pressable cursor-pointer ${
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
        </GlassReveal>

        <aside className="xl:col-span-5 sticky top-[calc(var(--preview-bar-h)+var(--topbar-h)+24px)]">
          <div className="ios-card p-6 space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="ios-eyebrow">Corridor Intelligence</span>
                <h2 className="ios-section-title text-[22px] mt-0.5">Active Launch Clusters</h2>
                <p className="mt-1 text-[12.5px] text-[var(--text-secondary)]">
                  Filter RERA-verified towers by micro-market velocity and video coverage.
                </p>
              </div>
              {selectedCorridor !== "All" && (
                <button
                  type="button"
                  onClick={() => setSelectedCorridor("All")}
                  className="h-8 px-3 rounded-full rv-glass-pill text-[11.5px] font-bold text-[var(--accent)] shrink-0 cursor-pointer rv-pressable"
                >
                  All Areas
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="p-3.5 rounded-[4px] rv-glass-tile">
                <span className="ios-label block">RERA Verified</span>
                <strong className="mt-1 block text-[20px] font-extrabold text-[var(--text-primary)] tabular">
                  42 Towers
                </strong>
                <span className="text-[11px] font-semibold text-[var(--emerald)]">
                  100% film audited
                </span>
              </div>
              <div className="p-3.5 rounded-[4px] rv-glass-tile">
                <span className="ios-label block">Avg Possession</span>
                <strong className="mt-1 block text-[20px] font-extrabold text-[var(--accent)] tabular">
                  2027–28
                </strong>
                <span className="text-[11px] text-[var(--text-secondary)]">
                  25 walkthroughs live
                </span>
              </div>
            </div>

            <div className="space-y-2.5">
              {PRIMARY_MAP_MARKERS.map((marker, idx) => {
                const active = selectedCorridor === marker.area;
                const pct = Math.min(100, Math.round((Number(marker.count) / 14) * 100));
                return (
                  <button
                    key={marker.area}
                    type="button"
                    onClick={() => setSelectedCorridor(active ? "All" : marker.area)}
                    className={`w-full p-3.5 rounded-[4px] border text-left transition rv-pressable cursor-pointer ${
                      active
                        ? "bg-[var(--accent-soft)] border-[var(--accent)] shadow-[var(--shadow-sm)]"
                        : "rv-glass-tile hover:border-[var(--accent-border)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2.5">
                        <span
                          className={`w-8 h-8 rounded-[4px] grid place-items-center text-[11px] font-extrabold tabular ${
                            active
                              ? "rv-accent-fill text-white"
                              : "bg-[var(--bg-subtle)] text-[var(--accent)]"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <div>
                          <strong className="block text-[14px] font-bold text-[var(--text-primary)]">
                            {marker.area}
                          </strong>
                          <span className="block text-[11px] text-[var(--text-secondary)]">
                            Click to filter cluster projects
                          </span>
                        </div>
                      </span>

                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-bold tabular ${
                          active
                            ? "rv-accent-fill text-white"
                            : "rv-glass-pill text-[var(--text-primary)]"
                        }`}
                      >
                        {marker.count} projects
                      </span>
                    </div>

                    <div className="mt-3 h-1.5 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                      <m.div
                        initial={false}
                        animate={{ width: `${pct}%` }}
                        transition={RV_SPRING}
                        className="h-full rounded-full rv-accent-fill"
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
              <div>
                <strong className="block text-[13.5px] font-bold text-[var(--text-primary)]">
                  Need bespoke filters?
                </strong>
                <span className="text-[11.5px] text-[var(--text-secondary)]">
                  Filter by builder, carpet area & handover
                </span>
              </div>
              <button
                type="button"
                onClick={onFilters}
                className="btn-ios-primary !min-h-[38px] !px-4 !text-[12px] shrink-0"
              >
                <Icon name="sliders" size={15} />
                <span>Refine</span>
              </button>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
