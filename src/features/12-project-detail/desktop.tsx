import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { useViewport } from "../../lib/viewport";
import { GlassReveal, Icon, PlayButton, RV_EASE, RV_SPRING } from "../../components/common";
import {
  PROJECT_AMENITIES,
  PROJECT_CONFIGS,
  PROJECT_CONNECTIVITY,
  PROJECT_GALLERY,
  PROJECT_HERO,
  PROJECT_STATS,
  PROJECT_VIDEOS,
  RELATED_PROJECTS,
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

export function DesktopProjectDetail({ saved, toggle, onBack, onEnquire }: ProjectDetailProps) {
  const { onShareFeedback } = useViewport();
  const reduceMotion = useReducedMotion();
  const isSaved = saved.has("reserve-project");
  const [activeVideo, setActiveVideo] = useState<ProjectVideoItem | null>(null);
  const [galleryCategory, setGalleryCategory] = useState<GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);

  const filteredGallery = useMemo(() => {
    if (galleryCategory === "All") return PROJECT_GALLERY;
    return PROJECT_GALLERY.filter((item) => item.category === galleryCategory);
  }, [galleryCategory]);

  const playInlineVideo = (video: ProjectVideoItem) => {
    setActiveVideo(video);
    stageRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % filteredGallery.length));
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredGallery.length) % filteredGallery.length,
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, filteredGallery.length]);

  const activePhoto = lightboxIndex !== null ? filteredGallery[lightboxIndex] : null;

  return (
    <section className="rv-page">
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
            {PROJECT_HERO.eyebrow}
          </span>
          <span className="px-2.5 py-0.5 rounded-[4px] bg-[var(--emerald-soft)] border border-[var(--emerald)]/30 text-[var(--emerald)] text-[11px] font-bold inline-flex items-center gap-1">
            <Icon name="verified" size={13} />
            <span>{PROJECT_HERO.badge}</span>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onShareFeedback(`Shared "${PROJECT_HERO.title}" dossier`)}
            className="h-9 px-3.5 rounded-[4px] rv-glass-tile hover:border-[var(--border-strong)] text-[12px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 transition cursor-pointer rv-pressable"
          >
            <Icon name="share" size={15} />
            <span>Share</span>
          </button>
          <button
            type="button"
            onClick={() => toggle("reserve-project")}
            aria-label={isSaved ? "Project Saved" : "Save Project"}
            title={isSaved ? "Project Saved" : "Save Project"}
            className={`rv-save-pill w-9 h-9 rounded-[4px] grid place-items-center transition rv-pressable cursor-pointer ${
              isSaved ? "is-saved" : ""
            }`}
          >
            <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={17} />
          </button>
        </div>
      </div>

      <div
        ref={stageRef}
        className="rounded-[4px] overflow-hidden border border-white/20 bg-black shadow-[var(--shadow-lg)] scroll-mt-24"
      >
        {activeVideo ? (
          <div>
            <div className="relative bg-black">
              <video
                key={activeVideo.id}
                src={activeVideo.videoSrc}
                poster={activeVideo.image}
                autoPlay
                controls
                playsInline
                className="w-full h-[460px] object-cover bg-black"
              />
            </div>

            <div className="p-4 lg:px-6 ios-glass-heavy border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent)] animate-pulse shadow-[0_0_8px_var(--accent)] shrink-0" />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-extrabold tracking-[0.1em] uppercase text-[var(--accent)]">
                      Now Playing · {activeVideo.category}
                    </span>
                    <span className="text-[11px] font-semibold text-[var(--text-tertiary)] tabular">
                      {activeVideo.duration}
                    </span>
                  </div>
                  <strong className="block text-[15px] font-bold text-[var(--text-primary)] truncate">
                    {activeVideo.title}
                  </strong>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {PROJECT_VIDEOS.map((vid) => {
                  const current = vid.id === activeVideo.id;
                  return (
                    <button
                      key={vid.id}
                      type="button"
                      onClick={() => setActiveVideo(vid)}
                      className={`h-8 px-3 rounded-[4px] text-[12px] font-semibold border transition cursor-pointer ${
                        current
                          ? "rv-accent-fill border-transparent text-white font-bold"
                          : "rv-glass-tile text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {vid.category}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  className="h-8 px-3 rounded-[4px] rv-glass-tile text-[12px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 transition cursor-pointer ml-1 rv-pressable"
                >
                  <Icon name="close" size={14} />
                  <span>Close Video</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="relative h-[460px] group">
            <img
              src={PROJECT_HERO.poster}
              alt="The Reserve landscaped pool and residence"
              className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
            />
            <div className="rv-hero-scrim" />

            <div className="absolute top-6 left-7 right-7 flex items-center justify-between gap-4 z-10">
              <span className="rv-badge-glass">{PROJECT_HERO.eyebrow}</span>
              <span className="px-3 py-1 rounded-[4px] bg-black/50 backdrop-blur-xl border border-white/20 text-[11px] font-bold text-white tabular">
                {PROJECT_VIDEOS.length} Films · {PROJECT_GALLERY.length} Stills
              </span>
            </div>

            <div className="absolute bottom-6 left-7 right-7 flex flex-wrap items-end justify-between gap-6 z-10">
              <div className="max-w-2xl p-5 rounded-[4px] bg-black/35 backdrop-blur-xl border border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]">
                <h1 className="font-extrabold text-[40px] xl:text-[46px] leading-none tracking-[-0.03em] text-white">
                  {PROJECT_HERO.title}
                </h1>
                <p className="mt-2.5 text-[15px] text-white/90 leading-relaxed">
                  {PROJECT_HERO.subtitle}
                </p>
              </div>
              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    galleryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
                  }
                  className="h-11 px-4 rounded-[4px] bg-black/45 hover:bg-black/65 backdrop-blur-xl border border-white/28 text-white text-[13px] font-bold inline-flex items-center gap-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] transition cursor-pointer rv-pressable"
                >
                  <Icon name="compass" size={17} />
                  <span>Gallery ({PROJECT_GALLERY.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => playInlineVideo(PROJECT_VIDEOS[0])}
                  className="btn-ios-primary h-11 px-5 rounded-[4px] text-[13px] font-bold inline-flex items-center gap-2 shrink-0 cursor-pointer"
                >
                  <Icon name="play" size={19} />
                  <span>Watch Project Film</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 mt-6 rv-stagger">
        {PROJECT_STATS.map(([label, val]) => (
          <div key={label} className="ios-card p-4 rounded-[4px]">
            <span className="block text-[11px] font-bold tracking-[0.08em] uppercase text-[var(--text-tertiary)]">
              {label}
            </span>
            <strong className="block mt-1 font-extrabold text-[19px] text-[var(--text-primary)] tabular">
              {val}
            </strong>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-7 mt-7 items-start">
        <div className="xl:col-span-8 space-y-6">
          <GlassReveal className="ios-card p-6 lg:p-7 rounded-[4px]">
            <span className="ios-eyebrow">The Architecture</span>
            <h2 className="ios-section-title text-[26px] mt-1">Space to arrive. Room to exhale.</h2>
            <p className="mt-2.5 text-[14px] text-[var(--text-secondary)] leading-relaxed">
              Set across 18 acres of preserved coastal landscape, The Reserve brings together 42
              low-density residences, shaded courtyard gardens and a members-only wellness pavilion.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5 rv-stagger">
              {[PROJECT_VIDEOS[1], PROJECT_VIDEOS[2]].map((vid) => {
                const isPlaying = activeVideo?.id === vid.id;
                return (
                  <button
                    key={vid.id}
                    type="button"
                    onClick={() => playInlineVideo(vid)}
                    className={`group relative aspect-[16/10] rounded-[4px] overflow-hidden bg-black border-2 p-0 text-left transition cursor-pointer rv-pressable ${
                      isPlaying
                        ? "border-[var(--accent)] shadow-[var(--accent-glow)]"
                        : "border-white/15"
                    }`}
                  >
                    <img
                      src={vid.image}
                      alt={vid.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/15 to-transparent" />
                    <span className="absolute top-3 left-3 px-2 py-0.5 rounded-[4px] bg-black/55 backdrop-blur-xl border border-white/20 text-[10px] font-bold uppercase tracking-wider text-white">
                      {isPlaying ? "Playing Now" : vid.duration}
                    </span>
                    <span className="absolute inset-0 grid place-items-center">
                      <PlayButton small />
                    </span>
                    <div className="absolute bottom-3.5 left-4 right-4">
                      <span className="block text-[14px] font-bold text-white">{vid.title}</span>
                      <span className="block text-[11px] text-white/75 truncate mt-0.5">
                        {vid.summary}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </GlassReveal>

          <GlassReveal className="ios-card p-6 lg:p-7 rounded-[4px]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="ios-eyebrow">Walkthrough Studio</span>
                <h2 className="ios-section-title text-[22px] mt-1">Project Films & Tours</h2>
              </div>
              <span className="px-2.5 py-1 rounded-[4px] rv-glass-tile text-[11px] font-bold text-[var(--text-secondary)]">
                Plays directly on this screen
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5 rv-stagger">
              {PROJECT_VIDEOS.map((vid) => {
                const isPlaying = activeVideo?.id === vid.id;
                return (
                  <button
                    key={vid.id}
                    type="button"
                    onClick={() => playInlineVideo(vid)}
                    className={`group rounded-[4px] overflow-hidden text-left border p-0 transition rv-pressable cursor-pointer ${
                      isPlaying
                        ? "bg-[var(--accent-soft)] border-[var(--accent)] shadow-[var(--shadow-sm)]"
                        : "rv-glass-tile"
                    }`}
                  >
                    <div className="relative aspect-video bg-black overflow-hidden">
                      <img
                        src={vid.image}
                        alt={vid.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                      <span
                        className={`absolute top-2.5 left-2.5 px-2 py-0.5 rounded-[4px] text-[10px] font-bold uppercase tracking-wider ${
                          isPlaying
                            ? "rv-accent-fill text-white"
                            : "bg-black/55 backdrop-blur-xl border border-white/20 text-white"
                        }`}
                      >
                        {isPlaying ? "Playing Now" : vid.category}
                      </span>
                      <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-[4px] bg-black/60 backdrop-blur-xl text-[11px] font-bold text-white tabular">
                        {vid.duration}
                      </span>
                      <span className="absolute inset-0 grid place-items-center">
                        <PlayButton small />
                      </span>
                    </div>
                    <div className="p-3.5">
                      <strong className="block text-[14px] font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                        {vid.title}
                      </strong>
                      <p className="mt-1 text-[12px] text-[var(--text-secondary)] line-clamp-1">
                        {vid.summary}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </GlassReveal>

          <div ref={galleryRef} className="ios-card p-6 lg:p-7 rounded-[4px] scroll-mt-24">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="ios-eyebrow">Visual Lookbook</span>
                <h2 className="ios-section-title text-[22px] mt-1">Architectural Gallery</h2>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {GALLERY_CATEGORIES.map((cat) => {
                  const selected = galleryCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setGalleryCategory(cat)}
                      className={`relative isolate h-8 px-3 rounded-[4px] text-[12px] font-semibold border transition cursor-pointer ${
                        selected
                          ? "text-white font-bold border-transparent"
                          : "rv-glass-tile text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {selected && (
                        <m.span
                          layoutId="project-gallery-tab"
                          transition={RV_SPRING}
                          className="absolute inset-0 z-0 pointer-events-none rounded-[4px] rv-accent-fill"
                        />
                      )}
                      <span className="relative z-10">{cat}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 mt-5 rv-stagger">
              {filteredGallery.map((photo, index) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="group relative aspect-[16/11] rounded-[4px] overflow-hidden bg-black border border-[var(--border-subtle)] p-0 text-left cursor-pointer shadow-sm"
                >
                  <img
                    src={photo.image}
                    alt={photo.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent opacity-85 group-hover:opacity-100 transition" />
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-[4px] bg-black/50 backdrop-blur-xl border border-white/20 text-[10px] font-bold uppercase tracking-wider text-white/95">
                    {photo.category}
                  </span>
                  <div className="absolute bottom-3 left-3 right-3">
                    <strong className="block text-[13px] font-bold text-white truncate">
                      {photo.title}
                    </strong>
                    <span className="block text-[11px] text-white/75 truncate">
                      {photo.caption}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <GlassReveal className="ios-card p-6 lg:p-7 rounded-[4px]">
            <span className="ios-eyebrow">Signature Amenities</span>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-4 rv-stagger">
              {PROJECT_AMENITIES.map((item, idx) => (
                <div
                  key={item}
                  className="p-3.5 rounded-[4px] rv-glass-tile flex items-center gap-3"
                >
                  <span className="w-8 h-8 rounded-[4px] bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent)] font-extrabold text-[12px] grid place-items-center shrink-0 tabular">
                    0{idx + 1}
                  </span>
                  <strong className="text-[13px] font-semibold text-[var(--text-primary)]">
                    {item}
                  </strong>
                </div>
              ))}
            </div>
          </GlassReveal>

          <GlassReveal className="ios-card p-6 lg:p-7 rounded-[4px]">
            <span className="ios-eyebrow">Pricing & Configurations</span>
            <div className="space-y-2.5 mt-4">
              {PROJECT_CONFIGS.map((cfg) => (
                <button
                  key={cfg.type}
                  type="button"
                  onClick={onEnquire}
                  className="group w-full p-4 rounded-[4px] rv-glass-tile hover:border-[var(--border-strong)] flex items-center justify-between gap-4 text-left transition rv-pressable cursor-pointer"
                >
                  <div>
                    <strong className="block font-bold text-[15px] text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                      {cfg.type}
                    </strong>
                    <small className="text-[12px] text-[var(--text-secondary)] tabular">
                      {cfg.size}
                    </small>
                  </div>
                  <div className="flex items-center gap-3">
                    <strong className="font-extrabold text-[17px] text-[var(--accent)] tabular">
                      {cfg.price}
                    </strong>
                    <Icon name="arrow" size={18} className="text-[var(--text-tertiary)]" />
                  </div>
                </button>
              ))}
            </div>
          </GlassReveal>

          <GlassReveal className="ios-card p-6 lg:p-7 rounded-[4px]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="ios-eyebrow">Location & Connectivity</span>
                <h2 className="ios-section-title text-[22px] mt-0.5">
                  Alibaug Coastal Transit Corridor
                </h2>
              </div>
              <span className="px-3 py-1 rounded-full rv-glass-pill text-[11.5px] font-bold text-[var(--emerald)] inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--emerald)] animate-pulse" />
                Ro-Ro & MTHL Active
              </span>
            </div>

            <div className="mt-4 p-4 rounded-[4px] rv-glass-surface border border-[var(--border-strong)] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-[4px] rv-accent-fill text-white grid place-items-center shadow-[var(--accent-glow)] shrink-0">
                  <Icon name="pin" size={20} />
                </span>
                <div>
                  <strong className="block text-[15px] font-extrabold text-[var(--text-primary)]">
                    The Reserve · Mandwa Coastal Belt, Alibaug
                  </strong>
                  <span className="block text-[12px] text-[var(--text-secondary)]">
                    18 mins via Mandwa Jetty speed ferry to South Mumbai · Seamless Atal Setu drive
                  </span>
                </div>
              </div>
              <span className="px-3 py-1.5 rounded-[4px] bg-[var(--accent-soft)] border border-[var(--accent-border)] text-[var(--accent)] text-[11.5px] font-bold tabular">
                18.7557° N · 72.8758° E
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4 rv-stagger">
              {PROJECT_CONNECTIVITY.map(([place, time], idx) => (
                <div
                  key={place}
                  className="p-3.5 rounded-[4px] rv-glass-tile hover:border-[var(--accent-border)] transition"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[10px] font-extrabold text-[var(--text-tertiary)] tabular">
                      0{idx + 1}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[var(--accent)] shadow-[0_0_8px_var(--accent)]" />
                  </div>
                  <strong className="block text-[12.5px] font-bold text-[var(--text-primary)] truncate">
                    {place}
                  </strong>
                  <span className="block mt-0.5 text-[12.5px] font-extrabold text-[var(--accent)] tabular">
                    {time}
                  </span>
                </div>
              ))}
            </div>
          </GlassReveal>

          <GlassReveal className="ios-card p-6 lg:p-7 rounded-[4px]">
            <span className="ios-eyebrow">Related Projects</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 rv-stagger">
              {RELATED_PROJECTS.map((rel) => (
                <div
                  key={rel.title}
                  className="p-3.5 rounded-[4px] rv-glass-tile flex items-center gap-3.5"
                >
                  <img
                    src={rel.image}
                    alt={rel.title}
                    className="w-20 h-20 rounded-[4px] object-cover shrink-0"
                  />
                  <div>
                    <strong className="block text-[15px] font-bold text-[var(--text-primary)]">
                      {rel.title}
                    </strong>
                    <small className="ios-meta">{rel.meta}</small>
                  </div>
                </div>
              ))}
            </div>
          </GlassReveal>
        </div>

        <aside className="xl:col-span-4 sticky top-[calc(var(--preview-bar-h)+var(--topbar-h)+24px)] ios-card p-6 rounded-[4px] space-y-5 border-[var(--border-strong)]">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="px-2.5 py-0.5 rounded-[4px] bg-[var(--accent-soft)] text-[var(--accent)] font-bold text-[10px] tracking-[0.1em] uppercase border border-[var(--accent-border)]">
                Your Next Step
              </span>
              <button
                type="button"
                onClick={() => toggle("reserve-project")}
                aria-label={isSaved ? "Project Saved" : "Save Project"}
                title={isSaved ? "Project Saved" : "Save Project"}
                className={`rv-save-pill w-9 h-9 rounded-[4px] grid place-items-center transition rv-pressable cursor-pointer ${
                  isSaved ? "is-saved" : ""
                }`}
              >
                <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={18} />
              </button>
            </div>
            <h3 className="text-[22px] font-extrabold text-[var(--text-primary)] tracking-[-0.03em] mt-2.5">
              Experience The Reserve
            </h3>
            <p className="mt-1.5 text-[13px] text-[var(--text-secondary)] leading-relaxed">
              Receive the verified floor-plan dossier, current unit inventory and a private coastal
              walkthrough.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="p-3 rounded-[4px] rv-glass-tile">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                Starting Price
              </span>
              <strong className="block text-[15px] font-extrabold text-[var(--text-primary)] mt-0.5 tabular">
                ₹4.25 Cr
              </strong>
            </div>
            <div className="p-3 rounded-[4px] rv-glass-tile">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                Possession
              </span>
              <strong className="block text-[15px] font-extrabold text-[var(--text-primary)] mt-0.5 tabular">
                Dec 2027
              </strong>
            </div>
          </div>

          <button
            type="button"
            onClick={onEnquire}
            className="btn-ios-primary w-full h-11 rounded-[4px] text-[13px] font-bold justify-center"
          >
            <span>Request Private Viewing</span>
          </button>

          <div className="p-3.5 rounded-[4px] rv-glass-tile flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--accent)]/20 via-[var(--bg-glass-heavy)] to-[var(--accent)]/5 border border-[var(--accent-border)] text-[var(--accent)] font-extrabold text-[13px] grid place-items-center shrink-0">
              NS
            </div>
            <div>
              <strong className="block text-[13px] font-bold text-[var(--text-primary)]">
                Naina Shah
              </strong>
              <small className="text-[11px] text-[var(--text-secondary)]">
                Lead Project Advisor · Responds in ~10m
              </small>
            </div>
          </div>

          <div className="p-3 rounded-[4px] bg-[var(--emerald-soft)] border border-[var(--emerald)]/30 text-[var(--emerald)] flex items-center gap-2 text-[12px] font-bold">
            <Icon name="verified" size={18} />
            <span>RERA & Builder Title Verified</span>
          </div>
        </aside>
      </div>

      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <m.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: RV_EASE }}
            className="fixed inset-0 z-[150] bg-black/88 backdrop-blur-2xl flex flex-col justify-between p-6"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <span className="px-2.5 py-0.5 rounded-[4px] rv-accent-fill text-[11px] font-bold uppercase tracking-wider text-white">
                  {activePhoto.category}
                </span>
                <span className="text-[13px] font-bold text-white/80 tabular">
                  {lightboxIndex + 1} / {filteredGallery.length}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="h-9 px-3.5 rounded-[4px] bg-white/12 hover:bg-white/22 backdrop-blur-xl text-white text-[12px] font-bold inline-flex items-center gap-1.5 border border-white/20 cursor-pointer transition"
              >
                <Icon name="close" size={16} />
                <span>Close</span>
              </button>
            </div>

            <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + filteredGallery.length) % filteredGallery.length,
                  )
                }
                aria-label="Previous image"
                className="absolute left-2 w-11 h-11 rounded-[4px] bg-black/55 hover:bg-[var(--accent)] backdrop-blur-xl border border-white/25 text-white grid place-items-center cursor-pointer transition z-10"
              >
                <Icon name="back" size={18} />
              </button>

              <m.img
                key={activePhoto.id}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2, ease: RV_EASE }}
                src={activePhoto.image}
                alt={activePhoto.title}
                className="max-h-full max-w-full rounded-[4px] object-contain shadow-2xl border border-white/15"
              />

              <button
                type="button"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % filteredGallery.length)}
                aria-label="Next image"
                className="absolute right-2 w-11 h-11 rounded-[4px] bg-black/55 hover:bg-[var(--accent)] backdrop-blur-xl border border-white/25 text-white grid place-items-center cursor-pointer transition z-10"
              >
                <Icon name="arrow" size={18} />
              </button>
            </div>

            <div className="flex flex-col items-center gap-3">
              <div className="text-center">
                <strong className="block text-[16px] font-bold text-white">
                  {activePhoto.title}
                </strong>
                <p className="text-[13px] text-white/75">{activePhoto.caption}</p>
              </div>
              <div className="flex items-center gap-2 overflow-x-auto max-w-full pb-1">
                {filteredGallery.map((thumb, idx) => (
                  <button
                    key={thumb.id}
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className={`w-16 h-11 rounded-[4px] overflow-hidden border-2 shrink-0 cursor-pointer transition p-0 ${
                      idx === lightboxIndex
                        ? "border-[var(--accent)] scale-105"
                        : "border-white/20 opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={thumb.image}
                      alt={thumb.title}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </section>
  );
}
