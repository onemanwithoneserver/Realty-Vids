import { useMemo, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import {
  FeaturedVideoBanner,
  GlassReveal,
  Icon,
  RV_EASE,
} from "../../components/common";
import {
  OPPORTUNITY_CATEGORIES,
  OPPORTUNITY_COPY,
  OPPORTUNITY_TELEMETRY,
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
  const [compareIds, setCompareIds] = useState<string[]>(["deal-01", "deal-02"]);
  const [showCompare, setShowCompare] = useState(false);

  const hero = OPPORTUNITY_COPY[activeCategory] ?? OPPORTUNITY_COPY["Hot Deals"];

  const filteredDeals = useMemo(() => {
    if (showAllDeals) return VERIFIED_DEALS_LEDGER;
    const matches = VERIFIED_DEALS_LEDGER.filter((d) => d.category === activeCategory);
    return matches.length > 0 ? matches : VERIFIED_DEALS_LEDGER;
  }, [activeCategory, showAllDeals]);

  const compareDeals = useMemo(
    () => VERIFIED_DEALS_LEDGER.filter((d) => compareIds.includes(d.id)),
    [compareIds],
  );

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  return (
    <section className="rv-page">
      {/* Top 6 Category Cards (Screenshot 2 inspired, current design system) */}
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
              {/* Decorative geometric arc like reference screenshot */}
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
                className={`relative z-10 w-8 h-8 rounded-full grid place-items-center transition ${
                  isActive
                    ? "bg-white/20 text-white border border-white/30"
                    : "rv-glass-tile text-[var(--text-primary)] group-hover:text-[#c81e32] dark:group-hover:text-[#ff7a85]"
                }`}
              >
                <Icon name={cat.icon} size={17} />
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

      {/* Full-width Featured Verified Opportunity Video Hero Banner */}
      <div className="mb-6">
        <FeaturedVideoBanner
          image={hero.image}
          videoSrc={hero.videoSrc}
          eyebrow={`FEATURED VERIFIED OPPORTUNITY · ${activeCategory.toUpperCase()}`}
          title={hero.title}
          creator="Realty Vids Verification Desk"
          category={hero.location}
          duration={hero.duration}
          summary={hero.summary}
          badge={`${hero.badge} · ${hero.label}`}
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

      {/* Goal Banner + Investment Telemetry */}
      <div className="ios-card p-5 lg:p-6 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]">
          <div>
            <span className="ios-eyebrow">Investment Decision Desk</span>
            <h1 className="ios-section-title text-[24px] lg:text-[26px] mt-0.5">
              See the project, understand the advantage, then decide.
            </h1>
          </div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="rv-badge-verified !py-1.5 !px-3.5 !text-[11.5px]">
              <Icon name="verified" size={16} />
              Sub-Registrar &amp; Yield Audited
            </span>
            <button
              type="button"
              onClick={() => setShowCompare((v) => !v)}
              className={`h-9 px-3.5 rounded-full text-[12px] font-bold inline-flex items-center gap-1.5 transition cursor-pointer rv-pressable ${
                showCompare
                  ? "rv-accent-fill text-white border-0 shadow-[var(--accent-glow)]"
                  : "rv-glass-pill text-[var(--text-primary)] hover:border-[var(--accent-border)]"
              }`}
            >
              <Icon name="tune" size={15} />
              <span>Compare Options ({compareDeals.length})</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-4">
          {OPPORTUNITY_TELEMETRY.map((kpi) => (
            <div key={kpi.label} className="ios-stat">
              <span className="block ios-label">{kpi.label}</span>
              <strong className="block mt-1 font-extrabold text-[24px] text-[var(--accent)] tracking-[-0.03em] tabular">
                {kpi.value}
              </strong>
              <span className="text-[11.5px] text-[var(--text-secondary)]">{kpi.sub}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Side-by-Side Investment Comparison Table */}
      <AnimatePresence initial={false}>
        {showCompare && compareDeals.length > 0 && (
          <m.div
            initial={reduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: RV_EASE }}
            className="ios-card p-6 mb-7 border-[var(--accent-border)]"
          >
            <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-[var(--border-subtle)]">
              <div>
                <span className="ios-eyebrow">Side-by-Side Investment Comparison</span>
                <h2 className="ios-section-title text-[20px] mt-0.5">
                  Evaluate Returns, Risk &amp; Demand Signals
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowCompare(false)}
                className="h-8 px-3 rounded-full rv-glass-pill text-[12px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1 cursor-pointer"
              >
                <Icon name="close" size={14} />
                <span>Close</span>
              </button>
            </div>

            <div className="overflow-x-auto no-scrollbar">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)]">
                    <th className="py-2.5 pr-4 text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] w-36">
                      Criteria
                    </th>
                    {compareDeals.map((deal) => (
                      <th key={deal.id} className="py-2.5 px-3 align-top">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="ios-eyebrow">{deal.category}</span>
                            <div className="text-[14px] font-extrabold text-[var(--text-primary)] leading-snug mt-0.5">
                              {deal.title}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleCompare(deal.id)}
                            aria-label={`Remove ${deal.title}`}
                            className="w-6 h-6 rounded-full rv-glass-tile grid place-items-center text-[var(--text-tertiary)] hover:text-[var(--accent)] cursor-pointer shrink-0"
                          >
                            <Icon name="close" size={13} />
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)] text-[13px]">
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[var(--text-tertiary)]">
                      Investment Score
                    </td>
                    {compareDeals.map((deal) => (
                      <td key={deal.id} className="py-3 px-3">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] bg-[var(--emerald-soft)] text-[var(--emerald)] font-extrabold tabular">
                          {deal.investmentScore} / 100
                        </span>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[var(--text-tertiary)]">
                      Offer vs Comp
                    </td>
                    {compareDeals.map((deal) => (
                      <td key={deal.id} className="py-3 px-3">
                        <strong className="font-extrabold text-[var(--accent)] tabular">
                          {deal.offerValue}
                        </strong>{" "}
                        <span className="text-[11.5px] text-[var(--text-tertiary)] line-through tabular">
                          {deal.benchmarkValue}
                        </span>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[var(--text-tertiary)]">
                      ROI Potential
                    </td>
                    {compareDeals.map((deal) => (
                      <td key={deal.id} className="py-3 px-3 font-bold text-[var(--text-primary)]">
                        {deal.roiPotential}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[var(--text-tertiary)]">
                      Growth &amp; Demand
                    </td>
                    {compareDeals.map((deal) => (
                      <td key={deal.id} className="py-3 px-3 text-[12px]">
                        <span className="block font-bold text-[var(--emerald)]">
                          {deal.growthIndicator}
                        </span>
                        <span className="block text-[var(--text-secondary)]">
                          {deal.demandSignal}
                        </span>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[var(--text-tertiary)]">
                      Recommendation
                    </td>
                    {compareDeals.map((deal) => (
                      <td
                        key={deal.id}
                        className="py-3 px-3 text-[12px] text-[var(--text-secondary)] leading-snug"
                      >
                        {deal.recommendationInsight}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </m.div>
        )}
      </AnimatePresence>

      {/* Section Filter Bar */}
      <div className="flex items-center justify-between gap-3 mb-5 flex-wrap">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowAllDeals(true)}
            className={`h-9 px-4 rounded-full text-[12.5px] font-bold transition cursor-pointer rv-pressable ${
              showAllDeals
                ? "rv-accent-fill text-white border-0 shadow-[var(--accent-glow)]"
                : "rv-glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            All Opportunities ({VERIFIED_DEALS_LEDGER.length})
          </button>
          <button
            type="button"
            onClick={() => setShowAllDeals(false)}
            className={`h-9 px-4 rounded-full text-[12.5px] font-bold transition cursor-pointer rv-pressable ${
              !showAllDeals
                ? "rv-accent-fill text-white border-0 shadow-[var(--accent-glow)]"
                : "rv-glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            {activeCategory} Only
          </button>
        </div>

        <span className="text-[12px] font-semibold text-[var(--text-secondary)] px-3 py-1.5 rounded-full rv-glass-pill tabular">
          Showing {filteredDeals.length} video-verified investment cases
        </span>
      </div>

      {/* Opportunity Video Cards with Investment Score, Growth, ROI, Demand & Recommendation */}
      <GlassReveal className="grid grid-cols-1 lg:grid-cols-2 gap-6 rv-stagger">
        {filteredDeals.map((deal) => {
          const isSaved = saved.has(deal.id);
          const isCompared = compareIds.includes(deal.id);

          return (
            <m.article
              key={deal.id}
              onClick={onOpportunity}
              whileHover={reduceMotion ? undefined : { y: -3 }}
              transition={{ duration: 0.22, ease: RV_EASE }}
              className="group ios-card ios-card-interactive p-5 flex flex-col justify-between gap-4 cursor-pointer"
            >
              <div className="space-y-4">
                {/* Top Header Row: Advantage Badge + Investment Score + Save */}
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className={`px-2.5 py-1 rounded-[4px] border text-[11px] font-extrabold uppercase tracking-wider ${badgeClass(
                        deal.advantageTone,
                      )}`}
                    >
                      {deal.advantageBadge}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] bg-[var(--emerald-soft)] text-[var(--emerald)] text-[11px] font-extrabold tabular">
                      <Icon name="verified" size={13} />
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

                {/* Video Thumbnail + Title + Location Benefit */}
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
                    className="relative w-32 aspect-[16/11] rounded-[4px] overflow-hidden bg-black shrink-0 border border-white/15 p-0 cursor-pointer"
                  >
                    <img
                      src={deal.image}
                      alt=""
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <span className="absolute inset-0 bg-black/32 grid place-items-center">
                      <span className="w-9 h-9 rounded-full bg-[#c81e32]/90 border border-white/45 group-hover:scale-110 text-white grid place-items-center transition-all duration-200 shadow-md">
                        <Icon name="playTriangle" size={19} />
                      </span>
                    </span>
                    <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded-[2px] bg-black/75 text-[10px] font-bold text-white tabular">
                      {deal.duration}
                    </span>
                  </button>

                  <div className="min-w-0 flex-1">
                    <span className="ios-eyebrow">{deal.location}</span>
                    <h3 className="mt-0.5 font-extrabold text-[18px] text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors leading-snug">
                      {deal.title}
                    </h3>
                    <p className="mt-1 text-[12px] text-[var(--text-secondary)] flex items-start gap-1 leading-snug">
                      <Icon
                        name="pin"
                        size={14}
                        className="text-[#c81e32] dark:text-[#ff7a85] shrink-0 mt-0.5"
                      />
                      <span>{deal.locationBenefit}</span>
                    </p>
                  </div>
                </div>

                {/* Pricing Benchmark vs Offer */}
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="p-3 rounded-[4px] rv-glass-tile">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                      {deal.benchmarkLabel}
                    </span>
                    <strong className="block mt-0.5 text-[15px] font-bold text-[var(--text-secondary)] line-through decoration-[var(--text-tertiary)]/50 tabular">
                      {deal.benchmarkValue}
                    </strong>
                  </div>
                  <div className="p-3 rounded-[4px] bg-[var(--accent-soft)]/45 border border-[var(--accent-border)]">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--accent)]">
                      {deal.offerLabel}
                    </span>
                    <strong className="block mt-0.5 text-[16px] font-extrabold text-[var(--text-primary)] tabular">
                      {deal.offerValue}
                    </strong>
                  </div>
                </div>

                {/* ROI Potential, Growth Indicators & Market Demand Signals */}
                <div className="grid grid-cols-3 gap-2">
                  <div className="p-2.5 rounded-[4px] rv-glass-tile">
                    <span className="block text-[9.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                      ROI Potential
                    </span>
                    <strong className="block mt-0.5 text-[12px] font-extrabold text-[var(--text-primary)] leading-tight">
                      {deal.roiPotential}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-[4px] rv-glass-tile">
                    <span className="block text-[9.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                      Growth Signal
                    </span>
                    <strong className="block mt-0.5 text-[12px] font-extrabold text-[var(--emerald)] leading-tight">
                      {deal.growthIndicator}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-[4px] rv-glass-tile">
                    <span className="block text-[9.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                      Demand Signal
                    </span>
                    <strong className="block mt-0.5 text-[12px] font-extrabold text-[var(--text-primary)] leading-tight">
                      {deal.demandSignal}
                    </strong>
                  </div>
                </div>

                {/* Recommendation Insight */}
                <div className="p-3 rounded-[4px] rv-glass-tile border-l-[3px] border-l-[var(--accent)]">
                  <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[var(--accent)]">
                    Recommendation Insight
                  </span>
                  <p className="mt-0.5 text-[12px] text-[var(--text-secondary)] leading-relaxed">
                    {deal.recommendationInsight}
                  </p>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleCompare(deal.id);
                      if (!isCompared) setShowCompare(true);
                    }}
                    className={`h-8 px-2.5 rounded-[4px] text-[11.5px] font-bold inline-flex items-center gap-1 transition cursor-pointer ${
                      isCompared
                        ? "bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)]"
                        : "rv-glass-tile text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <Icon name={isCompared ? "check" : "plus"} size={14} />
                    <span>{isCompared ? "Comparing" : "Compare"}</span>
                  </button>
                  <span className="text-[11px] font-semibold text-[var(--text-tertiary)] truncate hidden sm:inline">
                    {deal.windowNote}
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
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
              </div>
            </m.article>
          );
        })}
      </GlassReveal>
    </section>
  );
}
