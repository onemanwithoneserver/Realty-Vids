import { useMemo, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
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
    <section className="rv-page-mobile flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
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
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.16, ease: RV_EASE }}
              className="flex-1 min-w-0"
            >
              <MobileSectionSearchTrigger
                active={stickySearch.searchOpen}
                hasQuery={normalizedQuery.length > 0}
                query={stickySearch.searchQuery}
                onClear={() => stickySearch.setSearchQuery("")}
                placeholder="Search deals…"
                onClick={() => stickySearch.setSearchOpen((v) => !v)}
                ariaLabel="Search opportunities"
              />
            </m.div>
          )}
        </AnimatePresence>
      </div>

      <div ref={stickySearch.sentinelRef} className="h-px w-full pointer-events-none -my-2" aria-hidden="true" />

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

              if (isShort) {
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
                    className="group ios-card rounded-[8px] overflow-hidden flex flex-row items-stretch h-full min-h-[268px]"
                  >
                    <div className="relative w-[44%] min-w-[138px] max-w-[162px] shrink-0 bg-[#0c0f17] overflow-hidden">
                      <button
                        type="button"
                        onClick={() => onPlayDeal(filteredDeals, deal.id)}
                        aria-label={`Play video for ${deal.title}`}
                        className="relative z-[1] w-full h-full block p-0 border-0 text-left"
                      >
                        <SmoothImage
                          src={deal.image}
                          alt={deal.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 z-[1] bg-gradient-to-t from-black/60 via-black/10 to-black/15 pointer-events-none" />

                        <span
                          style={{ backgroundColor: catMeta.accentColor }}
                          className="absolute z-[2] top-0 left-0 h-5 px-2 rounded-br-[4px] text-[9px] font-bold text-white inline-flex items-center"
                        >
                          {deal.category}
                        </span>

                        <span className="absolute z-[2] inset-0 grid place-items-center pointer-events-none">
                          <span className="w-8 h-8 rounded-full bg-white/92 text-[#11131a] group-hover:bg-[#c81e32] group-hover:text-white border border-white/40 group-hover:border-transparent shadow-[0_4px_12px_rgba(0,0,0,0.22)] grid place-items-center transition-all duration-200">
                            <PlayArrowRoundedIcon sx={{ fontSize: 17 }} />
                          </span>
                        </span>

                        <span className="pointer-events-none absolute z-[2] bottom-2 right-2 px-1.5 py-0.5 rounded-[4px] bg-black/75 text-white text-[9.5px] font-bold tabular">
                          {deal.duration}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => toggle(deal.id)}
                        aria-label={isSaved ? "Remove saved opportunity" : "Save opportunity"}
                        className={`absolute top-2 right-2 z-10 w-7 h-7 rounded-full grid place-items-center backdrop-blur-md border transition ${
                          isSaved
                            ? "rv-save-fill border-white/60 text-white"
                            : "bg-black/45 border-white/25 text-white"
                        }`}
                      >
                        <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={12} />
                      </button>
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="p-3 pb-2.5 flex-1 flex flex-col justify-between gap-1.5">
                        <div className="space-y-1">
                          <div className="flex items-center justify-between gap-1.5 min-w-0">
                            <span className="inline-flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.06em] text-[var(--text-tertiary)] truncate">
                              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                              <span className="truncate">{deal.location}</span>
                            </span>
                            <span className="text-[9.5px] font-bold text-[#0d7a3e] dark:text-[#34d399] tabular shrink-0">
                              {deal.roiPotential}
                            </span>
                          </div>

                          <h2 className="font-bold text-[13px] text-[var(--text-primary)] leading-[1.3] line-clamp-2">
                            {deal.title}
                          </h2>

                          <div className="flex items-baseline gap-1.5 flex-wrap pt-0.5">
                            <strong className="text-[14px] font-extrabold text-[var(--accent)] tabular leading-none">
                              {deal.offerValue}
                            </strong>
                            <span className="text-[10px] text-[var(--text-tertiary)] line-through tabular">
                              {deal.benchmarkValue}
                            </span>
                          </div>

                          <span className="inline-block px-1.5 py-0.5 rounded-[4px] bg-[#0d7a3e]/10 text-[#0d7a3e] dark:text-[#34d399] text-[9px] font-bold">
                            {deal.savingsOrEdge}
                          </span>

                          <ul className="space-y-1 pt-0.5">
                            {getOpportunityBulletPoints(deal, 2).map((point) => (
                              <li
                                key={point}
                                className="flex items-start gap-1.5 text-[10.5px] text-[var(--text-secondary)] leading-snug"
                              >
                                <span className="w-1 h-1 rounded-full bg-[#c81e32] shrink-0 mt-[5px]" />
                                <span className="truncate">{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <button
                          type="button"
                          onClick={() => onMoreDeal(filteredDeals, deal)}
                          className="inline-flex items-center gap-0.5 text-[10.5px] font-bold text-[#c81e32] bg-transparent border-0 p-0 cursor-pointer self-start"
                        >
                          <span>More</span>
                          <Icon name="expand" size={13} />
                        </button>
                      </div>

                      <div className="px-2.5 h-[44px] shrink-0 border-t border-[var(--border-subtle)] bg-black/[0.015] dark:bg-white/[0.015] flex items-center justify-between gap-2">
                        <span className="text-[10.5px] font-semibold text-[var(--text-secondary)] truncate min-w-0">
                          {deal.developerOrDesk}
                        </span>

                        <button
                          type="button"
                          onClick={() => onPlayDeal(filteredDeals, deal.id)}
                          aria-label={`Play ${deal.title}`}
                          className="w-7 h-7 rounded-full bg-[#c81e32]/[0.09] text-[#c81e32] border border-[#c81e32]/25 active:bg-[#c81e32] active:text-white grid place-items-center shrink-0 transition"
                        >
                          <Icon name="playTriangle" size={9} />
                        </button>
                      </div>
                    </div>
                  </m.article>
                );
              }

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
                  className="group ios-card rounded-[8px] overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <OpportunityMediaStage src={deal.image} isShort={false}>
                      <button
                        type="button"
                        onClick={() => onPlayDeal(filteredDeals, deal.id)}
                        aria-label={`Play video for ${deal.title}`}
                        className="relative z-[1] w-full h-full block p-0 border-0 text-left"
                      >
                        <SmoothImage
                          src={deal.image}
                          alt={deal.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 z-[1] bg-gradient-to-t from-black/55 via-black/10 to-black/15 pointer-events-none" />

                        <span
                          style={{ backgroundColor: catMeta.accentColor }}
                          className="absolute z-[2] top-0 left-0 h-5 px-2 rounded-br-[4px] text-[9px] font-bold text-white inline-flex items-center"
                        >
                          {deal.category}
                        </span>

                        <span className="absolute z-[2] inset-0 grid place-items-center pointer-events-none">
                          <span className="w-8 h-8 rounded-full bg-white/92 text-[#11131a] group-hover:bg-[#c81e32] group-hover:text-white border border-white/40 group-hover:border-transparent shadow-[0_4px_12px_rgba(0,0,0,0.22)] grid place-items-center transition-all duration-200">
                            <PlayArrowRoundedIcon sx={{ fontSize: 17 }} />
                          </span>
                        </span>

                        <span className="pointer-events-none absolute z-[2] bottom-2 right-2 px-1.5 py-0.5 rounded-[4px] bg-black/75 text-white text-[9.5px] font-bold tabular">
                          {deal.duration}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => toggle(deal.id)}
                        aria-label={isSaved ? "Remove saved opportunity" : "Save opportunity"}
                        className={`absolute top-2 right-2 z-10 w-7 h-7 rounded-full grid place-items-center backdrop-blur-md border transition ${
                          isSaved
                            ? "rv-save-fill border-white/60 text-white"
                            : "bg-black/45 border-white/25 text-white"
                        }`}
                      >
                        <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={12} />
                      </button>
                    </OpportunityMediaStage>

                    <div className="p-3 pb-2.5 space-y-2">
                      <div className="space-y-0.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-[9.5px] font-bold uppercase tracking-[0.06em] text-[var(--text-tertiary)] truncate">
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                            <span className="truncate">{deal.location}</span>
                          </span>
                          <span className="text-[10px] font-bold text-[#0d7a3e] dark:text-[#34d399] tabular shrink-0">
                            {deal.roiPotential}
                          </span>
                        </div>
                        <h2 className="font-bold text-[14.5px] text-[var(--text-primary)] leading-[1.3]">
                          {deal.title}
                        </h2>
                      </div>

                      <div className="flex items-baseline gap-2 flex-wrap">
                        <strong className="text-[16px] font-extrabold text-[var(--accent)] tabular leading-none">
                          {deal.offerValue}
                        </strong>
                        <span className="text-[11px] text-[var(--text-tertiary)] line-through tabular">
                          {deal.benchmarkValue}
                        </span>
                        <span className="px-2 py-0.5 rounded-[4px] bg-[#0d7a3e]/10 text-[#0d7a3e] dark:text-[#34d399] text-[9.5px] font-bold">
                          {deal.savingsOrEdge}
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        <ul className="space-y-1">
                          {getOpportunityBulletPoints(deal, 2).map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-1.5 text-[11.5px] text-[var(--text-secondary)] leading-snug"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-[#c81e32] shrink-0 mt-[5px]" />
                              <span className="truncate">{point}</span>
                            </li>
                          ))}
                        </ul>

                        <button
                          type="button"
                          onClick={() => onMoreDeal(filteredDeals, deal)}
                          className="inline-flex items-center gap-0.5 text-[11.5px] font-bold text-[#c81e32] bg-transparent border-0 p-0 cursor-pointer transition"
                        >
                          <span>More</span>
                          <Icon name="expand" size={14} />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="px-3 h-[44px] shrink-0 border-t border-[var(--border-subtle)] bg-black/[0.015] dark:bg-white/[0.015] flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-[var(--text-secondary)] truncate min-w-0">
                      {deal.developerOrDesk}
                    </span>

                    <button
                      type="button"
                      onClick={() => onPlayDeal(filteredDeals, deal.id)}
                      className="h-7 px-2.5 rounded-full bg-[#c81e32]/[0.09] text-[#c81e32] border border-[#c81e32]/25 active:bg-[#c81e32] active:text-white text-[10.5px] font-bold inline-flex items-center gap-1 shrink-0 transition"
                    >
                      <Icon name="playTriangle" size={9} />
                      <span>Play Video</span>
                    </button>
                  </div>
                </m.article>
              );
            }))}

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
          </m.div>
        )}
      </AnimatePresence>
    </section>
  );
}
