import { IMAGES } from "../../lib/assets";
import { useViewport } from "../../lib/viewport";
import { GlassReveal, Icon } from "../../components/common";
import { OPPORTUNITY_CHECKS, OPPORTUNITY_EVIDENCE, type OpportunityDetailProps } from "./data";

export function MobileOpportunityDetail({
  saved,
  toggle,
  onBack,
  onEnquire,
}: OpportunityDetailProps) {
  const { onShareFeedback } = useViewport();
  const isSaved = saved.has("deal1");

  return (
    <section className="rv-page-mobile">
      <div className="ios-card px-3 py-2.5 mb-3 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="h-8 px-2.5 rounded-[4px] rv-glass-tile text-[12px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1 cursor-pointer rv-pressable"
        >
          <Icon name="back" size={14} />
          <span>Back</span>
        </button>
        <span className="text-[11px] font-extrabold tracking-[0.08em] uppercase text-[var(--text-secondary)] truncate">
          Verified Deal
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onShareFeedback('Shared "Parkside Residences"')}
            aria-label="Share deal"
            className="w-8 h-8 rounded-[4px] rv-glass-tile grid place-items-center text-[var(--text-secondary)] cursor-pointer rv-pressable"
          >
            <Icon name="share" size={15} />
          </button>
          <button
            type="button"
            onClick={() => toggle("deal1")}
            aria-label={isSaved ? "Opportunity Saved" : "Save Opportunity"}
            className={`rv-save-pill w-8 h-8 rounded-[4px] grid place-items-center transition rv-pressable cursor-pointer ${
              isSaved ? "is-saved" : ""
            }`}
          >
            <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={15} />
          </button>
        </div>
      </div>

      <div className="p-5 rounded-[var(--radius-xl)] rv-accent-fill text-white shadow-[var(--accent-glow)]">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-md text-[11px] font-bold uppercase tracking-wider">
          <Icon name="verified" size={14} />
          Realty Vids Verified
        </span>
        <h1 className="mt-2 font-extrabold text-[28px] leading-tight">Parkside Residences</h1>
        <p className="mt-1 text-[13px] text-white/95">
          Lower Parel · Ready 3 BHK · 6 days remaining
        </p>
        <div className="mt-4 pt-3.5 border-t border-white/25 flex items-baseline justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-white/95">
            Documented Advantage
          </span>
          <strong className="font-extrabold text-[28px] tabular">₹80L (12%)</strong>
        </div>
      </div>

      <div className="mt-4 rounded-[var(--radius-md)] overflow-hidden aspect-video bg-black border border-white/20 shadow-[var(--shadow-md)]">
        <img src={IMAGES.interior} alt="Parkside interior" className="w-full h-full object-cover" />
      </div>

      <div className="space-y-2.5 mt-4 rv-stagger">
        {OPPORTUNITY_EVIDENCE.map((ev) => (
          <div key={ev.label} className="ios-card p-4 flex items-center justify-between gap-3">
            <div>
              <span className="block ios-label">{ev.label}</span>
              <small className="ios-meta">{ev.note}</small>
            </div>
            <strong className="font-extrabold text-[18px] text-[var(--text-primary)] tabular shrink-0">
              {ev.value}
            </strong>
          </div>
        ))}
      </div>

      <GlassReveal className="ios-card p-4 mt-4 space-y-2.5">
        <span className="ios-eyebrow">Evidence, Not Promotion</span>
        {OPPORTUNITY_CHECKS.map((c) => (
          <div
            key={c}
            className="flex items-center gap-2 text-[12px] font-semibold text-[var(--text-primary)]"
          >
            <Icon name="checkCircle" size={17} className="text-[var(--emerald)] shrink-0" />
            <span>{c}</span>
          </div>
        ))}
      </GlassReveal>

      <div className="sticky bottom-[calc(var(--mobile-tabbar-h)+8px)] z-30 mt-6 p-2.5 rounded-[var(--radius-md)] ios-glass-heavy border border-[var(--border-strong)] shadow-[var(--shadow-lg)] grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => toggle("deal1")}
          className={`rv-save-pill min-h-[44px] px-4 rounded-full inline-flex items-center justify-center gap-2 text-[13px] font-semibold rv-pressable ${
            isSaved ? "is-saved" : ""
          }`}
        >
          <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={18} />
          <span>{isSaved ? "Saved" : "Save"}</span>
        </button>
        <button
          type="button"
          onClick={onEnquire}
          className="btn-ios-primary !min-h-[44px] !text-[13px]"
        >
          <span>Request Details</span>
        </button>
      </div>
    </section>
  );
}
