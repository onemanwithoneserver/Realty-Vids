import { IMAGES } from "../../lib/assets";
import { useViewport } from "../../lib/viewport";
import { GlassReveal, Icon } from "../../components/common";
import { OPPORTUNITY_CHECKS, OPPORTUNITY_EVIDENCE, type OpportunityDetailProps } from "./data";

export function DesktopOpportunityDetail({
  saved,
  toggle,
  onBack,
  onEnquire,
}: OpportunityDetailProps) {
  const { onShareFeedback } = useViewport();
  const isSaved = saved.has("deal1");

  return (
    <section className="rv-page">
      <div className="ios-card px-4 py-3 mb-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="h-9 px-3.5 rounded-[4px] rv-glass-tile hover:border-[var(--border-strong)] text-[12px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 transition cursor-pointer rv-pressable"
          >
            <Icon name="back" size={14} />
            <span>Back</span>
          </button>
          <span className="text-[var(--text-tertiary)]">/</span>
          <span className="text-[12px] font-bold tracking-[0.08em] uppercase text-[var(--text-secondary)]">
            Verified Opportunity · Lower Parel
          </span>
          <span className="px-2.5 py-0.5 rounded-[4px] bg-[var(--emerald-soft)] border border-[var(--emerald)]/30 text-[var(--emerald)] text-[11px] font-bold inline-flex items-center gap-1">
            <Icon name="verified" size={13} />
            <span>Realty Vids Verified</span>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onShareFeedback('Shared "Parkside Residences Opportunity"')}
            className="h-9 px-3.5 rounded-[4px] rv-glass-tile hover:border-[var(--border-strong)] text-[12px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 transition cursor-pointer rv-pressable"
          >
            <Icon name="share" size={15} />
            <span>Share</span>
          </button>
          <button
            type="button"
            onClick={() => toggle("deal1")}
            aria-label={isSaved ? "Opportunity Saved" : "Save Opportunity"}
            title={isSaved ? "Opportunity Saved" : "Save Opportunity"}
            className={`rv-save-pill w-9 h-9 rounded-[4px] grid place-items-center transition rv-pressable cursor-pointer ${
              isSaved ? "is-saved" : ""
            }`}
          >
            <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={17} />
          </button>
        </div>
      </div>

      <div className="ios-card p-8 flex flex-wrap items-center justify-between gap-8 border-[var(--accent-border)]">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="rv-badge-verified">
              <Icon name="verified" size={16} />
              Realty Vids Verified
            </span>
            <span className="ios-eyebrow">Limited Inventory · Lower Parel</span>
          </div>
          <h1 className="ios-large-title text-[40px] xl:text-[44px] mt-3">Parkside Residences</h1>
          <p className="mt-2.5 text-[16px] text-[var(--text-secondary)] leading-relaxed">
            A ready-to-move 3 BHK residence priced 12% below recent sub-registrar transactions in
            the same Lower Parel micro-market.
          </p>
          <div className="inline-flex items-center gap-3 mt-5 px-4 py-2 rounded-full bg-[var(--amber-soft)] backdrop-blur-md border border-[var(--amber)]/30 text-[var(--amber)] text-[13px] font-bold tabular">
            <Icon name="clock" size={18} />
            <span>Valid for 6 more days</span>
            <span>•</span>
            <span>2 residences remaining</span>
          </div>
        </div>

        <div className="p-7 rounded-[var(--radius-xl)] rv-accent-fill text-white text-center min-w-[230px]">
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/95">
            Your Advantage
          </span>
          <strong className="block font-extrabold text-[46px] leading-none mt-1.5 tabular">
            ₹80L
          </strong>
          <small className="block mt-2 text-[13px] text-white/95 font-medium">
            12% below area benchmark
          </small>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-7 mt-7 items-start">
        <div className="xl:col-span-8 space-y-6">
          <div className="rounded-[var(--radius-xl)] overflow-hidden aspect-[16/9] bg-black border border-white/20 shadow-[var(--shadow-lg)]">
            <img
              src={IMAGES.interior}
              alt="Parkside apartment interior"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 rv-stagger">
            {OPPORTUNITY_EVIDENCE.map((ev) => (
              <article
                key={ev.label}
                className={`ios-card p-6 ${
                  ev.highlight ? "!border-[var(--accent-border)] !bg-[var(--accent-soft)]" : ""
                }`}
              >
                <span className="block ios-label">{ev.label}</span>
                <strong className="block mt-2 font-extrabold text-[26px] tracking-[-0.025em] text-[var(--text-primary)] tabular">
                  {ev.value}
                </strong>
                <small className="block mt-1 ios-meta">{ev.note}</small>
              </article>
            ))}
          </div>

          <GlassReveal className="ios-card p-7">
            <span className="ios-eyebrow">How We Verified It</span>
            <h2 className="ios-section-title text-[26px] mt-1.5">Evidence, not promotion.</h2>
            <p className="mt-2.5 ios-body">
              Our independent desk compares the offered consideration against registered sale deeds,
              current developer price sheets and floor-rise adjustments. Paid placement never
              influences verification.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6 rv-stagger">
              {OPPORTUNITY_CHECKS.map((item) => (
                <div
                  key={item}
                  className="p-3.5 rounded-[var(--radius-md)] rv-glass-tile flex items-center gap-3 text-[14px] font-semibold text-[var(--text-primary)]"
                >
                  <Icon name="checkCircle" size={20} className="text-[var(--emerald)] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </GlassReveal>
        </div>

        <aside className="xl:col-span-4 sticky top-[calc(var(--preview-bar-h)+var(--topbar-h)+24px)] ios-card p-7 space-y-5">
          <div>
            <span className="ios-eyebrow">Reserve Your Interest</span>
            <h3 className="ios-section-title text-[24px] mt-1">Inspect the comparison dossier</h3>
            <p className="mt-2 ios-meta leading-relaxed">
              Speak directly with our verification advisor for exact unit numbers, registered comp
              sheets and private viewing slots.
            </p>
          </div>

          <div className="space-y-2.5">
            <button type="button" onClick={onEnquire} className="btn-ios-primary w-full">
              Request Full Dossier
            </button>
            <button
              type="button"
              onClick={() => toggle("deal1")}
              className={`rv-save-pill w-full min-h-[46px] px-4 rounded-full inline-flex items-center justify-center gap-2 text-[14px] font-semibold rv-pressable ${
                isSaved ? "is-saved" : ""
              }`}
            >
              <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={19} />
              <span>{isSaved ? "Opportunity Saved" : "Save Opportunity"}</span>
            </button>
          </div>

          <p className="ios-caption text-center leading-relaxed">
            Zero spam guarantee. Your enquiry stays strictly linked to this opportunity.
          </p>
        </aside>
      </div>
    </section>
  );
}
