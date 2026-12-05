import { useMemo, useState } from "react";
import { m } from "framer-motion";
import { Icon, ResultsHeader, RV_SPRING } from "../../components/common";
import { PRIMARY_MAP_MARKERS, PRIMARY_PROJECTS, type PrimaryResultsProps } from "./data";

export function MobilePrimaryMarket({
  saved,
  toggle,
  onBack,
  onProject,
  onVideo,
  onFilters,
}: PrimaryResultsProps) {
  const [selectedCorridor, setSelectedCorridor] = useState<string>("All");

  const visibleProjects = useMemo(() => {
    if (selectedCorridor === "All") return PRIMARY_PROJECTS;
    const key = selectedCorridor.toLowerCase();
    const matches = PRIMARY_PROJECTS.filter((p) => p.place.toLowerCase().includes(key));
    return matches.length > 0 ? matches : PRIMARY_PROJECTS;
  }, [selectedCorridor]);

  const corridors = ["All", ...PRIMARY_MAP_MARKERS.map((mItem) => mItem.area)];

  return (
    <section className="rv-page-mobile">
      <ResultsHeader
        market="Primary Market"
        count="42 projects"
        onBack={onBack}
        onFilters={onFilters}
      />

      <div className="-mx-3 px-3 py-1 mb-3.5 flex items-center gap-2 overflow-x-auto no-scrollbar">
        {corridors.map((area) => {
          const active = selectedCorridor === area;
          const marker = PRIMARY_MAP_MARKERS.find((item) => item.area === area);
          return (
            <button
              key={area}
              type="button"
              onClick={() => setSelectedCorridor(area)}
              className={`relative isolate h-9 px-3.5 rounded-full text-[12px] font-semibold inline-flex items-center gap-1.5 shrink-0 transition rv-pressable ${
                active
                  ? "text-white font-bold border-0"
                  : "rv-glass-pill text-[var(--text-secondary)]"
              }`}
            >
              {active && (
                <m.span
                  layoutId="primary-mobile-corridor"
                  transition={RV_SPRING}
                  className="absolute inset-0 z-0 pointer-events-none rounded-full rv-accent-fill"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-1.5">
                <span>{area}</span>
                {marker && (
                  <span
                    className={`text-[10px] font-bold tabular ${
                      active ? "text-white/85" : "text-[var(--accent)]"
                    }`}
                  >
                    {marker.count}
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </div>

      <div className="space-y-4 rv-stagger">
        {visibleProjects.map((proj) => {
          const isSaved = saved.has(proj.id);
          return (
            <article
              key={proj.id}
              onClick={onProject}
              className="group ios-card overflow-hidden cursor-pointer rv-pressable"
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
                  className="absolute bottom-3 left-3 h-8 px-3 rounded-full bg-black/55 group-hover:bg-[var(--accent-fill)] group-hover:border-transparent group-hover:shadow-[var(--accent-glow)] backdrop-blur-xl text-white text-[11px] font-semibold inline-flex items-center gap-1.5 border border-white/25 transition-all duration-200 tabular"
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
