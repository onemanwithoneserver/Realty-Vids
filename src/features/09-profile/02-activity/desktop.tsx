import { GlassReveal, Icon, PlayButton } from "../../../components/common";
import { RECENTLY_WATCHED, type ProfileActivityProps } from "./data";

export function DesktopProfileActivity({
  savedCount,
  onOpenLists,
  onPlayVideo,
  onOpenProject,
}: ProfileActivityProps) {
  return (
    <GlassReveal className="ios-card p-6 space-y-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="ios-eyebrow">Research & Watch History</span>
          <h2 className="ios-section-title text-[22px] mt-1">Recent Activity</h2>
        </div>
        <button
          type="button"
          onClick={onOpenLists}
          className="rv-save-pill is-saved h-9 px-4 rounded-full inline-flex items-center gap-2 text-[13px] font-semibold rv-pressable tabular"
        >
          <Icon name="bookmarkFilled" size={17} />
          <span>{savedCount + 7} Saved Items</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 rv-stagger">
        {RECENTLY_WATCHED.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={onPlayVideo}
            className="group rounded-[4px] overflow-hidden rv-glass-tile hover:border-[var(--border-strong)] text-left transition hover:-translate-y-0.5 rv-pressable"
          >
            <div className="relative aspect-video bg-black overflow-hidden">
              <img
                src={item.image}
                alt=""
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <span className="absolute inset-0 grid place-items-center">
                <PlayButton small />
              </span>
              <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-black/55 backdrop-blur-xl border border-white/20 text-white text-[11px] font-semibold tabular">
                {item.progress}
              </span>
            </div>
            <div className="p-3.5">
              <strong className="block text-[14px] font-bold text-[var(--text-primary)] line-clamp-1 group-hover:text-[var(--accent)] transition-colors">
                {item.title}
              </strong>
              <small className="block mt-1 ios-caption truncate tabular">{item.meta}</small>
            </div>
          </button>
        ))}
      </div>

      <div className="p-4 rounded-[4px] rv-glass-tile flex items-center justify-between gap-4">
        <div>
          <strong className="block text-[14px] font-bold text-[var(--text-primary)]">
            Active Dossier: The Reserve · Alibaug
          </strong>
          <span className="ios-meta">Last inspected 2 hours ago · Private viewing available</span>
        </div>
        <button
          type="button"
          onClick={onOpenProject}
          className="btn-ios-secondary !min-h-[38px] !px-4 !text-[13px] shrink-0"
        >
          <span>Resume</span>
          <Icon name="arrow" size={16} />
        </button>
      </div>
    </GlassReveal>
  );
}
