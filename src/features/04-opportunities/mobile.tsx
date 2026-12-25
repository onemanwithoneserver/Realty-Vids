import { useMemo, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import {
  Icon,
  MobileCardGridSkeleton,
  MobileSectionSearchTrigger,
  MobileStickyTabBar,
  Modern3DTabIcon,
  RV_EASE,
  RV_SPRING,
  RV_VIEWPORT,
  SmoothImage,
  useBriefSkeleton,
  useMobileStickySearch,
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

export function MobileOpportunities({
  saved,
  toggle,
  onPlayDeal,
  onMoreDeal,
}: OpportunityGridProps) {
  const allDeals = useOpportunitiesStore();
  const [mode, setMode] = useState<OpportunityMode>("all");
  const [activeCategory, setActiveCategory] = useState<"All" | OpportunityCategoryId>("All");
  const stickySearch = useMobileStickySearch();
  const normalizedQuery = stickySearch.searchQuery.trim().toLowerCase();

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
    <section className="rv-page-mobile space-y-3.5">
      <div className="flex items-center justify-between gap-2">
        <h1 className="ios-large-title text-[24px] leading-tight truncate">Opportunities</h1>

        <div className="flex items-center gap-1.5 shrink-0">
          <div
            className="inline-flex items-center p-0.5 rounded-full rv-glass-tile border border-[var(--border-subtle)] shrink-0"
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
                  className={`relative isolate h-7.5 px-2.5 rounded-full text-[11px] font-medium transition rv-pressable ${
                    active ? "text-white font-bold" : "text-[var(--text-secondary)]"
                  }`}
                >
                  {active && (
                    <m.span
                      layoutId="opp-mobile-mode-seg"
                      transition={RV_SPRING}
                      className="absolute inset-0 z-0 pointer-events-none rounded-full rv-accent-fill"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence initial={false}>
            {!stickySearch.isStuck && (
              <m.div
                key="opp-header-search"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.16, ease: RV_EASE }}
                className="shrink-0"
              >
                <MobileSectionSearchTrigger
                  active={stickySearch.searchOpen}
                  hasQuery={normalizedQuery.length > 0}
                  onClick={() => stickySearch.setSearchOpen((v) => !v)}
                  ariaLabel="Search opportunities"
                />
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div ref={stickySearch.sentinelRef} className="h-px w-full pointer-events-none !mt-0" aria-hidden="true" />

      <MobileStickyTabBar
        ariaLabel="Opportunity categories"
        stickyBarRef={stickySearch.stickyBarRef}
        isStuck={stickySearch.isStuck}
        showSearchControl
        searchOpen={stickySearch.searchOpen}
        onToggleSearch={() => stickySearch.setSearchOpen((v) => !v)}
        searchQuery={stickySearch.searchQuery}
        onChangeSearchQuery={stickySearch.setSearchQuery}
        searchPlaceholder="Search deals, users, companies…"
        previewItems={buildOpportunitySearchPreview(filteredDeals, (deal) =>
          onPlayDeal(filteredDeals, deal.id),
        )}
        totalMatches={filteredDeals.length}
        inputRef={stickySearch.inputRef}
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
              className={`h-7.5 px-2.5 rounded-[4px] inline-flex items-center gap-1 text-[11px] whitespace-nowrap shrink-0 border transition rv-pressable ${
                active
                  ? "bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)] font-bold"
                  : "rv-glass-tile border-[var(--border-subtle)] text-[var(--text-secondary)] font-medium"
              }`}
            >
              <Modern3DTabIcon name={cat.icon} active={active} size={14} />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </MobileStickyTabBar>

      <AnimatePresence mode="wait">
        {isFiltering ? (
          <m.div
            key="opp-mobile-skeleton"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
          >
            <MobileCardGridSkeleton count={3} />
          </m.div>
        ) : (
          <m.div
            key={`opp-mobile-${filterKey}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="space-y-3.5"
          >
            {infiniteDeals.length === 0 ? (
              <div className="rounded-[8px] bg-white/90 dark:bg-[#141724] border border-[var(--border-subtle)] p-6 text-center space-y-2">
                <strong className="block text-[13.5px] font-bold text-[var(--text-primary)]">
                  No matching opportunities found
                </strong>
                <p className="text-[12px] text-[var(--text-secondary)]">
                  No deals matched "{stickySearch.searchQuery.trim()}".
                </p>
                <button
                  type="button"
                  onClick={() => stickySearch.setSearchQuery("")}
                  className="h-8 px-3.5 rounded-full bg-[#c81e32] text-white text-[11.5px] font-bold border-0 cursor-pointer"
                >
                  Clear Search
                </button>
              </div>
            ) : (
              infiniteDeals.map(({ item: deal, renderKey }, idx) => {
              const isSaved = saved.has(deal.id);
              const isShort = deal.videoFormat === "portrait";
              const catMeta = getOpportunityCategoryMeta(deal.category);

              return (
                <m.article
                  key={renderKey}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={RV_VIEWPORT}
                  transition={{
                    duration: 0.24,
                    delay: Math.min((idx % 4) * 0.03, 0.12),
                    ease: RV_EASE,
                  }}
                  className="rounded-[8px] bg-white dark:bg-[#141724] border border-[var(--border-subtle)] shadow-[0_3px_14px_rgba(15,23,42,0.06)] overflow-hidden"
                >
                  <OpportunityMediaStage
                    src={deal.image}
                    isShort={isShort}
                  >
                    <button
                      type="button"
                      onClick={() => onPlayDeal(filteredDeals, deal.id)}
                      aria-label={`Play video for ${deal.title}`}
                      className="relative z-[1] w-full h-full block p-0 border-0 text-left"
                    >
                      {isShort ? (
                        <div className="w-full h-full flex items-center justify-center py-1.5">
                          <img
                            src={deal.image}
                            alt={deal.title}
                            loading="lazy"
                            className="h-full aspect-[9/16] rounded-[4px] object-cover ring-1 ring-white/30"
                          />
                        </div>
                      ) : (
                        <>
                          <SmoothImage
                            src={deal.image}
                            alt={deal.title}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-black/25" />
                        </>
                      )}

                      <span
                        style={{ backgroundColor: catMeta.accentColor }}
                        className="absolute top-0 left-0 px-2.5 py-1 rounded-br-[4px] text-[9.5px] font-bold text-white inline-flex items-center gap-1"
                      >
                        <span>{deal.category}</span>
                        {isShort && <span>· Short</span>}
                      </span>

                      <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-[4px] bg-black/75 backdrop-blur-md text-white text-[10px] font-bold tabular">
                        {deal.duration}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => toggle(deal.id)}
                      aria-label={isSaved ? "Remove saved opportunity" : "Save opportunity"}
                      className={`absolute top-2 right-2 z-10 w-8 h-8 rounded-full grid place-items-center backdrop-blur-md border transition ${
                        isSaved
                          ? "rv-save-fill border-white/60 text-white"
                          : "bg-black/55 border-white/30 text-white"
                      }`}
                    >
                      <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={14} />
                    </button>
                  </OpportunityMediaStage>

                  <div className="p-3.5 space-y-2.5">
                    <div className="space-y-0.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] truncate">
                          {deal.location}
                        </span>
                        <span className="text-[10.5px] font-bold text-[#0d7a3e] dark:text-[#34d399] tabular shrink-0">
                          {deal.roiPotential}
                        </span>
                      </div>
                      <h2 className="font-bold text-[15.5px] text-[var(--text-primary)] leading-snug">
                        {deal.title}
                      </h2>
                    </div>

                    <div className="flex items-baseline gap-2 flex-wrap">
                      <strong className="text-[17px] font-bold text-[#c81e32] tabular">
                        {deal.offerValue}
                      </strong>
                      <span className="text-[11.5px] text-[var(--text-tertiary)] line-through tabular">
                        {deal.benchmarkValue}
                      </span>
                      <span className="px-2 py-0.5 rounded-[4px] bg-[#0d7a3e]/10 text-[#0d7a3e] dark:text-[#34d399] text-[10px] font-bold">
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
                        className="inline-flex items-center gap-0.5 text-[12px] font-bold text-[#c81e32] hover:text-[#ad1729] bg-transparent border-0 p-0 cursor-pointer transition"
                      >
                        <span>More</span>
                        <Icon name="expand" size={15} />
                      </button>
                    </div>

                    <div className="pt-2.5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                      <span className="text-[10.5px] font-medium text-[var(--text-tertiary)] truncate min-w-0">
                        {deal.developerOrDesk}
                      </span>

                      <button
                        type="button"
                        onClick={() => onPlayDeal(filteredDeals, deal.id)}
                        className="btn-ios-primary !w-auto !min-h-[30px] h-[30px] px-3 rounded-[4px] text-[11.5px] font-bold inline-flex items-center gap-1.5 shrink-0"
                      >
                        <span className="w-[18px] h-[18px] rounded-full bg-white/20 grid place-items-center shrink-0">
                          <Icon name="playTriangle" size={9} />
                        </span>
                        <span>Play Video</span>
                      </button>
                    </div>
                  </div>
                </m.article>
              );
            }))}
          </m.div>
        )}
      </AnimatePresence>

      {loadingMore && <MobileCardGridSkeleton count={1} />}

      <div ref={sentinelRef} className="py-3 flex items-center justify-center">
        {!loadingMore && (
          <button
            type="button"
            onClick={loadMore}
            className="h-8 px-4 rounded-full rv-glass-pill text-[11.5px] font-bold text-[var(--text-secondary)] rv-pressable"
          >
            Load More
          </button>
        )}
      </div>
    </section>
  );
}
