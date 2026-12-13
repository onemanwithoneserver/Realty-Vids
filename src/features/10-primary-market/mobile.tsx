import { m } from "framer-motion";
import { Icon, RV_SPRING } from "../../components/common";
import { type RealEstateProject } from "../../lib/project-catalog";
import { useProjectListingState, type PrimaryResultsProps } from "./data";

export function MobilePrimaryMarket({
  saved,
  toggle,
  onBack,
  onProject,
  onVideo,
  onFilters,
  onEnquire,
  onConfigure,
}: PrimaryResultsProps) {
  const state = useProjectListingState();
  const { config } = state;
  const cardCfg = config.listingCard;
  const agentCfg = config.agent;

  const openVideoModal = (project: RealEstateProject) => {
    onVideo({
      title: project.title,
      creator: project.builderName,
      creatorMeta: `${project.location} · ${project.price}`,
      poster: project.thumbnail,
      eyebrow: `${project.propertyTypeLabel.toUpperCase()} · ${project.videoDuration}`,
      videoSrc: project.videoSrc,
    });
  };

  return (
    <section className="rv-page-mobile space-y-4">
      <header className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back"
            className="w-8 h-8 rounded-full rv-glass-tile border border-[var(--border-subtle)] text-[var(--text-primary)] grid place-items-center shrink-0"
          >
            <Icon name="back" size={13} />
          </button>
          <h1 className="text-[18px] font-bold text-[var(--text-primary)] truncate">
            Projects Directory
          </h1>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onFilters}
            aria-label="Filters"
            className="w-8 h-8 rounded-full rv-glass-tile border border-[var(--border-subtle)] text-[var(--text-primary)] grid place-items-center"
          >
            <Icon name="filter" size={14} />
          </button>
          {onConfigure && (
            <button
              type="button"
              onClick={onConfigure}
              aria-label="Project Configuration"
              className="h-8 px-2.5 rounded-full bg-[#11131a] dark:bg-white text-white dark:text-[#11131a] text-[11px] font-bold inline-flex items-center gap-1"
            >
              <Icon name="settings" size={13} />
              <span>Config</span>
            </button>
          )}
        </div>
      </header>

      <div className="h-9 px-3 rounded-full rv-glass-tile border border-[var(--border-subtle)] flex items-center gap-2">
        <Icon name="search" size={14} className="text-[var(--text-tertiary)] shrink-0" />
        <input
          value={state.searchQuery}
          onChange={(e) => state.setSearchQuery(e.target.value)}
          placeholder="Search projects, locations, types..."
          className="flex-1 bg-transparent border-0 focus:outline-none text-[12.5px] font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]"
        />
      </div>

      <div className="-mx-3 px-3 flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
        <button
          type="button"
          onClick={() => state.setSelectedType("all")}
          className={`relative isolate h-8 px-3.5 rounded-full text-[11.5px] shrink-0 ${
            state.selectedType === "all"
              ? "text-white font-bold"
              : "rv-glass-pill text-[var(--text-secondary)] font-medium"
          }`}
        >
          {state.selectedType === "all" && (
            <m.span
              layoutId="mobile-proj-type"
              transition={RV_SPRING}
              className="absolute inset-0 z-0 rounded-full bg-[#c81e32]"
            />
          )}
          <span className="relative z-10">All Types</span>
        </button>

        {state.enabledTypes.map((typeItem) => {
          const active = state.selectedType === typeItem.id;
          return (
            <button
              key={typeItem.id}
              type="button"
              onClick={() => state.setSelectedType(typeItem.id)}
              className={`relative isolate h-8 px-3 rounded-full text-[11.5px] shrink-0 ${
                active
                  ? "text-white font-bold"
                  : "rv-glass-pill text-[var(--text-secondary)] font-medium"
              }`}
            >
              {active && (
                <m.span
                  layoutId="mobile-proj-type"
                  transition={RV_SPRING}
                  className="absolute inset-0 z-0 rounded-full bg-[#c81e32]"
                />
              )}
              <span className="relative z-10">{typeItem.pluralLabel}</span>
            </button>
          );
        })}
      </div>

      <div className="space-y-4">
        {state.filteredProjects.map((project) => {
          const isSaved = saved.has(project.id);
          const isPlaying = state.playingId === project.id;
          const visibleHighlights = project.highlights.slice(0, Math.min(2, cardCfg.maxHighlights));

          return (
            <article
              key={project.id}
              onClick={() => state.openProjectDetail(project, onProject)}
              className="ios-card overflow-hidden border border-[var(--border-subtle)] cursor-pointer"
            >
              <div className="relative aspect-[16/10] bg-black">
                {isPlaying && cardCfg.showVideoPreview ? (
                  <div className="relative w-full h-full" onClick={(e) => e.stopPropagation()}>
                    <video
                      src={project.videoSrc}
                      poster={project.thumbnail}
                      autoPlay
                      muted
                      loop
                      playsInline
                      controls
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => state.setPlayingId(null)}
                      aria-label="Close video"
                      className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-black/75 text-white grid place-items-center"
                    >
                      <Icon name="close" size={13} />
                    </button>
                  </div>
                ) : (
                  <>
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/35 pointer-events-none" />
                    <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                      {cardCfg.showType && (
                        <span className="px-2 py-0.5 rounded-[4px] bg-[#11131a]/85 text-white text-[10px] font-bold uppercase">
                          {project.propertyTypeLabel}
                        </span>
                      )}
                      {cardCfg.showThumbnailBadge && (
                        <span className="px-2 py-0.5 rounded-[4px] bg-[#0d7a3e] text-white text-[10px] font-bold">
                          {project.primaryApprovalBadge}
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggle(project.id);
                      }}
                      aria-label="Save project"
                      className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full grid place-items-center border ${
                        isSaved
                          ? "rv-save-fill border-white/60 text-white shadow-[var(--save-glow)]"
                          : "bg-black/55 border-white/25 text-white"
                      }`}
                    >
                      <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={15} />
                    </button>
                    {cardCfg.showVideoPreview && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (config.media.enableInlineVideoPreview) {
                            state.setPlayingId(project.id);
                          } else {
                            openVideoModal(project);
                          }
                        }}
                        className="absolute bottom-2.5 left-2.5 h-8 px-3 rounded-full bg-black/70 border border-white/25 text-white text-[11px] font-bold inline-flex items-center gap-1.5"
                      >
                        <Icon name="playTriangle" size={12} />
                        <span>
                          Video · {project.videoDuration} ({project.videoCount})
                        </span>
                      </button>
                    )}
                  </>
                )}
              </div>

              <div className="p-3.5 space-y-3">
                <div>
                  <span className="text-[10.5px] font-bold uppercase tracking-wider text-[var(--accent)]">
                    {project.builderName}
                    {cardCfg.showLocation ? ` · ${project.location}` : ""}
                  </span>
                  <div className="flex items-baseline justify-between gap-2 mt-0.5">
                    <h2 className="text-[16.5px] font-bold text-[var(--text-primary)] leading-snug">
                      {project.title}
                    </h2>
                    {cardCfg.showPrice && (
                      <strong className="text-[14.5px] font-bold text-[#c81e32] shrink-0 tabular">
                        {project.price}
                      </strong>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 p-2.5 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] text-[11px]">
                  {cardCfg.showArea && (
                    <div className="min-w-0">
                      <span className="block text-[9.5px] font-bold uppercase text-[var(--text-tertiary)]">
                        Area
                      </span>
                      <strong className="font-bold text-[var(--text-primary)] truncate block">
                        {project.area}
                      </strong>
                    </div>
                  )}
                  {cardCfg.showStatus && (
                    <div className="min-w-0">
                      <span className="block text-[9.5px] font-bold uppercase text-[var(--text-tertiary)]">
                        Status
                      </span>
                      <strong className="font-bold text-[#0d7a3e] dark:text-[#34d399] truncate block">
                        {project.status}
                      </strong>
                    </div>
                  )}
                  <div className="min-w-0">
                    <span className="block text-[9.5px] font-bold uppercase text-[var(--text-tertiary)]">
                      Possession
                    </span>
                    <strong className="font-bold text-[var(--text-primary)] truncate block">
                      {project.possession}
                    </strong>
                  </div>
                </div>

                {cardCfg.showHighlights && visibleHighlights.length > 0 && (
                  <div className="space-y-1">
                    {visibleHighlights.map((h) => (
                      <div
                        key={h}
                        className="flex items-center gap-1.5 text-[11.5px] text-[var(--text-secondary)]"
                      >
                        <Icon
                          name="check"
                          size={11}
                          className="text-[#0d7a3e] dark:text-[#34d399] shrink-0"
                        />
                        <span className="truncate">{h}</span>
                      </div>
                    ))}
                  </div>
                )}

                {cardCfg.showAgentDetails && (
                  <div className="pt-2.5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      {agentCfg.showAvatar && (
                        <img
                          src={project.agent.avatar}
                          alt={project.agent.name}
                          className="w-8 h-8 rounded-full object-cover object-top shrink-0"
                        />
                      )}
                      <div className="min-w-0">
                        <strong className="block text-[12px] font-bold text-[var(--text-primary)] truncate">
                          {project.agent.name}
                        </strong>
                        <span className="block text-[10px] text-[var(--text-tertiary)] truncate">
                          {project.agent.agency}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {cardCfg.showEnquireButton && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (onEnquire) onEnquire();
                            else state.openProjectDetail(project, onProject);
                          }}
                          className="h-8 px-3 rounded-full border border-[var(--border-strong)] text-[11px] font-bold text-[var(--text-primary)]"
                        >
                          {cardCfg.secondaryCtaLabel}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          state.openProjectDetail(project, onProject);
                        }}
                        className="h-8 px-3 rounded-full bg-[#c81e32] text-white text-[11px] font-bold"
                      >
                        {cardCfg.primaryCtaLabel}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
