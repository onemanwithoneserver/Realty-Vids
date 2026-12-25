import { useEffect, useRef } from "react";
import { AnimatePresence, m } from "framer-motion";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import {
  Icon,
  Modern3DTabIcon,
  RV_EASE,
  RV_SPRING,
} from "../../../components/common";
import { useHorizontalTabOverflow } from "../../12-project-detail/data";
import { getTab3DIcon } from "../../12-project-detail/sections/data";
import {
  CreateProjectPhaseBar,
  getBlueprintByType,
  ProjectMediaUploadPhase,
  ProjectSectionFields,
  ProjectSectionSkeleton,
  PROPERTY_TYPE_BLUEPRINTS,
  PropertyTypeDropdown,
  useProjectConfigurationStudio,
  type SettingsProjectConfigurationProps,
} from "./data";

function GridIcon({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

function ListIcon({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="8" y1="6" x2="21" y2="6" />
      <line x1="8" y1="12" x2="21" y2="12" />
      <line x1="8" y1="18" x2="21" y2="18" />
      <circle cx="4" cy="6" r="1" fill="currentColor" />
      <circle cx="4" cy="12" r="1" fill="currentColor" />
      <circle cx="4" cy="18" r="1" fill="currentColor" />
    </svg>
  );
}

export function DesktopSettingsProjectConfiguration({
  onFeedback,
  onPreviewProject,
}: SettingsProjectConfigurationProps) {
  const s = useProjectConfigurationStudio(onFeedback, onPreviewProject);
  const topAnchorRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const tabOverflow = useHorizontalTabOverflow(
    `${s.mode}-${s.draft?.propertyType ?? ""}-${s.activeTabs.length}-${s.activeTabId}`,
  );
  const { updateOverflow } = tabOverflow;

  useEffect(() => {
    if (s.mode !== "editor") return;
    const activeEl = tabRefs.current[s.activeTabId];
    activeEl?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    updateOverflow();
    const timer = window.setTimeout(updateOverflow, 360);
    return () => window.clearTimeout(timer);
  }, [s.mode, s.activeTabId, updateOverflow]);

  useEffect(() => {
    if (!s.sectionLoading) return;
    topAnchorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [s.sectionLoading, s.activeTabId]);

  const scrollToTop = () => {
    topAnchorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div ref={topAnchorRef} className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          {s.mode !== "browse" && (
            <button
              type="button"
              onClick={() => {
                if (s.mode === "editor" && s.editingIsNew) {
                  s.goToUploadMediaPhase();
                } else if (s.mode === "upload-media") {
                  s.setMode("pick-type");
                } else {
                  s.cancelFlow();
                }
              }}
              aria-label="Back"
              className="w-8.5 h-8.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] hover:bg-[#e2e8f0] dark:hover:bg-white/[0.12] text-[var(--text-primary)] inline-flex items-center justify-center cursor-pointer transition rv-pressable shrink-0"
            >
              <Icon name="back" size={14} />
            </button>
          )}
          <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
            Project Configuration
          </h2>
        </div>

        {s.mode === "browse" && (
          <button
            type="button"
            onClick={s.startAddFlow}
            className="h-9 px-4 rounded-full text-[12.5px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition rv-pressable bg-[#c81e32] hover:bg-[#ad1729] text-white shadow-[0_6px_18px_rgba(200,30,50,0.24)]"
          >
            <Icon name="plus" size={14} />
            <span>Add Project</span>
          </button>
        )}
      </div>

      {s.editingIsNew && s.mode !== "browse" && (
        <div className="pt-0.5">
          <CreateProjectPhaseBar
            mode={s.mode}
            onSelectPhase={(phase) => {
              if (phase === "pick-type") {
                s.setMode("pick-type");
              } else if (phase === "upload-media") {
                s.goToUploadMediaPhase();
              } else {
                s.goToInfoStepperPhase();
              }
            }}
          />
        </div>
      )}

      <AnimatePresence mode="wait">
        {s.mode === "pick-type" && (
          <m.div
            key="pick-type"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: RV_EASE }}
            className="space-y-4 pt-1"
          >
            <h3 className="text-[16px] font-medium tracking-[-0.01em] text-[var(--text-primary)]">
              Select Property Type
            </h3>

            <div
              role="listbox"
              aria-label="Property types"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5"
            >
              {PROPERTY_TYPE_BLUEPRINTS.map((bp) => {
                const selected = s.pendingTypeId === bp.id;
                return (
                  <m.div
                    key={bp.id}
                    role="option"
                    aria-selected={selected}
                    tabIndex={0}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.99 }}
                    transition={RV_SPRING}
                    onClick={() => s.setPendingTypeId(bp.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        s.setPendingTypeId(bp.id);
                      }
                    }}
                    className={`group text-left p-5 rounded-[8px] border transition-all duration-200 cursor-pointer flex items-center gap-3.5 focus:outline-none ${
                      selected
                        ? "bg-[#c81e32]/[0.04] border-[#c81e32] shadow-[0_8px_22px_rgba(200,30,50,0.1)]"
                        : "bg-white dark:bg-[#141724] border-[var(--border-subtle)] hover:border-[var(--border-strong)] shadow-[0_2px_10px_rgba(15,23,42,0.04)] hover:shadow-[0_10px_24px_rgba(15,23,42,0.08)]"
                    }`}
                  >
                    <Modern3DTabIcon
                      name={bp.icon3d}
                      active={selected}
                      size={30}
                      className="shrink-0 transition-transform duration-200 group-hover:scale-110"
                    />
                    <span
                      className={`block text-[14.5px] font-medium transition truncate ${
                        selected
                          ? "text-[#c81e32]"
                          : "text-[var(--text-primary)] group-hover:text-[#c81e32]"
                      }`}
                    >
                      {bp.pluralLabel}
                    </span>
                  </m.div>
                );
              })}
            </div>

            <div className="pt-2 flex items-center justify-end">
              <button
                type="button"
                disabled={!s.pendingTypeId}
                onClick={s.confirmSelectedPropertyType}
                className="h-9 px-5 rounded-full bg-[#c81e32] hover:bg-[#ad1729] disabled:bg-[#cbd5e1] dark:disabled:bg-white/10 text-white disabled:text-[var(--text-tertiary)] text-[12.5px] font-medium cursor-pointer disabled:cursor-not-allowed transition rv-pressable shadow-[0_6px_16px_rgba(200,30,50,0.22)] disabled:shadow-none"
              >
                Next
              </button>
            </div>
          </m.div>
        )}

        {s.mode === "upload-media" && s.draft && s.activeBlueprint && (
          <m.div
            key="upload-media"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: RV_EASE }}
            className="space-y-4 pt-1"
          >
            <ProjectMediaUploadPhase s={s} />

            <div className="pt-1 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => s.setMode("pick-type")}
                className="h-9 px-4 rounded-full bg-[#f1f5f9] dark:bg-white/[0.06] hover:bg-[#e2e8f0] dark:hover:bg-white/[0.12] border-0 text-[12.5px] font-medium text-[var(--text-primary)] cursor-pointer transition"
              >
                Previous
              </button>

              <button
                type="button"
                onClick={s.goToInfoStepperPhase}
                className="h-9 px-5 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white text-[12.5px] font-medium cursor-pointer transition rv-pressable shadow-[0_6px_16px_rgba(200,30,50,0.22)] inline-flex items-center gap-1.5"
              >
                <span>Next: Project Info</span>
                <Icon name="arrow" size={12} />
              </button>
            </div>
          </m.div>
        )}

        {s.mode === "editor" && s.draft && s.activeBlueprint && (
          <m.div
            key="editor"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: RV_EASE }}
            className="space-y-4 pt-1"
          >
            <header className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <Modern3DTabIcon name="projectInfo" active size={22} className="shrink-0" />
                <div className="flex items-center gap-2 min-w-0">
                  <h3 className="text-[16px] sm:text-[17px] font-bold tracking-[-0.02em] text-[var(--text-primary)] truncate">
                    {s.draft.title.trim() ||
                      (s.editingIsNew
                        ? `New ${s.activeBlueprint.label} Project`
                        : s.activeBlueprint.label)}
                  </h3>
                  <span className="px-2 py-0.5 rounded-[4px] bg-[#f1f5f9] dark:bg-white/[0.08] text-[9.5px] font-bold uppercase tracking-[0.06em] text-[var(--text-secondary)] shrink-0">
                    {s.activeBlueprint.label}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={s.saveDraftProject}
                className="h-9 px-4 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white text-[12px] font-bold inline-flex items-center gap-1.5 border-0 cursor-pointer transition rv-pressable shrink-0 shadow-[0_4px_14px_rgba(200,30,50,0.22)]"
              >
                <span>{s.editingIsNew ? "Save Project" : "Update Project"}</span>
              </button>
            </header>

            <div className="flex items-center gap-2">
              <AnimatePresence initial={false}>
                {tabOverflow.canScrollLeft && (
                  <m.button
                    key="desktop-tab-prev"
                    type="button"
                    initial={{ opacity: 0, scale: 0.75, width: 0 }}
                    animate={{ opacity: 1, scale: 1, width: 28 }}
                    exit={{ opacity: 0, scale: 0.75, width: 0 }}
                    transition={{ duration: 0.16, ease: RV_EASE }}
                    onClick={() => tabOverflow.scrollBy("left")}
                    aria-label="Scroll sections left"
                    className="h-7 rounded-full inline-flex items-center justify-center shrink-0 overflow-hidden bg-white dark:bg-[#1b2030] border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[#c81e32]/50 hover:text-[#c81e32] cursor-pointer transition-colors"
                  >
                    <Icon name="chevron" size={13} className="rotate-180" />
                  </m.button>
                )}
              </AnimatePresence>

              <div
                ref={tabOverflow.scrollerRef}
                role="tablist"
                aria-label="Project information steps"
                className="w-fit max-w-full min-w-0 inline-flex items-center gap-1 p-1 rounded-full bg-[#f1f5f9]/85 dark:bg-white/[0.05] border border-[var(--border-subtle)] overflow-x-auto no-scrollbar scroll-smooth"
              >
                {s.activeTabs.map((tab) => {
                  const active = s.activeTabId === tab.id;
                  return (
                    <button
                      key={tab.id}
                      ref={(el) => {
                        tabRefs.current[tab.id] = el;
                      }}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => s.selectEditorTab(tab.id)}
                      className={`relative isolate h-8 px-3 rounded-full inline-flex items-center gap-1.5 text-[11.5px] whitespace-nowrap shrink-0 border-0 bg-transparent cursor-pointer transition-colors ${
                        active
                          ? "text-[#c81e32] dark:text-[#ff7a85] font-bold"
                          : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-medium"
                      }`}
                    >
                      {active && (
                        <m.span
                          layoutId="desktop-project-config-tab-pill"
                          transition={RV_SPRING}
                          className="absolute inset-0 z-0 rounded-full bg-white dark:bg-[#1b2133] border border-[var(--accent-border)] shadow-[0_2px_10px_rgba(200,30,50,0.1)]"
                        />
                      )}
                      <Modern3DTabIcon
                        name={getTab3DIcon(tab.id, s.draft!.propertyType)}
                        active={active}
                        size={15}
                        className="relative z-10 shrink-0"
                      />
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence initial={false}>
                {tabOverflow.canScrollRight && (
                  <m.button
                    key="desktop-tab-next"
                    type="button"
                    initial={{ opacity: 0, scale: 0.75, width: 0 }}
                    animate={{ opacity: 1, scale: 1, width: 28 }}
                    exit={{ opacity: 0, scale: 0.75, width: 0 }}
                    transition={{ duration: 0.16, ease: RV_EASE }}
                    onClick={() => tabOverflow.scrollBy("right")}
                    aria-label="Scroll sections right"
                    className="h-7 rounded-full inline-flex items-center justify-center shrink-0 overflow-hidden bg-white dark:bg-[#1b2030] border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[#c81e32]/50 hover:text-[#c81e32] cursor-pointer transition-colors"
                  >
                    <Icon name="chevron" size={13} />
                  </m.button>
                )}
              </AnimatePresence>
            </div>

            <div className="pt-1 space-y-4">
              <AnimatePresence mode="wait">
                {s.sectionLoading ? (
                  <m.div
                    key={`skeleton-${s.draft.propertyType}-${s.activeTabId}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.14 }}
                  >
                    <ProjectSectionSkeleton />
                  </m.div>
                ) : (
                  <m.div
                    key={`${s.draft.propertyType}-${s.activeTabId}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18, ease: RV_EASE }}
                  >
                    <ProjectSectionFields s={s} />
                  </m.div>
                )}
              </AnimatePresence>
            </div>

            <footer className="pt-3 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={s.goPrevTab}
                disabled={s.activeTabIndex === 0 && !s.editingIsNew}
                className="h-9 px-4 rounded-full bg-[#f1f5f9] dark:bg-white/[0.06] hover:bg-[#e2e8f0] dark:hover:bg-white/[0.12] border-0 text-[12.5px] font-medium text-[var(--text-primary)] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed transition"
              >
                {s.activeTabIndex === 0 && s.editingIsNew ? "Previous: Media" : "Previous"}
              </button>

              {s.activeTabIndex < s.activeTabs.length - 1 ? (
                <button
                  type="button"
                  onClick={s.goNextTab}
                  className="h-9 px-5 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white text-[12.5px] font-medium cursor-pointer transition rv-pressable shadow-[0_6px_16px_rgba(200,30,50,0.22)] inline-flex items-center gap-1.5"
                >
                  <span>Next</span>
                  <Icon name="arrow" size={12} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={s.saveDraftProject}
                  className="h-9 px-5 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white text-[12.5px] font-medium cursor-pointer transition rv-pressable shadow-[0_6px_16px_rgba(200,30,50,0.22)]"
                >
                  {s.editingIsNew ? "Save Project" : "Update Project"}
                </button>
              )}
            </footer>
          </m.div>
        )}
      </AnimatePresence>

      {s.mode === "browse" && (
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="relative flex-1 min-w-0">
            <Icon
              name="search"
              size={14}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] pointer-events-none"
            />
            <input
              value={s.searchQuery}
              onChange={(e) => s.setSearchQuery(e.target.value)}
              placeholder="Search projects..."
              className="w-full h-9.5 pl-9 pr-8 rounded-full bg-white/90 dark:bg-[#141724] backdrop-blur-md border border-[var(--border-subtle)] text-[12.5px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[#c81e32] transition"
            />
            {s.searchQuery && (
              <button
                type="button"
                onClick={() => s.setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <Icon name="close" size={13} />
              </button>
            )}
          </div>

          <PropertyTypeDropdown value={s.filterType} onChange={s.setFilterType} />

          <div className="inline-flex items-center p-0.5 rounded-full bg-[#f1f5f9]/90 dark:bg-white/[0.06] border border-[var(--border-subtle)] shrink-0">
            <button
              type="button"
              onClick={() => s.setCardsLayout("grid")}
              aria-label="Grid view"
              className={`h-8 w-8 rounded-full inline-flex items-center justify-center cursor-pointer transition ${
                s.cardsLayout === "grid"
                  ? "rv-accent-fill text-white"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              <GridIcon size={14} />
            </button>
            <button
              type="button"
              onClick={() => s.setCardsLayout("list")}
              aria-label="List view"
              className={`h-8 w-8 rounded-full inline-flex items-center justify-center cursor-pointer transition ${
                s.cardsLayout === "list"
                  ? "rv-accent-fill text-white"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              <ListIcon size={14} />
            </button>
          </div>
        </div>

        {s.filteredProjects.length === 0 ? (
          <div className="p-10 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.02] border border-dashed border-[var(--border-strong)] text-center space-y-2.5">
            <strong className="block text-[14px] font-bold text-[var(--text-primary)]">
              No projects match your filters
            </strong>
            <div className="flex items-center justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  s.setSearchQuery("");
                  s.setFilterType("all");
                  s.setFilterStatus("all");
                  s.setSortBy("default");
                }}
                className="h-8.5 px-3.5 rounded-full bg-white dark:bg-white/[0.06] border border-[var(--border-strong)] text-[12px] font-bold text-[var(--text-primary)] cursor-pointer"
              >
                Reset Filters
              </button>
              <button
                type="button"
                onClick={() => {
                  s.startAddFlow();
                  scrollToTop();
                }}
                className="h-8.5 px-3.5 rounded-full rv-accent-fill text-white text-[12px] font-bold cursor-pointer border-0"
              >
                + Add Project
              </button>
            </div>
          </div>
        ) : (
          <div
            className={
              s.cardsLayout === "grid"
                ? "grid grid-cols-1 md:grid-cols-2 gap-4"
                : "space-y-3"
            }
          >
            {s.filteredProjects.map((project) => {
              const bp = getBlueprintByType(project.propertyType);
              const isList = s.cardsLayout === "list";

              return (
                <m.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, ease: RV_EASE }}
                  className={`group ios-card rounded-[8px] hover:border-[var(--accent-border)] hover:shadow-[var(--shadow-md)] transition-all duration-200 overflow-hidden ${
                    isList ? "flex flex-col sm:flex-row" : "flex flex-col justify-between"
                  }`}
                >
                  <div
                    onClick={() => {
                      s.startEditProject(project);
                      scrollToTop();
                    }}
                    className={`relative overflow-hidden bg-black shrink-0 cursor-pointer ${
                      isList ? "sm:w-[224px] aspect-[16/10] sm:aspect-auto" : "aspect-[16/10]"
                    }`}
                  >
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-500"
                    />
                    <div className="absolute inset-0 bg-black/5 group-hover:bg-black/45 transition-colors duration-300" />

                    <span className="absolute inset-0 grid place-items-center pointer-events-none">
                      <span className="w-8.5 h-8.5 rounded-full bg-white/88 text-[#11131a] group-hover:bg-[#c81e32] group-hover:text-white border border-white/40 group-hover:border-[#ff7a85]/45 backdrop-blur-md shadow-[0_4px_14px_rgba(0,0,0,0.22)] group-hover:shadow-[0_6px_18px_rgba(200,30,50,0.45)] grid place-items-center transition-all duration-200">
                        <PlayArrowRoundedIcon sx={{ fontSize: 18 }} />
                      </span>
                    </span>

                    <span className="pointer-events-none absolute bottom-2 right-2 px-1.5 py-0.5 rounded-[4px] bg-black/80 text-white text-[10px] font-bold tabular opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      {project.videoDuration}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="p-3 pb-2 space-y-0.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-bold text-[13.5px] text-[var(--text-primary)] truncate">
                          {project.title}
                        </h3>
                        <strong className="text-[13px] font-bold text-[var(--accent)] tabular shrink-0">
                          {project.price}
                        </strong>
                      </div>
                      <p className="text-[11.5px] text-[var(--text-secondary)] truncate">
                        {project.location}, {project.city} · {bp.label}
                      </p>
                    </div>

                    <div className="px-3 pb-2.5 pt-2 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)]">
                      <button
                        type="button"
                        onClick={() => s.deleteProject(project)}
                        title="Delete project"
                        aria-label="Delete project"
                        className="w-7 h-7 rounded-full bg-transparent hover:bg-[#fef2f2] dark:hover:bg-[#c81e32]/15 border border-[var(--border-subtle)] hover:border-[#c81e32]/45 text-[var(--text-secondary)] hover:text-[#c81e32] grid place-items-center cursor-pointer transition rv-pressable"
                      >
                        <svg
                          width="13"
                          height="13"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.1"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <polyline points="3 6 5 6 21 6" />
                          <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                          <path d="M10 11v6" />
                          <path d="M14 11v6" />
                          <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                        </svg>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          s.startEditProject(project);
                          scrollToTop();
                        }}
                        className="h-7 px-3 rounded-full rv-accent-fill text-white text-[11px] font-bold inline-flex items-center justify-center gap-1 cursor-pointer transition rv-pressable border-0"
                      >
                        <span>Edit</span>
                        <Icon name="arrow" size={11} />
                      </button>
                    </div>
                  </div>
                </m.article>
              );
            })}
          </div>
        )}
      </div>
      )}
    </div>
  );
}
