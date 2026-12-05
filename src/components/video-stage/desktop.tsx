import { m, useReducedMotion } from "framer-motion";
import { useViewport } from "../../lib/viewport";
import { Icon, PlayButton, RV_EASE } from "../common";
import {
  DEFAULT_PREVIEW_VIDEO,
  RELATED_STAGE_VIDEOS,
  STAGE_CONTENT,
  type InlineVideoStageProps,
} from "./data";

export function DesktopVideoStage({
  kind,
  format,
  selected,
  saved,
  toggle,
  onClose,
  onProject,
  onProperty,
  onExpert,
  onEnquire,
  onSelectRelated,
}: InlineVideoStageProps) {
  const { onShareFeedback } = useViewport();
  const reduceMotion = useReducedMotion();
  const base = STAGE_CONTENT[kind];
  const content = selected ? { ...base, ...selected } : base;
  const videoSaveId = `inline-video-${kind}-${format}`;
  const detailsAction =
    kind === "property" ? onProperty : kind === "education" ? onExpert : onProject;
  const displayLabel =
    content.recordLabel.charAt(0).toUpperCase() + content.recordLabel.slice(1).toLowerCase();
  const initials = content.creator
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <m.section
      initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.992 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35, ease: RV_EASE }}
      className="max-w-[1320px] mx-auto px-8 pt-6 pb-4"
    >
      <div className="ios-card p-6 lg:p-7 border-[var(--border-strong)] shadow-[var(--shadow-lg),var(--glass-inner-glow)]">
        <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[var(--border-subtle)]">
          <div className="inline-flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent)] animate-pulse shadow-[0_0_8px_var(--accent)]" />
            <span className="ios-eyebrow">Now Playing · {displayLabel}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="h-9 px-4 rounded-[4px] rv-glass-tile hover:bg-[var(--bg-chip)] text-[12px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-2 transition cursor-pointer rv-pressable"
          >
            <Icon name="close" size={16} />
            <span>Close Player</span>
          </button>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-7 items-start">
          <div className="xl:col-span-8">
            <div
              className={`rounded-[4px] overflow-hidden bg-black border border-white/20 shadow-[var(--shadow-lg)] ${
                format === "portrait" ? "max-w-[380px] mx-auto aspect-[9/16]" : "aspect-video"
              }`}
            >
              <video
                key={selected?.videoSrc ?? kind}
                autoPlay
                muted={!selected?.videoSrc}
                loop
                playsInline
                controls
                poster={content.poster}
                className="w-full h-full object-cover"
              >
                <source src={selected?.videoSrc ?? DEFAULT_PREVIEW_VIDEO} type="video/webm" />
              </video>
            </div>

            <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
              <div className="flex-1 min-w-[280px]">
                <span className="ios-eyebrow">{content.eyebrow}</span>
                <h2 className="text-[22px] font-extrabold tracking-[-0.03em] text-[var(--text-primary)] mt-1 leading-tight">
                  {content.title}
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggle(videoSaveId)}
                  className={`rv-save-pill inline-flex items-center gap-2 h-10 px-4 rounded-[4px] text-[13px] font-semibold transition rv-pressable ${
                    saved.has(videoSaveId) ? "is-saved" : ""
                  }`}
                >
                  <Icon name={saved.has(videoSaveId) ? "bookmarkFilled" : "bookmark"} size={17} />
                  <span>{saved.has(videoSaveId) ? "Saved" : "Save Film"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onShareFeedback(`Shared "${content.title}"`)}
                  className="h-10 px-4 rounded-[4px] rv-glass-tile hover:border-[var(--border-strong)] text-[13px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-2 transition cursor-pointer rv-pressable"
                >
                  <Icon name="share" size={17} />
                  <span>Share</span>
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={onExpert}
              className="mt-4 w-full p-3.5 rounded-[4px] rv-glass-tile hover:border-[var(--border-strong)] flex items-center justify-between gap-3 text-left transition cursor-pointer group/creator rv-pressable"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--accent)]/20 via-[var(--bg-glass-heavy)] to-[var(--accent)]/5 text-[var(--accent)] font-extrabold text-[13px] grid place-items-center shrink-0 border border-[var(--accent-border)] shadow-2xs">
                  {initials}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <strong className="block text-[13px] font-bold text-[var(--text-primary)] truncate group-hover/creator:text-[var(--accent)] transition-colors">
                      {content.creator}
                    </strong>
                    <Icon name="verified" size={15} className="text-[var(--emerald)] shrink-0" />
                  </div>
                  <span className="block text-[11px] text-[var(--text-secondary)] truncate">
                    {content.creatorMeta}
                  </span>
                </div>
              </div>
              <span className="text-[12px] font-bold text-[var(--text-secondary)] group-hover/creator:text-[var(--accent)] inline-flex items-center gap-1.5 shrink-0 transition-colors">
                <span>Creator Profile</span>
                <Icon name="arrow" size={16} />
              </span>
            </button>
          </div>

          <aside className="xl:col-span-4 p-5 lg:p-6 rounded-[4px] rv-glass-surface flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-0.5 rounded-[4px] bg-[var(--accent-soft)] text-[var(--accent)] font-bold text-[10px] tracking-[0.1em] uppercase border border-[var(--accent-border)]">
                  {displayLabel} Context
                </span>
                <button
                  type="button"
                  onClick={() => toggle(base.saveId)}
                  aria-label={
                    saved.has(base.saveId) ? `Remove saved ${displayLabel}` : `Save ${displayLabel}`
                  }
                  title={saved.has(base.saveId) ? `${displayLabel} Saved` : `Save ${displayLabel}`}
                  className={`rv-save-pill h-8 px-3 rounded-full inline-flex items-center gap-1.5 text-[11px] font-bold transition rv-pressable ${
                    saved.has(base.saveId) ? "is-saved" : ""
                  }`}
                >
                  <Icon name={saved.has(base.saveId) ? "bookmarkFilled" : "bookmark"} size={14} />
                  <span>{saved.has(base.saveId) ? "Saved" : "Save"}</span>
                </button>
              </div>

              <h3 className="text-[20px] font-extrabold text-[var(--text-primary)] tracking-[-0.03em] mt-3 leading-tight">
                {content.record}
              </h3>
              <p className="mt-1.5 text-[12px] text-[var(--text-secondary)] leading-relaxed">
                {content.meta}
              </p>

              <div className="grid grid-cols-2 gap-2 mt-4">
                {base.facts.map(([label, value]) => (
                  <div key={label} className="p-3 rounded-[4px] rv-glass-tile">
                    <span className="block text-[10px] font-bold tracking-[0.08em] uppercase text-[var(--text-tertiary)]">
                      {label}
                    </span>
                    <strong className="block mt-1 text-[13px] font-extrabold text-[var(--text-primary)] truncate tabular">
                      {value}
                    </strong>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2 pt-3 border-t border-[var(--border-subtle)]">
              {kind !== "education" && (
                <button
                  type="button"
                  onClick={onEnquire}
                  className="btn-ios-primary w-full h-11 text-[13px] font-bold rounded-[4px] justify-center"
                >
                  <span>Enquire Now</span>
                </button>
              )}
              <button
                type="button"
                onClick={detailsAction}
                className="w-full h-11 px-4 rounded-[4px] rv-glass-tile hover:bg-[var(--accent)] hover:border-transparent text-[var(--text-primary)] hover:text-white text-[13px] font-bold inline-flex items-center justify-center gap-2 transition-all duration-200 shadow-2xs hover:shadow-[var(--accent-glow)] cursor-pointer rv-pressable"
              >
                <span>View {displayLabel} Details</span>
                <Icon name="arrow" size={16} />
              </button>
            </div>
          </aside>
        </div>

        <div className="mt-7 pt-6 border-t border-[var(--border-subtle)]">
          <span className="ios-eyebrow mb-3 block">Up Next · Related Films</span>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {RELATED_STAGE_VIDEOS.map((vid) => (
              <button
                key={vid.title}
                type="button"
                onClick={() => onSelectRelated(vid.kind)}
                className="group p-2.5 rounded-[4px] rv-glass-tile hover:border-[var(--border-strong)] flex items-center gap-3.5 text-left transition rv-pressable"
              >
                <div className="relative w-28 aspect-video rounded-[4px] overflow-hidden shrink-0 bg-black">
                  <img
                    src={vid.image}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                  <span className="absolute inset-0 grid place-items-center scale-75">
                    <PlayButton small />
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <strong className="block text-[13px] font-bold text-[var(--text-primary)] line-clamp-2 group-hover:text-[var(--accent)] transition-colors">
                    {vid.title}
                  </strong>
                  <span className="block mt-1 text-[11px] text-[var(--text-tertiary)] tabular">
                    {vid.creator} · {vid.duration}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </m.section>
  );
}
