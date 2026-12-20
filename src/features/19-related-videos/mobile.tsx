import { AnimatePresence, m } from "framer-motion";
import {
  Icon,
  MobileCardGridSkeleton,
  PlayButton,
  RV_EASE,
  RV_SPRING,
  SmoothImage,
  useBriefSkeleton,
} from "../../components/common";
import { useRelatedVideosController, type RelatedVideosPageProps } from "./data";

export function MobileRelatedVideos({
  saved,
  toggle,
  onBack,
  onVideo,
}: RelatedVideosPageProps) {
  const ctrl = useRelatedVideosController();
  const isFiltering = useBriefSkeleton(ctrl.selectedType);

  return (
    <section className="rv-page !pt-2 space-y-3.5">
      <header className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to project"
          className="w-8 h-8 rounded-full bg-white dark:bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)] grid place-items-center shrink-0"
        >
          <Icon name="back" size={13} />
        </button>
        <div className="min-w-0 flex-1">
          <h1 className="text-[17px] font-bold text-[var(--text-primary)] truncate">
            Related Videos
          </h1>
        </div>
      </header>

      <div className="h-9 px-3 rounded-full bg-white dark:bg-[var(--bg-elevated)] border border-[var(--border-strong)] flex items-center gap-2">
        <Icon name="search" size={13} className="text-[var(--text-tertiary)] shrink-0" />
        <input
          value={ctrl.searchQuery}
          onChange={(e) => ctrl.setSearchQuery(e.target.value)}
          placeholder="Search related videos..."
          aria-label="Search related videos"
          className="flex-1 bg-transparent border-0 focus:outline-none text-[12px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]"
        />
        {ctrl.searchQuery && (
          <button
            type="button"
            onClick={() => ctrl.setSearchQuery("")}
            aria-label="Clear search"
            className="text-[var(--text-tertiary)] bg-transparent border-0 p-0"
          >
            <Icon name="close" size={12} />
          </button>
        )}
      </div>

      <div className="-mx-4 px-4 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        {ctrl.filterTypes.map((typeLabel) => {
          const active = ctrl.selectedType === typeLabel;
          return (
            <button
              key={typeLabel}
              type="button"
              onClick={() => ctrl.setSelectedType(typeLabel)}
              className={`relative isolate h-7 px-3 rounded-full text-[11px] font-bold shrink-0 rv-pressable ${
                active
                  ? "text-white"
                  : "rv-glass-pill text-[var(--text-secondary)]"
              }`}
            >
              {active && (
                <m.span
                  layoutId="related-videos-mobile-tab"
                  transition={RV_SPRING}
                  className="absolute inset-0 z-0 rounded-full bg-[#c81e32]"
                />
              )}
              <span className="relative z-10">{typeLabel}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {isFiltering ? (
          <m.div
            key="mobile-related-skeleton"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
          >
            <MobileCardGridSkeleton count={3} />
          </m.div>
        ) : ctrl.filteredVideos.length === 0 ? (
          <m.div
            key="mobile-related-empty"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: RV_EASE }}
            className="ios-card p-6 text-center text-[12px] text-[var(--text-secondary)]"
          >
            No matching videos found.
          </m.div>
        ) : (
          <m.div
            key={`mobile-related-${ctrl.selectedType}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="space-y-3"
          >
            {ctrl.filteredVideos.map((entry, idx) => {
              const playing = ctrl.activeVideoId === entry.uniqueId;
              const isSaved = saved.has(entry.uniqueId);
              return (
                <m.article
                  key={entry.uniqueId}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, delay: Math.min(idx * 0.03, 0.16), ease: RV_EASE }}
                  className="ios-card rounded-[8px] overflow-hidden"
                >
                  <div className="relative aspect-[16/9] bg-black">
                    {playing ? (
                      <video
                        src={entry.vid.videoSrc}
                        poster={entry.vid.image}
                        autoPlay
                        controls
                        playsInline
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => ctrl.setActiveVideoId(entry.uniqueId)}
                        className="w-full h-full block p-0 border-0 relative"
                      >
                        <SmoothImage
                          src={entry.vid.image}
                          alt={entry.vid.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/30" />
                        <span className="absolute inset-0 grid place-items-center">
                          <PlayButton small />
                        </span>
                        <span className="absolute top-2 left-2 px-2 py-0.5 rounded-[4px] bg-[#11131a]/80 backdrop-blur-md text-white text-[10px] font-bold">
                          {entry.project.propertyTypeLabel}
                        </span>
                        <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-[4px] bg-black/75 backdrop-blur-md text-white text-[10px] font-bold tabular">
                          {entry.vid.duration}
                        </span>
                      </button>
                    )}
                  </div>

                  <div className="p-3.5 space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#c81e32] dark:text-[#ff7a85] truncate">
                        {entry.vid.category} · {entry.project.city}
                      </span>
                      <m.button
                        type="button"
                        whileTap={{ scale: 0.86 }}
                        onClick={() => toggle(entry.uniqueId)}
                        aria-label={isSaved ? "Remove saved video" : "Save video"}
                        className={`w-7 h-7 rounded-full grid place-items-center shrink-0 ${
                          isSaved
                            ? "bg-[#2563eb] text-white"
                            : "bg-[#f8fafc] dark:bg-white/[0.06] text-[var(--text-secondary)]"
                        }`}
                      >
                        <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={12} />
                      </m.button>
                    </div>
                    <strong className="block text-[13.5px] font-bold text-[var(--text-primary)]">
                      {entry.vid.title}
                    </strong>
                    <p className="text-[11.5px] text-[var(--text-secondary)] line-clamp-2">
                      {entry.vid.summary}
                    </p>
                    <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold text-[var(--text-primary)] truncate">
                        {entry.project.title} · {entry.project.price}
                      </span>
                      <button
                        type="button"
                        onClick={() => ctrl.openProject(entry.project.id)}
                        className="h-7 px-3 rounded-full bg-[#c81e32] text-white text-[11px] font-bold inline-flex items-center justify-center shrink-0 rv-pressable"
                      >
                        View Project
                      </button>
                    </div>
                  </div>
                </m.article>
              );
            })}
          </m.div>
        )}
      </AnimatePresence>
    </section>
  );
}
