import { useMemo, useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import { GlassReveal, Icon, RV_EASE, RV_SPRING } from "../../components/common";
import {
  OPPORTUNITY_BANNER_VIDEO,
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
}: OpportunitiesProps) {
  const reduceMotion = useReducedMotion();
  const [category, setCategory] = useState("All");
  const spotlightHero = OPPORTUNITY_COPY[category] ?? OPPORTUNITY_COPY["Hot Deals"];

  const filteredDeals = useMemo(() => {
    if (category === "All") return VERIFIED_DEALS_LEDGER;
    const matches = VERIFIED_DEALS_LEDGER.filter((d) => d.category === category);
    return matches.length > 0 ? matches : VERIFIED_DEALS_LEDGER;
  }, [category]);

  const filterTabs = ["All", ...OPPORTUNITY_CATEGORIES.map((c) => c.label)];

  return (
    <section className="rv-page">
      <div className="ios-card p-6 lg:p-7 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[var(--border-subtle)]">
          <div>
            <span className="ios-eyebrow">Institutional Deal Verification Desk</span>
            <h1 className="ios-large-title text-[38px] xl:text-[44px] mt-1">Opportunities</h1>
          </div>
          <span className="rv-badge-verified !py-2 !px-4 !text-[12px]">
            <Icon name="verified" size={17} />
            Zero Paid Placements · Sub-Registrar Benchmarked
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 pt-5">
          {OPPORTUNITY_TELEMETRY.map((kpi) => (
            <div key={kpi.label} className="ios-stat">
              <span className="block ios-label">{kpi.label}</span>
              <strong className="block mt-1 font-extrabold text-[26px] text-[var(--accent)] tracking-[-0.03em] tabular">
                {kpi.value}
              </strong>
              <span className="text-[12px] text-[var(--text-secondary)]">{kpi.sub}</span>
            </div>
          ))}
        </div>
      </div>

      <GlassReveal className="group ios-card overflow-hidden grid grid-cols-1 lg:grid-cols-12 mb-7 border-[var(--accent-border)]">
        <div
          onClick={() =>
            onVideo("opportunity", "landscape", {
              title: spotlightHero.title,
              creator: "Realty Vids Verification Desk",
              creatorMeta: "Registered Comp Comparison · Lower Parel",
              poster: spotlightHero.image,
              eyebrow: "DEAL VERIFICATION · 04:36",
              videoSrc: OPPORTUNITY_BANNER_VIDEO,
            })
          }
          className="lg:col-span-6 relative min-h-[300px] bg-black group cursor-pointer overflow-hidden"
        >
          <img
            src={spotlightHero.image}
            alt={spotlightHero.title}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
          />
          <div className="rv-hero-scrim" />
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-10">
            <span className="rv-badge-glass">
              {spotlightHero.badge} · {spotlightHero.label}
            </span>
            <span className="rv-badge-glass tabular">04:36</span>
          </div>
          <button
            type="button"
            className="btn-ios-primary absolute bottom-5 left-5 !min-h-[42px] h-10 px-4 text-[13px] transition-all duration-200 group-hover:scale-[1.03] group-hover:shadow-[var(--accent-glow)]"
          >
            <Icon name="play" size={19} />
            <span>Watch Comp Evidence</span>
          </button>
        </div>

        <div className="lg:col-span-6 p-6 lg:p-7 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="ios-eyebrow">Featured Price-Gap Case</span>
              <span className="px-2.5 py-1 rounded-[4px] bg-[var(--amber-soft)] text-[var(--amber)] text-[11px] font-bold tabular">
                6 Days Left · 2 Units
              </span>
            </div>
            <h2 className="ios-section-title text-[24px] xl:text-[26px] mt-1.5">
              {spotlightHero.title}
            </h2>

            <div className="mt-5 space-y-3">
              <div className="p-3.5 rounded-[4px] rv-glass-tile">
                <div className="flex items-center justify-between text-[12px] font-semibold mb-1.5">
                  <span className="text-[var(--text-secondary)]">Area Registered Comp Avg</span>
                  <strong className="text-[var(--text-primary)] tabular">₹6.75 Cr</strong>
                </div>
                <div className="h-2 rounded-full bg-[var(--bg-chip)] overflow-hidden">
                  <div className="h-full w-full bg-[var(--text-tertiary)]/55 rounded-full" />
                </div>
              </div>

              <div className="p-3.5 rounded-[4px] bg-[var(--accent-soft)]/50 border border-[var(--accent-border)]">
                <div className="flex items-center justify-between text-[12px] font-bold mb-1.5">
                  <span className="text-[var(--accent)]">Verified Direct Offer</span>
                  <strong className="text-[var(--accent)] tabular">
                    ₹5.95 Cr (Save ₹80L / -12%)
                  </strong>
                </div>
                <div className="h-2 rounded-full bg-[var(--bg-chip)] overflow-hidden">
                  <div className="h-full w-[88%] rv-accent-fill rounded-full" />
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--border-subtle)]">
            <button
              type="button"
              onClick={onEnquire}
              className="btn-ios-primary !min-h-[40px] h-10 px-5 text-[13px] rounded-[4px]"
            >
              <span>Request Dossier</span>
            </button>
            <button
              type="button"
              onClick={onOpportunity}
              className="h-10 px-4 rounded-[4px] rv-glass-tile group-hover:bg-[var(--accent)] group-hover:border-transparent text-[var(--text-primary)] group-hover:text-white group-hover:shadow-[var(--accent-glow)] text-[13px] font-bold inline-flex items-center gap-2 transition-all duration-200 cursor-pointer"
            >
              <span>Inspect Evidence</span>
              <Icon name="arrow" size={16} />
            </button>
          </div>
        </div>
      </GlassReveal>

      <div className="flex items-center justify-between gap-3 mb-5 flex-wrap">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 max-w-full">
          {filterTabs.map((tab) => {
            const active = category === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setCategory(tab)}
                className={`relative isolate h-10 px-4 rounded-full text-[13px] font-semibold transition shrink-0 rv-pressable ${
                  active
                    ? "text-white font-bold border-0"
                    : "rv-glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {active && (
                  <m.span
                    layoutId="opportunities-desktop-filter"
                    transition={RV_SPRING}
                    className="absolute inset-0 z-0 pointer-events-none rounded-full rv-accent-fill"
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            );
          })}
        </div>

        <span className="text-[12px] font-semibold text-[var(--text-secondary)] px-3 py-1.5 rounded-full rv-glass-pill tabular">
          {filteredDeals.length} verified cases
        </span>
      </div>

      <GlassReveal className="grid grid-cols-1 md:grid-cols-2 gap-6 rv-stagger">
        {filteredDeals.map((deal) => {
          const isSaved = saved.has(deal.id);
          return (
            <m.article
              key={deal.id}
              onClick={onOpportunity}
              whileHover={reduceMotion ? undefined : { y: -3 }}
              transition={{ duration: 0.22, ease: RV_EASE }}
              className="group ios-card ios-card-interactive p-5 flex flex-col justify-between gap-4 cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`px-3 py-1 rounded-[4px] border text-[11px] font-extrabold uppercase tracking-wider ${badgeClass(
                      deal.advantageTone,
                    )}`}
                  >
                    {deal.advantageBadge}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggle(deal.id);
                    }}
                    aria-label={isSaved ? "Unsave deal" : "Save deal"}
                    className={`rv-save-pill h-8 px-3 rounded-full inline-flex items-center gap-1.5 text-[12px] font-semibold rv-pressable ${
                      isSaved ? "is-saved" : ""
                    }`}
                  >
                    <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={15} />
                    <span>{isSaved ? "Saved" : "Save"}</span>
                  </button>
                </div>

                <div className="flex items-start gap-4 mt-4">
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
                    className="relative w-28 aspect-[4/3] rounded-[4px] overflow-hidden bg-black shrink-0 border border-white/15 p-0 cursor-pointer"
                  >
                    <img
                      src={deal.image}
                      alt=""
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <span className="absolute inset-0 bg-black/30 grid place-items-center">
                      <span className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/45 group-hover:bg-[var(--accent-fill)] group-hover:border-white/80 group-hover:scale-110 group-hover:shadow-[var(--accent-glow)] text-white grid place-items-center transition-all duration-200">
                        <Icon name="playTriangle" size={20} />
                      </span>
                    </span>
                    <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded-[4px] bg-black/70 text-[10px] font-bold text-white tabular">
                      {deal.duration}
                    </span>
                  </button>

                  <div className="min-w-0 flex-1">
                    <span className="ios-eyebrow">{deal.location}</span>
                    <h3 className="mt-1 font-extrabold text-[18px] text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors leading-snug">
                      {deal.title}
                    </h3>
                    <p className="mt-1.5 text-[12px] text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                      {deal.evidenceNote}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 mt-4">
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
              </div>

              <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-[var(--text-tertiary)] truncate">
                  {deal.windowNote}
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onEnquire();
                    }}
                    className="h-9 px-3 rounded-[4px] rv-glass-tile text-[12px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition"
                  >
                    Enquire
                  </button>
                  <span className="h-9 px-3.5 rounded-[4px] rv-glass-tile group-hover:bg-[var(--accent)] group-hover:border-transparent text-[var(--text-primary)] group-hover:text-white inline-flex items-center gap-1.5 text-[12px] font-bold transition-all duration-200">
                    <span>View Deal</span>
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
