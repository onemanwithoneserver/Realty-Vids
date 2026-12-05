import { useMemo, useState } from "react";
import { m } from "framer-motion";
import { Icon, RV_SPRING } from "../../components/common";
import {
  OPPORTUNITY_CATEGORIES,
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

export function MobileOpportunities({
  saved,
  toggle,
  onVideo,
  onOpportunity,
  onEnquire,
}: OpportunitiesProps) {
  const [category, setCategory] = useState("All");
  const filterTabs = ["All", ...OPPORTUNITY_CATEGORIES.map((c) => c.label)];

  const filtered = useMemo(() => {
    if (category === "All") return VERIFIED_DEALS_LEDGER;
    const matches = VERIFIED_DEALS_LEDGER.filter((d) => d.category === category);
    return matches.length > 0 ? matches : VERIFIED_DEALS_LEDGER;
  }, [category]);

  return (
    <section className="rv-page-mobile">
      <div className="ios-card p-4 mb-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="ios-eyebrow">Deal Desk</span>
          <span className="rv-badge-verified">
            <Icon name="verified" size={13} />
            Benchmarked
          </span>
        </div>
        <h1 className="ios-large-title text-[30px] mt-1">Opportunities</h1>

        <div className="grid grid-cols-2 gap-2 mt-3.5">
          {OPPORTUNITY_TELEMETRY.map((kpi) => (
            <div key={kpi.label} className="p-2.5 rounded-[4px] rv-glass-tile">
              <span className="block ios-label">{kpi.label}</span>
              <strong className="block font-extrabold text-[18px] text-[var(--accent)] mt-0.5 tabular">
                {kpi.value}
              </strong>
            </div>
          ))}
        </div>
      </div>

      <div className="-mx-5 px-5 py-1 mb-3.5 flex items-center gap-2 overflow-x-auto no-scrollbar">
        {filterTabs.map((tab) => {
          const active = category === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setCategory(tab)}
              className={`relative isolate min-h-[34px] px-3.5 rounded-full text-[12px] font-semibold shrink-0 transition rv-pressable ${
                active
                  ? "text-white font-bold border-0"
                  : "rv-glass-pill text-[var(--text-secondary)]"
              }`}
            >
              {active && (
                <m.span
                  layoutId="opportunities-mobile-filter"
                  transition={RV_SPRING}
                  className="absolute inset-0 z-0 pointer-events-none rounded-full rv-accent-fill"
                />
              )}
              <span className="relative z-10">{tab}</span>
            </button>
          );
        })}
      </div>

      <div className="space-y-4">
        {filtered.map((deal) => {
          const isSaved = saved.has(deal.id);
          return (
            <article
              key={deal.id}
              onClick={onOpportunity}
              className="group ios-card p-4 space-y-3 cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`px-2.5 py-0.5 rounded-[4px] border text-[10px] font-extrabold uppercase tracking-wider ${badgeClass(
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
                  className={`rv-save-pill w-8 h-8 rounded-full grid place-items-center ${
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
                  <img
                    src={deal.image}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className="absolute inset-0 bg-black/30 grid place-items-center">
                    <span className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md border border-white/40 group-hover:bg-[var(--accent-fill)] group-hover:border-white/75 group-hover:scale-110 group-hover:shadow-[var(--accent-glow)] text-white grid place-items-center transition-all duration-200">
                      <Icon name="playTriangle" size={16} />
                    </span>
                  </span>
                </button>
                <div className="min-w-0 flex-1">
                  <span className="ios-eyebrow">{deal.location}</span>
                  <h2 className="mt-0.5 font-bold text-[15px] text-[var(--text-primary)] leading-snug">
                    {deal.title}
                  </h2>
                  <p className="mt-1 text-[11px] text-[var(--text-secondary)] line-clamp-2">
                    {deal.evidenceNote}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="p-2.5 rounded-[4px] rv-glass-tile">
                  <span className="block text-[9px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                    {deal.benchmarkLabel}
                  </span>
                  <strong className="block text-[13px] font-bold text-[var(--text-secondary)] line-through tabular">
                    {deal.benchmarkValue}
                  </strong>
                </div>
                <div className="p-2.5 rounded-[4px] bg-[var(--accent-soft)]/45 border border-[var(--accent-border)]">
                  <span className="block text-[9px] font-bold uppercase tracking-wider text-[var(--accent)]">
                    {deal.offerLabel}
                  </span>
                  <strong className="block text-[14px] font-extrabold text-[var(--text-primary)] tabular">
                    {deal.offerValue}
                  </strong>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--border-subtle)]">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onEnquire();
                  }}
                  className="h-8 px-3 rounded-[4px] rv-glass-tile text-[11px] font-bold text-[var(--text-secondary)]"
                >
                  Request Dossier
                </button>
                <span className="h-8 px-3 rounded-[4px] rv-glass-tile group-hover:bg-[var(--accent)] group-hover:border-transparent text-[var(--text-primary)] group-hover:text-white group-hover:shadow-[var(--accent-glow)] inline-flex items-center gap-1 text-[12px] font-bold transition-all duration-200">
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
