import { useMemo, useState } from "react";
import { FeaturedVideoBanner, Icon, Modern3DTabIcon } from "../../components/common";
import {
  OPPORTUNITY_CATEGORIES,
  OPPORTUNITY_COPY,
  VERIFIED_DEALS_LEDGER,
  type OpportunitiesProps,
  type VerifiedDealEntry,
} from "./data";

function badgeClass(tone: VerifiedDealEntry["advantageTone"]) {
  if (tone === "emerald") {
    return "bg-[var(--emerald-soft)] text-[var(--emerald)] border-[var(--emerald)]/35";
  }
  if (tone === "save") {
    return "bg-[var(--save-soft)] text-[var(--save)] border-[var(--save-border)]";
  }
  return "bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent-border)]";
}

export function MobileOpportunities({
  saved,
  toggle,
  onVideo,
  onOpportunity,
  onEnquire,
  previewPaused,
}: OpportunitiesProps) {
  const [activeCategory, setActiveCategory] = useState("Hot Deals");
  const [showAllDeals, setShowAllDeals] = useState(true);

  const hero = OPPORTUNITY_COPY[activeCategory] ?? OPPORTUNITY_COPY["Hot Deals"];

  const filtered = useMemo(() => {
    if (showAllDeals) return VERIFIED_DEALS_LEDGER;
    const matches = VERIFIED_DEALS_LEDGER.filter((d) => d.category === activeCategory);
    return matches.length > 0 ? matches : VERIFIED_DEALS_LEDGER;
  }, [activeCategory, showAllDeals]);

  return (
    <section className="rv-page-mobile">
      <div className="-mx-4 px-4 pb-2 mb-3 flex items-stretch gap-2.5 overflow-x-auto no-scrollbar">
        {OPPORTUNITY_CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.label;
          return (
            <button
              key={cat.label}
              type="button"
              onClick={() => {
                setActiveCategory(cat.label);
                setShowAllDeals(false);
              }}
              className={`relative min-w-[126px] h-[86px] p-3 rounded-[4px] border text-left flex flex-col justify-between shrink-0 overflow-hidden transition rv-pressable ${
                isActive
                  ? "bg-gradient-to-br from-[#8f0d1e] via-[#c81e32] to-[#e11d48] text-white border-[#ff7a85]/40 shadow-[var(--accent-glow)]"
                  : "ios-card"
              }`}
            >
              <svg
                viewBox="0 0 120 120"
                aria-hidden="true"
                className={`pointer-events-none absolute -right-5 -bottom-5 w-20 h-20 ${
                  isActive ? "text-white/25" : "text-[var(--text-tertiary)]/18"
                }`}
              >
                <circle cx="68" cy="68" r="46" fill="none" stroke="currentColor" strokeWidth="1.4" />
              </svg>
              <span
                className={`relative z-10 w-8 h-8 rounded-[4px] grid place-items-center ${
                  isActive ? "bg-white/18 border border-white/25" : "rv-glass-tile"
                }`}
              >
                <Modern3DTabIcon name={cat.icon} active={isActive} size={20} />
              </span>
              <strong
                className={`relative z-10 block text-[12px] font-extrabold leading-tight ${
                  isActive ? "text-white" : "text-[var(--text-primary)]"
                }`}
              >
                {cat.label}
              </strong>
            </button>
          );
        })}
      </div>

      <div className="mb-4">
        <FeaturedVideoBanner
          image={hero.image}
          videoSrc={hero.videoSrc}
          eyebrow={`VERIFIED OPPORTUNITY · ${activeCategory.toUpperCase()}`}
          title={hero.title}
          creator="Verification Desk"
          category={hero.location}
          duration={hero.duration}
          summary={hero.summary}
          badge={`${hero.badge} ${hero.label}`}
          verified
          previewPaused={previewPaused}
          onWatch={() =>
            onVideo("opportunity", "landscape", {
              title: hero.title.replace("\n", " "),
              creator: "Realty Vids Verification Desk",
              creatorMeta: hero.location,
              poster: hero.image,
              eyebrow: `${hero.badge} ${hero.label} · ${hero.duration}`,
              videoSrc: hero.videoSrc,
            })
          }
          onDetails={onOpportunity}
          detailsLabel="View Deal"
        />
      </div>

      <div className="flex items-center justify-between gap-2 mb-3.5">
        <p className="text-[12.5px] font-extrabold text-[var(--text-primary)] leading-snug">
          See the project, understand the advantage, then decide.
        </p>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowAllDeals(true)}
            className={`h-7 px-2.5 rounded-full text-[11px] font-bold ${
              showAllDeals
                ? "rv-accent-fill text-white border-0"
                : "rv-glass-pill text-[var(--text-secondary)]"
            }`}
          >
            All
          </button>
          <button
            type="button"
            onClick={() => setShowAllDeals(false)}
            className={`h-7 px-2.5 rounded-full text-[11px] font-bold ${
              !showAllDeals
                ? "rv-accent-fill text-white border-0"
                : "rv-glass-pill text-[var(--text-secondary)]"
            }`}
          >
            {activeCategory}
          </button>
        </div>
      </div>

      <div className="space-y-3.5">
        {filtered.map((deal) => {
          const isSaved = saved.has(deal.id);
          return (
            <article
              key={deal.id}
              onClick={onOpportunity}
              className="group ios-card p-4 space-y-3 cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span
                    className={`px-2 py-0.5 rounded-[4px] border text-[10px] font-extrabold uppercase tracking-wider ${badgeClass(
                      deal.advantageTone,
                    )}`}
                  >
                    {deal.advantageBadge}
                  </span>
                  <span className="px-2 py-0.5 rounded-[4px] bg-[var(--emerald-soft)] text-[var(--emerald)] text-[10px] font-extrabold tabular">
                    {deal.investmentScore}/100
                  </span>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggle(deal.id);
                  }}
                  className={`rv-save-pill w-8 h-8 rounded-full grid place-items-center shrink-0 ${
                    isSaved ? "is-saved" : ""
                  }`}
                >
                  <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={15} />
                </button>
              </div>

              <div className="flex items-start gap-3">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onVideo("opportunity", "landscape", {
                      title: deal.title,
                      creator: "Verification Desk",
                      creatorMeta: deal.location,
                      poster: deal.image,
                      eyebrow: `${deal.advantageBadge} · ${deal.duration}`,
                      videoSrc: deal.videoSrc,
                    });
                  }}
                  className="relative w-24 aspect-[4/3] rounded-[4px] overflow-hidden bg-black shrink-0 border border-white/15 p-0"
                >
                  <img src={deal.image} alt="" className="w-full h-full object-cover" />
                  <span className="absolute inset-0 bg-black/30 grid place-items-center">
                    <span className="w-8 h-8 rounded-full bg-[#c81e32]/90 border border-white/40 text-white grid place-items-center">
                      <Icon name="playTriangle" size={16} />
                    </span>
                  </span>
                  <span className="absolute bottom-1 right-1 px-1 py-0.5 rounded-[2px] bg-black/75 text-[9px] font-bold text-white tabular">
                    {deal.duration}
                  </span>
                </button>
                <div className="min-w-0 flex-1">
                  <span className="ios-eyebrow">{deal.location}</span>
                  <h2 className="mt-0.5 font-extrabold text-[15px] text-[var(--text-primary)] leading-snug">
                    {deal.title}
                  </h2>
                  <p className="mt-1 text-[11px] text-[var(--text-secondary)] line-clamp-2">
                    {deal.recommendationInsight}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-baseline gap-1.5">
                  <strong className="text-[15px] font-extrabold text-[var(--text-primary)] tabular">
                    {deal.offerValue}
                  </strong>
                  <span className="text-[11px] text-[var(--text-tertiary)] line-through tabular">
                    {deal.benchmarkValue}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[10.5px] font-bold">
                  <span className="px-2 py-0.5 rounded-[2px] rv-glass-tile text-[var(--emerald)]">
                    {deal.roiPotential}
                  </span>
                  <span className="px-2 py-0.5 rounded-[2px] rv-glass-tile text-[var(--text-primary)]">
                    {deal.growthIndicator}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-end gap-1.5 pt-2 border-t border-[var(--border-subtle)]">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onEnquire();
                  }}
                  className="h-8 px-2.5 rounded-[4px] rv-glass-tile text-[11px] font-bold text-[var(--text-secondary)]"
                >
                  Enquire
                </button>
                <span className="h-8 px-3 rounded-[4px] rv-accent-fill text-white inline-flex items-center gap-1 text-[11.5px] font-bold">
                  <span>View Deal</span>
                  <Icon name="arrow" size={13} />
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
