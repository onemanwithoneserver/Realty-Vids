import { useMemo, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import {
  Icon,
  MobileCardGridSkeleton,
  MobileStickyTabBar,
  ResultsHeader,
  RV_EASE,
  RV_SPRING,
  SmoothImage,
  useBriefSkeleton,
} from "../../components/common";
import { SECONDARY_PROPERTIES, type SecondaryResultsProps } from "./data";

const SECONDARY_FILTERS = ["All Homes", "Direct Owner", "Broker Curated", "Available Now"] as const;

export function MobileSecondaryMarket({
  saved,
  toggle,
  onBack,
  onProperty,
  onVideo,
  onFilters,
}: SecondaryResultsProps) {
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
    <section className="rv-page-mobile">
      <ResultsHeader
        market="Secondary Market"
        count="186 properties"
        onBack={onBack}
        onFilters={onFilters}
      />

      <MobileStickyTabBar ariaLabel="Secondary market filters" className="-mx-3 px-3 mb-3.5">
        {SECONDARY_FILTERS.map((tab) => {
          const active = quickFilter === tab;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setQuickFilter(tab)}
              className={`relative isolate h-8 px-3.5 rounded-full text-[11.5px] font-medium shrink-0 transition rv-pressable ${
                active
                  ? "text-white font-bold border-0"
                  : "rv-glass-pill text-[var(--text-secondary)]"
              }`}
            >
              {active && (
                <m.span
                  layoutId="secondary-mobile-filter"
                  transition={RV_SPRING}
                  className="absolute inset-0 z-0 pointer-events-none rounded-full rv-accent-fill"
                />
              )}
              <span className="relative z-10">{tab}</span>
            </button>
          );
        })}
      </MobileStickyTabBar>

      <AnimatePresence mode="wait">
        {isFiltering ? (
          <m.div
            key="secondary-mobile-skeleton"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
          >
            <MobileCardGridSkeleton count={3} />
          </m.div>
        ) : (
          <m.div
            key={`secondary-mobile-${quickFilter}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="space-y-4"
          >
            {items.map((prop, idx) => {
              const isSaved = saved.has(prop.id);
              return (
                <m.article
                  key={prop.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ duration: 0.24, delay: Math.min(idx * 0.04, 0.16), ease: RV_EASE }}
                  onClick={onProperty}
                  className="group ios-card overflow-hidden cursor-pointer"
                >
                  <div className="relative aspect-[16/10] bg-black">
                    <SmoothImage src={prop.image} alt="" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/45 pointer-events-none" />
                    <span className="rv-badge-glass absolute top-3 left-3">{prop.source} LISTING</span>
                    <m.button
                      type="button"
                      whileTap={{ scale: 0.86 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggle(prop.id);
                      }}
                      aria-label="Save property"
                      className={`absolute top-3 right-3 w-10 h-10 rounded-full grid place-items-center backdrop-blur-xl border transition-all duration-200 ${
                        isSaved
                          ? "rv-save-fill border-white/60 shadow-[var(--save-glow)] scale-105"
                          : "bg-black/45 border-white/30 text-white"
                      }`}
                    >
                      <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={19} />
                    </m.button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onVideo();
                      }}
                      className="absolute bottom-3 left-3 h-8 px-3 rounded-full bg-black/55 group-hover:bg-[var(--accent-fill)] group-hover:border-transparent group-hover:shadow-[var(--accent-glow)] backdrop-blur-xl border border-white/30 text-white text-[11px] font-medium inline-flex items-center gap-1.5 transition-all duration-200"
                    >
                      <Icon name="play" size={16} />
                      <span>Walkthrough</span>
                    </button>
                  </div>
                  <div className="p-4">
                    <span className="ios-eyebrow">{prop.place}</span>
                    <div className="flex items-baseline justify-between gap-2 mt-1">
                      <h2 className="font-bold text-[17px] text-[var(--text-primary)]">{prop.title}</h2>
                      <strong className="text-[16px] font-bold text-[var(--accent)] shrink-0 tabular">
                        {prop.price}
                      </strong>
                    </div>
                    <p className="mt-1 ios-caption tabular">
                      {prop.type} · {prop.size} · {prop.detail}
                    </p>
                    <span className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-medium text-[var(--emerald)]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--emerald)]" />
                      {prop.availability}
                    </span>
                  </div>
                </m.article>
              );
            })}
          </m.div>
        )}
      </AnimatePresence>

      {!isFiltering && !showAll && quickFilter === "All Homes" && (
        <button
          type="button"
          onClick={() => setShowAll(true)}
          className="btn-ios-secondary w-full mt-5"
        >
          Load more properties
        </button>
      )}
    </section>
  );
}
