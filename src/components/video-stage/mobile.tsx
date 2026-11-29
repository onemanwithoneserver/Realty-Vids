import { useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import { useViewport } from "../../lib/viewport";
import { HorizontalScrollRail, Icon, PlayButton, RV_EASE } from "../common";
import {
  DEFAULT_PREVIEW_VIDEO,
  RELATED_STAGE_VIDEOS,
  STAGE_CONTENT,
  type InlineVideoStageProps,
} from "./data";

export function MobileVideoStage({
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
  const [contextOpen, setContextOpen] = useState(true);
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
      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: RV_EASE }}
      className="px-5 pt-4 pb-6"
    >
      <div className="ios-card overflow-hidden border-[var(--border-strong)] shadow-[var(--shadow-lg),var(--glass-inner-glow)]">
        <div className="px-4 h-12 flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-glass)]">
          <div className="inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse shadow-[0_0_8px_var(--accent)]" />
            <span className="ios-eyebrow">Now Playing · {displayLabel}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 h-8 px-3 rounded-[4px] rv-glass-tile text-[12px] font-bold text-[var(--text-primary)] rv-pressable"
          >
            <Icon name="close" size={15} />
            <span>Close</span>
          </button>
        </div>

        <div
          className={`bg-black overflow-hidden ${
            format === "portrait" ? "aspect-[9/14]" : "aspect-video"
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

        <div className="p-4">
          <span className="ios-eyebrow">{content.eyebrow}</span>
          <h2 className="mt-1 font-bold text-[19px] leading-snug tracking-[-0.02em] text-[var(--text-primary)]">
            {content.title}
          </h2>

          <button
            type="button"
            onClick={onExpert}
            className="mt-3 w-full p-2.5 rounded-[4px] rv-glass-tile flex items-center justify-between gap-2.5 text-left transition cursor-pointer group/creator rv-pressable"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[var(--accent)]/20 via-[var(--bg-glass-heavy)] to-[var(--accent)]/5 text-[var(--accent)] font-extrabold text-[12px] grid place-items-center shrink-0 border border-[var(--accent-border)]">
                {initials}
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <strong className="block text-[13px] font-bold text-[var(--text-primary)] truncate">
                    {content.creator}
                  </strong>
                  <Icon name="verified" size={14} className="text-[var(--emerald)] shrink-0" />
                </div>
                <span className="block text-[11px] text-[var(--text-secondary)] truncate">
                  {content.creatorMeta}
                </span>
              </div>
            </div>
            <Icon name="chevron" size={16} className="text-[var(--text-tertiary)] shrink-0" />
          </button>

          <div className="flex items-center gap-2 mt-3">
            <button
              type="button"
              onClick={() => toggle(videoSaveId)}
              className={`rv-save-pill flex-1 h-10 rounded-[4px] inline-flex items-center justify-center gap-1.5 text-[12px] font-semibold transition rv-pressable ${
                saved.has(videoSaveId) ? "is-saved" : ""
              }`}
            >
              <Icon name={saved.has(videoSaveId) ? "bookmarkFilled" : "bookmark"} size={16} />
              <span>{saved.has(videoSaveId) ? "Saved" : "Save Film"}</span>
            </button>
            <button
              type="button"
              onClick={() => onShareFeedback(`Shared "${content.title}"`)}
              className="flex-1 h-10 rounded-[4px] rv-glass-tile text-[12px] font-semibold text-[var(--text-secondary)] inline-flex items-center justify-center gap-1.5 transition rv-pressable"
            >
              <Icon name="share" size={16} />
              <span>Share</span>
            </button>
          </div>

          <div className="mt-4 p-3.5 rounded-[8px] rv-glass-surface">
            <div className="w-full flex items-center justify-between text-left">
              <button
                type="button"
                onClick={() => setContextOpen((v) => !v)}
                className="flex items-center gap-2 bg-transparent border-0 p-0 text-left cursor-pointer flex-1 min-w-0"
              >
                <div>
                  <span className="px-2 py-0.5 rounded-[4px] bg-[var(--accent-soft)] text-[var(--accent)] font-bold text-[10px] tracking-wider uppercase border border-[var(--accent-border)]">
                    {displayLabel} Context
                  </span>
                  <h3 className="font-bold text-[15px] text-[var(--text-primary)] mt-1 truncate">
                    {content.record}
                  </h3>
                </div>
              </button>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => toggle(base.saveId)}
                  className={`rv-save-pill w-8 h-8 rounded-full grid place-items-center transition rv-pressable ${
                    saved.has(base.saveId) ? "is-saved" : ""
                  }`}
                >
                  <Icon name={saved.has(base.saveId) ? "bookmarkFilled" : "bookmark"} size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => setContextOpen((v) => !v)}
                  className="text-[11px] font-bold text-[var(--accent)] bg-transparent border-0 cursor-pointer"
                >
                  {contextOpen ? "Hide" : "Details"}
                </button>
              </div>
            </div>

            {contextOpen && (
              <div className="mt-3 space-y-3">
                <p className="text-[12px] text-[var(--text-secondary)] leading-relaxed">
                  {content.meta}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {base.facts.map(([label, val]) => (
                    <div key={label} className="p-2.5 rounded-[4px] rv-glass-tile">
                      <span className="block text-[10px] font-bold tracking-wider uppercase text-[var(--text-tertiary)]">
                        {label}
                      </span>
                      <strong className="block text-[12px] font-bold text-[var(--text-primary)] mt-0.5 tabular truncate">
                        {val}
                      </strong>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={detailsAction}
                    className="h-10 px-3 rounded-[4px] rv-glass-tile hover:bg-[var(--accent)] hover:border-transparent text-[var(--text-primary)] hover:text-white text-[12px] font-bold inline-flex items-center justify-center gap-1.5 transition cursor-pointer rv-pressable"
                  >
                    <span>View {displayLabel}</span>
                    <Icon name="arrow" size={14} />
                  </button>
                  {kind !== "education" && (
                    <button
                      type="button"
                      onClick={onEnquire}
                      className="btn-ios-primary h-10 px-3 text-[12px] font-bold rounded-[4px] justify-center"
                    >
                      Enquire Now
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="mt-4">
            <span className="ios-eyebrow mb-2 block">Related Videos</span>
            <HorizontalScrollRail
              edgeBleed={false}
              snap={false}
              className="!gap-2.5 !pb-2"
              ariaLabel="Related videos"
            >
              {RELATED_STAGE_VIDEOS.map((vid) => (
                <button
                  key={vid.title}
                  type="button"
                  onClick={() => onSelectRelated(vid.kind)}
                  className="w-48 shrink-0 p-2 rounded-[var(--radius-sm)] rv-glass-tile text-left rv-pressable"
                >
                  <div className="relative aspect-video rounded-[8px] overflow-hidden bg-black">
                    <img src={vid.image} alt="" className="w-full h-full object-cover" />
                    <span className="absolute inset-0 grid place-items-center scale-75">
                      <PlayButton small />
                    </span>
                  </div>
                  <strong className="block mt-2 text-[12px] font-bold text-[var(--text-primary)] line-clamp-1">
                    {vid.title}
                  </strong>
                  <span className="block text-[11px] text-[var(--text-tertiary)] tabular">
                    {vid.creator} · {vid.duration}
                  </span>
                </button>
              ))}
            </HorizontalScrollRail>
          </div>
        </div>
      </div>
    </m.section>
  );
}
