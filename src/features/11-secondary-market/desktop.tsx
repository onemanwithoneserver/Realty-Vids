import { useMemo, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import {
  DesktopCardGridSkeleton,
  Icon,
  ResultsHeader,
  RV_EASE,
  RV_SPRING,
  SmoothImage,
  useBriefSkeleton,
} from "../../components/common";
import { SECONDARY_PROPERTIES, type SecondaryResultsProps } from "./data";

const SECONDARY_FILTERS = ["All Homes", "Direct Owner", "Broker Curated", "Available Now"] as const;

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
  const [quickFilter, setQuickFilter] = useState<(typeof SECONDARY_FILTERS)[number]>("All Homes");
  const isFiltering = useBriefSkeleton(quickFilter);

  const filtered = useMemo(() => {
    if (quickFilter === "Direct Owner") {
      return SECONDARY_PROPERTIES.filter((p) => p.source === "OWNER");
    }
    if (quickFilter === "Broker Curated") {
      return SECONDARY_PROPERTIES.filter((p) => p.source === "BROKER");
    }
    if (quickFilter === "Available Now") {
      return SECONDARY_PROPERTIES.filter((p) => p.availability === "Available now");
    }
    return SECONDARY_PROPERTIES;
  }, [quickFilter]);

  const items = showAll || quickFilter !== "All Homes" ? filtered : filtered.slice(0, 4);

  return (
    <section className="rv-page">
      <ResultsHeader
        market="Secondary Market"
        count="186 properties"
        onBack={onBack}
        onFilters={onFilters}
      />

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div
          className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5"
          role="tablist"
          aria-label="Secondary market quick filters"
        >
          {SECONDARY_FILTERS.map((tab) => {
            const active = quickFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setQuickFilter(tab)}
                className={`relative isolate h-9 px-4 rounded-full text-[12.5px] font-medium transition shrink-0 rv-pressable cursor-pointer ${
                  active
                    ? "text-white font-bold border-0"
                    : "rv-glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {active && (
                  <m.span
                    layoutId="secondary-desktop-filter"
                    transition={RV_SPRING}
                    className="absolute inset-0 z-0 pointer-events-none rounded-full rv-accent-fill"
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            );
          })}
        </div>

        <span className="px-3 py-1.5 rounded-full rv-glass-pill text-[12px] font-medium text-[var(--text-secondary)] tabular">
          Showing {items.length} of {filtered.length} verified homes
        </span>
      </div>

      <AnimatePresence mode="wait">
        {isFiltering ? (
          <m.div
            key="secondary-desktop-skeleton"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
          >
            <DesktopCardGridSkeleton count={4} columns="grid-cols-1 md:grid-cols-2" />
          </m.div>
        ) : (
          <m.div
            key={`secondary-desktop-${quickFilter}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {items.map((prop, idx) => {
              const isSaved = saved.has(prop.id);
              return (
                <m.article
                  key={prop.id}
                  onClick={onProperty}
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={reduceMotion ? undefined : { y: -4 }}
                  transition={{ duration: 0.24, delay: Math.min(idx * 0.04, 0.2), ease: RV_EASE }}
                  className="group ios-card ios-card-interactive overflow-hidden cursor-pointer flex flex-col"
                >
                  <div className="relative aspect-[16/10] bg-black overflow-hidden">
                    <SmoothImage
                      src={prop.image}
                      alt=""
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-black/45" />
                    <span className="rv-badge-glass absolute top-4 left-4">{prop.source} LISTING</span>
                    <m.button
                      type="button"
                      whileTap={reduceMotion ? undefined : { scale: 0.86 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggle(prop.id);
                      }}
                      aria-label="Save property"
                      className={`absolute top-4 right-4 w-10 h-10 rounded-full grid place-items-center backdrop-blur-xl border transition-all duration-200 cursor-pointer ${
                        isSaved
                          ? "rv-save-fill border-white/60 shadow-[var(--save-glow)] scale-105"
                          : "bg-black/45 border-white/30 text-white hover:bg-black/75"
                      }`}
                    >
                      <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={20} />
                    </m.button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onVideo();
                      }}
                      className="absolute bottom-4 left-4 h-10 px-4 rounded-full bg-black/55 group-hover:bg-[var(--accent-fill)] group-hover:border-transparent group-hover:shadow-[var(--accent-glow)] backdrop-blur-xl border border-white/30 text-white text-[13px] font-medium inline-flex items-center gap-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] transition-all duration-200 cursor-pointer"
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
                          <h2 className="font-bold text-[22px] tracking-[-0.02em] text-[var(--text-primary)] group-hover:text-[var(--accent)] transition">
                            {prop.title}
                          </h2>
                          <p className="mt-0.5 ios-meta">{prop.type}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <strong className="block font-bold text-[22px] text-[var(--text-primary)] tabular">
                            {prop.price}
                          </strong>
                          <span className="ios-caption tabular">{prop.size}</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3 text-[13px]">
                      <div>
                        <span className="block text-[var(--text-secondary)]">{prop.detail}</span>
                        <span className="inline-flex items-center gap-1.5 font-medium text-[var(--emerald)] text-[12px] mt-0.5">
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
          </m.div>
        )}
      </AnimatePresence>

      {!isFiltering && !showAll && quickFilter === "All Homes" && (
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
