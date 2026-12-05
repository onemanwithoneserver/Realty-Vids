import { useMemo, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { useViewport } from "../../lib/viewport";
import {
  GlassReveal,
  HorizontalScrollRail,
  Icon,
  PlayButton,
  RV_EASE,
} from "../../components/common";
import {
  PROJECT_AMENITIES,
  PROJECT_CONFIGS,
  PROJECT_CONNECTIVITY,
  PROJECT_GALLERY,
  PROJECT_HERO,
  PROJECT_STATS,
  PROJECT_VIDEOS,
  type GalleryCategory,
  type ProjectDetailProps,
  type ProjectVideoItem,
} from "./data";

const GALLERY_CATEGORIES: readonly GalleryCategory[] = [
  "All",
  "Exteriors",
  "Interiors",
  "Masterplan",
];

export function MobileProjectDetail({ saved, toggle, onBack, onEnquire }: ProjectDetailProps) {
  const { onShareFeedback } = useViewport();
  const isSaved = saved.has("reserve-project");
  const [activeVideo, setActiveVideo] = useState<ProjectVideoItem | null>(null);
  const [galleryCategory, setGalleryCategory] = useState<GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const filteredGallery = useMemo(() => {
    if (galleryCategory === "All") return PROJECT_GALLERY;
    return PROJECT_GALLERY.filter((item) => item.category === galleryCategory);
  }, [galleryCategory]);

  const playInlineVideo = (video: ProjectVideoItem) => {
    setActiveVideo(video);
    stageRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const activePhoto = lightboxIndex !== null ? filteredGallery[lightboxIndex] : null;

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
          {PROJECT_HERO.eyebrow}
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onShareFeedback(`Shared "${PROJECT_HERO.title}"`)}
            aria-label="Share project"
            className="w-8 h-8 rounded-[4px] rv-glass-tile grid place-items-center text-[var(--text-secondary)] cursor-pointer rv-pressable"
          >
            <Icon name="share" size={15} />
          </button>
          <button
            type="button"
            onClick={() => toggle("reserve-project")}
            aria-label={isSaved ? "Project Saved" : "Save Project"}
            title={isSaved ? "Project Saved" : "Save Project"}
            className={`rv-save-pill w-8 h-8 rounded-[4px] grid place-items-center transition rv-pressable cursor-pointer ${
              isSaved ? "is-saved" : ""
            }`}
          >
            <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={15} />
          </button>
        </div>
      </div>

      <div
        ref={stageRef}
        className="rounded-[4px] overflow-hidden bg-black border border-white/20 shadow-[var(--shadow-lg)] scroll-mt-16"
      >
        {activeVideo ? (
          <div>
            <video
              key={activeVideo.id}
              src={activeVideo.videoSrc}
              poster={activeVideo.image}
              autoPlay
              controls
              playsInline
              className="w-full aspect-video object-cover bg-black"
            />
            <div className="p-3 ios-glass-heavy border-t border-[var(--border-subtle)] space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse shrink-0" />
                    <span className="text-[10px] font-extrabold tracking-wider uppercase text-[var(--accent)]">
                      Now Playing · {activeVideo.duration}
                    </span>
                  </div>
                  <strong className="block text-[13px] font-bold text-[var(--text-primary)] truncate mt-0.5">
                    {activeVideo.title}
                  </strong>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  className="h-8 px-2.5 rounded-[4px] rv-glass-tile text-[11px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1 shrink-0 cursor-pointer"
                >
                  <Icon name="close" size={13} />
                  <span>Close</span>
                </button>
              </div>
              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                {PROJECT_VIDEOS.map((vid) => {
                  const current = vid.id === activeVideo.id;
                  return (
                    <button
                      key={vid.id}
                      type="button"
                      onClick={() => setActiveVideo(vid)}
                      className={`h-7 px-2.5 rounded-[4px] text-[11px] font-semibold border whitespace-nowrap transition cursor-pointer ${
                        current
                          ? "rv-accent-fill border-transparent text-white font-bold"
                          : "rv-glass-tile text-[var(--text-secondary)]"
                      }`}
                    >
                      {vid.category}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          <div className="relative aspect-[4/4.2]">
            <img
              src={PROJECT_HERO.poster}
              alt={PROJECT_HERO.title}
              className="w-full h-full object-cover"
            />
            <div className="rv-hero-scrim" />
            <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
              <span className="rv-badge-glass">{PROJECT_HERO.eyebrow}</span>
              <span className="px-2 py-0.5 rounded-[4px] bg-black/50 backdrop-blur-xl border border-white/20 text-[10px] font-bold text-white tabular">
                {PROJECT_VIDEOS.length} Films · {PROJECT_GALLERY.length} Stills
              </span>
            </div>
            <div className="absolute bottom-3.5 left-3.5 right-3.5 z-10 p-3.5 rounded-[4px] bg-black/38 backdrop-blur-xl border border-white/20">
              <h1 className="font-extrabold text-[26px] leading-tight text-white">
                {PROJECT_HERO.title}
              </h1>
              <p className="mt-1 text-[12px] text-white/90 leading-snug">
                18 acres of preserved gardens & private coastal villas.
              </p>
              <button
                type="button"
                onClick={() => playInlineVideo(PROJECT_VIDEOS[0])}
                className="btn-ios-primary w-full mt-3 !min-h-[40px] h-10 rounded-[4px] text-[13px] font-bold justify-center"
              >
                <Icon name="play" size={18} />
                <span>Watch Project Film</span>
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2.5 mt-4 rv-stagger">
        {PROJECT_STATS.map(([label, val]) => (
          <div key={label} className="ios-card p-3.5 rounded-[4px]">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
              {label}
            </span>
            <strong className="block mt-1 font-extrabold text-[15px] text-[var(--text-primary)] truncate tabular">
              {val}
            </strong>
          </div>
        ))}
      </div>

      <GlassReveal className="ios-card p-4 mt-4 rounded-[4px]">
        <span className="ios-eyebrow">The Architecture</span>
        <h2 className="ios-section-title text-[19px] mt-1">Space to arrive. Room to exhale.</h2>
        <p className="mt-1.5 text-[13px] text-[var(--text-secondary)] leading-relaxed">
          42 low-density residences with private courtyard gardens and a members-only coastal
          wellness pavilion.
        </p>
      </GlassReveal>

      <GlassReveal className="rv-section">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div>
            <span className="ios-eyebrow block">Walkthrough Studio</span>
            <strong className="text-[16px] font-extrabold text-[var(--text-primary)]">
              Project Films
            </strong>
          </div>
          <span className="px-2 py-0.5 rounded-[4px] rv-glass-tile text-[10px] font-bold text-[var(--text-secondary)]">
            Plays inline
          </span>
        </div>

        <HorizontalScrollRail snap={false} ariaLabel="Project films">
          {PROJECT_VIDEOS.map((vid) => {
            const isPlaying = activeVideo?.id === vid.id;
            return (
              <button
                key={vid.id}
                type="button"
                onClick={() => playInlineVideo(vid)}
                className={`w-60 shrink-0 rounded-[4px] overflow-hidden text-left border p-0 rv-pressable cursor-pointer ${
                  isPlaying ? "bg-[var(--accent-soft)] border-[var(--accent)]" : "ios-card"
                }`}
              >
                <div className="relative aspect-video bg-black">
                  <img src={vid.image} alt={vid.title} className="w-full h-full object-cover" />
                  <span
                    className={`absolute top-2 left-2 px-1.5 py-0.5 rounded-[4px] text-[9px] font-bold uppercase tracking-wider ${
                      isPlaying
                        ? "rv-accent-fill text-white"
                        : "bg-black/55 backdrop-blur-xl border border-white/20 text-white"
                    }`}
                  >
                    {isPlaying ? "Playing Now" : vid.category}
                  </span>
                  <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded-[4px] bg-black/60 backdrop-blur-xl text-[10px] font-bold text-white tabular">
                    {vid.duration}
                  </span>
                  <span className="absolute inset-0 grid place-items-center">
                    <PlayButton small />
                  </span>
                </div>
                <div className="p-3">
                  <strong className="block text-[13px] font-bold text-[var(--text-primary)] truncate">
                    {vid.title}
                  </strong>
                  <span className="block text-[11px] text-[var(--text-secondary)] truncate mt-0.5">
                    {vid.summary}
                  </span>
                </div>
              </button>
            );
          })}
        </HorizontalScrollRail>
      </GlassReveal>

      <GlassReveal className="ios-card p-4 mt-4 rounded-[4px]">
        <div className="flex flex-col gap-2.5">
          <div>
            <span className="ios-eyebrow">Visual Lookbook</span>
            <h2 className="ios-section-title text-[18px] mt-0.5">Architectural Gallery</h2>
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {GALLERY_CATEGORIES.map((cat) => {
              const selected = galleryCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setGalleryCategory(cat)}
                  className={`h-7 px-2.5 rounded-[4px] text-[11px] font-semibold border whitespace-nowrap transition cursor-pointer ${
                    selected
                      ? "rv-accent-fill border-transparent text-white font-bold"
                      : "rv-glass-tile text-[var(--text-secondary)]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 mt-3">
          {filteredGallery.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              className="group relative aspect-[4/3] rounded-[4px] overflow-hidden bg-black border border-[var(--border-subtle)] p-0 text-left cursor-pointer"
            >
              <img src={photo.image} alt={photo.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
              <div className="absolute bottom-2 left-2 right-2">
                <span className="block text-[9px] font-bold uppercase tracking-wider text-white/75">
                  {photo.category}
                </span>
                <strong className="block text-[11px] font-bold text-white truncate">
                  {photo.title}
                </strong>
              </div>
            </button>
          ))}
        </div>
      </GlassReveal>

      <GlassReveal className="ios-card p-4 mt-4 rounded-[4px]">
        <span className="ios-eyebrow">Configurations</span>
        <div className="space-y-2 mt-3">
          {PROJECT_CONFIGS.map((cfg) => (
            <button
              key={cfg.type}
              type="button"
              onClick={onEnquire}
              className="w-full p-3 rounded-[4px] rv-glass-tile flex items-center justify-between text-left rv-pressable cursor-pointer"
            >
              <div>
                <strong className="block text-[13px] font-bold text-[var(--text-primary)]">
                  {cfg.type}
                </strong>
                <small className="text-[11px] text-[var(--text-secondary)] tabular">
                  {cfg.size}
                </small>
              </div>
              <div className="flex items-center gap-1.5">
                <strong className="text-[13px] font-extrabold text-[var(--accent)] tabular">
                  {cfg.price}
                </strong>
                <Icon name="arrow" size={14} className="text-[var(--text-tertiary)]" />
              </div>
            </button>
          ))}
        </div>
      </GlassReveal>

      <GlassReveal className="ios-card p-4 mt-4 rounded-[4px]">
        <span className="ios-eyebrow">Amenities</span>
        <div className="grid grid-cols-2 gap-2 mt-3">
          {PROJECT_AMENITIES.map((a) => (
            <div
              key={a}
              className="p-2.5 rounded-[4px] rv-glass-tile text-[12px] font-semibold text-[var(--text-primary)] inline-flex items-center gap-2"
            >
              <Icon name="check" size={14} className="text-[var(--accent)] shrink-0" />
              <span className="truncate">{a}</span>
            </div>
          ))}
        </div>
      </GlassReveal>

      <GlassReveal className="ios-card p-4 mt-4 rounded-[4px]">
        <span className="ios-eyebrow">Connectivity</span>
        <div className="grid grid-cols-2 gap-2 mt-3">
          {PROJECT_CONNECTIVITY.map(([place, time]) => (
            <div key={place} className="p-2.5 rounded-[4px] rv-glass-tile">
              <strong className="block text-[12px] font-bold text-[var(--text-primary)] truncate">
                {place}
              </strong>
              <span className="text-[11px] font-bold text-[var(--accent)] tabular">{time}</span>
            </div>
          ))}
        </div>
      </GlassReveal>

      <div className="sticky bottom-[calc(var(--mobile-tabbar-h)+8px)] z-30 mt-6 p-2.5 rounded-[4px] ios-glass-heavy border border-[var(--border-strong)] shadow-[var(--shadow-lg)]">
        <button
          type="button"
          onClick={onEnquire}
          className="btn-ios-primary w-full !min-h-[40px] h-10 rounded-[4px] text-[13px] font-bold justify-center"
        >
          <span>Request Private Viewing</span>
        </button>
      </div>

      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: RV_EASE }}
            className="fixed inset-0 z-[150] bg-black/92 backdrop-blur-2xl flex flex-col justify-between p-4"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="px-2 py-0.5 rounded-[4px] rv-accent-fill text-[10px] font-bold uppercase tracking-wider text-white">
                {activePhoto.category} · {lightboxIndex + 1}/{filteredGallery.length}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="h-8 px-3 rounded-[4px] bg-white/12 text-white text-[12px] font-bold inline-flex items-center gap-1 border border-white/20 cursor-pointer"
              >
                <Icon name="close" size={14} />
                <span>Close</span>
              </button>
            </div>

            <div className="flex-1 flex items-center justify-center my-3 min-h-0">
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                className="max-h-full max-w-full rounded-[4px] object-contain"
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + filteredGallery.length) % filteredGallery.length,
                    )
                  }
                  className="h-9 px-3 rounded-[4px] bg-white/12 text-white text-[12px] font-bold border border-white/20 inline-flex items-center gap-1 cursor-pointer"
                >
                  <Icon name="back" size={14} />
                  <span>Prev</span>
                </button>
                <div className="text-center min-w-0 flex-1">
                  <strong className="block text-[13px] font-bold text-white truncate">
                    {activePhoto.title}
                  </strong>
                  <span className="block text-[11px] text-white/70 truncate">
                    {activePhoto.caption}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % filteredGallery.length)}
                  className="h-9 px-3 rounded-[4px] bg-white/12 text-white text-[12px] font-bold border border-white/20 inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Next</span>
                  <Icon name="arrow" size={14} />
                </button>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </section>
  );
}
