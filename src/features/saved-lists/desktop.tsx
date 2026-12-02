import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { useViewport } from "../../lib/viewport";
import {
  DetailHeader,
  GlassReveal,
  Icon,
  PlayButton,
  RV_EASE,
  RV_SPRING,
} from "../../components/common";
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

function StudioGlassSelect({
  label,
  icon,
  value,
  options,
  onChange,
}: {
  label: string;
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
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={wrapRef} className="relative">
      <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-1.5">
        {label}
      </span>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full h-11 px-3.5 rounded-[8px] rv-glass-tile flex items-center justify-between gap-2.5 text-left transition cursor-pointer ${
          open
            ? "border-[var(--accent)] shadow-[0_0_0_3px_var(--accent-soft)]"
            : "border-[var(--border-strong)] hover:border-[var(--accent-border)]"
        }`}
      >
        <span className="inline-flex items-center gap-2 min-w-0">
          <Icon name={icon} size={15} className="text-[var(--accent)] shrink-0" />
          <span className="text-[13px] font-semibold text-[var(--text-primary)] truncate">
            {value}
          </span>
        </span>
        <Icon
          name="chevron"
          size={16}
          className={`text-[var(--text-tertiary)] shrink-0 transition-transform duration-200 ${
            open ? "-rotate-90 text-[var(--accent)]" : "rotate-90"
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <m.div
            role="listbox"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.16, ease: RV_EASE }}
            className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 p-1.5 rounded-[8px] ios-glass-heavy border border-[var(--border-strong)] shadow-[var(--shadow-lg)] max-h-[220px] overflow-y-auto space-y-0.5"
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
                  className={`w-full px-3 py-2 rounded-[4px] text-[12.5px] flex items-center justify-between gap-2 text-left transition cursor-pointer ${
                    active
                      ? "bg-[var(--accent-soft)] text-[var(--accent)] font-bold"
                      : "text-[var(--text-primary)] hover:bg-[var(--bg-chip-hover)] font-medium"
                  }`}
                >
                  <span className="truncate">{opt}</span>
                  {active && <Icon name="check" size={14} className="shrink-0" />}
                </button>
              );
            })}
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function StudioSwitchRow({
  label,
  hint,
  checked,
  onToggle,
}: {
  label: string;
  hint: string;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onToggle}
      className="w-full p-3 rounded-[8px] rv-glass-tile hover:border-[var(--border-strong)] flex items-center justify-between gap-3 text-left transition cursor-pointer"
    >
      <div className="min-w-0">
        <strong className="block text-[13px] font-bold text-[var(--text-primary)]">{label}</strong>
        <span className="block text-[11px] text-[var(--text-secondary)] truncate">{hint}</span>
      </div>
      <span
        className={`w-10 h-6 rounded-full p-0.5 transition-colors shrink-0 flex items-center ${
          checked ? "rv-accent-fill justify-end" : "bg-[var(--bg-chip-hover)] justify-start"
        }`}
      >
        <span className="w-5 h-5 rounded-full bg-white shadow-sm" />
      </span>
    </button>
  );
}

export function DesktopSavedLists({ onBack, onProject, onVideo }: SavedListsProps) {
  const { onShareFeedback } = useViewport();
  const studio = useUploadStudio(onShareFeedback);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const isVertical = studio.format !== "walkthrough";

  return (
    <section className="rv-page">
      <DetailHeader label="CREATOR STUDIO" onBack={onBack} />

      <div className="ios-card p-5 lg:p-6 mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-[8px] rv-accent-fill text-white grid place-items-center shadow-[var(--accent-glow)] shrink-0">
            <Icon name="plus" size={24} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="ios-eyebrow">Creator Studio</span>
              <span className="px-2 py-0.5 rounded-full bg-[var(--emerald-soft)] text-[var(--emerald)] text-[10px] font-bold">
                4K HDR Ready
              </span>
            </div>
            <h1 className="ios-large-title text-[32px] xl:text-[38px] mt-0.5">Upload Video</h1>
            <p className="mt-0.5 text-[13px] text-[var(--text-secondary)]">
              Publish reels, property walkthroughs & stories with live framing, captions, tags and
              location pins.
            </p>
          </div>
        </div>

        <div className="inline-flex items-center p-1 rounded-full rv-glass-tile border border-[var(--border-subtle)] gap-1">
          {(
            [
              { id: "create", label: "Create New" },
              { id: "library", label: `Studio Library (${studio.uploads.length})` },
            ] as const
          ).map((tab) => {
            const active = studio.studioTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => studio.setStudioTab(tab.id)}
                className={`relative isolate h-9 px-4 rounded-full text-[12.5px] font-semibold transition cursor-pointer ${
                  active
                    ? "text-white font-bold"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {active && (
                  <m.span
                    layoutId="upload-studio-tab"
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
        <div className="ios-card p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
            <div>
              <span className="ios-eyebrow">Your Creator Feed</span>
              <h2 className="ios-section-title text-[22px] mt-0.5">Uploaded Videos & Drafts</h2>
            </div>
            <button
              type="button"
              onClick={() => studio.setStudioTab("create")}
              className="btn-ios-primary !min-h-[38px] px-4 text-[13px]"
            >
              <Icon name="plus" size={16} />
              <span>Upload Another</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {studio.uploads.map((item) => (
              <article
                key={item.id}
                className="ios-card overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  <div
                    onClick={onVideo}
                    className="relative aspect-[16/10] bg-black overflow-hidden cursor-pointer"
                  >
                    <img
                      src={item.poster}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/25" />
                    <span
                      className={`absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-bold backdrop-blur-md border ${
                        item.status === "Published"
                          ? "bg-[var(--emerald-soft)] border-[var(--emerald)]/40 text-white"
                          : "bg-black/55 border-white/25 text-white/90"
                      }`}
                    >
                      {item.status}
                    </span>
                    <span className="absolute top-3 right-3 px-2 py-0.5 rounded-[4px] bg-black/55 text-white text-[10px] font-bold uppercase">
                      {item.format}
                    </span>
                    <span className="absolute inset-0 grid place-items-center">
                      <PlayButton small />
                    </span>
                    <span className="absolute bottom-2.5 right-3 px-2 py-0.5 rounded-full bg-black/60 text-white text-[10.5px] font-bold tabular">
                      {item.duration}
                    </span>
                  </div>

                  <div className="p-4">
                    <span className="ios-eyebrow">{item.location}</span>
                    <h3 className="mt-1 font-bold text-[16px] text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[12px] text-[var(--text-secondary)] line-clamp-2">
                      {item.caption}
                    </p>
                  </div>
                </div>

                <div className="px-4 py-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-[11px] text-[var(--text-tertiary)]">
                  <span className="tabular font-semibold">
                    {item.status === "Published" ? `${item.views} views` : "Draft"} ·{" "}
                    {item.createdAt}
                  </span>
                  <button
                    type="button"
                    onClick={onProject}
                    className="h-7 px-2.5 rounded-[4px] rv-glass-tile group-hover:bg-[var(--accent)] group-hover:border-transparent text-[var(--text-primary)] group-hover:text-white group-hover:shadow-[var(--accent-glow)] text-[11px] font-bold inline-flex items-center gap-1 transition-all duration-200 cursor-pointer"
                  >
                    <span>Linked Project</span>
                    <Icon name="arrow" size={12} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : (
        <GlassReveal className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div className="xl:col-span-5 ios-card p-5 space-y-4">
            <div className="grid grid-cols-3 gap-2 p-1 rounded-[8px] rv-glass-tile border border-[var(--border-subtle)]">
              {UPLOAD_FORMATS.map((fmt) => {
                const active = studio.format === fmt.id;
                return (
                  <button
                    key={fmt.id}
                    type="button"
                    onClick={() => studio.setFormat(fmt.id)}
                    className={`relative isolate p-2.5 rounded-[8px] text-left transition rv-pressable cursor-pointer ${
                      active
                        ? "text-white"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {active && (
                      <m.span
                        layoutId="upload-format-card"
                        transition={RV_SPRING}
                        className="absolute inset-0 z-0 rounded-[8px] rv-accent-fill shadow-[var(--accent-glow)]"
                      />
                    )}
                    <div className="relative z-10">
                      <Icon name={fmt.icon} size={17} />
                      <strong className="block text-[12px] font-bold mt-1 leading-tight truncate">
                        {fmt.label}
                      </strong>
                      <span
                        className={`block text-[10px] mt-0.5 ${
                          active ? "text-white/85" : "text-[var(--text-tertiary)]"
                        }`}
                      >
                        {fmt.aspectLabel}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragging(false);
                studio.handleFilePick(e.dataTransfer.files?.[0]);
              }}
              onClick={() => fileInputRef.current?.click()}
              className={`group p-4 rounded-[8px] border border-dashed transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer ${
                dragging
                  ? "border-[var(--accent)] bg-[var(--accent-soft)] scale-[1.01] shadow-[var(--accent-glow)]"
                  : "border-[var(--accent-border)] rv-glass-surface hover:border-[var(--accent)] hover:shadow-[var(--shadow-sm)]"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-10 h-10 rounded-[8px] bg-gradient-to-br from-[#fde047]/20 via-[#f43f5e]/20 to-[#9333ea]/20 border border-[var(--accent-border)] text-[var(--accent)] grid place-items-center shrink-0 group-hover:scale-105 transition-transform">
                  <Icon name="plus" size={20} />
                </span>
                <div className="min-w-0">
                  <strong className="block text-[13px] font-extrabold text-[var(--text-primary)] truncate">
                    {studio.customFileName || "Drop video or click to upload"}
                  </strong>
                  <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                    <span className="px-1.5 py-0.5 rounded-[4px] bg-[var(--bg-subtle)] text-[9.5px] font-bold text-[var(--text-secondary)]">
                      MP4
                    </span>
                    <span className="px-1.5 py-0.5 rounded-[4px] bg-[var(--bg-subtle)] text-[9.5px] font-bold text-[var(--text-secondary)]">
                      MOV
                    </span>
                    <span className="text-[10.5px] text-[var(--text-tertiary)] truncate">
                      Instant live preview
                    </span>
                  </div>
                </div>
              </div>
              <div
                className="flex items-center gap-1.5 shrink-0"
                onClick={(e) => e.stopPropagation()}
              >
                {studio.customFileName && (
                  <button
                    type="button"
                    onClick={studio.clearCustomFile}
                    aria-label="Remove uploaded file"
                    className="w-8 h-8 rounded-full rv-glass-tile grid place-items-center text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer"
                  >
                    <Icon name="close" size={14} />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="h-8 px-3.5 rounded-full rv-accent-fill text-white text-[11.5px] font-bold border-0 cursor-pointer rv-pressable shadow-xs"
                >
                  Browse
                </button>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="video/*,image/*"
                onChange={(e) => studio.handleFilePick(e.target.files?.[0])}
                className="hidden"
              />
            </div>

            <div className="relative p-3 rounded-[8px] bg-gradient-to-b from-black/92 via-black/95 to-black border border-white/15 shadow-xl">
              <div
                className={`relative mx-auto rounded-[8px] overflow-hidden bg-black ring-1 ring-white/15 ${
                  isVertical ? "aspect-[9/16] max-w-[265px]" : "aspect-video w-full"
                }`}
              >
                {studio.isImageFile && studio.customFileUrl ? (
                  <img
                    src={studio.customFileUrl}
                    alt="Upload preview"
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

                <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-transparent to-black/35 pointer-events-none" />

                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-white text-[10px] font-bold inline-flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#34d399] animate-pulse" />
                    Live {studio.format === "walkthrough" ? "16:9" : "9:16"}
                  </span>
                  <button
                    type="button"
                    onClick={() => studio.setMutedPreview((m) => !m)}
                    aria-label={studio.mutedPreview ? "Unmute preview" : "Mute preview"}
                    className="w-7 h-7 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-white grid place-items-center cursor-pointer"
                  >
                    <Icon name={studio.mutedPreview ? "mute" : "volume"} size={14} />
                  </button>
                </div>

                {isVertical && (
                  <div
                    aria-hidden="true"
                    className="absolute right-2.5 bottom-16 flex flex-col items-center gap-2.5 pointer-events-none"
                  >
                    <span className="w-7 h-7 rounded-full bg-black/45 backdrop-blur-md border border-white/20 text-white grid place-items-center">
                      <Icon name="heart" size={14} />
                    </span>
                    <span className="w-7 h-7 rounded-full bg-black/45 backdrop-blur-md border border-white/20 text-white grid place-items-center">
                      <Icon name="bookmark" size={14} />
                    </span>
                    <span className="w-7 h-7 rounded-full bg-black/45 backdrop-blur-md border border-white/20 text-white grid place-items-center">
                      <Icon name="share" size={13} />
                    </span>
                  </div>
                )}

                <div className="absolute inset-x-3 bottom-3 pr-9 space-y-1.5 text-left">
                  <div className="flex items-center gap-1.5">
                    <span className="w-6 h-6 rounded-full rv-accent-fill text-white text-[9px] font-extrabold grid place-items-center">
                      AK
                    </span>
                    <strong className="text-[11.5px] font-bold text-white">Arjun Kapoor</strong>
                    <Icon name="verified" size={12} className="text-[#34d399]" />
                  </div>
                  <p className="text-[11.5px] font-medium text-white/90 line-clamp-2 leading-snug">
                    {studio.caption || "Write a caption for your tour..."}
                  </p>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="px-2 py-0.5 rounded-[4px] bg-white/15 backdrop-blur-md text-[10px] font-semibold text-white">
                      {studio.location}
                    </span>
                    {studio.showPricePill && (
                      <span className="px-2 py-0.5 rounded-[4px] bg-[var(--accent)] text-[10px] font-bold text-white">
                        {studio.propertyTag.split("·")[0]?.trim()}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                  Cover & Sample Clips
                </span>
                <span className="text-[11px] font-bold text-[var(--accent)] tabular">
                  Trim: 0:00 – 0:{String(studio.trimEnd).padStart(2, "0")}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2">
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
                      className={`relative aspect-video rounded-[4px] overflow-hidden border transition cursor-pointer ${
                        active
                          ? "border-[var(--accent)] ring-2 ring-[var(--accent)]/35"
                          : "border-[var(--border-subtle)] opacity-80 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={clip.poster}
                        alt={clip.label}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute inset-x-0 bottom-0 px-1 py-0.5 bg-black/65 text-[9px] font-semibold text-white truncate">
                        {clip.label}
                      </span>
                    </button>
                  );
                })}
              </div>
              <input
                type="range"
                min={15}
                max={60}
                step={1}
                value={studio.trimEnd}
                onChange={(e) => studio.setTrimEnd(Number(e.target.value))}
                aria-label="Trim clip duration"
                className="rv-liquid-range w-full cursor-pointer"
              />
            </div>
          </div>

          <div className="xl:col-span-7 ios-card p-5 lg:p-6 space-y-5">
            {studio.publishState === "done" ? (
              <div className="py-16 text-center space-y-3">
                <div className="w-16 h-16 mx-auto rounded-full bg-[var(--emerald-soft)] text-[var(--emerald)] grid place-items-center">
                  <Icon name="checkCircle" size={34} />
                </div>
                <h2 className="ios-section-title text-[22px]">Your video has been shared</h2>
                <p className="text-[13px] text-[var(--text-secondary)]">
                  Opening your Studio Library…
                </p>
              </div>
            ) : studio.publishState === "uploading" ? (
              <div className="py-20 text-center space-y-3">
                <div className="inline-flex gap-2">
                  <span className="w-3 h-3 rounded-full bg-[var(--accent)] animate-bounce" />
                  <span className="w-3 h-3 rounded-full bg-[var(--accent)] animate-bounce [animation-delay:120ms]" />
                  <span className="w-3 h-3 rounded-full bg-[var(--accent)] animate-bounce [animation-delay:240ms]" />
                </div>
                <p className="text-[14px] font-semibold text-[var(--text-primary)]">
                  Processing HD stream & publishing reel…
                </p>
              </div>
            ) : (
              <>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                      Caption & Tour Story
                    </span>
                    <span className="text-[11px] text-[var(--text-tertiary)] tabular">
                      {studio.caption.length} / 2,200
                    </span>
                  </div>
                  <textarea
                    rows={4}
                    maxLength={2200}
                    value={studio.caption}
                    onChange={(e) => studio.setCaption(e.target.value)}
                    placeholder="Write a caption, highlight architectural details, pricing context or neighbourhood notes…"
                    className="w-full p-3.5 rounded-[8px] bg-[var(--bg-subtle)] border border-[var(--border-strong)] focus:border-[var(--accent)] focus:outline-none text-[13.5px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] resize-none"
                  />
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {STUDIO_HASHTAGS.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => studio.appendHashtag(tag)}
                        className="px-2.5 py-1 rounded-full rv-glass-pill text-[11px] font-semibold text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] transition cursor-pointer"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <StudioGlassSelect
                    label="Add Location"
                    icon="pin"
                    value={studio.location}
                    options={STUDIO_LOCATIONS}
                    onChange={studio.setLocation}
                  />

                  <StudioGlassSelect
                    label="Tag Property / Project"
                    icon="building"
                    value={studio.propertyTag}
                    options={STUDIO_PROJECTS}
                    onChange={studio.setPropertyTag}
                  />
                </div>

                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-2">
                    Feed Topic Channel
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {STUDIO_TOPICS.map((t) => {
                      const active = studio.topic === t;
                      return (
                        <button
                          key={t}
                          type="button"
                          onClick={() => studio.setTopic(t)}
                          className={`h-9 px-3.5 rounded-full text-[12px] font-semibold border transition rv-pressable cursor-pointer ${
                            active
                              ? "rv-accent-fill border-transparent text-white font-bold"
                              : "rv-glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                          }`}
                        >
                          {t}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                    Post & Audience Settings
                  </span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    <StudioSwitchRow
                      label="Show Property Tag Pill"
                      hint="Link project card directly on video"
                      checked={studio.showPricePill}
                      onToggle={() => studio.setShowPricePill((v) => !v)}
                    />
                    <StudioSwitchRow
                      label="Direct Buyer Enquiries"
                      hint="Allow viewers to request visits"
                      checked={studio.allowEnquiries}
                      onToggle={() => studio.setAllowEnquiries((v) => !v)}
                    />
                    <StudioSwitchRow
                      label="Cross-Post to Cities"
                      hint="Feature in Across Cities explorer"
                      checked={studio.shareToCities}
                      onToggle={() => studio.setShareToCities((v) => !v)}
                    />
                    <StudioSwitchRow
                      label="Hide Like & View Counts"
                      hint="Display clean viewer stats later"
                      checked={studio.hideCounts}
                      onToggle={() => studio.setHideCounts((v) => !v)}
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[12px] text-[var(--text-secondary)]">
                    Posting to <strong>{studio.topic}</strong> · {studio.location}
                  </span>
                  <div className="flex items-center gap-2.5 ml-auto">
                    <button
                      type="button"
                      onClick={studio.saveDraft}
                      className="btn-ios-secondary !min-h-[40px] px-4 text-[13px]"
                    >
                      Save Draft
                    </button>
                    <button
                      type="button"
                      onClick={studio.publishVideo}
                      className="btn-ios-primary !min-h-[40px] px-5 text-[13px]"
                    >
                      <span>Share Video</span>
                      <Icon name="arrow" size={16} />
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </GlassReveal>
      )}
    </section>
  );
}
