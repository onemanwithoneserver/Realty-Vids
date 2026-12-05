import { IMAGES } from "../../lib/assets";
import { useViewport } from "../../lib/viewport";
import { GlassReveal, Icon } from "../../components/common";
import {
  PROPERTY_COMMUTES,
  PROPERTY_SPECS,
  PROPERTY_VERIFICATIONS,
  type PropertyDetailProps,
} from "./data";

export function MobilePropertyDetail({
  saved,
  toggle,
  onBack,
  onVideo,
  onEnquire,
}: PropertyDetailProps) {
  const { onShareFeedback } = useViewport();
  const isSaved = saved.has("altamount-property");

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
          Verified Resale
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onShareFeedback('Shared "Sea-facing residence at Altamount"')}
            aria-label="Share property"
            className="w-8 h-8 rounded-[4px] rv-glass-tile grid place-items-center text-[var(--text-secondary)] cursor-pointer rv-pressable"
          >
            <Icon name="share" size={15} />
          </button>
          <button
            type="button"
            onClick={() => toggle("altamount-property")}
            aria-label={isSaved ? "Property Saved" : "Save Property"}
            className={`rv-save-pill w-8 h-8 rounded-[4px] grid place-items-center transition rv-pressable cursor-pointer ${
              isSaved ? "is-saved" : ""
            }`}
          >
            <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={15} />
          </button>
        </div>
      </div>

      <div
        onClick={onVideo}
        className="relative aspect-[4/3.6] rounded-[var(--radius-xl)] overflow-hidden bg-black border border-white/20 shadow-[var(--shadow-lg)] cursor-pointer"
      >
        <img
          src={IMAGES.interior}
          alt="Altamount Residence"
          className="w-full h-full object-cover"
        />
        <div className="rv-hero-scrim" />
        <span className="rv-badge-glass absolute top-3.5 left-3.5">VERIFIED RESALE</span>
        <button
          type="button"
          className="btn-ios-primary absolute bottom-4 left-4 right-4 !min-h-[44px]"
        >
          <Icon name="play" size={20} />
          <span>Watch Home Walkthrough</span>
        </button>
      </div>

      <GlassReveal className="ios-card p-4 mt-4">
        <span className="ios-eyebrow">Altamount Road · Mumbai</span>
        <div className="flex items-baseline justify-between gap-2 mt-1">
          <h1 className="ios-section-title text-[21px] leading-snug">Sea-facing residence</h1>
          <strong className="font-extrabold text-[20px] text-[var(--accent)] shrink-0 tabular">
            ₹9.4 Cr
          </strong>
        </div>
        <p className="mt-1 ios-caption tabular">3 BHK · 2,180 sq ft carpet · 2 parking</p>

        <div className="grid grid-cols-2 gap-2 mt-4 rv-stagger">
          {PROPERTY_SPECS.map(([label, val]) => (
            <div key={label} className="p-2.5 rounded-[var(--radius-sm)] rv-glass-tile">
              <span className="block ios-label">{label}</span>
              <strong className="block text-[13px] font-bold text-[var(--text-primary)] mt-0.5 tabular">
                {val}
              </strong>
            </div>
          ))}
        </div>
      </GlassReveal>

      <GlassReveal className="ios-card p-4 mt-4 space-y-2.5">
        <span className="ios-eyebrow">Verification Summary</span>
        {PROPERTY_VERIFICATIONS.map((v) => (
          <div
            key={v}
            className="flex items-center gap-2 text-[12px] font-semibold text-[var(--emerald)]"
          >
            <Icon name="checkCircle" size={16} />
            <span>{v}</span>
          </div>
        ))}
      </GlassReveal>

      <GlassReveal className="ios-card p-4 mt-4">
        <span className="ios-eyebrow">Commute Times</span>
        <div className="grid grid-cols-2 gap-2 mt-2.5">
          {PROPERTY_COMMUTES.map(([place, time]) => (
            <div key={place} className="p-2.5 rounded-[var(--radius-sm)] rv-glass-tile">
              <strong className="block text-[12px] font-bold text-[var(--text-primary)] truncate">
                {place}
              </strong>
              <span className="text-[11px] font-semibold text-[var(--accent)] tabular">{time}</span>
            </div>
          ))}
        </div>
      </GlassReveal>

      <div className="sticky bottom-[calc(var(--mobile-tabbar-h)+8px)] z-30 mt-6 p-2.5 rounded-[var(--radius-md)] ios-glass-heavy border border-[var(--border-strong)] shadow-[var(--shadow-lg)] grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => toggle("altamount-property")}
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
          <span>Contact Seller</span>
        </button>
      </div>
    </section>
  );
}
