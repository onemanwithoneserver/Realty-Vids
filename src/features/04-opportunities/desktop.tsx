import { useMemo, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import {
  DesktopCardGridSkeleton,
  DesktopSectionSearch,
  GlassReveal,
  Icon,
  Modern3DTabIcon,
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
  buildOpportunitySearchPreview,
  getOpportunityAdvisorName,
  getOpportunityBulletPoints,
  getOpportunityCategoryMeta,
  interleaveOpportunityFormats,
  OPPORTUNITY_CATEGORY_FILTERS,
  OPPORTUNITY_MODES,
  OpportunityMediaStage,
  type OpportunityGridProps,
  type OpportunityMode,
} from "./data";

export function DesktopOpportunities({
  saved,
  toggle,
  onPlayDeal,
  onMoreDeal,
}: OpportunityGridProps) {
  const reduceMotion = useReducedMotion();
  const allDeals = useOpportunitiesStore();
  const [mode, setMode] = useState<OpportunityMode>("all");
  const [activeCategory, setActiveCategory] = useState<"All" | OpportunityCategoryId>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filterKey = `${mode}-${activeCategory}-${normalizedQuery}`;
  const isFiltering = useBriefSkeleton(`${mode}-${activeCategory}`);

  const filteredDeals = useMemo(() => {
    const base = allDeals.filter((deal) => {
      if (mode === "high-yield" && !deal.highYield) return false;
      if (activeCategory !== "All" && deal.category !== activeCategory) return false;
      if (normalizedQuery) {
        const advisor = getOpportunityAdvisorName(deal);
        const hay =
          `${deal.title} ${advisor} ${deal.location} ${deal.propertyType} ${deal.category} ${deal.signalTag} ${deal.developerOrDesk} ${deal.highlights.join(" ")}`.toLowerCase();
        if (!hay.includes(normalizedQuery)) return false;
      }
      return true;
    });
    if (base.length === 0 && normalizedQuery) return [];
    return interleaveOpportunityFormats(base.length > 0 ? base : allDeals);
  }, [activeCategory, allDeals, mode, normalizedQuery]);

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

        <div className="flex flex-wrap items-center gap-3">
          <DesktopSectionSearch
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search deals, users, companies…"
            ariaLabel="Search opportunities"
            previewItems={buildOpportunitySearchPreview(filteredDeals, (deal) =>
              onPlayDeal(filteredDeals, deal.id),
            )}
            totalMatches={filteredDeals.length}
          />

          <div
            className="inline-flex items-center p-0.5 rounded-full rv-glass-tile border border-[var(--border-subtle)]"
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
                  }}
                  className={`relative isolate h-8 px-3.5 rounded-full text-[12px] font-medium transition cursor-pointer ${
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
        </div>
      </header>

      <div
        className="flex flex-wrap items-center gap-1.5"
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
              }}
              className={`h-8 px-2.5 rounded-[4px] inline-flex items-center gap-1.5 text-[11.5px] whitespace-nowrap transition-all cursor-pointer shrink-0 rv-pressable border ${
                active
                  ? "bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)] font-bold"
                  : "rv-glass-tile border-[var(--border-subtle)] text-[var(--text-secondary)] font-medium hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Modern3DTabIcon name={cat.icon} active={active} size={15} />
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
            {infiniteDeals.length === 0 ? (
              <div className="rounded-[8px] bg-white/95 dark:bg-[#161a29]/95 backdrop-blur-md border border-[var(--border-subtle)] p-10 text-center space-y-2.5">
                <strong className="block text-[15px] font-bold text-[var(--text-primary)]">
                  No matching opportunities found
                </strong>
                <p className="text-[13px] text-[var(--text-secondary)]">
                  No deals matched "{searchQuery.trim()}".
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="h-9 px-4 rounded-full bg-[#c81e32] text-white text-[12.5px] font-bold border-0 cursor-pointer"
                >
                  Clear Search
                </button>
              </div>
            ) : (
            <GlassReveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch rv-stagger">
              {infiniteDeals.map(({ item: deal, renderKey }) => {
                const isSaved = saved.has(deal.id);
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
                      isShort={isShort}
                    >
                      <button
                        type="button"
                        onClick={() => onPlayDeal(filteredDeals, deal.id)}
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

                      <div className="space-y-1.5">
                        <ul className="space-y-1.5">
                          {getOpportunityBulletPoints(deal, 3).map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2 text-[12px] text-[var(--text-secondary)] leading-snug"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-[#c81e32] shrink-0 mt-[5px]" />
                              <span className="truncate">{point}</span>
                            </li>
                          ))}
                        </ul>

                        <button
                          type="button"
                          onClick={() => onMoreDeal(filteredDeals, deal)}
                          className="group/more inline-flex items-center gap-0.5 text-[12px] font-bold text-[#c81e32] hover:text-[#ad1729] bg-transparent border-0 p-0 cursor-pointer transition"
                        >
                          <span>More</span>
                          <Icon
                            name="expand"
                            size={15}
                            className="transition-transform duration-200 group-hover/more:translate-y-0.5"
                          />
                        </button>
                      </div>

                      <div className="mt-auto pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2.5">
                        <span className="text-[11px] font-medium text-[var(--text-tertiary)] truncate min-w-0">
                          {deal.developerOrDesk}
                        </span>

                        <button
                          type="button"
                          onClick={() => onPlayDeal(filteredDeals, deal.id)}
                          className="btn-ios-primary !w-auto !min-h-[32px] h-8 px-3.5 rounded-[4px] text-[12px] font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                        >
                          <span className="w-[18px] h-[18px] rounded-full bg-white/20 grid place-items-center shrink-0">
                            <Icon name="playTriangle" size={10} />
                          </span>
                          <span>Play Video</span>
                        </button>
                      </div>
                    </div>
                  </m.article>
                );
              })}
            </GlassReveal>
            )}

            {loadingMore && (
              <div className="pt-4">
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
          </m.div>
        )}
      </AnimatePresence>
    </section>
  );
}
