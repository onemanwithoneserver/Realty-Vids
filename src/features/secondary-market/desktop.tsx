import { useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import { Icon, ResultsHeader, RV_EASE } from "../../components/common";
import { SECONDARY_PROPERTIES, type SecondaryResultsProps } from "./data";

export function DesktopSecondaryMarket({
  saved,
  toggle,
  onBack,
  onProperty,
  onVideo,
  onFilters,
}: SecondaryResultsProps) {
  const reduceMotion = useReducedMotion();
  const [showAll, setShowAll] = useState(false);
  const items = showAll ? SECONDARY_PROPERTIES : SECONDARY_PROPERTIES.slice(0, 4);

  return (
    <section className="rv-page">
      <ResultsHeader
        market="Secondary Market"
        count="186 properties"
        onBack={onBack}
        onFilters={onFilters}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 rv-stagger">
        {items.map((prop) => {
          const isSaved = saved.has(prop.id);
          return (
            <m.article
              key={prop.id}
              onClick={onProperty}
              whileHover={reduceMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.22, ease: RV_EASE }}
              className="group ios-card ios-card-interactive overflow-hidden cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[16/10] bg-black overflow-hidden">
                <img
                  src={prop.image}
                  alt=""
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/68 via-transparent to-black/20" />
                <span className="rv-badge-glass absolute top-4 left-4">{prop.source} LISTING</span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggle(prop.id);
                  }}
                  aria-label="Save property"
                  className={`absolute top-4 right-4 w-10 h-10 rounded-full grid place-items-center backdrop-blur-xl border transition-all duration-200 ${
                    isSaved
                      ? "rv-save-fill border-white/60 shadow-[var(--save-glow)] scale-105"
                      : "bg-black/45 border-white/30 text-white hover:bg-black/75"
                  }`}
                >
                  <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={20} />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onVideo();
                  }}
                  className="absolute bottom-4 left-4 h-10 px-4 rounded-full bg-black/55 hover:bg-[var(--accent-fill)] backdrop-blur-xl border border-white/30 text-white text-[13px] font-semibold inline-flex items-center gap-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] transition"
                >
                  <Icon name="play" size={19} />
                  <span>Watch Walkthrough</span>
                </button>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <span className="ios-eyebrow">{prop.place}</span>
                  <div className="flex items-start justify-between gap-4 mt-1">
                    <div>
                      <h2 className="font-extrabold text-[22px] tracking-[-0.02em] text-[var(--text-primary)] group-hover:text-[var(--accent)] transition">
                        {prop.title}
                      </h2>
                      <p className="mt-0.5 ios-meta">{prop.type}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <strong className="block font-extrabold text-[22px] text-[var(--text-primary)] tabular">
                        {prop.price}
                      </strong>
                      <span className="ios-caption tabular">{prop.size}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3 text-[13px]">
                  <div>
                    <span className="block text-[var(--text-secondary)]">{prop.detail}</span>
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--emerald)] text-[12px] mt-0.5">
                      <span className="w-2 h-2 rounded-full bg-[var(--emerald)]" />
                      {prop.availability}
                    </span>
                  </div>
                  <span className="h-9 px-4 rounded-[4px] rv-glass-tile group-hover:bg-[var(--accent)] group-hover:border-transparent text-[var(--text-primary)] group-hover:text-white inline-flex items-center gap-2 text-[12px] font-bold transition-all duration-200 shrink-0">
                    <span>View Details</span>
                    <Icon name="arrow" size={15} />
                  </span>
                </div>
              </div>
            </m.article>
          );
        })}
      </div>

      {!showAll && (
        <div className="flex justify-center mt-8">
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="btn-ios-secondary !px-7"
          >
            <span>Load more properties</span>
            <Icon name="expand" size={20} />
          </button>
        </div>
      )}
    </section>
  );
}
