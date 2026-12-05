import { useMemo, useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import {
  FeaturedVideoBanner,
  GlassReveal,
  Icon,
  Modern3DTabIcon,
  RV_EASE,
} from "../../components/common";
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

export function DesktopOpportunities({
  saved,
  toggle,
  onVideo,
  onOpportunity,
  onEnquire,
  previewPaused,
}: OpportunitiesProps) {
  const reduceMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<string>("Hot Deals");
  const [showAllDeals, setShowAllDeals] = useState(true);

  const hero = OPPORTUNITY_COPY[activeCategory] ?? OPPORTUNITY_COPY["Hot Deals"];

  const filteredDeals = useMemo(() => {
    if (showAllDeals) return VERIFIED_DEALS_LEDGER;
    const matches = VERIFIED_DEALS_LEDGER.filter((d) => d.category === activeCategory);
    return matches.length > 0 ? matches : VERIFIED_DEALS_LEDGER;
  }, [activeCategory, showAllDeals]);

  return (
    <section className="rv-page">
      <div
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6"
        role="tablist"
        aria-label="Opportunity categories"
      >
        {OPPORTUNITY_CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.label;
          return (
            <button
              key={cat.label}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setActiveCategory(cat.label);
                setShowAllDeals(false);
              }}
              className={`group relative h-[108px] p-3.5 rounded-[4px] border text-left flex flex-col justify-between overflow-hidden transition-all cursor-pointer rv-pressable ${
                isActive
                  ? "bg-gradient-to-br from-[#8f0d1e] via-[#c81e32] to-[#e11d48] text-white border-[#ff7a85]/40 shadow-[var(--accent-glow)]"
                  : "ios-card hover:border-[var(--accent-border)]"
              }`}
            >
              <svg
                viewBox="0 0 120 120"
                aria-hidden="true"
                className={`pointer-events-none absolute -right-6 -bottom-6 w-28 h-28 ${
                  isActive
                    ? "text-white/25"
                    : "text-[var(--text-tertiary)]/18 group-hover:text-[var(--accent)]/25"
                } transition-colors`}
              >
                <circle
                  cx="68"
                  cy="68"
                  r="48"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
              </svg>

              <span
                className={`relative z-10 w-9 h-9 rounded-[4px] grid place-items-center transition ${
                  isActive
                    ? "bg-white/18 border border-white/30"
                    : "rv-glass-tile"
                }`}
              >
                <Modern3DTabIcon name={cat.icon} active={isActive} size={23} />
              </span>

              <div className="relative z-10">
                <strong
                  className={`block text-[13.5px] font-extrabold leading-tight ${
                    isActive ? "text-white" : "text-[var(--text-primary)]"
                  }`}
                >
                  {cat.label}
                </strong>
                <span
                  className={`block mt-0.5 text-[10.5px] font-medium truncate ${
                    isActive ? "text-white/80" : "text-[var(--text-tertiary)]"
                  }`}
                >
                  {cat.detail}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mb-7">
        <FeaturedVideoBanner
          image={hero.image}
          videoSrc={hero.videoSrc}
          eyebrow={`FEATURED VERIFIED OPPORTUNITY · ${activeCategory.toUpperCase()}`}
          title={hero.title}
          creator="Realty Vids Verification Desk"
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
          detailsLabel="View Opportunity"
        />
      </div>

      <div className="flex items-center justify-between gap-4 mb-5 flex-wrap">
        <div>
          <span className="ios-eyebrow">VERIFIED INVESTMENT DESK</span>
          <h1 className="ios-section-title text-[24px] mt-0.5">
            See the project, understand the advantage, then decide.
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowAllDeals(true)}
            className={`h-9 px-4 rounded-full text-[12px] font-bold transition cursor-pointer rv-pressable ${
              showAllDeals
                ? "rv-accent-fill text-white border-0 shadow-[var(--accent-glow)]"
                : "rv-glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            All ({VERIFIED_DEALS_LEDGER.length})
          </button>
          <button
            type="button"
            onClick={() => setShowAllDeals(false)}
            className={`h-9 px-4 rounded-full text-[12px] font-bold transition cursor-pointer rv-pressable ${
              !showAllDeals
                ? "rv-accent-fill text-white border-0 shadow-[var(--accent-glow)]"
                : "rv-glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            {activeCategory}
          </button>
        </div>
      </div>

      <GlassReveal className="grid grid-cols-1 lg:grid-cols-2 gap-5 rv-stagger">
        {filteredDeals.map((deal) => {
          const isSaved = saved.has(deal.id);
          return (
            <m.article
              key={deal.id}
              onClick={onOpportunity}
              whileHover={reduceMotion ? undefined : { y: -3 }}
              transition={{ duration: 0.2, ease: RV_EASE }}
              className="group ios-card ios-card-interactive p-5 flex flex-col justify-between gap-4 cursor-pointer"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className={`px-2.5 py-1 rounded-[4px] border text-[11px] font-extrabold uppercase tracking-wider ${badgeClass(
                        deal.advantageTone,
                      )}`}
                    >
                      {deal.advantageBadge}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] bg-[var(--emerald-soft)] text-[var(--emerald)] text-[11px] font-extrabold tabular">
                      Score {deal.investmentScore}/100
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggle(deal.id);
                    }}
                    aria-label={isSaved ? "Unsave opportunity" : "Save opportunity"}
                    className={`rv-save-pill h-8 px-3 rounded-full inline-flex items-center gap-1.5 text-[12px] font-semibold rv-pressable cursor-pointer ${
                      isSaved ? "is-saved" : ""
                    }`}
                  >
                    <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={15} />
                    <span>{isSaved ? "Saved" : "Save"}</span>
                  </button>
                </div>

                <div className="flex items-start gap-4">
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
                    className="relative w-32 aspect-[16/10] rounded-[4px] overflow-hidden bg-black shrink-0 border border-white/15 p-0 cursor-pointer"
                  >
                    <img
                      src={deal.image}
                      alt=""
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <span className="absolute inset-0 bg-black/30 grid place-items-center">
                      <span className="w-9 h-9 rounded-full bg-[#c81e32]/90 border border-white/45 group-hover:scale-110 text-white grid place-items-center transition-all duration-200 shadow-md">
                        <Icon name="playTriangle" size={18} />
                      </span>
                    </span>
                    <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded-[2px] bg-black/75 text-[10px] font-bold text-white tabular">
                      {deal.duration}
                    </span>
                  </button>

                  <div className="min-w-0 flex-1">
                    <span className="ios-eyebrow">{deal.location}</span>
                    <h2 className="mt-0.5 font-extrabold text-[17.5px] text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors leading-snug">
                      {deal.title}
                    </h2>
                    <p className="mt-1 text-[12px] text-[var(--text-secondary)] leading-snug">
                      {deal.recommendationInsight}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 flex-wrap pt-1">
                  <div className="flex items-baseline gap-2">
                    <strong className="text-[18px] font-extrabold text-[var(--text-primary)] tabular">
                      {deal.offerValue}
                    </strong>
                    <span className="text-[12.5px] font-semibold text-[var(--text-tertiary)] line-through tabular">
                      {deal.benchmarkValue}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="px-2 py-0.5 rounded-[2px] rv-glass-tile text-[11px] font-bold text-[var(--emerald)]">
                      {deal.roiPotential}
                    </span>
                    <span className="px-2 py-0.5 rounded-[2px] rv-glass-tile text-[11px] font-bold text-[var(--text-primary)]">
                      {deal.growthIndicator}
                    </span>
                    <span className="px-2 py-0.5 rounded-[2px] rv-glass-tile text-[11px] font-semibold text-[var(--text-secondary)]">
                      {deal.demandSignal}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onEnquire();
                  }}
                  className="h-8 px-3 rounded-[4px] rv-glass-tile text-[12px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition cursor-pointer"
                >
                  Enquire
                </button>
                <span className="h-8 px-3.5 rounded-[4px] rv-glass-tile group-hover:bg-[var(--accent)] group-hover:border-transparent text-[var(--text-primary)] group-hover:text-white inline-flex items-center gap-1.5 text-[12px] font-bold transition-all duration-200">
                  <span>View Opportunity</span>
                  <Icon name="arrow" size={14} />
                </span>
              </div>
            </m.article>
          );
        })}
      </GlassReveal>
    </section>
  );
}
