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
          s.setMode("pick-type");
        } else {
          s.cancelFlow();
        }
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
                    className={`text-left px-4 py-3.5 rounded-[10px] border transition flex items-center gap-3 ${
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

        {s.mode === "editor" && s.draft && s.activeBlueprint && (
          <m.div
            key="mobile-editor"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: RV_EASE }}
            className="space-y-3 pt-0"
          >
            <h3 className="text-center text-[15px] font-medium tracking-[-0.01em] text-[var(--text-primary)] truncate">
              {s.editingIsNew
                ? `New ${s.activeBlueprint.label} Project`
                : s.draft.title || s.activeBlueprint.label}
            </h3>

            <div className="flex items-center justify-center gap-1.5 max-w-full">
              <AnimatePresence initial={false}>
                {tabOverflow.canScrollLeft && (
                  <m.button
                    key="mobile-tab-prev"
                    type="button"
                    initial={{ opacity: 0, scale: 0.75, width: 0 }}
                    animate={{ opacity: 1, scale: 1, width: 28 }}
                    exit={{ opacity: 0, scale: 0.75, width: 0 }}
                    transition={{ duration: 0.16, ease: RV_EASE }}
                    onClick={() => tabOverflow.scrollBy("left")}
                    aria-label="Scroll sections left"
                    className="h-7 rounded-full inline-flex items-center justify-center shrink-0 overflow-hidden bg-white dark:bg-[#141724] border border-[var(--border-strong)] text-[var(--text-primary)] shadow-sm"
                  >
                    <Icon name="chevron" size={12} className="rotate-180" />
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
                        className={`relative isolate h-7.5 px-2.5 rounded-full text-[11px] inline-flex items-center gap-1 shrink-0 whitespace-nowrap bg-transparent border-0 ${
                          active
                            ? "text-white font-medium"
                            : "text-[var(--text-secondary)] font-medium"
                        }`}
                      >
                        {active && (
                          <m.span
                            layoutId="mobile-project-config-tab-pill"
                            transition={RV_SPRING}
                            className="absolute inset-0 z-0 rounded-full bg-[#c81e32]"
                          />
                        )}
                        <Modern3DTabIcon
                          name={getTab3DIcon(tab.id, s.draft!.propertyType)}
                          active={active}
                          size={14}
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
                    key="mobile-tab-next"
                    type="button"
                    initial={{ opacity: 0, scale: 0.75, width: 0 }}
                    animate={{ opacity: 1, scale: 1, width: 28 }}
                    exit={{ opacity: 0, scale: 0.75, width: 0 }}
                    transition={{ duration: 0.16, ease: RV_EASE }}
                    onClick={() => tabOverflow.scrollBy("right")}
                    aria-label="Scroll sections right"
                    className="h-7 rounded-full inline-flex items-center justify-center shrink-0 overflow-hidden bg-white dark:bg-[#141724] border border-[var(--border-strong)] text-[var(--text-primary)] shadow-sm"
                  >
                    <Icon name="chevron" size={12} />
                  </m.button>
                )}
              </AnimatePresence>
            </div>

            <div>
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

            <div className="pt-2.5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={s.goPrevTab}
                disabled={s.activeTabIndex === 0}
                className="h-8.5 px-4 rounded-full bg-white dark:bg-[#141724] border border-[var(--border-strong)] text-[12px] font-medium text-[var(--text-primary)] disabled:opacity-35"
              >
                Previous
              </button>

              {s.activeTabIndex < s.activeTabs.length - 1 ? (
                <button
                  type="button"
                  onClick={s.goNextTab}
                  className="h-8.5 px-5 rounded-full bg-[#c81e32] text-white text-[12px] font-medium rv-pressable"
                >
                  Next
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
            </div>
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
              className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] pointer-events-none"
            />
            <input
              value={s.searchQuery}
              onChange={(e) => s.setSearchQuery(e.target.value)}
              placeholder="Search projects..."
              className="w-full h-9 pl-8 pr-7 rounded-[6px] bg-white dark:bg-[#141724] border border-[var(--border-strong)] text-[12px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[#c81e32]"
            />
            {s.searchQuery && (
              <button
                type="button"
                onClick={() => s.setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]"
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

          <div className="inline-flex items-center p-0.5 rounded-[6px] bg-white dark:bg-[#141724] border border-[var(--border-strong)] shrink-0">
            <button
              type="button"
              onClick={() => s.setCardsLayout("grid")}
              aria-label="Grid view"
              className={`h-7.5 w-7.5 rounded-[4px] inline-flex items-center justify-center ${
                s.cardsLayout === "grid"
                  ? "bg-[#c81e32] text-white"
                  : "text-[var(--text-secondary)]"
              }`}
            >
              <MobileGridIcon size={13} />
            </button>
            <button
              type="button"
              onClick={() => s.setCardsLayout("list")}
              aria-label="List view"
              className={`h-7.5 w-7.5 rounded-[4px] inline-flex items-center justify-center ${
                s.cardsLayout === "list"
                  ? "bg-[#c81e32] text-white"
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
              className="h-8 px-3 rounded-[4px] bg-white dark:bg-white/[0.06] border border-[var(--border-strong)] text-[11.5px] font-bold text-[var(--text-primary)]"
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
                  className={`rounded-[8px] bg-white dark:bg-[#141724] border border-[var(--border-subtle)] overflow-hidden shadow-[0_3px_14px_rgba(15,23,42,0.06)] dark:shadow-[0_4px_14px_rgba(0,0,0,0.28)] ${
                    isList ? "flex items-stretch" : ""
                  }`}
                >
                  <div
                    className={`relative bg-black/5 shrink-0 ${
                      isList ? "w-[112px]" : "aspect-[16/9]"
                    }`}
                  >
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                    <span
                      className="absolute top-0 left-0 h-5.5 px-2.5 rounded-br-[8px] text-[9.5px] font-bold tracking-[0.02em] text-white inline-flex items-center shadow-[0_2px_6px_rgba(15,23,42,0.18)]"
                      style={{ backgroundColor: bp.accent }}
                    >
                      {bp.label}
                    </span>
                  </div>

                  <div className="p-3.5 flex-1 min-w-0 flex flex-col justify-between gap-2.5">
                    <div className="space-y-2">
                      <div>
                        <strong className="block text-[14.5px] font-bold tracking-[-0.01em] text-[var(--text-primary)] leading-snug truncate">
                          {project.title}
                        </strong>
                        <span className="flex items-center gap-1 text-[11.5px] text-[var(--text-secondary)] truncate mt-0.5">
                          <svg
                            width="11"
                            height="11"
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
                        </span>
                      </div>

                      <div className="pt-1 flex flex-wrap items-end justify-between gap-x-2 gap-y-1.5">
                        <div className="min-w-0">
                          <div className="text-[14px] font-bold tracking-[-0.01em] text-[#c81e32] tabular leading-tight truncate">
                            {project.price}
                          </div>
                          <div className="text-[11px] font-medium text-[var(--text-secondary)] tabular truncate mt-0.5">
                            {project.area}
                          </div>
                        </div>

                        {!isList && (
                          <ApprovalBadgePill
                            text={project.primaryApprovalBadge}
                            compact
                          />
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-[var(--border-subtle)]">
                      <button
                        type="button"
                        onClick={() => s.deleteProject(project)}
                        aria-label="Delete project"
                        className="h-8 px-3 rounded-[6px] bg-white dark:bg-white/[0.04] border border-[var(--border-strong)] text-[#c81e32] text-[11.5px] font-bold inline-flex items-center justify-center gap-1"
                      >
                        <svg
                          width="12"
                          height="12"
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
                        className="h-8 px-4 rounded-[6px] bg-[#c81e32] text-white text-[11.5px] font-bold inline-flex items-center justify-center gap-1.5"
                      >
                        <svg
                          width="12"
                          height="12"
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
