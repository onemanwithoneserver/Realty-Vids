import { useMemo, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import {
  DesktopCardGridSkeleton,
  GlassReveal,
  Icon,
  Modern3DTabIcon,
  PlayButton,
  RV_EASE,
  RV_SPRING,
  SmoothImage,
  useBriefSkeleton,
} from "../../components/common";
import { useInfiniteFeedItems } from "../../lib/feed-utils";
import {
  useOpportunitiesStore,
  type OpportunityCategoryId,
} from "../../lib/opportunities-store";
import {
  getOpportunityCategoryMeta,
  interleaveOpportunityFormats,
  OPPORTUNITY_CATEGORY_FILTERS,
  OPPORTUNITY_MODES,
  OpportunityMediaStage,
  type OpportunitiesProps,
  type OpportunityMode,
} from "./data";

export function DesktopOpportunities({ saved, toggle }: OpportunitiesProps) {
  const reduceMotion = useReducedMotion();
  const allDeals = useOpportunitiesStore();
  const [mode, setMode] = useState<OpportunityMode>("all");
  const [activeCategory, setActiveCategory] = useState<"All" | OpportunityCategoryId>("All");
  const [playingKey, setPlayingKey] = useState<string | null>(null);

  const filterKey = `${mode}-${activeCategory}`;
  const isFiltering = useBriefSkeleton(filterKey);

  const filteredDeals = useMemo(() => {
    const base = allDeals.filter((deal) => {
      if (mode === "high-yield" && !deal.highYield) return false;
      if (activeCategory !== "All" && deal.category !== activeCategory) return false;
      return true;
    });
    return interleaveOpportunityFormats(base.length > 0 ? base : allDeals);
  }, [activeCategory, allDeals, mode]);

  const { entries: infiniteDeals, loadingMore, sentinelRef, loadMore } = useInfiniteFeedItems(
    filteredDeals,
    filterKey,
    6,
    6,
  );

  return (
    <section className="rv-page space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="ios-large-title text-[30px] xl:text-[34px] leading-tight">Opportunities</h1>

        <div
          className="inline-flex items-center p-1 rounded-full rv-glass-tile border border-[var(--border-subtle)]"
          role="group"
          aria-label="Opportunity filter mode"
        >
          {OPPORTUNITY_MODES.map((item) => {
            const active = mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setMode(item.id);
                  setPlayingKey(null);
                }}
                className={`relative isolate h-9 px-4 rounded-full text-[13px] font-medium transition cursor-pointer ${
                  active
                    ? "text-white font-bold"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {active && (
                  <m.span
                    layoutId="opp-mode-seg"
                    transition={RV_SPRING}
                    className="absolute inset-0 z-0 pointer-events-none rounded-full rv-accent-fill"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      <div
        className="flex flex-wrap items-center gap-2.5"
        role="tablist"
        aria-label="Opportunity categories"
      >
        {OPPORTUNITY_CATEGORY_FILTERS.map((cat) => {
          const active = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setActiveCategory(cat.id);
                setPlayingKey(null);
              }}
              className={`h-10 px-4 rounded-[4px] inline-flex items-center gap-2.5 text-[13px] whitespace-nowrap transition-all cursor-pointer shrink-0 rv-pressable border ${
                active
                  ? "bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)] font-bold"
                  : "rv-glass-tile border-[var(--border-subtle)] text-[var(--text-secondary)] font-medium hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Modern3DTabIcon name={cat.icon} active={active} size={20} />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {isFiltering ? (
          <m.div
            key="opp-grid-skeleton"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
          >
            <DesktopCardGridSkeleton
              count={6}
              columns="grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
            />
          </m.div>
        ) : (
          <m.div
            key={`opp-grid-${filterKey}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
          >
            <GlassReveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch rv-stagger">
              {infiniteDeals.map(({ item: deal, renderKey }) => {
                const isSaved = saved.has(deal.id);
                const isPlaying = playingKey === renderKey;
                const isShort = deal.videoFormat === "portrait";
                const catMeta = getOpportunityCategoryMeta(deal.category);

                return (
                  <m.article
                    key={renderKey}
                    layout
                    initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={reduceMotion ? undefined : { y: -2 }}
                    transition={{ duration: 0.2, ease: RV_EASE }}
                    className="group h-full flex flex-col rounded-[8px] bg-white dark:bg-[#141724] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] shadow-[0_2px_12px_rgba(15,23,42,0.05)] hover:shadow-[0_14px_32px_rgba(15,23,42,0.1)] dark:shadow-[0_4px_16px_rgba(0,0,0,0.28)] overflow-hidden transition-all"
                  >
                    <OpportunityMediaStage
                      src={deal.image}
                      alt={deal.title}
                      videoSrc={deal.videoSrc}
                      isShort={isShort}
                      isPlaying={isPlaying}
                    >
                      <button
                        type="button"
                        onClick={() => setPlayingKey(renderKey)}
                        aria-label={`Play video for ${deal.title}`}
                        className="relative z-[1] w-full h-full block p-0 border-0 cursor-pointer group/media text-left"
                      >
                        {isShort ? (
                          <div className="w-full h-full flex items-center justify-center py-2">
                            <img
                              src={deal.image}
                              alt={deal.title}
                              loading="lazy"
                              className="h-full aspect-[9/16] rounded-[4px] object-cover ring-1 ring-white/30 shadow-[0_4px_14px_rgba(0,0,0,0.45)] group-hover/media:scale-[1.04] transition-transform duration-500"
                            />
                          </div>
                        ) : (
                          <>
                            <SmoothImage
                              src={deal.image}
                              alt={deal.title}
                              className="w-full h-full object-cover group-hover/media:scale-[1.04] transition duration-500"
                            />
                            <div className="absolute inset-0 bg-black/25 group-hover/media:bg-black/15 transition-colors" />
                          </>
                        )}

                        <span className="absolute inset-0 grid place-items-center pointer-events-none">
                          <PlayButton small />
                        </span>

                        <span
                          style={{ backgroundColor: catMeta.accentColor }}
                          className="absolute top-0 left-0 px-2.5 py-1 rounded-br-[4px] text-[10px] font-bold tracking-wide text-white shadow-sm inline-flex items-center gap-1"
                        >
                          <span>{deal.category}</span>
                          {isShort && <span>· Short</span>}
                        </span>

                        <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-[4px] bg-black/75 backdrop-blur-md text-white text-[10.5px] font-bold tabular">
                          {deal.duration}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => toggle(deal.id)}
                        aria-label={isSaved ? "Remove saved opportunity" : "Save opportunity"}
                        className={`absolute top-2 right-2 z-10 w-8 h-8 rounded-full grid place-items-center backdrop-blur-md border transition cursor-pointer ${
                          isSaved
                            ? "rv-save-fill border-white/60 text-white"
                            : "bg-black/55 border-white/30 text-white hover:bg-black/80"
                        }`}
                      >
                        <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={14} />
                      </button>
                    </OpportunityMediaStage>

                    <div className="p-4 flex-1 flex flex-col gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] truncate">
                            {deal.location}
                          </span>
                          <span className="text-[11px] font-bold text-[#0d7a3e] dark:text-[#34d399] tabular shrink-0">
                            {deal.roiPotential}
                          </span>
                        </div>
                        <h2 className="text-[15.5px] font-bold tracking-[-0.015em] text-[var(--text-primary)] leading-snug line-clamp-2 group-hover:text-[#c81e32] transition-colors">
                          {deal.title}
                        </h2>
                      </div>

                      <div className="flex items-baseline gap-2 flex-wrap">
                        <strong className="text-[18px] font-bold text-[#c81e32] tabular">
                          {deal.offerValue}
                        </strong>
                        <span className="text-[12px] text-[var(--text-tertiary)] line-through tabular">
                          {deal.benchmarkValue}
                        </span>
                        <span className="px-2 py-0.5 rounded-[4px] bg-[#0d7a3e]/10 text-[#0d7a3e] dark:text-[#34d399] text-[10.5px] font-bold">
                          {deal.savingsOrEdge}
                        </span>
                      </div>

                      <p className="text-[12px] text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                        {deal.recommendationInsight}
                      </p>

                      <div className="mt-auto pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
                        <span className="text-[11px] font-medium text-[var(--text-tertiary)] truncate">
                          {deal.developerOrDesk}
                        </span>

                        <button
                          type="button"
                          onClick={() =>
                            setPlayingKey((curr) => (curr === renderKey ? null : renderKey))
                          }
                          className="btn-ios-primary !w-auto !min-h-[32px] h-8 px-3.5 rounded-[4px] text-[12px] font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                        >
                          <Icon name="playTriangle" size={10} />
                          <span>{isPlaying ? "Stop" : "Play Video"}</span>
                        </button>
                      </div>
                    </div>
                  </m.article>
                );
              })}
            </GlassReveal>
          </m.div>
        )}
      </AnimatePresence>

      {loadingMore && (
        <div className="pt-2">
          <DesktopCardGridSkeleton
            count={3}
            columns="grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          />
        </div>
      )}

      <div ref={sentinelRef} className="py-4 flex items-center justify-center">
        {!loadingMore && (
          <button
            type="button"
            onClick={loadMore}
            className="h-9 px-5 rounded-full rv-glass-pill text-[12px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-border)] transition cursor-pointer rv-pressable"
          >
            Load More Opportunities
          </button>
        )}
      </div>
    </section>
  );
}
