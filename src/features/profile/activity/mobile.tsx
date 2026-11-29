import { GlassReveal, Icon, PlayButton } from "../../../components/common";
import { RECENTLY_WATCHED, type ProfileActivityProps } from "./data";

export function MobileProfileActivity({
  savedCount,
  onOpenLists,
  onPlayVideo,
  onOpenProject,
}: ProfileActivityProps) {
  return (
    <GlassReveal className="ios-card p-4 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <span className="ios-eyebrow">Activity</span>
          <h2 className="ios-section-title text-[18px] mt-0.5">Recent Films</h2>
        </div>
        <button
          type="button"
          onClick={onOpenLists}
          className="rv-save-pill is-saved h-8 px-3 rounded-full inline-flex items-center gap-1.5 text-[12px] font-semibold tabular rv-pressable"
        >
          <Icon name="bookmarkFilled" size={15} />
          <span>{savedCount + 7} Saved</span>
        </button>
      </div>

      <div className="space-y-2.5">
        {RECENTLY_WATCHED.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={onPlayVideo}
            className="w-full p-2.5 rounded-[8px] rv-glass-tile flex items-center gap-3 text-left rv-pressable"
          >
            <div className="relative w-24 aspect-video rounded-[4px] overflow-hidden bg-black shrink-0">
              <img src={item.image} alt="" className="w-full h-full object-cover" />
              <span className="absolute inset-0 grid place-items-center scale-75">
                <PlayButton small />
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <strong className="block text-[13px] font-bold text-[var(--text-primary)] truncate">
                {item.title}
              </strong>
              <small className="block ios-caption truncate tabular">{item.meta}</small>
            </div>
            <span className="px-2 py-0.5 rounded-full rv-glass-pill text-[11px] font-bold text-[var(--text-secondary)] tabular shrink-0">
              {item.progress}
            </span>
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={onOpenProject}
        className="w-full btn-ios-secondary !min-h-[42px] !text-[13px]"
      >
        <span>Resume The Reserve Dossier</span>
        <Icon name="arrow" size={16} />
      </button>
    </GlassReveal>
  );
}
