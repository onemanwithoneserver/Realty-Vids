import { m, useReducedMotion } from "framer-motion";
import { Icon, PlayButton, RV_EASE, RV_SPRING } from "../../components/common";
import { type RealEstateProject } from "../../lib/project-catalog";
import { ALL_VIEWER_ROLES } from "../../lib/project-config-store";
import { useProjectListingState, type PrimaryResultsProps } from "./data";

export function DesktopPrimaryMarket({
  saved,
  toggle,
  onBack,
  onProject,
  onVideo,
  onFilters,
  onEnquire,
  onConfigure,
}: PrimaryResultsProps) {
  const reduceMotion = useReducedMotion();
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

  const isGridLayout = cardCfg.layout === "grid";

  return (
    <section className="rv-page space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4 pb-2 border-b border-[var(--border-subtle)]">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back"
            className="w-9 h-9 rounded-full rv-glass-tile border border-[var(--border-subtle)] hover:border-[var(--accent-border)] text-[var(--text-primary)] grid place-items-center cursor-pointer transition rv-pressable shrink-0"
          >
            <Icon name="back" size={14} />
          </button>
          <h1 className="text-[24px] xl:text-[28px] font-bold tracking-[-0.02em] text-[var(--text-primary)] leading-tight">
            Projects Directory
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="h-9 px-3 rounded-full rv-glass-tile border border-[var(--border-subtle)] flex items-center gap-2">
            <Icon name="search" size={14} className="text-[var(--text-tertiary)] shrink-0" />
            <input
              value={state.searchQuery}
              onChange={(e) => state.setSearchQuery(e.target.value)}
              placeholder="Search project, city, builder..."
              aria-label="Search projects"
              className="w-48 bg-transparent border-0 focus:outline-none text-[12.5px] font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]"
            />
          </div>

          <div className="inline-flex items-center p-0.5 rounded-full rv-glass-tile border border-[var(--border-subtle)]">
            {ALL_VIEWER_ROLES.map((r) => {
              const active = config.detailDisplay.activePreviewRole === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() =>
                    state.updateConfig((prev) => ({
                      ...prev,
                      detailDisplay: { ...prev.detailDisplay, activePreviewRole: r.id },
                    }))
                  }
                  className={`h-7 px-2.5 rounded-full text-[11px] font-bold cursor-pointer transition ${
                    active
                      ? "bg-[#c81e32] text-white"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {r.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onFilters}
            className="h-9 px-3.5 rounded-full rv-glass-pill text-[12px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer rv-pressable"
          >
            <Icon name="filter" size={14} />
            <span>Filters</span>
          </button>

          {onConfigure && (
            <button
              type="button"
              onClick={onConfigure}
              className="h-9 px-3.5 rounded-full bg-[#11131a] dark:bg-white text-white dark:text-[#11131a] text-[12px] font-bold inline-flex items-center gap-1.5 cursor-pointer rv-pressable transition"
            >
              <Icon name="settings" size={14} />
              <span>Project Configuration</span>
            </button>
          )}
        </div>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5"
          role="tablist"
          aria-label="Filter by property type"
        >
          <button
            type="button"
            role="tab"
            aria-selected={state.selectedType === "all"}
            onClick={() => state.setSelectedType("all")}
            className={`relative isolate h-9 px-4 rounded-full text-[12.5px] shrink-0 cursor-pointer transition rv-pressable ${
              state.selectedType === "all"
                ? "text-white font-bold"
                : "rv-glass-pill text-[var(--text-secondary)] font-medium hover:text-[var(--text-primary)]"
            }`}
          >
            {state.selectedType === "all" && (
              <m.span
                layoutId="proj-type-pill"
                transition={RV_SPRING}
                className="absolute inset-0 z-0 rounded-full bg-[#c81e32]"
              />
            )}
            <span className="relative z-10">All Property Types</span>
          </button>

          {state.enabledTypes.map((typeItem) => {
            const active = state.selectedType === typeItem.id;
            return (
              <button
                key={typeItem.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => state.setSelectedType(typeItem.id)}
                className={`relative isolate h-9 px-3.5 rounded-full text-[12.5px] shrink-0 cursor-pointer transition rv-pressable ${
                  active
                    ? "text-white font-bold"
                    : "rv-glass-pill text-[var(--text-secondary)] font-medium hover:text-[var(--text-primary)]"
                }`}
              >
                {active && (
                  <m.span
                    layoutId="proj-type-pill"
                    transition={RV_SPRING}
                    className="absolute inset-0 z-0 rounded-full bg-[#c81e32]"
                  />
                )}
                <span className="relative z-10">{typeItem.pluralLabel}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {state.cities.map((city) => {
            const active = state.selectedCity === city;
            return (
              <button
                key={city}
                type="button"
                onClick={() => state.setSelectedCity(city)}
                className={`h-8 px-3 rounded-[4px] text-[11.5px] font-bold border transition cursor-pointer ${
                  active
                    ? "bg-[#c81e32]/10 border-[#c81e32]/35 text-[#c81e32] dark:text-[#ff7a85]"
                    : "bg-transparent border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {city}
              </button>
            );
          })}
        </div>
      </div>

      {state.filteredProjects.length === 0 ? (
        <div className="ios-card p-10 text-center space-y-3">
          <p className="text-[15px] font-bold text-[var(--text-primary)]">
            No matching projects for the selected property type or filter.
          </p>
          <p className="text-[12.5px] text-[var(--text-secondary)]">
            This property type is active in your Project Configuration and ready for live inventory.
          </p>
          <button
            type="button"
            onClick={() => {
              state.setSelectedType("all");
              state.setSelectedCity("All");
              state.setSearchQuery("");
            }}
            className="h-9 px-4 rounded-full bg-[#c81e32] text-white text-[12.5px] font-bold cursor-pointer"
          >
            Show All Projects
          </button>
        </div>
      ) : (
        <div
          className={
            isGridLayout
              ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
              : "space-y-5"
          }
        >
          {state.filteredProjects.map((project) => {
            const isSaved = saved.has(project.id);
            const isInlinePlaying = state.playingId === project.id;
            const summaryCustomFields = state.getSummaryCustomFields(project);
            const visibleHighlights = project.highlights.slice(0, cardCfg.maxHighlights);

            return (
              <m.article
                key={project.id}
                onClick={() => state.openProjectDetail(project, onProject)}
                whileHover={reduceMotion ? undefined : { y: -2 }}
                transition={{ duration: 0.2, ease: RV_EASE }}
                className={`group ios-card overflow-hidden cursor-pointer border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition ${
                  isGridLayout ? "flex flex-col" : "grid grid-cols-1 lg:grid-cols-12"
                }`}
              >
                <div
                  className={`relative bg-[#0d1018] overflow-hidden ${
                    isGridLayout ? "aspect-[16/10]" : "lg:col-span-5 min-h-[280px]"
                  }`}
                >
                  {isInlinePlaying && cardCfg.showVideoPreview && config.media.enableInlineVideoPreview ? (
                    <div
                      className="relative w-full h-full"
                      onClick={(e) => e.stopPropagation()}
                    >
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
                        aria-label="Close inline preview"
                        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/70 text-white grid place-items-center cursor-pointer"
                      >
                        <Icon name="close" size={14} />
                      </button>
                    </div>
                  ) : (
                    <>
                      <img
                        src={project.thumbnail}
                        alt={project.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-500"
                      />
                      <div className="absolute inset-0 bg-black/35 pointer-events-none" />

                      <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
                        {cardCfg.showType && (
                          <span className="px-2.5 py-1 rounded-[4px] bg-[#11131a]/85 text-white text-[10.5px] font-bold uppercase tracking-wider border border-white/15">
                            {project.propertyTypeLabel}
                          </span>
                        )}
                        {cardCfg.showThumbnailBadge && (
                          <span className="px-2.5 py-1 rounded-[4px] bg-[#0d7a3e] text-white text-[10.5px] font-bold inline-flex items-center gap-1">
                            <Icon name="verified" size={11} />
                            <span>{project.primaryApprovalBadge}</span>
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggle(project.id);
                        }}
                        aria-label={isSaved ? "Remove saved project" : "Save project"}
                        className={`absolute top-3 right-3 w-9 h-9 rounded-full grid place-items-center border transition cursor-pointer ${
                          isSaved
                            ? "rv-save-fill border-white/60 text-white shadow-[var(--save-glow)]"
                            : "bg-black/55 border-white/25 text-white hover:bg-black/75 hover:text-[#93c5fd]"
                        }`}
                      >
                        <Icon name={isSaved ? "bookmarkFilled" : "bookmark"} size={16} />
                      </button>

                      {cardCfg.showVideoPreview && (
                        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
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
                            className="h-9 pl-1.5 pr-3.5 rounded-full bg-black/70 hover:bg-[#c81e32] border border-white/25 text-white text-[12px] font-bold inline-flex items-center gap-2 transition cursor-pointer"
                          >
                            <span className="scale-75 -ml-0.5">
                              <PlayButton small />
                            </span>
                            <span>
                              Preview Film · {project.videoDuration} ({project.videoCount})
                            </span>
                          </button>

                          {config.media.showHdBadge && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                openVideoModal(project);
                              }}
                              className="px-2 py-1 rounded-[4px] bg-black/70 border border-white/20 text-white text-[10px] font-bold uppercase cursor-pointer hover:bg-black/90"
                            >
                              4K Fullscreen
                            </button>
                          )}
                        </div>
                      )}
                    </>
                  )}
                </div>

                <div
                  className={`${
                    isGridLayout ? "p-5 flex-1" : "lg:col-span-7 p-5 xl:p-6"
                  } flex flex-col justify-between gap-4`}
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent)]">
                            {project.builderName}
                          </span>
                          {cardCfg.showLocation && (
                            <span className="text-[12px] text-[var(--text-secondary)]">
                              · {project.location}, {project.city}
                            </span>
                          )}
                        </div>
                        <h2 className="mt-1 text-[20px] xl:text-[22px] font-bold tracking-[-0.02em] text-[var(--text-primary)] group-hover:text-[var(--accent)] transition leading-snug">
                          {project.title}
                        </h2>
                      </div>

                      {cardCfg.showPrice && (
                        <div className="text-right shrink-0">
                          <div className="text-[20px] font-bold text-[var(--text-primary)] tabular leading-tight">
                            {project.price}
                          </div>
                          <span className="text-[11px] font-medium text-[var(--text-tertiary)] tabular">
                            {project.pricePerSqFt}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 p-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)]">
                      {cardCfg.showType && (
                        <div>
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                            Type
                          </span>
                          <strong className="text-[12.5px] font-bold text-[var(--text-primary)]">
                            {project.propertyTypeLabel}
                          </strong>
                        </div>
                      )}
                      {cardCfg.showArea && (
                        <div>
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                            Area
                          </span>
                          <strong className="text-[12.5px] font-bold text-[var(--text-primary)] tabular">
                            {project.area}
                          </strong>
                        </div>
                      )}
                      {cardCfg.showStatus && (
                        <div>
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                            Status
                          </span>
                          <strong className="text-[12.5px] font-bold text-[#0d7a3e] dark:text-[#34d399]">
                            {project.status}
                          </strong>
                        </div>
                      )}
                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                          Possession
                        </span>
                        <strong className="text-[12.5px] font-bold text-[var(--text-primary)]">
                          {project.possession}
                        </strong>
                      </div>
                      {summaryCustomFields.map((cf) => {
                        const val = project.customFieldValues[cf.key] || cf.defaultValue;
                        return (
                          <div key={cf.id}>
                            <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                              {cf.label}
                            </span>
                            <strong className="text-[12px] font-bold text-[var(--text-primary)] truncate block">
                              {val}
                            </strong>
                          </div>
                        );
                      })}
                    </div>

                    {cardCfg.showHighlights && visibleHighlights.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {visibleHighlights.map((highlight) => (
                          <span
                            key={highlight}
                            className="px-2.5 py-1 rounded-[4px] bg-white dark:bg-white/[0.04] border border-[var(--border-subtle)] text-[11.5px] font-medium text-[var(--text-secondary)] inline-flex items-center gap-1.5"
                          >
                            <Icon
                              name="check"
                              size={11}
                              className="text-[#0d7a3e] dark:text-[#34d399] shrink-0"
                            />
                            <span>{highlight}</span>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
                    {cardCfg.showAgentDetails ? (
                      <div className="flex items-center gap-2.5 min-w-0">
                        {agentCfg.showAvatar && (
                          <img
                            src={project.agent.avatar}
                            alt={project.agent.name}
                            className="w-9 h-9 rounded-full object-cover object-top ring-1 ring-black/10 dark:ring-white/15 shrink-0"
                          />
                        )}
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <strong className="text-[12.5px] font-bold text-[var(--text-primary)] truncate">
                              {project.agent.name}
                            </strong>
                            {project.agent.verified && (
                              <Icon
                                name="verified"
                                size={12}
                                className="text-[#0d7a3e] dark:text-[#34d399] shrink-0"
                              />
                            )}
                            {agentCfg.showRating && (
                              <span className="text-[11px] font-bold text-[#b45309] dark:text-[#fbbf24]">
                                ★ {project.agent.rating}
                              </span>
                            )}
                          </div>
                          <span className="block text-[11px] text-[var(--text-tertiary)] truncate">
                            {agentCfg.showAgency ? project.agent.agency : project.agent.role}
                            {agentCfg.showReraId ? ` · RERA ${project.agent.reraId}` : ""}
                            {agentCfg.showResponseTime ? ` · ${project.agent.responseTime}` : ""}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <span className="text-[11.5px] font-medium text-[var(--text-tertiary)]">
                        RERA {project.reraNumber}
                      </span>
                    )}

                    <div className="flex items-center gap-2 shrink-0">
                      {cardCfg.showEnquireButton && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (onEnquire) onEnquire();
                            else state.openProjectDetail(project, onProject);
                          }}
                          className="h-9 px-4 rounded-full bg-white dark:bg-white/[0.06] border border-[var(--border-strong)] hover:border-[#c81e32] text-[12px] font-bold text-[var(--text-primary)] hover:text-[#c81e32] transition cursor-pointer rv-pressable"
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
                        className="h-9 px-4 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white text-[12px] font-bold inline-flex items-center gap-1.5 transition cursor-pointer rv-pressable"
                      >
                        <span>{cardCfg.primaryCtaLabel}</span>
                        <Icon name="arrow" size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              </m.article>
            );
          })}
        </div>
      )}
    </section>
  );
}
