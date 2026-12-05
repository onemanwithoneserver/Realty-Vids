import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { useViewport } from "../../lib/viewport";
import { DetailHeader, Icon, PlayButton, RV_EASE, RV_SPRING } from "../../components/common";
import {
  SAMPLE_STUDIO_CLIPS,
  STUDIO_HASHTAGS,
  STUDIO_LOCATIONS,
  STUDIO_PROJECTS,
  STUDIO_TOPICS,
  UPLOAD_FORMATS,
  useUploadStudio,
  type SavedListsProps,
} from "./data";

function MobileGlassSelect({
  ariaLabel,
  icon,
  value,
  options,
  onChange,
}: {
  ariaLabel: string;
  icon: "pin" | "building";
  value: string;
  options: readonly string[];
  onChange: (next: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("mousedown", onPointerDown);
    return () => window.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full h-10 px-3 rounded-[4px] rv-glass-tile flex items-center justify-between gap-2 text-left transition ${
          open ? "border-[var(--accent)]" : "border-[var(--border-strong)]"
        }`}
      >
        <span className="inline-flex items-center gap-2 min-w-0">
          <Icon name={icon} size={14} className="text-[var(--accent)] shrink-0" />
          <span className="text-[12.5px] font-semibold text-[var(--text-primary)] truncate">
            {value}
          </span>
        </span>
        <Icon
          name="chevron"
          size={15}
          className={`text-[var(--text-tertiary)] shrink-0 transition-transform ${
            open ? "-rotate-90 text-[var(--accent)]" : "rotate-90"
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <m.div
            role="listbox"
            initial={{ opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.14, ease: RV_EASE }}
            className="absolute left-0 right-0 top-[calc(100%+5px)] z-30 p-1 rounded-[4px] ios-glass-heavy border border-[var(--border-strong)] shadow-[var(--shadow-lg)] max-h-[190px] overflow-y-auto space-y-0.5"
          >
            {options.map((opt) => {
              const active = opt === value;
              return (
                <button
                  key={opt}
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => {
                    onChange(opt);
                    setOpen(false);
                  }}
                  className={`w-full px-2.5 py-2 rounded-[4px] text-[12px] flex items-center justify-between gap-2 text-left ${
                    active
                      ? "bg-[var(--accent-soft)] text-[var(--accent)] font-bold"
                      : "text-[var(--text-primary)] font-medium"
                  }`}
                >
                  <span className="truncate">{opt}</span>
                  {active && <Icon name="check" size={13} className="shrink-0" />}
                </button>
              );
            })}
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function MobileSavedLists({ onBack, onProject, onVideo }: SavedListsProps) {
  const { onShareFeedback } = useViewport();
  const studio = useUploadStudio(onShareFeedback);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isVertical = studio.format !== "walkthrough";

  return (
    <section className="rv-page-mobile">
      <DetailHeader label="Upload Video" onBack={onBack} />

      <div className="ios-card p-4 mb-3.5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="ios-eyebrow">Creator Studio</span>
            <h1 className="ios-large-title text-[28px] mt-0.5">Upload Video</h1>
          </div>
        </div>

        <div className="grid grid-cols-2 p-1 rounded-full rv-glass-tile border border-[var(--border-subtle)] gap-1">
          {(
            [
              { id: "create", label: "Create New" },
              { id: "library", label: `Library (${studio.uploads.length})` },
            ] as const
          ).map((tab) => {
            const active = studio.studioTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => studio.setStudioTab(tab.id)}
                className={`relative isolate h-9 rounded-full text-[12px] font-semibold transition ${
                  active ? "text-white font-bold" : "text-[var(--text-secondary)]"
                }`}
              >
                {active && (
                  <m.span
                    layoutId="upload-mobile-tab"
                    transition={RV_SPRING}
                    className="absolute inset-0 z-0 rounded-full rv-accent-fill"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {studio.studioTab === "library" ? (
        <div className="space-y-3.5">
          {studio.uploads.map((item) => (
            <article key={item.id} className="group ios-card overflow-hidden">
              <div onClick={onVideo} className="relative aspect-video bg-black cursor-pointer">
                <img src={item.poster} alt={item.title} className="w-full h-full object-cover" />
                <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-black/60 text-white text-[10px] font-bold">
                  {item.status}
                </span>
                <span className="absolute inset-0 grid place-items-center">
                  <PlayButton small />
                </span>
                <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-black/60 text-white text-[10.5px] font-semibold tabular">
                  {item.duration}
                </span>
              </div>
              <div className="p-3.5">
                <span className="ios-eyebrow">{item.location}</span>
                <strong className="block mt-0.5 font-bold text-[15px] text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                  {item.title}
                </strong>
                <p className="mt-1 text-[12px] text-[var(--text-secondary)] line-clamp-2">
                  {item.caption}
                </p>
                <div className="mt-2.5 pt-2.5 border-t border-[var(--border-subtle)] flex items-center justify-between text-[11px] text-[var(--text-tertiary)]">
                  <span>{item.createdAt}</span>
                  <button
                    type="button"
                    onClick={onProject}
                    className="h-7 px-2.5 rounded-[4px] rv-glass-tile group-hover:bg-[var(--accent)] group-hover:border-transparent text-[var(--text-primary)] group-hover:text-white group-hover:shadow-[var(--accent-glow)] text-[11px] font-bold inline-flex items-center gap-1 transition-all duration-200"
                  >
                    <span>Linked Project</span>
                    <Icon name="arrow" size={12} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : studio.publishState === "done" ? (
        <div className="ios-card p-8 text-center space-y-3">
          <div className="w-14 h-14 mx-auto rounded-full bg-[var(--emerald-soft)] text-[var(--emerald)] grid place-items-center">
            <Icon name="checkCircle" size={30} />
          </div>
          <h2 className="font-bold text-[18px] text-[var(--text-primary)]">Video Shared</h2>
          <p className="text-[12.5px] text-[var(--text-secondary)]">Opening your Studio Library…</p>
        </div>
      ) : studio.publishState === "uploading" ? (
        <div className="ios-card p-10 text-center space-y-3">
          <div className="inline-flex gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent)] animate-bounce" />
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent)] animate-bounce [animation-delay:120ms]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent)] animate-bounce [animation-delay:240ms]" />
          </div>
          <p className="text-[13px] font-semibold text-[var(--text-primary)]">
            Processing HD stream & sharing…
          </p>
        </div>
      ) : (
        <div className="space-y-3.5">
          <div className="grid grid-cols-3 gap-1.5">
            {UPLOAD_FORMATS.map((fmt) => {
              const active = studio.format === fmt.id;
              return (
                <button
                  key={fmt.id}
                  type="button"
                  onClick={() => studio.setFormat(fmt.id)}
                  className={`p-2.5 rounded-[4px] border text-left transition rv-pressable ${
                    active
                      ? "rv-accent-fill border-transparent text-white"
                      : "ios-card text-[var(--text-secondary)]"
                  }`}
                >
                  <Icon name={fmt.icon} size={16} />
                  <strong className="block text-[11.5px] font-bold mt-1 truncate">
                    {fmt.label}
                  </strong>
                </button>
              );
            })}
          </div>

          <div className="ios-card p-3.5 space-y-3">
            <div
              onClick={() => fileInputRef.current?.click()}
              className="p-3 rounded-[4px] border border-dashed border-[var(--accent-border)] rv-glass-surface flex items-center justify-between gap-2.5 cursor-pointer"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-9 h-9 rounded-[4px] bg-gradient-to-br from-[#fde047]/20 via-[#f43f5e]/20 to-[#9333ea]/20 border border-[var(--accent-border)] text-[var(--accent)] grid place-items-center shrink-0">
                  <Icon name="plus" size={18} />
                </span>
                <div className="min-w-0">
                  <strong className="block text-[12.5px] font-extrabold text-[var(--text-primary)] truncate">
                    {studio.customFileName || "Tap to upload video"}
                  </strong>
                  <span className="block text-[10.5px] text-[var(--text-tertiary)] truncate">
                    MP4 · MOV · Instant preview
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  fileInputRef.current?.click();
                }}
                className="h-8 px-3 rounded-full rv-accent-fill text-white text-[11px] font-bold border-0 shrink-0"
              >
                Browse
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="video/*,image/*"
                onChange={(e) => studio.handleFilePick(e.target.files?.[0])}
                className="hidden"
              />
            </div>

            <div
              className={`relative mx-auto overflow-hidden rounded-[4px] bg-black ${
                isVertical ? "aspect-[9/14] max-w-[230px]" : "aspect-video w-full"
              }`}
            >
              {studio.isImageFile && studio.customFileUrl ? (
                <img
                  src={studio.customFileUrl}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <video
                  key={studio.activeVideoSrc}
                  src={studio.activeVideoSrc}
                  poster={studio.activePoster}
                  autoPlay
                  loop
                  muted={studio.mutedPreview}
                  playsInline
                  className="w-full h-full object-cover"
                />
              )}
              <button
                type="button"
                onClick={() => studio.setMutedPreview((m) => !m)}
                aria-label="Toggle preview sound"
                className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-black/55 border border-white/20 text-white grid place-items-center"
              >
                <Icon name={studio.mutedPreview ? "mute" : "volume"} size={14} />
              </button>
            </div>

            <div className="grid grid-cols-4 gap-1.5">
              {SAMPLE_STUDIO_CLIPS.map((clip, idx) => {
                const active = !studio.customFileUrl && studio.selectedClipIndex === idx;
                return (
                  <button
                    key={clip.id}
                    type="button"
                    onClick={() => {
                      studio.clearCustomFile();
                      studio.setSelectedClipIndex(idx);
                      studio.setCoverIndex(idx);
                    }}
                    className={`aspect-video rounded-[4px] overflow-hidden border ${
                      active
                        ? "border-[var(--accent)] ring-2 ring-[var(--accent)]/35"
                        : "border-0 opacity-75"
                    }`}
                  >
                    <img
                      src={clip.poster}
                      alt={clip.label}
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="ios-card p-4 space-y-3.5">
            <textarea
              rows={3}
              maxLength={2200}
              value={studio.caption}
              onChange={(e) => studio.setCaption(e.target.value)}
              placeholder="Write a caption…"
              className="w-full p-3 rounded-[4px] bg-[var(--bg-subtle)] border border-[var(--border-strong)] text-[13px] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] resize-none"
            />

            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {STUDIO_HASHTAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => studio.appendHashtag(tag)}
                  className="px-2.5 py-1 rounded-full rv-glass-pill text-[11px] font-semibold text-[var(--text-secondary)] shrink-0"
                >
                  {tag}
                </button>
              ))}
            </div>

            <div className="space-y-2.5">
              <MobileGlassSelect
                ariaLabel="Location"
                icon="pin"
                value={studio.location}
                options={STUDIO_LOCATIONS}
                onChange={studio.setLocation}
              />

              <MobileGlassSelect
                ariaLabel="Tagged Project"
                icon="building"
                value={studio.propertyTag}
                options={STUDIO_PROJECTS}
                onChange={studio.setPropertyTag}
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {STUDIO_TOPICS.map((t) => {
                const active = studio.topic === t;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => studio.setTopic(t)}
                    className={`h-8 px-3 rounded-full text-[11.5px] font-semibold shrink-0 ${
                      active
                        ? "rv-accent-fill text-white border-0 font-bold"
                        : "rv-glass-pill text-[var(--text-secondary)]"
                    }`}
                  >
                    {t}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[var(--border-subtle)]">
              <button
                type="button"
                onClick={studio.saveDraft}
                className="btn-ios-secondary !min-h-[40px] text-[12.5px]"
              >
                Save Draft
              </button>
              <button
                type="button"
                onClick={studio.publishVideo}
                className="btn-ios-primary !min-h-[40px] text-[12.5px]"
              >
                <span>Share Video</span>
                <Icon name="arrow" size={15} />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
