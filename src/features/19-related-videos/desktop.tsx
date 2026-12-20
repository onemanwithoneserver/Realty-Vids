import { AnimatePresence, m } from "framer-motion";
import {
  DesktopCardGridSkeleton,
  Icon,
  PlayButton,
  RV_EASE,
  RV_SPRING,
  SmoothImage,
  useBriefSkeleton,
} from "../../components/common";
import { useRelatedVideosController, type RelatedVideosPageProps } from "./data";

export function DesktopRelatedVideos({
  saved,
  toggle,
  onBack,
  onVideo,
}: RelatedVideosPageProps) {
  const ctrl = useRelatedVideosController();
  const isFiltering = useBriefSkeleton(ctrl.selectedType);

  return (
    <section className="rv-page space-y-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to project"
            className="w-9 h-9 rounded-full bg-white dark:bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--accent-border)] hover:text-[var(--accent)] grid place-items-center cursor-pointer transition rv-pressable shrink-0"
          >
            <Icon name="back" size={14} />
          </button>
          <div className="min-w-0">
            <h1 className="text-[22px] font-bold tracking-[-0.02em] text-[var(--text-primary)] truncate">
              Related Videos
            </h1>
          </div>
        </div>

        <div className="h-9 px-3 rounded-full bg-white dark:bg-[var(--bg-elevated)] border border-[var(--border-strong)] focus-within:border-[#c81e32] flex items-center gap-2 w-full sm:w-[270px] transition">
          <Icon name="search" size={14} className="text-[var(--text-tertiary)] shrink-0" />
          <input
            value={ctrl.searchQuery}
            onChange={(e) => ctrl.setSearchQuery(e.target.value)}
            placeholder="Search videos or locations..."
            aria-label="Search related videos"
            className="flex-1 bg-transparent border-0 focus:outline-none text-[12.5px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]"
          />
          {ctrl.searchQuery && (
            <button
              type="button"
              onClick={() => ctrl.setSearchQuery("")}
              aria-label="Clear search"
              className="text-[var(--text-tertiary)] hover:text-[var(--text-primary)] cursor-pointer bg-transparent border-0 p-0"
            >
              <Icon name="close" size={12} />
            </button>
          )}
        </div>
      </header>

      <div className="flex flex-wrap items-center gap-1.5">
        {ctrl.filterTypes.map((typeLabel) => {
          const active = ctrl.selectedType === typeLabel;
          return (
            <button
              key={typeLabel}
              type="button"
              onClick={() => ctrl.setSelectedType(typeLabel)}
              className={`relative isolate h-8 px-3.5 rounded-full text-[12px] font-bold cursor-pointer transition rv-pressable ${
                active
                  ? "text-white"
                  : "rv-glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {active && (
                <m.span
                  layoutId="related-videos-desktop-tab"
                  transition={RV_SPRING}
                  className="absolute inset-0 z-0 rounded-full bg-[#c81e32] shadow-[var(--accent-glow)]"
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
            key="related-skeleton"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
          >
            <DesktopCardGridSkeleton count={6} columns="grid-cols-1 md:grid-cols-2 xl:grid-cols-3" />
          </m.div>
        ) : ctrl.filteredVideos.length === 0 ? (
          <m.div
            key="related-empty"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: RV_EASE }}
            className="ios-card p-10 text-center space-y-2"
          >
            <strong className="block text-[14px] font-bold text-[var(--text-primary)]">
              No matching videos found
            </strong>
            <p className="text-[12.5px] text-[var(--text-secondary)]">
              Try clearing your search or selecting another property category.
            </p>
          </m.div>
        ) : (
          <m.div
            key={`related-grid-${ctrl.selectedType}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
          >
            {ctrl.filteredVideos.map((entry, idx) => {
              const playing = ctrl.activeVideoId === entry.uniqueId;
              const isSaved = saved.has(entry.uniqueId);
              return (
                <m.article
                  key={entry.uniqueId}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.24, delay: Math.min(idx * 0.03, 0.2), ease: RV_EASE }}
                  className="ios-card rounded-[8px] overflow-hidden flex flex-col justify-between hover:border-[var(--accent-border)]"
                >
                  <div>
                    <div className="relative aspect-[16/9] bg-black overflow-hidden">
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
                          className="w-full h-full block p-0 border-0 cursor-pointer relative group"
                        >
                          <SmoothImage
                            src={entry.vid.image}
                            alt={entry.vid.title}
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-500"
                          />
                          <div className="absolute inset-0 bg-black/30" />
                          <span className="absolute inset-0 grid place-items-center">
                            <PlayButton small />
                          </span>
                          <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-[4px] bg-[#11131a]/80 backdrop-blur-md text-white text-[10px] font-bold">
                            {entry.project.propertyTypeLabel}
                          </span>
                          <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-[4px] bg-black/75 backdrop-blur-md text-white text-[10.5px] font-bold tabular">
                            {entry.vid.duration}
                          </span>
                        </button>
                      )}
                    </div>

                    <div className="p-4 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#c81e32] dark:text-[#ff7a85] truncate">
                          {entry.vid.category} · {entry.project.city}
                        </span>
                        <m.button
                          type="button"
                          whileTap={{ scale: 0.86 }}
                          onClick={() => toggle(entry.uniqueId)}
                          aria-label={isSaved ? "Remove saved video" : "Save video"}
                          className={`w-7 h-7 rounded-full grid place-items-center cursor-pointer transition shrink-0 ${
                            isSaved
                              ? "bg-[#2563eb] text-white"
                              : "bg-[#f8fafc] dark:bg-white/[0.06] text-[var(--text-secondary)] hover:text-[#2563eb]"
                          }`}
                        >
                          <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={13} />
                        </m.button>
                      </div>
                      <strong className="block text-[14.5px] font-bold text-[var(--text-primary)] leading-snug">
                        {entry.vid.title}
                      </strong>
                      <p className="text-[12px] text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                        {entry.vid.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 py-3 border-t border-[var(--border-subtle)] bg-[#f8fafc]/70 dark:bg-white/[0.02] flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <strong className="block text-[12px] font-bold text-[var(--text-primary)] truncate">
                        {entry.project.title}
                      </strong>
                      <span className="block text-[11px] text-[var(--text-tertiary)] truncate">
                        {entry.project.location} · {entry.project.price}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => ctrl.openProject(entry.project.id)}
                      className="h-8 px-3.5 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white text-[11.5px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition rv-pressable shrink-0"
                    >
                      <span>View Project</span>
                    </button>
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
