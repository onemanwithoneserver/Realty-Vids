import { useViewport } from "../../lib/viewport";
import { GlassReveal, Icon, PlayButton } from "../../components/common";
import { EXPERT_METRICS, EXPERT_VIDEOS, type ExpertProfileProps } from "./data";

export function DesktopExpertProfile({
  saved,
  toggle,
  onBack,
  onVideo,
  onConsult,
}: ExpertProfileProps) {
  const { onShareFeedback } = useViewport();
  const isSaved = saved.has("expert-rhea");

  return (
    <section className="rv-page is-narrow">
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
            Expert Advisory Profile
          </span>
        </div>

        <button
          type="button"
          onClick={() => onShareFeedback('Shared "Rhea Mehta Advisory Profile"')}
          className="h-9 px-3.5 rounded-[4px] rv-glass-tile hover:border-[var(--border-strong)] text-[12px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 transition cursor-pointer rv-pressable"
        >
          <Icon name="share" size={15} />
          <span>Share Profile</span>
        </button>
      </div>

      <div className="ios-card p-8 flex flex-wrap items-center justify-between gap-8">
        <div className="flex items-center gap-6 flex-wrap">
          <div className="w-24 h-24 rounded-[var(--radius-xl)] rv-accent-fill text-white font-extrabold text-[30px] grid place-items-center shrink-0 ring-4 ring-[var(--accent-soft)] shadow-[var(--accent-glow)]">
            RM
          </div>
          <div>
            <span className="rv-badge-verified">
              <Icon name="verified" size={16} />
              Verified Market Economist
            </span>
            <h1 className="ios-large-title text-[38px] xl:text-[40px] mt-2">Rhea Mehta</h1>
            <p className="mt-1 ios-body">
              Property Economist · Mumbai Residential & Infrastructure Corridors
            </p>
            <div className="flex items-center gap-3 mt-4 flex-wrap">
              {EXPERT_METRICS.map(([num, label]) => (
                <div
                  key={label}
                  className="px-3.5 py-2 rounded-[4px] rv-glass-tile tabular inline-flex items-baseline gap-1.5"
                >
                  <strong className="font-extrabold text-[18px] text-[var(--text-primary)]">
                    {num}
                  </strong>
                  <span className="text-[12px] text-[var(--text-secondary)]">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => toggle("expert-rhea")}
            className={`rv-save-pill min-h-[46px] px-5 rounded-full inline-flex items-center justify-center gap-2 text-[14px] font-semibold rv-pressable ${
              isSaved ? "is-saved" : ""
            }`}
          >
            <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={19} />
            <span>{isSaved ? "Expert Saved" : "Follow Expert"}</span>
          </button>
          <button type="button" onClick={onConsult} className="btn-ios-primary">
            <span>Request 1:1 Consultation</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 mt-7 items-start">
        <GlassReveal className="lg:col-span-5 ios-card p-7">
          <span className="ios-eyebrow">Advisory Approach</span>
          <h2 className="ios-section-title text-[26px] mt-1.5">
            Clarity for consequential decisions.
          </h2>
          <p className="mt-3 ios-body">
            Rhea translates sub-registrar transaction data, RERA disclosures and infrastructure
            timelines into calm, evidence-backed guidance for end-use families and long-horizon
            investors.
          </p>
        </GlassReveal>

        <GlassReveal className="lg:col-span-7 ios-card p-7" delay={0.05}>
          <span className="ios-eyebrow">Featured Video Briefings</span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4 rv-stagger">
            {EXPERT_VIDEOS.map((vid) => (
              <button
                key={vid.title}
                type="button"
                onClick={onVideo}
                className="group rounded-[var(--radius-md)] overflow-hidden rv-glass-tile hover:border-[var(--border-strong)] text-left p-0 rv-pressable"
              >
                <div className="relative aspect-video bg-black overflow-hidden">
                  <img
                    src={vid.image}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className="absolute inset-0 grid place-items-center">
                    <PlayButton small />
                  </span>
                </div>
                <div className="p-3.5">
                  <strong className="block text-[14px] font-bold text-[var(--text-primary)] line-clamp-2 group-hover:text-[var(--accent)] transition-colors">
                    {vid.title}
                  </strong>
                  <small className="block mt-1 ios-caption tabular">{vid.duration}</small>
                </div>
              </button>
            ))}
          </div>
        </GlassReveal>
      </div>
    </section>
  );
}
