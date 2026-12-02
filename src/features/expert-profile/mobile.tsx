import { useViewport } from "../../lib/viewport";
import { GlassReveal, Icon, PlayButton } from "../../components/common";
import { EXPERT_METRICS, EXPERT_VIDEOS, type ExpertProfileProps } from "./data";

export function MobileExpertProfile({
  saved,
  toggle,
  onBack,
  onVideo,
  onConsult,
}: ExpertProfileProps) {
  const { onShareFeedback } = useViewport();
  const isSaved = saved.has("expert-rhea");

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
          Expert Profile
        </span>
        <button
          type="button"
          onClick={() => onShareFeedback('Shared "Rhea Mehta"')}
          aria-label="Share profile"
          className="w-8 h-8 rounded-[4px] rv-glass-tile grid place-items-center text-[var(--text-secondary)] cursor-pointer rv-pressable"
        >
          <Icon name="share" size={15} />
        </button>
      </div>

      <div className="ios-card p-5 text-center">
        <div className="w-20 h-20 mx-auto rounded-[var(--radius-xl)] rv-accent-fill text-white font-extrabold text-[26px] grid place-items-center ring-4 ring-[var(--accent-soft)] shadow-[var(--accent-glow)]">
          RM
        </div>
        <span className="rv-badge-verified mt-3">
          <Icon name="verified" size={14} />
          Verified Economist
        </span>
        <h1 className="ios-large-title text-[28px] mt-2">Rhea Mehta</h1>
        <p className="mt-1 ios-meta">Property Economist · Mumbai Residential Markets</p>

        <div className="grid grid-cols-3 gap-2 mt-4 p-3 rounded-[var(--radius-md)] rv-glass-tile">
          {EXPERT_METRICS.map(([num, label]) => (
            <div key={label} className="tabular">
              <strong className="block font-extrabold text-[17px] text-[var(--text-primary)]">
                {num}
              </strong>
              <small className="text-[11px] font-medium text-[var(--text-secondary)]">
                {label}
              </small>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2.5 mt-4">
          <button
            type="button"
            onClick={() => toggle("expert-rhea")}
            className={`rv-save-pill min-h-[44px] px-4 rounded-full inline-flex items-center justify-center gap-2 text-[13px] font-semibold rv-pressable ${
              isSaved ? "is-saved" : ""
            }`}
          >
            <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={18} />
            <span>{isSaved ? "Following" : "Follow"}</span>
          </button>
          <button
            type="button"
            onClick={onConsult}
            className="btn-ios-primary !min-h-[44px] !text-[13px]"
          >
            <span>Consult</span>
          </button>
        </div>
      </div>

      <GlassReveal className="ios-card p-4 mt-4">
        <span className="ios-eyebrow">About</span>
        <h2 className="ios-section-title text-[18px] mt-1">Clarity for consequential decisions.</h2>
        <p className="mt-1.5 ios-meta leading-relaxed">
          Rhea translates market data, policy and micro-market signals into grounded guidance for
          homebuyers and investors.
        </p>
      </GlassReveal>

      <GlassReveal className="rv-section space-y-3 rv-stagger">
        <span className="ios-eyebrow block">Video Insights</span>
        {EXPERT_VIDEOS.map((vid) => (
          <button
            key={vid.title}
            type="button"
            onClick={onVideo}
            className="w-full ios-card p-3 flex items-center gap-3 text-left rv-pressable"
          >
            <div className="relative w-28 aspect-video rounded-[8px] overflow-hidden bg-black shrink-0">
              <img src={vid.image} alt="" className="w-full h-full object-cover" />
              <span className="absolute inset-0 grid place-items-center scale-75">
                <PlayButton small />
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <strong className="block text-[14px] font-bold text-[var(--text-primary)] line-clamp-2">
                {vid.title}
              </strong>
              <small className="ios-caption tabular">{vid.duration}</small>
            </div>
          </button>
        ))}
      </GlassReveal>
    </section>
  );
}
