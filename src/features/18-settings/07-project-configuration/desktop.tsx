import { useEffect, useRef } from "react";
import { AnimatePresence, m } from "framer-motion";
import {
  Icon,
  Modern3DTabIcon,
  RV_EASE,
  RV_SPRING,
} from "../../../components/common";
import { useHorizontalTabOverflow } from "../../12-project-detail/data";
import { getTab3DIcon } from "../../12-project-detail/sections/data";
import {
  ApprovalBadgePill,
  getBlueprintByType,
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
                    className={`group text-left p-5 rounded-[10px] border transition-all duration-200 cursor-pointer flex items-center gap-3.5 focus:outline-none ${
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

        {s.mode === "editor" && s.draft && s.activeBlueprint && (
          <m.div
            key="editor"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: RV_EASE }}
            className="max-w-[840px] mx-auto space-y-4 pt-0"
          >
            <h3 className="text-center text-[16px] font-medium tracking-[-0.01em] text-[var(--text-primary)] truncate">
              {s.editingIsNew
                ? `New ${s.activeBlueprint.label} Project`
                : s.draft.title || `Edit ${s.activeBlueprint.label}`}
            </h3>

            <div className="flex items-center justify-center gap-2 max-w-full">
              <AnimatePresence initial={false}>
                {tabOverflow.canScrollLeft && (
                  <m.button
                    key="desktop-tab-prev"
                    type="button"
                    initial={{ opacity: 0, scale: 0.75, width: 0 }}
                    animate={{ opacity: 1, scale: 1, width: 32 }}
                    exit={{ opacity: 0, scale: 0.75, width: 0 }}
                    transition={{ duration: 0.18, ease: RV_EASE }}
                    onClick={() => tabOverflow.scrollBy("left")}
                    aria-label="Scroll sections left"
                    className="h-8 rounded-full inline-flex items-center justify-center shrink-0 overflow-hidden bg-white dark:bg-[#141724] border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[#c81e32] hover:text-[#c81e32] shadow-sm cursor-pointer transition-colors"
                  >
                    <Icon name="chevron" size={14} className="rotate-180" />
                  </m.button>
                )}
              </AnimatePresence>

              <div className="w-fit max-w-full min-w-0 p-1 rounded-full bg-[#f4f6f9] dark:bg-white/[0.05] border border-[var(--border-subtle)] overflow-hidden">
                <div
                  ref={tabOverflow.scrollerRef}
                  role="tablist"
                  aria-label="Project sections"
                  className="flex items-center gap-0.5 overflow-x-auto no-scrollbar scroll-smooth rounded-full"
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
                        className={`relative isolate h-8 px-3 rounded-full text-[12px] inline-flex items-center gap-1.5 shrink-0 cursor-pointer transition whitespace-nowrap bg-transparent border-0 ${
                          active
                            ? "text-white font-medium"
                            : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-medium"
                        }`}
                      >
                        {active && (
                          <m.span
                            layoutId="desktop-project-config-tab-pill"
                            transition={RV_SPRING}
                            className="absolute inset-0 z-0 rounded-full bg-[#c81e32] shadow-[0_3px_10px_rgba(200,30,50,0.24)]"
                          />
                        )}
                        <Modern3DTabIcon
                          name={getTab3DIcon(tab.id, s.draft!.propertyType)}
                          active={active}
                          size={15}
                          className="relative z-10"
                        />
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <AnimatePresence initial={false}>
                {tabOverflow.canScrollRight && (
                  <m.button
                    key="desktop-tab-next"
                    type="button"
                    initial={{ opacity: 0, scale: 0.75, width: 0 }}
                    animate={{ opacity: 1, scale: 1, width: 32 }}
                    exit={{ opacity: 0, scale: 0.75, width: 0 }}
                    transition={{ duration: 0.18, ease: RV_EASE }}
                    onClick={() => tabOverflow.scrollBy("right")}
                    aria-label="Scroll sections right"
                    className="h-8 rounded-full inline-flex items-center justify-center shrink-0 overflow-hidden bg-white dark:bg-[#141724] border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[#c81e32] hover:text-[#c81e32] shadow-sm cursor-pointer transition-colors"
                  >
                    <Icon name="chevron" size={14} />
                  </m.button>
                )}
              </AnimatePresence>
            </div>

            <div>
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
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: RV_EASE }}
                  >
                    <ProjectSectionFields s={s} />
                  </m.div>
                )}
              </AnimatePresence>
            </div>

            <div className="pt-2.5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={s.goPrevTab}
                disabled={s.activeTabIndex === 0}
                className="h-9 px-4 rounded-full bg-white dark:bg-[#141724] border border-[var(--border-strong)] text-[12.5px] font-medium text-[var(--text-primary)] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed transition"
              >
                Previous
              </button>

              {s.activeTabIndex < s.activeTabs.length - 1 ? (
                <button
                  type="button"
                  onClick={s.goNextTab}
                  className="h-9 px-5 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white text-[12.5px] font-medium cursor-pointer transition rv-pressable shadow-[0_6px_16px_rgba(200,30,50,0.22)]"
                >
                  Next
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
            </div>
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
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] pointer-events-none"
            />
            <input
              value={s.searchQuery}
              onChange={(e) => s.setSearchQuery(e.target.value)}
              placeholder="Search projects..."
              className="w-full h-9.5 pl-9 pr-8 rounded-[6px] bg-white dark:bg-[#141724] border border-[var(--border-strong)] text-[12.5px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[#c81e32] transition"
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

          <div className="inline-flex items-center p-0.5 rounded-[6px] bg-white dark:bg-[#141724] border border-[var(--border-strong)] shrink-0">
            <button
              type="button"
              onClick={() => s.setCardsLayout("grid")}
              aria-label="Grid view"
              className={`h-8 w-8 rounded-[4px] inline-flex items-center justify-center cursor-pointer transition ${
                s.cardsLayout === "grid"
                  ? "bg-[#c81e32] text-white"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              <GridIcon size={14} />
            </button>
            <button
              type="button"
              onClick={() => s.setCardsLayout("list")}
              aria-label="List view"
              className={`h-8 w-8 rounded-[4px] inline-flex items-center justify-center cursor-pointer transition ${
                s.cardsLayout === "list"
                  ? "bg-[#c81e32] text-white"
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
                className="h-8.5 px-3.5 rounded-[4px] bg-white dark:bg-white/[0.06] border border-[var(--border-strong)] text-[12px] font-bold text-[var(--text-primary)] cursor-pointer"
              >
                Reset Filters
              </button>
              <button
                type="button"
                onClick={() => {
                  s.startAddFlow();
                  scrollToTop();
                }}
                className="h-8.5 px-3.5 rounded-[4px] bg-[#c81e32] text-white text-[12px] font-bold cursor-pointer"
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
                  className={`group rounded-[8px] bg-white dark:bg-[#141724] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] shadow-[0_2px_12px_rgba(15,23,42,0.05)] hover:shadow-[0_14px_32px_rgba(15,23,42,0.1)] dark:shadow-[0_4px_16px_rgba(0,0,0,0.28)] transition-all duration-250 overflow-hidden ${
                    isList ? "flex flex-col sm:flex-row" : "flex flex-col"
                  }`}
                >
                  <div
                    className={`relative overflow-hidden bg-black/5 shrink-0 ${
                      isList ? "sm:w-[232px] aspect-[16/10] sm:aspect-auto" : "aspect-[16/9]"
                    }`}
                  >
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out"
                    />
                    <span
                      className="absolute top-0 left-0 h-6.5 px-3 rounded-br-[8px] text-[10.5px] font-bold tracking-[0.02em] text-white inline-flex items-center shadow-[0_2px_8px_rgba(15,23,42,0.2)]"
                      style={{ backgroundColor: bp.accent }}
                    >
                      {bp.label}
                    </span>
                  </div>

                  <div className="p-4 flex-1 min-w-0 flex flex-col justify-between gap-3.5">
                    <div className="space-y-3">
                      <div className="space-y-1">
                        <h3 className="text-[15.5px] font-bold tracking-[-0.015em] text-[var(--text-primary)] leading-snug truncate">
                          {project.title}
                        </h3>
                        <p className="text-[12px] text-[var(--text-secondary)] flex items-center gap-1.5 truncate mt-1">
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                            className="shrink-0 text-[var(--text-tertiary)]"
                          >
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                            <circle cx="12" cy="10" r="3" />
                          </svg>
                          <span className="truncate">
                            {project.location}, {project.city}
                          </span>
                          <span className="text-[var(--text-tertiary)] shrink-0">·</span>
                          <span className="text-[var(--text-tertiary)] truncate">
                            {project.builderName}
                          </span>
                        </p>
                      </div>

                      <div className="pt-2.5 flex flex-wrap items-end justify-between gap-x-2.5 gap-y-2">
                        <div className="min-w-0">
                          <div className="text-[15.5px] font-bold tracking-[-0.01em] text-[#c81e32] tabular leading-tight truncate">
                            {project.price}
                          </div>
                          <div className="text-[12px] font-medium text-[var(--text-secondary)] tabular truncate mt-1">
                            {project.area}
                          </div>
                        </div>

                        <ApprovalBadgePill text={project.primaryApprovalBadge} />
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2.5">
                      <button
                        type="button"
                        onClick={() => s.deleteProject(project)}
                        aria-label="Delete project"
                        className="h-8.5 px-3.5 rounded-[6px] bg-white dark:bg-white/[0.04] hover:bg-[#fef2f2] dark:hover:bg-[#c81e32]/15 border border-[var(--border-strong)] hover:border-[#c81e32]/50 text-[#c81e32] text-[12px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition rv-pressable"
                      >
                        <svg
                          width="13"
                          height="13"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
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
                        <span>Delete</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          s.startEditProject(project);
                          scrollToTop();
                        }}
                        className="h-8.5 px-4 rounded-[6px] bg-[#c81e32] hover:bg-[#ad1729] text-white text-[12px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition rv-pressable shadow-[0_3px_10px_rgba(200,30,50,0.2)]"
                      >
                        <svg
                          width="13"
                          height="13"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M12 20h9" />
                          <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                        </svg>
                        <span>Edit</span>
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
