import { useMemo, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import {
  DesktopCardGridSkeleton,
  GlassReveal,
  Icon,
  Modern3DTabIcon,
  RV_EASE,
  RV_SPRING,
} from "../../components/common";
import { useInfiniteFeedItems } from "../../lib/feed-utils";
import {
  OPPORTUNITY_CATEGORIES,
  OPPORTUNITY_COPY,
  OPPORTUNITY_MODES,
  OPPORTUNITY_SPOTLIGHT,
  VERIFIED_DEALS_LEDGER,
  type OpportunitiesProps,
  type OpportunityMode,
} from "./data";

export function DesktopOpportunities({
  saved,
  toggle,
  onVideo,
  onOpportunity,
  onEnquire,
}: OpportunitiesProps) {
  const reduceMotion = useReducedMotion();
  const [mode, setMode] = useState<OpportunityMode>("all");
  const [activeCategory, setActiveCategory] = useState<string>("Hot Deals");
  const [showAllCategories, setShowAllCategories] = useState(true);

  const hero = OPPORTUNITY_COPY[activeCategory] ?? OPPORTUNITY_COPY["Hot Deals"];

  const filteredDeals = useMemo(() => {
    const base = VERIFIED_DEALS_LEDGER.filter((deal) => {
      if (mode === "high-yield" && !deal.highYield) return false;
      if (!showAllCategories && deal.category !== activeCategory) return false;
      return true;
    });
    return base.length > 0 ? base : VERIFIED_DEALS_LEDGER;
  }, [activeCategory, mode, showAllCategories]);

  const { entries: infiniteDeals, loadingMore, sentinelRef, loadMore } = useInfiniteFeedItems(
    filteredDeals,
    `${mode}-${activeCategory}-${showAllCategories}`,
    6,
    6,
  );

  return (
    <section className="rv-page space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4 pb-2">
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
                onClick={() => setMode(item.id)}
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
        {OPPORTUNITY_CATEGORIES.map((cat) => {
          const active = activeCategory === cat.label;
          return (
            <button
              key={cat.label}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setActiveCategory(cat.label);
                setShowAllCategories(false);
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

      <GlassReveal className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
        <div
          onClick={() =>
            onVideo("opportunity", "landscape", {
              title: hero.title,
              creator: "Realty Vids Verification Desk",
              creatorMeta: hero.location,
              poster: hero.image,
              eyebrow: `${hero.badge} ${hero.label} · ${hero.duration}`,
              videoSrc: hero.videoSrc,
            })
          }
          className="xl:col-span-7 relative min-h-[340px] rounded-[4px] overflow-hidden bg-black border border-[var(--border-subtle)] shadow-[var(--shadow-md)] group cursor-pointer"
        >
          <AnimatePresence mode="wait">
            <m.img
              key={activeCategory}
              src={hero.image}
              alt={hero.title}
              initial={reduceMotion ? false : { opacity: 0.5, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0.5 }}
              transition={{ duration: 0.28, ease: RV_EASE }}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-500"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-black/45" />

          <div className="absolute top-0 left-0 right-0 flex items-start justify-between gap-3 z-10">
            <span className="px-3 py-1 rounded-br-[4px] rv-accent-fill text-[10px] font-bold tracking-[0.08em] uppercase text-white shadow-sm">
              Verified Deal
            </span>
            <span className="px-3 py-1 rounded-bl-[4px] bg-black/70 backdrop-blur-md border-b border-l border-white/15 text-[10.5px] font-bold tracking-wider uppercase text-white tabular">
              {hero.badge} · {hero.label}
            </span>
          </div>

          <div className="absolute inset-x-5 bottom-5 flex flex-wrap items-end justify-between gap-4 z-10">
            <div className="max-w-md space-y-1">
              <span className="block text-[10.5px] font-bold tracking-[0.08em] uppercase text-[#ffa3aa]">
                {hero.location}
              </span>
              <h2 className="font-bold text-[22px] xl:text-[24px] leading-tight text-white">
                {hero.title}
              </h2>
              <p className="text-[13px] text-white/85 line-clamp-2 leading-relaxed">
                {hero.summary}
              </p>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpportunity(hero.propertyType);
              }}
              className="btn-ios-primary !w-auto !min-h-[38px] h-[38px] px-4 rounded-[4px] text-[12.5px] font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <span>Inspect Deal</span>
              <Icon name="arrow" size={15} />
            </button>
          </div>
        </div>

        <div className="xl:col-span-5 flex flex-col justify-between gap-4">
          <div className="flex-1 min-h-[160px] bg-white rounded-[4px] border border-black/[0.08] shadow-[var(--shadow-sm)] grid place-items-center p-4">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5d5f6e]">
              AD
            </span>
          </div>

          <div
            onClick={() => onOpportunity(OPPORTUNITY_SPOTLIGHT.propertyType)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onOpportunity(OPPORTUNITY_SPOTLIGHT.propertyType);
              }
            }}
            className="group bg-white rounded-[4px] p-4 border border-black/[0.08] shadow-[var(--shadow-sm)] hover:border-[#c81e32]/45 text-[#111116] flex items-center gap-4 cursor-pointer transition"
          >
            <img
              src={OPPORTUNITY_SPOTLIGHT.image}
              alt={OPPORTUNITY_SPOTLIGHT.title}
              className="w-[82px] h-[82px] rounded-[4px] object-cover border border-black/10 shrink-0 group-hover:scale-105 transition duration-500"
            />
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-1.5 py-0.5 rounded-[2px] bg-white border border-[#c81e32]/35 text-[#c81e32] text-[9px] font-bold tracking-wider uppercase shrink-0">
                  {OPPORTUNITY_SPOTLIGHT.badge}
                </span>
                <span className="text-[11px] font-medium text-[#5d5f6e] truncate">
                  {OPPORTUNITY_SPOTLIGHT.subtitle}
                </span>
              </div>
              <h4 className="text-[15px] font-bold text-[#111116] leading-snug truncate">
                {OPPORTUNITY_SPOTLIGHT.title}
              </h4>
              <p className="text-[11.5px] text-[#3f4150] truncate">
                {OPPORTUNITY_SPOTLIGHT.offer}
              </p>
              <div className="pt-1.5 flex items-center justify-between gap-2">
                <span className="text-[13.5px] font-bold text-[#c81e32] tabular">
                  {OPPORTUNITY_SPOTLIGHT.price}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onEnquire();
                  }}
                  className="h-8 px-3 rounded-[4px] bg-[#0d7a3e]/10 border border-[#0d7a3e]/35 text-[#0d7a3e] hover:bg-[#0d7a3e] hover:text-white text-[11.5px] font-bold transition rv-pressable cursor-pointer"
                >
                  {OPPORTUNITY_SPOTLIGHT.cta}
                </button>
              </div>
            </div>
          </div>
        </div>
      </GlassReveal>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowAllCategories(true)}
            className={`h-9 px-4 rounded-full text-[13px] font-medium transition cursor-pointer rv-pressable ${
              showAllCategories
                ? "rv-accent-fill text-white font-bold border-0"
                : "rv-glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            All Verified
          </button>
          <button
            type="button"
            onClick={() => setShowAllCategories(false)}
            className={`h-9 px-4 rounded-full text-[13px] font-medium transition cursor-pointer rv-pressable ${
              !showAllCategories
                ? "rv-accent-fill text-white font-bold border-0"
                : "rv-glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            {activeCategory}
          </button>
        </div>
      </div>

      <GlassReveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 rv-stagger">
        {infiniteDeals.map(({ item: deal, renderKey }) => {
          const isSaved = saved.has(deal.id);

          return (
            <m.article
              key={renderKey}
              onClick={() => onOpportunity(deal.propertyType)}
              whileHover={reduceMotion ? undefined : { y: -3 }}
              transition={{ duration: 0.2, ease: RV_EASE }}
              className="group ios-card ios-card-interactive overflow-hidden flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="relative aspect-[16/10] bg-black overflow-hidden">
                  <img
                    src={deal.image}
                    alt={deal.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-black/45" />

                  <span className="absolute top-0 left-0 px-3 py-1 rounded-br-[4px] bg-black/70 backdrop-blur-md border-b border-r border-white/15 text-[10.5px] font-bold text-white">
                    {deal.advantageBadge}
                  </span>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggle(deal.id);
                    }}
                    aria-label={isSaved ? "Unsave opportunity" : "Save opportunity"}
                    className={`absolute top-1.5 right-1.5 w-8 h-8 rounded-full grid place-items-center backdrop-blur-md border transition cursor-pointer ${
                      isSaved
                        ? "rv-save-fill border-white/60 text-white"
                        : "bg-black/55 border-white/30 text-white hover:bg-black/80"
                    }`}
                  >
                    <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={15} />
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onVideo("opportunity", "landscape", {
                        title: deal.title,
                        creator: "Verification Desk",
                        creatorMeta: `${deal.category} · ${deal.location}`,
                        poster: deal.image,
                        eyebrow: `${deal.advantageBadge} · ${deal.duration}`,
                        videoSrc: deal.videoSrc,
                      });
                    }}
                    className="group/tour absolute bottom-1.5 left-1.5 h-7 pl-1.5 pr-2.5 rounded-full bg-black/75 hover:bg-[#c81e32] backdrop-blur-md border border-white/25 text-white text-[11px] font-medium inline-flex items-center gap-1.5 transition tabular cursor-pointer"
                  >
                    <span className="w-4 h-4 rounded-full bg-[#c81e32] group-hover/tour:bg-white/20 grid place-items-center shrink-0">
                      <Icon name="playTriangle" size={10} className="text-white" />
                    </span>
                    <span>Review · {deal.duration}</span>
                  </button>
                </div>

                <div className="p-4 space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-[var(--text-tertiary)] uppercase tracking-wider">
                    <span className="truncate">{deal.location}</span>
                    <span className="shrink-0 text-[var(--emerald)] font-bold">
                      {deal.roiPotential}
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-bold text-[16px] text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors truncate">
                      {deal.title}
                    </h3>
                    <strong className="font-bold text-[15.5px] text-[var(--accent)] tabular shrink-0">
                      {deal.offerValue}
                    </strong>
                  </div>

                  <p className="text-[12px] text-[var(--text-secondary)] truncate">
                    {deal.growthIndicator} · {deal.demandSignal} · Comp{" "}
                    <span className="line-through">{deal.benchmarkValue}</span>
                  </p>
                </div>
              </div>

              <div className="px-4 pb-3.5 pt-2.5 border-t border-[var(--border-subtle)] flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onEnquire();
                  }}
                  className="flex-1 h-9 px-3.5 rounded-[4px] bg-[var(--emerald-soft)] border border-[var(--emerald)]/35 text-[var(--emerald)] hover:bg-[var(--emerald)] hover:text-white text-[12.5px] font-bold transition rv-pressable cursor-pointer"
                >
                  Enquire
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpportunity(deal.propertyType);
                  }}
                  className="flex-1 btn-ios-primary !min-h-[36px] h-9 px-3.5 rounded-[4px] text-[12.5px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>View Deal</span>
                  <Icon name="arrow" size={15} />
                </button>
              </div>
            </m.article>
          );
        })}
      </GlassReveal>

      {loadingMore && (
        <div className="pt-2">
          <DesktopCardGridSkeleton count={3} columns="grid-cols-1 md:grid-cols-2 lg:grid-cols-3" />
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
