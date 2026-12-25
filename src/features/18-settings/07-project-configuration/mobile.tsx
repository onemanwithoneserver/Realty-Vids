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

function MobileGridIcon({ size = 14 }: { size?: number }) {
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

function MobileListIcon({ size = 14 }: { size?: number }) {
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

export function MobileSettingsProjectConfiguration({
  onFeedback,
  onPreviewProject,
  backHandlerRef,
  headerAddRef,
  onBrowseModeChange,
}: SettingsProjectConfigurationProps) {
  const s = useProjectConfigurationStudio(onFeedback, onPreviewProject);
  const topAnchorRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const tabOverflow = useHorizontalTabOverflow(
    `${s.mode}-${s.draft?.propertyType ?? ""}-${s.activeTabs.length}-${s.activeTabId}`,
  );
  const { updateOverflow } = tabOverflow;

  useEffect(() => {
    if (!backHandlerRef) return;
    backHandlerRef.current = () => {
      if (s.mode === "editor") {
        if (s.editingIsNew) {
          s.goToUploadMediaPhase();
        } else {
          s.cancelFlow();
        }
        return true;
      }
      if (s.mode === "upload-media") {
        s.setMode("pick-type");
        return true;
      }
      if (s.mode === "pick-type") {
        s.cancelFlow();
        return true;
      }
      return false;
    };
    return () => {
      backHandlerRef.current = null;
    };
  }, [backHandlerRef, s]);

  useEffect(() => {
    if (s.mode !== "editor") return;
    const activeEl = tabRefs.current[s.activeTabId];
    activeEl?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    updateOverflow();
    const timer = window.setTimeout(updateOverflow, 360);
    return () => window.clearTimeout(timer);
  }, [s.mode, s.activeTabId, updateOverflow]);

  useEffect(() => {
    if (!headerAddRef) return;
    headerAddRef.current = s.startAddFlow;
    return () => {
      headerAddRef.current = null;
    };
  }, [headerAddRef, s.startAddFlow]);

  useEffect(() => {
    onBrowseModeChange?.(s.mode === "browse");
    return () => {
      onBrowseModeChange?.(false);
    };
  }, [onBrowseModeChange, s.mode]);

  useEffect(() => {
    if (!s.sectionLoading) return;
    topAnchorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [s.sectionLoading, s.activeTabId]);

  const scrollToTop = () => {
    topAnchorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div ref={topAnchorRef} className="space-y-3">
      {s.editingIsNew && s.mode !== "browse" && (
        <div className="pt-0.5">
          <CreateProjectPhaseBar
            mode={s.mode}
            compact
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
            key="mobile-pick-type"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: RV_EASE }}
            className="space-y-3"
          >
            <h3 className="text-[15px] font-medium tracking-[-0.01em] text-[var(--text-primary)]">
              Select Property Type
            </h3>

            <div role="listbox" aria-label="Property types" className="grid grid-cols-1 gap-2.5">
              {PROPERTY_TYPE_BLUEPRINTS.map((bp) => {
                const selected = s.pendingTypeId === bp.id;
                return (
                  <div
                    key={bp.id}
                    role="option"
                    aria-selected={selected}
                    tabIndex={0}
                    onClick={() => s.setPendingTypeId(bp.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        s.setPendingTypeId(bp.id);
                      }
                    }}
                    className={`text-left px-4 py-3.5 rounded-[8px] border transition flex items-center gap-3 ${
                      selected
                        ? "bg-[#c81e32]/[0.04] border-[#c81e32] shadow-[0_6px_16px_rgba(200,30,50,0.08)]"
                        : "bg-white dark:bg-[#141724] border-[var(--border-subtle)] shadow-[0_2px_8px_rgba(15,23,42,0.04)]"
                    }`}
                  >
                    <Modern3DTabIcon
                      name={bp.icon3d}
                      active={selected}
                      size={26}
                      className="shrink-0"
                    />
                    <span
                      className={`text-[13.5px] font-medium leading-snug truncate ${
                        selected ? "text-[#c81e32]" : "text-[var(--text-primary)]"
                      }`}
                    >
                      {bp.pluralLabel}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="pt-1 flex justify-end">
              <button
                type="button"
                disabled={!s.pendingTypeId}
                onClick={s.confirmSelectedPropertyType}
                className="h-9 px-5 rounded-full bg-[#c81e32] disabled:bg-[#cbd5e1] dark:disabled:bg-white/10 text-white disabled:text-[var(--text-tertiary)] text-[12px] font-medium disabled:cursor-not-allowed transition rv-pressable"
              >
                Next
              </button>
            </div>
          </m.div>
        )}

        {s.mode === "upload-media" && s.draft && s.activeBlueprint && (
          <m.div
            key="mobile-upload-media"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: RV_EASE }}
            className="space-y-3"
          >
            <ProjectMediaUploadPhase s={s} compact />

            <div className="pt-1 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => s.setMode("pick-type")}
                className="h-8.5 px-4 rounded-full bg-[#f1f5f9] dark:bg-white/[0.06] border-0 text-[12px] font-medium text-[var(--text-primary)]"
              >
                Previous
              </button>

              <button
                type="button"
                onClick={s.goToInfoStepperPhase}
                className="h-8.5 px-5 rounded-full bg-[#c81e32] text-white text-[12px] font-medium rv-pressable inline-flex items-center gap-1"
              >
                <span>Next: Info</span>
                <Icon name="arrow" size={11} />
              </button>
            </div>
          </m.div>
        )}

        {s.mode === "editor" && s.draft && s.activeBlueprint && (
          <m.div
            key="mobile-editor"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: RV_EASE }}
            className="space-y-3.5 pt-0.5"
          >
            <header className="flex items-center gap-2 min-w-0">
              <Modern3DTabIcon name="projectInfo" active size={20} className="shrink-0" />
              <div className="flex items-center gap-1.5 min-w-0">
                <h3 className="text-[14.5px] font-bold tracking-[-0.015em] text-[var(--text-primary)] truncate">
                  {s.draft.title.trim() ||
                    (s.editingIsNew
                      ? `New ${s.activeBlueprint.label}`
                      : s.activeBlueprint.label)}
                </h3>
                <span className="px-1.5 py-0.5 rounded-[4px] bg-[#f1f5f9] dark:bg-white/[0.08] text-[9px] font-bold uppercase tracking-[0.06em] text-[var(--text-secondary)] shrink-0">
                  {s.activeBlueprint.label}
                </span>
              </div>
            </header>

            <div className="flex items-center gap-1.5">
              <AnimatePresence initial={false}>
                {tabOverflow.canScrollLeft && (
                  <m.button
                    key="mobile-tab-prev"
                    type="button"
                    initial={{ opacity: 0, scale: 0.75, width: 0 }}
                    animate={{ opacity: 1, scale: 1, width: 26 }}
                    exit={{ opacity: 0, scale: 0.75, width: 0 }}
                    transition={{ duration: 0.16, ease: RV_EASE }}
                    onClick={() => tabOverflow.scrollBy("left")}
                    aria-label="Scroll sections left"
                    className="h-6.5 rounded-full inline-flex items-center justify-center shrink-0 overflow-hidden bg-white dark:bg-[#1b2030] border border-[var(--border-subtle)] text-[var(--text-primary)]"
                  >
                    <Icon name="chevron" size={12} className="rotate-180" />
                  </m.button>
                )}
              </AnimatePresence>

              <div
                ref={tabOverflow.scrollerRef}
                role="tablist"
                aria-label="Project information steps"
                className="w-fit max-w-full min-w-0 inline-flex items-center gap-0.5 p-1 rounded-full bg-[#f1f5f9]/85 dark:bg-white/[0.05] border border-[var(--border-subtle)] overflow-x-auto no-scrollbar scroll-smooth"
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
                      className={`relative isolate h-7 px-2.5 rounded-full inline-flex items-center gap-1 text-[11px] whitespace-nowrap shrink-0 border-0 bg-transparent ${
                        active
                          ? "text-[#c81e32] dark:text-[#ff7a85] font-bold"
                          : "text-[var(--text-secondary)] font-medium"
                      }`}
                    >
                      {active && (
                        <m.span
                          layoutId="mobile-project-config-tab-pill"
                          transition={RV_SPRING}
                          className="absolute inset-0 z-0 rounded-full bg-white dark:bg-[#1b2133] border border-[var(--accent-border)] shadow-[0_2px_8px_rgba(200,30,50,0.1)]"
                        />
                      )}
                      <Modern3DTabIcon
                        name={getTab3DIcon(tab.id, s.draft!.propertyType)}
                        active={active}
                        size={14}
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
                    key="mobile-tab-next"
                    type="button"
                    initial={{ opacity: 0, scale: 0.75, width: 0 }}
                    animate={{ opacity: 1, scale: 1, width: 26 }}
                    exit={{ opacity: 0, scale: 0.75, width: 0 }}
                    transition={{ duration: 0.16, ease: RV_EASE }}
                    onClick={() => tabOverflow.scrollBy("right")}
                    aria-label="Scroll sections right"
                    className="h-6.5 rounded-full inline-flex items-center justify-center shrink-0 overflow-hidden bg-white dark:bg-[#1b2030] border border-[var(--border-subtle)] text-[var(--text-primary)]"
                  >
                    <Icon name="chevron" size={12} />
                  </m.button>
                )}
              </AnimatePresence>
            </div>

            <div className="space-y-3 pt-0.5">
              <AnimatePresence mode="wait">
                {s.sectionLoading ? (
                  <m.div
                    key={`mobile-skeleton-${s.draft.propertyType}-${s.activeTabId}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.14 }}
                  >
                    <ProjectSectionSkeleton compact />
                  </m.div>
                ) : (
                  <m.div
                    key={`mobile-${s.draft.propertyType}-${s.activeTabId}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18, ease: RV_EASE }}
                  >
                    <ProjectSectionFields s={s} compact />
                  </m.div>
                )}
              </AnimatePresence>
            </div>

            <footer className="pt-2 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={s.goPrevTab}
                disabled={s.activeTabIndex === 0 && !s.editingIsNew}
                className="h-8.5 px-4 rounded-full bg-[#f1f5f9] dark:bg-white/[0.06] border-0 text-[12px] font-medium text-[var(--text-primary)] disabled:opacity-35"
              >
                Previous
              </button>

              {s.activeTabIndex < s.activeTabs.length - 1 ? (
                <button
                  type="button"
                  onClick={s.goNextTab}
                  className="h-8.5 px-5 rounded-full bg-[#c81e32] text-white text-[12px] font-medium rv-pressable inline-flex items-center gap-1"
                >
                  <span>Next</span>
                  <Icon name="arrow" size={11} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={s.saveDraftProject}
                  className="h-8.5 px-5 rounded-full bg-[#c81e32] text-white text-[12px] font-medium rv-pressable"
                >
                  {s.editingIsNew ? "Save Project" : "Update Project"}
                </button>
              )}
            </footer>
          </m.div>
        )}
      </AnimatePresence>

      {s.mode === "browse" && (
      <div className="space-y-3">
        <div className="flex items-center gap-1.5">
          <div className="relative flex-1 min-w-0">
            <Icon
              name="search"
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] pointer-events-none"
            />
            <input
              value={s.searchQuery}
              onChange={(e) => s.setSearchQuery(e.target.value)}
              placeholder="Search projects..."
              className="w-full h-9 pl-8.5 pr-7 rounded-full bg-white/90 dark:bg-[#141724] backdrop-blur-md border border-[var(--border-subtle)] text-[12px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[#c81e32]"
            />
            {s.searchQuery && (
              <button
                type="button"
                onClick={() => s.setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]"
              >
                <Icon name="close" size={12} />
              </button>
            )}
          </div>

          <PropertyTypeDropdown
            value={s.filterType}
            onChange={s.setFilterType}
            compact
          />

          <div className="inline-flex items-center p-0.5 rounded-full bg-[#f1f5f9]/90 dark:bg-white/[0.06] border border-[var(--border-subtle)] shrink-0">
            <button
              type="button"
              onClick={() => s.setCardsLayout("grid")}
              aria-label="Grid view"
              className={`h-7.5 w-7.5 rounded-full inline-flex items-center justify-center ${
                s.cardsLayout === "grid"
                  ? "rv-accent-fill text-white"
                  : "text-[var(--text-secondary)]"
              }`}
            >
              <MobileGridIcon size={13} />
            </button>
            <button
              type="button"
              onClick={() => s.setCardsLayout("list")}
              aria-label="List view"
              className={`h-7.5 w-7.5 rounded-full inline-flex items-center justify-center ${
                s.cardsLayout === "list"
                  ? "rv-accent-fill text-white"
                  : "text-[var(--text-secondary)]"
              }`}
            >
              <MobileListIcon size={13} />
            </button>
          </div>
        </div>

        {s.filteredProjects.length === 0 ? (
          <div className="p-6 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.02] border border-dashed border-[var(--border-strong)] text-center space-y-2">
            <strong className="block text-[13px] font-bold text-[var(--text-primary)]">
              No projects found
            </strong>
            <button
              type="button"
              onClick={() => {
                s.setSearchQuery("");
                s.setFilterType("all");
                s.setFilterStatus("all");
                s.setSortBy("default");
              }}
              className="h-8 px-3 rounded-full bg-white dark:bg-white/[0.06] border border-[var(--border-strong)] text-[11.5px] font-bold text-[var(--text-primary)]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className={s.cardsLayout === "grid" ? "grid grid-cols-1 gap-3" : "space-y-2.5"}>
            {s.filteredProjects.map((project) => {
              const bp = getBlueprintByType(project.propertyType);
              const isList = s.cardsLayout === "list";
              return (
                <article
                  key={project.id}
                  className={`group ios-card rounded-[8px] overflow-hidden ${
                    isList ? "flex items-stretch" : "flex flex-col justify-between"
                  }`}
                >
                  <div
                    onClick={() => {
                      s.startEditProject(project);
                      scrollToTop();
                    }}
                    className={`relative bg-black shrink-0 overflow-hidden cursor-pointer ${
                      isList ? "w-[116px]" : "aspect-[16/10]"
                    }`}
                  >
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/10" />
                    <span className="absolute inset-0 grid place-items-center pointer-events-none">
                      <span className="w-7.5 h-7.5 rounded-full bg-white/88 text-[#11131a] border border-white/40 backdrop-blur-md shadow-[0_4px_12px_rgba(0,0,0,0.22)] grid place-items-center">
                        <PlayArrowRoundedIcon sx={{ fontSize: 16 }} />
                      </span>
                    </span>
                    {!isList && (
                      <span className="pointer-events-none absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded-[4px] bg-black/75 text-white text-[9.5px] font-bold tabular">
                        {project.videoDuration}
                      </span>
                    )}
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="p-2.5 pb-2 space-y-0.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <strong className="text-[13px] font-bold text-[var(--text-primary)] truncate">
                          {project.title}
                        </strong>
                        <strong className="text-[12.5px] font-bold text-[var(--accent)] tabular shrink-0">
                          {project.price}
                        </strong>
                      </div>
                      <p className="text-[11px] text-[var(--text-secondary)] truncate">
                        {project.location}, {project.city} · {bp.label}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 px-2.5 pb-2.5 pt-2 border-t border-[var(--border-subtle)]">
                      <button
                        type="button"
                        onClick={() => s.deleteProject(project)}
                        aria-label="Delete project"
                        className="w-6.5 h-6.5 rounded-full bg-transparent border border-[var(--border-subtle)] text-[#c81e32] grid place-items-center"
                      >
                        <svg
                          width="12"
                          height="12"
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
                        className="h-6.5 px-2.5 rounded-full rv-accent-fill text-white text-[10.5px] font-bold inline-flex items-center justify-center gap-1 border-0"
                      >
                        <span>Edit</span>
                        <Icon name="arrow" size={11} />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
      )}
    </div>
  );
}
