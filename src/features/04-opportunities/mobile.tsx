import { useMemo, useState } from "react";
import { m } from "framer-motion";
import { Icon, Modern3DTabIcon, RV_SPRING } from "../../components/common";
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

export function MobileOpportunities({
  saved,
  toggle,
  onVideo,
  onOpportunity,
  onEnquire,
}: OpportunitiesProps) {
  const [mode, setMode] = useState<OpportunityMode>("all");
  const [activeCategory, setActiveCategory] = useState("Hot Deals");
  const [showAllCategories, setShowAllCategories] = useState(true);

  const selectedCatCard =
    OPPORTUNITY_CATEGORIES.find((c) => c.label === activeCategory) ?? OPPORTUNITY_CATEGORIES[0];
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
    <section className="rv-page-mobile space-y-3.5">
      <div className="flex items-center justify-between gap-2">
        <h1 className="ios-large-title text-[24px] leading-tight">Opportunities</h1>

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
                onClick={() => setMode(item.id)}
                className={`relative isolate h-8 px-2.5 rounded-full text-[11px] font-semibold transition rv-pressable ${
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
      </div>

      <div className="-mx-3 px-3 flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
        {OPPORTUNITY_CATEGORIES.map((cat) => {
          const active = activeCategory === cat.label;
          return (
            <button
              key={cat.label}
              type="button"
              onClick={() => {
                setActiveCategory(cat.label);
                setShowAllCategories(false);
              }}
              className={`h-9 px-3 rounded-[4px] inline-flex items-center gap-1.5 text-[12px] whitespace-nowrap shrink-0 border transition rv-pressable ${
                active
                  ? "bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)] font-extrabold"
                  : "rv-glass-tile border-[var(--border-subtle)] text-[var(--text-secondary)] font-semibold"
              }`}
            >
              <Modern3DTabIcon name={cat.icon} active={active} size={17} />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      <div className="space-y-3">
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
          className="relative h-[196px] rounded-[4px] overflow-hidden bg-black border border-[var(--border-subtle)] shadow-[var(--shadow-sm)]"
        >
          <img src={hero.image} alt={hero.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/30 to-black/20" />
          <div className="absolute top-0 left-0 right-0 flex items-start justify-between gap-2">
            <span className="px-2.5 py-1 rounded-br-[4px] rv-accent-fill text-[9.5px] font-extrabold tracking-wider uppercase text-white">
              Verified Deal
            </span>
            <span className="px-2.5 py-1 rounded-bl-[4px] bg-black/70 backdrop-blur-md border-b border-l border-white/15 text-[9.5px] font-bold uppercase text-white tabular truncate">
              {hero.badge} · {hero.label}
            </span>
          </div>
          <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2.5">
            <div className="min-w-0 flex-1 space-y-0.5">
              <span className="block text-[9.5px] font-bold uppercase tracking-wider text-[#ffa3aa] truncate">
                {hero.location}
              </span>
              <strong className="block text-[15px] font-extrabold text-white leading-tight truncate">
                {hero.title}
              </strong>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpportunity();
              }}
              className="btn-ios-primary !w-auto !min-h-[30px] h-[30px] px-3 rounded-[4px] text-[11px] font-bold inline-flex items-center gap-1 shrink-0"
            >
              <span>Inspect</span>
              <Icon name="arrow" size={12} />
            </button>
          </div>
        </div>

        <div className="bg-white p-3 rounded-[4px] border border-black/[0.08] shadow-[var(--shadow-sm)] text-[#111116] flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-9 h-9 rounded-[4px] bg-[#f8fafc] border border-black/[0.07] grid place-items-center shrink-0">
              <Modern3DTabIcon name={selectedCatCard.icon} active size={20} />
            </span>
            <div className="min-w-0">
              <strong className="block text-[13.5px] font-extrabold text-[#111116] truncate">
                {selectedCatCard.label} · {selectedCatCard.avgRoi}
              </strong>
              <span className="block text-[10.5px] text-[#5d5f6e] truncate">
                {selectedCatCard.tagline}
              </span>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-[#0d7a3e]/10 text-[#0d7a3e] text-[10.5px] font-bold tabular shrink-0">
            {selectedCatCard.scoreLabel}
          </span>
        </div>

        <div
          onClick={onOpportunity}
          className="bg-white p-3 rounded-[4px] border border-black/[0.08] shadow-[var(--shadow-sm)] text-[#111116] flex items-center gap-3"
        >
          <img
            src={OPPORTUNITY_SPOTLIGHT.image}
            alt={OPPORTUNITY_SPOTLIGHT.title}
            className="w-16 h-16 rounded-[4px] object-cover border border-black/10 shrink-0"
          />
          <div className="min-w-0 flex-1 space-y-0.5">
            <div className="flex items-center gap-1.5">
              <span className="px-1.5 py-0.5 rounded-[2px] bg-white border border-[#c81e32]/35 text-[#c81e32] text-[8.5px] font-extrabold tracking-wider uppercase shrink-0">
                {OPPORTUNITY_SPOTLIGHT.badge}
              </span>
              <span className="text-[10px] font-semibold text-[#5d5f6e] truncate">
                {OPPORTUNITY_SPOTLIGHT.subtitle}
              </span>
            </div>
            <strong className="block text-[13.5px] font-extrabold text-[#111116] truncate">
              {OPPORTUNITY_SPOTLIGHT.title}
            </strong>
            <div className="pt-1 flex items-center justify-between gap-2">
              <span className="text-[12px] font-extrabold text-[#c81e32] tabular">
                {OPPORTUNITY_SPOTLIGHT.price}
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onEnquire();
                }}
                className="h-7 px-2.5 rounded-[4px] bg-[#0d7a3e]/10 border border-[#0d7a3e]/35 text-[#0d7a3e] text-[10.5px] font-bold"
              >
                {OPPORTUNITY_SPOTLIGHT.cta}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowAllCategories(true)}
            className={`h-7 px-3 rounded-full text-[11px] font-bold ${
              showAllCategories
                ? "rv-accent-fill text-white border-0"
                : "rv-glass-pill text-[var(--text-secondary)]"
            }`}
          >
            All
          </button>
          <button
            type="button"
            onClick={() => setShowAllCategories(false)}
            className={`h-7 px-3 rounded-full text-[11px] font-bold ${
              !showAllCategories
                ? "rv-accent-fill text-white border-0"
                : "rv-glass-pill text-[var(--text-secondary)]"
            }`}
          >
            {activeCategory}
          </button>
        </div>
        <span className="text-[11px] font-semibold text-[var(--text-secondary)] tabular">
          {filteredDeals.length} cases
        </span>
      </div>

      <div className="space-y-3.5">
        {infiniteDeals.map(({ item: deal, renderKey }) => {
          const isSaved = saved.has(deal.id);
          return (
            <article key={renderKey} onClick={onOpportunity} className="group ios-card overflow-hidden">
              <div className="relative aspect-[16/10] bg-black">
                <img
                  src={deal.image}
                  alt={deal.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-transparent to-black/20" />
                <span className="absolute top-0 left-0 px-2.5 py-1 rounded-br-[8px] bg-black/70 backdrop-blur-md border-b border-r border-white/15 text-[10px] font-bold text-white">
                  {deal.advantageBadge}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggle(deal.id);
                  }}
                  aria-label="Save"
                  className={`absolute top-1.5 right-1.5 w-8 h-8 rounded-full grid place-items-center backdrop-blur-md border transition ${
                    isSaved
                      ? "rv-save-fill border-white/60 text-white"
                      : "bg-black/55 border-white/30 text-white"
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
                  className="absolute bottom-1.5 left-1.5 h-7 pl-1.5 pr-2.5 rounded-full bg-black/75 backdrop-blur-md border border-white/25 text-white text-[10.5px] font-semibold inline-flex items-center gap-1.5 tabular"
                >
                  <span className="w-4 h-4 rounded-full bg-[#c81e32] grid place-items-center shrink-0">
                    <Icon name="playTriangle" size={10} className="text-white" />
                  </span>
                  <span>Review · {deal.duration}</span>
                </button>
              </div>

              <div className="p-3.5 space-y-1">
                <div className="flex items-center justify-between gap-2 text-[10.5px] font-semibold text-[var(--text-tertiary)] uppercase tracking-wider">
                  <span className="truncate">{deal.location}</span>
                  <span className="shrink-0 text-[var(--emerald)] font-bold">{deal.roiPotential}</span>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="font-bold text-[15.5px] text-[var(--text-primary)] truncate">
                    {deal.title}
                  </h2>
                  <strong className="text-[14.5px] font-extrabold text-[var(--accent)] tabular shrink-0">
                    {deal.offerValue}
                  </strong>
                </div>
                <p className="text-[12px] text-[var(--text-secondary)] truncate">
                  {deal.growthIndicator} · {deal.demandSignal}
                </p>

                <div className="flex items-center gap-2 pt-2.5 mt-2 border-t border-[var(--border-subtle)]">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onEnquire();
                    }}
                    className="flex-1 h-8 rounded-[4px] bg-[var(--emerald-soft)] border border-[var(--emerald)]/35 text-[var(--emerald)] text-[12px] font-bold"
                  >
                    Enquire
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpportunity();
                    }}
                    className="flex-1 btn-ios-primary !min-h-[32px] h-8 rounded-[4px] text-[12px] font-bold inline-flex items-center justify-center gap-1"
                  >
                    <span>View Deal</span>
                    <Icon name="arrow" size={14} />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div ref={sentinelRef} className="py-3 flex items-center justify-center">
        <button
          type="button"
          onClick={loadMore}
          className="h-8 px-4 rounded-full rv-glass-pill text-[11.5px] font-bold text-[var(--text-secondary)]"
        >
          {loadingMore ? "Loading more..." : "Load More"}
        </button>
      </div>
    </section>
  );
}
