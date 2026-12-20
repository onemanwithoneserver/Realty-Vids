import { useEffect, useRef, useState, type RefObject } from "react";
import { AnimatePresence, m } from "framer-motion";
import {
  Icon,
  Modern3DTabIcon,
  RV_EASE,
  RV_SPRING,
} from "../../../components/common";
import { PROPERTY_TYPE_BLUEPRINTS, getBlueprintByType } from "../../18-settings/07-project-configuration/data";
import {
  PROJECT_VIDEO_PLACEMENTS,
  type useVideoUploadFlow,
} from "../data";

export type UploadFlowState = ReturnType<typeof useVideoUploadFlow>;

export interface UploadStepsBaseProps {
  flow: UploadFlowState;
  fileInputRef: RefObject<HTMLInputElement | null>;
  thumbInputRef: RefObject<HTMLInputElement | null>;
  previewVideoRef: RefObject<HTMLVideoElement | null>;
  addingChannel: boolean;
  setAddingChannel: (v: boolean) => void;
  newChannelName: string;
  setNewChannelName: (v: string) => void;
  submitNewChannel: () => void;
  onConfigureProject?: () => void;
}

export interface UploadStepsDesktopProps extends UploadStepsBaseProps {
  paused: boolean;
  togglePreviewPlay: () => void;
}

export const UPLOAD_FIELD_CLASS =
  "w-full h-10 px-3.5 rounded-[10px] bg-[#f4f6f9] dark:bg-white/[0.06] border border-transparent focus:bg-white dark:focus:bg-[#141724] focus:border-[#c81e32] text-[13px] font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none transition";

export const UPLOAD_LABEL_CLASS =
  "block text-[10.5px] font-bold uppercase tracking-[0.06em] text-[var(--text-tertiary)] mb-1.5";

export function UploadStepSkeleton({ compact = false }: { compact?: boolean }) {
  return (
    <div className="space-y-4 py-1" aria-busy="true" aria-label="Loading section">
      <div className="h-5 w-40 rv-skeleton rounded-full" />
      <div className={`grid ${compact ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"} gap-3.5`}>
        <div className="h-16 rv-skeleton rounded-[10px]" />
        <div className="h-16 rv-skeleton rounded-[10px]" />
      </div>
      <div className="h-24 rv-skeleton rounded-[10px]" />
      <div className="flex justify-between pt-2">
        <div className="h-9 w-24 rv-skeleton rounded-full" />
        <div className="h-9 w-32 rv-skeleton rounded-full" />
      </div>
    </div>
  );
}

export function UploadSwitchRow({
  label,
  checked,
  onToggle,
}: {
  label: string;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onToggle}
      className={`w-full px-3.5 py-3 rounded-[10px] border flex items-center justify-between gap-3 text-left transition cursor-pointer ${
        checked
          ? "bg-[#c81e32]/[0.04] border-[#c81e32]/35 dark:border-[var(--accent-border)]"
          : "bg-[#f4f6f9] dark:bg-white/[0.04] border-transparent hover:border-[var(--border-subtle)]"
      }`}
    >
      <strong className="text-[12.5px] font-bold text-[var(--text-primary)] truncate">
        {label}
      </strong>
      <span
        className={`w-10 h-5.5 rounded-full p-0.5 transition-colors duration-200 shrink-0 flex items-center ${
          checked ? "bg-[#c81e32] justify-end" : "bg-[#cbd5e1] dark:bg-white/20 justify-start"
        }`}
      >
        <m.span
          layout
          transition={RV_SPRING}
          className="w-4.5 h-4.5 rounded-full bg-white shadow-xs"
        />
      </span>
    </button>
  );
}

export function ProjectLinkSection({
  flow,
  compact = false,
  onConfigureProject,
}: {
  flow: UploadFlowState;
  compact?: boolean;
  onConfigureProject?: () => void;
}) {
  const [typeDropdownOpen, setTypeDropdownOpen] = useState(false);
  const [projectDropdownOpen, setProjectDropdownOpen] = useState(false);
  const typeWrapRef = useRef<HTMLDivElement>(null);
  const projectWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (typeWrapRef.current && !typeWrapRef.current.contains(target)) {
        setTypeDropdownOpen(false);
      }
      if (projectWrapRef.current && !projectWrapRef.current.contains(target)) {
        setProjectDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  const activeTypeBp =
    flow.projectTypeFilter === "all" ? null : getBlueprintByType(flow.projectTypeFilter);

  const selectedPlacementMeta =
    PROJECT_VIDEO_PLACEMENTS.find((p) => p.id === flow.linkedPlacement) ??
    PROJECT_VIDEO_PLACEMENTS[1];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <span className="text-[13.5px] font-bold text-[var(--text-primary)]">
          Link to Project Configuration
        </span>

        <div
          role="tablist"
          aria-label="Project linking mode"
          className="inline-flex items-center p-0.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] border border-[var(--border-subtle)]"
        >
          {(
            [
              { id: "project", label: "Link Project" },
              { id: "standalone", label: "Standalone" },
            ] as const
          ).map((opt) => {
            const active = flow.linkMode === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => flow.setLinkMode(opt.id)}
                className={`relative isolate h-7.5 px-3.5 rounded-full text-[11.5px] font-bold cursor-pointer transition ${
                  active
                    ? "text-white"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {active && (
                  <m.span
                    layoutId={compact ? "mobile-link-mode-pill" : "desktop-link-mode-pill"}
                    transition={RV_SPRING}
                    className="absolute inset-0 z-0 rounded-full bg-[#c81e32]"
                  />
                )}
                <span className="relative z-10">{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {flow.linkMode === "project" && (
          <m.div
            key="project-link-fields"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: RV_EASE }}
            className="space-y-4"
          >
            <div className={`grid ${compact ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"} gap-3.5`}>
              <div ref={typeWrapRef} className="relative">
                <span className={UPLOAD_LABEL_CLASS}>Property Category</span>
                <button
                  type="button"
                  onClick={() => {
                    setTypeDropdownOpen((v) => !v);
                    setProjectDropdownOpen(false);
                  }}
                  aria-expanded={typeDropdownOpen}
                  className="w-full h-10 px-3.5 rounded-[10px] bg-[#f4f6f9] dark:bg-white/[0.06] border border-transparent hover:border-[var(--border-strong)] flex items-center justify-between gap-2 text-[13px] font-medium text-[var(--text-primary)] cursor-pointer transition"
                >
                  <span className="flex items-center gap-2 min-w-0">
                    {activeTypeBp ? (
                      <Modern3DTabIcon name={activeTypeBp.icon3d} active size={16} />
                    ) : (
                      <Modern3DTabIcon name="allProperties" active size={16} />
                    )}
                    <span className="truncate">
                      {activeTypeBp ? activeTypeBp.pluralLabel : "All Property Types"}
                    </span>
                  </span>
                  <Icon
                    name="expand"
                    size={15}
                    className={`text-[var(--text-tertiary)] shrink-0 transition-transform duration-200 ${
                      typeDropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {typeDropdownOpen && (
                    <m.div
                      initial={{ opacity: 0, y: 6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.98 }}
                      transition={{ duration: 0.15, ease: RV_EASE }}
                      className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 max-h-[240px] overflow-y-auto no-scrollbar rounded-[12px] bg-white dark:bg-[#141724] border border-[var(--border-strong)] shadow-[var(--shadow-lg)] p-1.5 space-y-0.5"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          flow.setProjectTypeFilter("all");
                          setTypeDropdownOpen(false);
                        }}
                        className={`w-full px-3 py-2 rounded-[8px] flex items-center justify-between gap-2 text-[12.5px] font-medium cursor-pointer transition ${
                          flow.projectTypeFilter === "all"
                            ? "bg-[#c81e32]/[0.08] text-[#c81e32] font-bold"
                            : "text-[var(--text-primary)] hover:bg-[#f4f6f9] dark:hover:bg-white/[0.06]"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <Modern3DTabIcon name="allProperties" active={flow.projectTypeFilter === "all"} size={15} />
                          <span>All Property Types</span>
                        </span>
                        {flow.projectTypeFilter === "all" && <Icon name="check" size={13} />}
                      </button>

                      {PROPERTY_TYPE_BLUEPRINTS.map((bp) => {
                        const active = flow.projectTypeFilter === bp.id;
                        return (
                          <button
                            key={bp.id}
                            type="button"
                            onClick={() => {
                              flow.setProjectTypeFilter(bp.id);
                              setTypeDropdownOpen(false);
                            }}
                            className={`w-full px-3 py-2 rounded-[8px] flex items-center justify-between gap-2 text-[12.5px] font-medium cursor-pointer transition ${
                              active
                                ? "bg-[#c81e32]/[0.08] text-[#c81e32] font-bold"
                                : "text-[var(--text-primary)] hover:bg-[#f4f6f9] dark:hover:bg-white/[0.06]"
                            }`}
                          >
                            <span className="flex items-center gap-2 min-w-0">
                              <Modern3DTabIcon name={bp.icon3d} active={active} size={15} />
                              <span className="truncate">{bp.pluralLabel}</span>
                            </span>
                            {active && <Icon name="check" size={13} />}
                          </button>
                        );
                      })}
                    </m.div>
                  )}
                </AnimatePresence>
              </div>

              <div ref={projectWrapRef} className="relative">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
                    Select Project
                  </span>
                  {onConfigureProject && (
                    <button
                      type="button"
                      onClick={onConfigureProject}
                      className="text-[11px] font-bold text-[#c81e32] hover:underline bg-transparent border-0 p-0 cursor-pointer"
                    >
                      + New Project
                    </button>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setProjectDropdownOpen((v) => !v);
                    setTypeDropdownOpen(false);
                  }}
                  aria-expanded={projectDropdownOpen}
                  className="w-full h-10 px-3.5 rounded-[10px] bg-[#f4f6f9] dark:bg-white/[0.06] border border-transparent hover:border-[var(--border-strong)] flex items-center justify-between gap-2 text-[13px] font-medium text-[var(--text-primary)] cursor-pointer transition"
                >
                  <span className="truncate">
                    {flow.linkedProject ? flow.linkedProject.title : "Choose configured project…"}
                  </span>
                  <Icon
                    name="expand"
                    size={15}
                    className={`text-[var(--text-tertiary)] shrink-0 transition-transform duration-200 ${
                      projectDropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {projectDropdownOpen && (
                    <m.div
                      initial={{ opacity: 0, y: 6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.98 }}
                      transition={{ duration: 0.15, ease: RV_EASE }}
                      className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 max-h-[260px] overflow-y-auto no-scrollbar rounded-[12px] bg-white dark:bg-[#141724] border border-[var(--border-strong)] shadow-[var(--shadow-lg)] p-1.5 space-y-1"
                    >
                      {flow.filteredProjects.length === 0 ? (
                        <div className="p-3 text-center text-[12px] text-[var(--text-tertiary)]">
                          No projects in this category
                        </div>
                      ) : (
                        flow.filteredProjects.map((proj) => {
                          const active = flow.linkedProjectId === proj.id;
                          return (
                            <button
                              key={proj.id}
                              type="button"
                              onClick={() => {
                                flow.selectLinkedProject(proj.id);
                                setProjectDropdownOpen(false);
                              }}
                              className={`w-full p-2 rounded-[8px] flex items-center gap-2.5 text-left cursor-pointer transition ${
                                active
                                  ? "bg-[#c81e32]/[0.08]"
                                  : "hover:bg-[#f4f6f9] dark:hover:bg-white/[0.06]"
                              }`}
                            >
                              <img
                                src={proj.thumbnail}
                                alt=""
                                className="w-10 h-8 rounded-[6px] object-cover shrink-0 border border-[var(--border-subtle)]"
                              />
                              <div className="min-w-0 flex-1">
                                <strong
                                  className={`block text-[12.5px] font-bold truncate ${
                                    active ? "text-[#c81e32]" : "text-[var(--text-primary)]"
                                  }`}
                                >
                                  {proj.title}
                                </strong>
                                <span className="block text-[10.5px] text-[var(--text-tertiary)] truncate">
                                  {proj.propertyTypeLabel} · {proj.city}
                                </span>
                              </div>
                              {active && (
                                <Icon name="check" size={14} className="text-[#c81e32] shrink-0" />
                              )}
                            </button>
                          );
                        })
                      )}
                    </m.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {flow.linkedProject && (
              <m.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 rounded-[10px] bg-[#c81e32]/[0.04] border border-[#c81e32]/25 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={flow.linkedProject.thumbnail}
                    alt={flow.linkedProject.title}
                    className="w-14 h-10 rounded-[8px] object-cover shrink-0 border border-[var(--border-subtle)]"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded-full bg-[#c81e32] text-white text-[9.5px] font-bold shrink-0">
                        {flow.linkedProject.propertyTypeLabel}
                      </span>
                      <span className="text-[10.5px] font-bold text-[var(--accent)] truncate">
                        {selectedPlacementMeta.label}
                      </span>
                    </div>
                    <strong className="block text-[13px] font-bold text-[var(--text-primary)] truncate mt-0.5">
                      {flow.linkedProject.title}
                    </strong>
                    <span className="block text-[11px] text-[var(--text-tertiary)] truncate">
                      {flow.linkedProject.location} · {flow.linkedProject.price}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => flow.selectLinkedProject("")}
                  aria-label="Unlink project"
                  className="w-7 h-7 rounded-full bg-white dark:bg-white/[0.08] text-[var(--text-tertiary)] hover:text-[#c81e32] grid place-items-center shrink-0 cursor-pointer transition"
                >
                  <Icon name="close" size={12} />
                </button>
              </m.div>
            )}

            <div className="space-y-2">
              <span className={UPLOAD_LABEL_CLASS}>Where to Link in Project</span>
              <div className={`grid ${compact ? "grid-cols-1" : "grid-cols-2"} gap-2.5`}>
                {PROJECT_VIDEO_PLACEMENTS.map((place) => {
                  const active = flow.linkedPlacement === place.id;
                  return (
                    <m.button
                      key={place.id}
                      type="button"
                      whileTap={{ scale: 0.99 }}
                      onClick={() => flow.setLinkedPlacement(place.id)}
                      className={`p-3 rounded-[10px] border text-left flex items-center gap-3 cursor-pointer transition ${
                        active
                          ? "bg-[#c81e32]/[0.05] border-[#c81e32] shadow-[0_4px_14px_rgba(200,30,50,0.08)]"
                          : "bg-[#f4f6f9] dark:bg-white/[0.04] border-transparent hover:border-[var(--border-strong)]"
                      }`}
                    >
                      <Modern3DTabIcon
                        name={place.icon3d}
                        active={active}
                        size={22}
                        className="shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <strong
                          className={`block text-[12.5px] font-bold truncate ${
                            active ? "text-[#c81e32]" : "text-[var(--text-primary)]"
                          }`}
                        >
                          {place.label}
                        </strong>
                        <span className="block text-[10.5px] text-[var(--text-tertiary)] truncate">
                          {place.badge}
                        </span>
                      </div>
                      <span
                        className={`w-4.5 h-4.5 rounded-full grid place-items-center shrink-0 ${
                          active
                            ? "bg-[#c81e32] text-white"
                            : "border border-[var(--border-strong)] bg-white dark:bg-transparent"
                        }`}
                      >
                        {active && <Icon name="check" size={10} />}
                      </span>
                    </m.button>
                  );
                })}
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>

      <div className="pt-3 border-t border-[var(--border-subtle)] space-y-3">
        <span className="block text-[12.5px] font-bold text-[var(--text-primary)]">
          Property Location
        </span>
        <div className={`grid ${compact ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"} gap-3`}>
          <div className={compact ? "" : "sm:col-span-2"}>
            <label htmlFor={`${compact ? "m-" : ""}addr-building`} className={UPLOAD_LABEL_CLASS}>
              Residence / Property Name
            </label>
            <input
              id={`${compact ? "m-" : ""}addr-building`}
              type="text"
              value={flow.address.building}
              onChange={(e) => flow.updateAddressField("building", e.target.value)}
              placeholder="e.g. Aurelia Sky Residences"
              className={UPLOAD_FIELD_CLASS}
            />
          </div>

          <div className={compact ? "" : "sm:col-span-2"}>
            <label htmlFor={`${compact ? "m-" : ""}addr-street`} className={UPLOAD_LABEL_CLASS}>
              Street &amp; Landmark
            </label>
            <input
              id={`${compact ? "m-" : ""}addr-street`}
              type="text"
              value={flow.address.street}
              onChange={(e) => flow.updateAddressField("street", e.target.value)}
              placeholder="Dr. Annie Besant Road"
              className={UPLOAD_FIELD_CLASS}
            />
          </div>

          <div>
            <label htmlFor={`${compact ? "m-" : ""}addr-locality`} className={UPLOAD_LABEL_CLASS}>
              Locality
            </label>
            <input
              id={`${compact ? "m-" : ""}addr-locality`}
              type="text"
              value={flow.address.locality}
              onChange={(e) => flow.updateAddressField("locality", e.target.value)}
              placeholder="Worli"
              className={UPLOAD_FIELD_CLASS}
            />
          </div>

          <div>
            <label htmlFor={`${compact ? "m-" : ""}addr-city`} className={UPLOAD_LABEL_CLASS}>
              City
            </label>
            <input
              id={`${compact ? "m-" : ""}addr-city`}
              type="text"
              value={flow.address.city}
              onChange={(e) => flow.updateAddressField("city", e.target.value)}
              placeholder="Mumbai"
              className={UPLOAD_FIELD_CLASS}
            />
          </div>

          <div>
            <label htmlFor={`${compact ? "m-" : ""}addr-state`} className={UPLOAD_LABEL_CLASS}>
              State
            </label>
            <input
              id={`${compact ? "m-" : ""}addr-state`}
              type="text"
              value={flow.address.state}
              onChange={(e) => flow.updateAddressField("state", e.target.value)}
              placeholder="Maharashtra"
              className={UPLOAD_FIELD_CLASS}
            />
          </div>

          <div>
            <label htmlFor={`${compact ? "m-" : ""}addr-pin`} className={UPLOAD_LABEL_CLASS}>
              PIN Code
            </label>
            <input
              id={`${compact ? "m-" : ""}addr-pin`}
              type="text"
              value={flow.address.postalCode}
              onChange={(e) => flow.updateAddressField("postalCode", e.target.value)}
              placeholder="400018"
              className={`${UPLOAD_FIELD_CLASS} tabular`}
            />
          </div>
        </div>

        <UploadSwitchRow
          label="Show Verified Price Badge"
          checked={flow.showPricePill}
          onToggle={() => flow.setShowPricePill((v) => !v)}
        />
      </div>
    </div>
  );
}
