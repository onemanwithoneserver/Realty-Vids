import { Icon } from "../../../components/common";
import {
  ALL_VIEWER_ROLES,
  type PropertyTypeConfig,
  type SectionLayoutMode,
} from "../../../lib/project-config-store";
import {
  CONFIG_STUDIO_TABS,
  CUSTOM_FIELD_TYPES,
  SECTION_LAYOUT_OPTIONS,
  useProjectConfigurationStudio,
  type SettingsProjectConfigurationProps,
} from "./data";

function ToggleSwitch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={`w-10 h-5.5 rounded-full p-0.5 transition cursor-pointer shrink-0 ${
        checked ? "bg-[#c81e32]" : "bg-[#cbd5e1] dark:bg-white/20"
      }`}
    >
      <span
        className={`block w-4.5 h-4.5 rounded-full bg-white transition-transform ${
          checked ? "translate-x-[18px]" : "translate-x-0"
        }`}
      />
    </button>
  );
}

export function DesktopSettingsProjectConfiguration({
  onFeedback,
  onPreviewListing,
  onPreviewProject,
}: SettingsProjectConfigurationProps) {
  const s = useProjectConfigurationStudio(onFeedback);
  const { config } = s;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-[20px] font-bold text-[var(--text-primary)] mt-0.5">
            Project Configuration
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onPreviewListing && (
            <button
              type="button"
              onClick={onPreviewListing}
              className="h-8 px-3 rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-strong)] hover:border-[#c81e32] text-[11.5px] font-bold text-[var(--text-primary)] cursor-pointer transition"
            >
              Preview Listing
            </button>
          )}
          {onPreviewProject && (
            <button
              type="button"
              onClick={onPreviewProject}
              className="h-8 px-3 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white text-[11.5px] font-bold cursor-pointer transition"
            >
              Preview Project
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)]">
        {CONFIG_STUDIO_TABS.map((tab) => {
          const active = s.activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => s.setActiveTab(tab.id)}
              className={`h-8 px-3 rounded-[4px] text-[12px] font-bold cursor-pointer transition ${
                active
                  ? "bg-[#c81e32] text-white"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {s.activeTab === "sections" && (
        <div className="space-y-4">
          <div className="p-4 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] space-y-3">
            <strong className="block text-[12.5px] font-bold text-[var(--text-primary)]">
              Create Custom Section
            </strong>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5">
              <input
                value={s.newSectionLabel}
                onChange={(e) => s.setNewSectionLabel(e.target.value)}
                placeholder="Section label (e.g. Sustainability Audit)"
                className="md:col-span-7 h-9 px-3 rounded-[4px] bg-white dark:bg-[#151824] border border-[var(--border-strong)] text-[12.5px] text-[var(--text-primary)] focus:outline-none focus:border-[#c81e32]"
              />
              <select
                value={s.newSectionTab}
                onChange={(e) => s.setNewSectionTab(e.target.value)}
                className="md:col-span-3 h-9 px-2.5 rounded-[4px] bg-white dark:bg-[#151824] border border-[var(--border-strong)] text-[12px] font-bold text-[var(--text-primary)]"
              >
                {s.orderedTabs.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={s.addCustomSection}
                className="md:col-span-2 h-9 px-3 rounded-[4px] bg-[#c81e32] hover:bg-[#ad1729] text-white text-[12px] font-bold cursor-pointer"
              >
                + Add Section
              </button>
            </div>
          </div>

          <div className="text-[11.5px] text-[var(--text-tertiary)] flex items-center justify-between">
            <span>Drag rows or use arrows to reorder. Click Configure to map property types &amp; roles.</span>
            <strong className="text-[var(--text-primary)]">
              {s.orderedSections.filter((x) => x.visible).length} / {s.orderedSections.length} visible
            </strong>
          </div>

          <div className="space-y-2">
            {s.orderedSections.map((section, idx) => {
              const expanded = s.expandedSectionId === section.id;
              return (
                <div
                  key={section.id}
                  draggable
                  onDragStart={() => s.setDragSectionIndex(idx)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => {
                    if (s.dragSectionIndex !== null) {
                      s.moveSection(s.dragSectionIndex, idx);
                    }
                    s.setDragSectionIndex(null);
                  }}
                  className={`rounded-[4px] border transition ${
                    section.visible
                      ? "bg-white dark:bg-white/[0.02] border-[var(--border-subtle)]"
                      : "bg-[#f8fafc] dark:bg-white/[0.01] border-[var(--border-subtle)] opacity-70"
                  }`}
                >
                  <div className="p-3 flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex items-center gap-2.5 min-w-0 flex-1">
                      <span
                        title="Drag to reorder"
                        className="cursor-grab text-[var(--text-tertiary)] font-bold text-[13px] select-none px-1"
                      >
                        ⋮⋮
                      </span>

                      <div className="flex flex-col gap-0.5">
                        <button
                          type="button"
                          onClick={() => s.moveSection(idx, idx - 1)}
                          disabled={idx === 0}
                          aria-label="Move section up"
                          className="text-[10px] leading-none text-[var(--text-tertiary)] hover:text-[var(--text-primary)] disabled:opacity-30 cursor-pointer"
                        >
                          ▲
                        </button>
                        <button
                          type="button"
                          onClick={() => s.moveSection(idx, idx + 1)}
                          disabled={idx === s.orderedSections.length - 1}
                          aria-label="Move section down"
                          className="text-[10px] leading-none text-[var(--text-tertiary)] hover:text-[var(--text-primary)] disabled:opacity-30 cursor-pointer"
                        >
                          ▼
                        </button>
                      </div>

                      <input
                        value={section.label}
                        onChange={(e) => s.updateSectionLabel(section.id, e.target.value)}
                        aria-label="Custom section label"
                        className="min-w-[180px] flex-1 h-8 px-2.5 rounded-[4px] bg-transparent hover:bg-[#f8fafc] dark:hover:bg-white/[0.05] focus:bg-[#f8fafc] dark:focus:bg-white/[0.08] border border-transparent focus:border-[#c81e32] text-[13px] font-bold text-[var(--text-primary)] focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <select
                        value={section.tabId}
                        onChange={(e) => s.updateSectionTab(section.id, e.target.value)}
                        aria-label="Section tab"
                        className="h-7 px-2 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[11px] font-bold text-[var(--text-secondary)]"
                      >
                        {s.orderedTabs.map((t) => (
                          <option key={t.id} value={t.id}>
                            {t.label}
                          </option>
                        ))}
                      </select>

                      <select
                        value={section.layout}
                        onChange={(e) =>
                          s.updateSectionLayout(section.id, e.target.value as SectionLayoutMode)
                        }
                        aria-label="Section layout"
                        className="h-7 px-2 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[11px] font-bold text-[var(--text-secondary)]"
                      >
                        {SECTION_LAYOUT_OPTIONS.map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {opt.label}
                          </option>
                        ))}
                      </select>

                      <button
                        type="button"
                        onClick={() => s.setExpandedSectionId(expanded ? null : section.id)}
                        className={`h-7 px-2.5 rounded-[4px] text-[11px] font-bold border cursor-pointer ${
                          expanded
                            ? "bg-[#c81e32]/10 border-[#c81e32]/35 text-[#c81e32]"
                            : "bg-[#f8fafc] dark:bg-white/[0.05] border-[var(--border-subtle)] text-[var(--text-secondary)]"
                        }`}
                      >
                        Rules
                      </button>

                      {section.isCustom && (
                        <button
                          type="button"
                          onClick={() => s.deleteCustomSection(section.id)}
                          aria-label="Delete custom section"
                          className="h-7 px-2 rounded-[4px] text-[11px] font-bold text-[#c81e32] hover:bg-[#c81e32]/10 cursor-pointer"
                        >
                          Remove
                        </button>
                      )}

                      <ToggleSwitch
                        checked={section.visible}
                        onChange={() => s.toggleSectionVisibility(section.id)}
                        label={`Toggle ${section.label}`}
                      />
                    </div>
                  </div>

                  {expanded && (
                    <div className="px-4 pb-3.5 pt-2.5 border-t border-[var(--border-subtle)] bg-[#f8fafc]/70 dark:bg-white/[0.02] space-y-3">
                      <div className="space-y-1.5">
                        <span className="block text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                          Property Type Mapping
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          <button
                            type="button"
                            onClick={() => s.toggleSectionPropertyType(section.id, "all")}
                            className={`h-7 px-2.5 rounded-full text-[11px] font-bold cursor-pointer border ${
                              section.propertyTypes.includes("all")
                                ? "bg-[#c81e32] border-transparent text-white"
                                : "bg-white dark:bg-white/[0.06] border-[var(--border-subtle)] text-[var(--text-secondary)]"
                            }`}
                          >
                            All Types
                          </button>
                          {config.propertyTypes.map((pt) => {
                            const mapped =
                              !section.propertyTypes.includes("all") &&
                              section.propertyTypes.includes(pt.id);
                            return (
                              <button
                                key={pt.id}
                                type="button"
                                onClick={() => s.toggleSectionPropertyType(section.id, pt.id)}
                                className={`h-7 px-2.5 rounded-full text-[11px] font-bold cursor-pointer border ${
                                  mapped
                                    ? "bg-[#11131a] dark:bg-white border-transparent text-white dark:text-[#11131a]"
                                    : "bg-white dark:bg-white/[0.06] border-[var(--border-subtle)] text-[var(--text-secondary)]"
                                }`}
                              >
                                {pt.pluralLabel}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <span className="block text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                          Role-Based Visibility
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {ALL_VIEWER_ROLES.map((role) => {
                            const allowed = section.roles.includes(role.id);
                            return (
                              <button
                                key={role.id}
                                type="button"
                                onClick={() => s.toggleSectionRole(section.id, role.id)}
                                className={`h-7 px-3 rounded-full text-[11px] font-bold cursor-pointer border ${
                                  allowed
                                    ? "bg-[#0d7a3e] border-transparent text-white"
                                    : "bg-white dark:bg-white/[0.06] border-[var(--border-subtle)] text-[var(--text-secondary)]"
                                }`}
                              >
                                {role.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {s.activeTab === "fields" && (
        <div className="space-y-4">
          <div className="p-4 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] space-y-3">
            <strong className="block text-[12.5px] font-bold text-[var(--text-primary)]">
              Create Custom Field
            </strong>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5">
              <input
                value={s.newFieldLabel}
                onChange={(e) => s.setNewFieldLabel(e.target.value)}
                placeholder="Field label (e.g. Borewell Depth, Clear Height)"
                className="md:col-span-3 h-9 px-3 rounded-[4px] bg-white dark:bg-[#151824] border border-[var(--border-strong)] text-[12.5px] text-[var(--text-primary)] focus:outline-none focus:border-[#c81e32]"
              />
              <select
                value={s.newFieldType}
                onChange={(e) => s.setNewFieldType(e.target.value as typeof s.newFieldType)}
                className="md:col-span-2 h-9 px-2.5 rounded-[4px] bg-white dark:bg-[#151824] border border-[var(--border-strong)] text-[12px] font-bold text-[var(--text-primary)]"
              >
                {CUSTOM_FIELD_TYPES.map((ft) => (
                  <option key={ft.id} value={ft.id}>
                    {ft.label}
                  </option>
                ))}
              </select>
              <select
                value={s.newFieldSection}
                onChange={(e) => s.setNewFieldSection(e.target.value)}
                className="md:col-span-3 h-9 px-2.5 rounded-[4px] bg-white dark:bg-[#151824] border border-[var(--border-strong)] text-[12px] font-bold text-[var(--text-primary)]"
              >
                {s.orderedSections.map((sec) => (
                  <option key={sec.id} value={sec.id}>
                    {sec.label}
                  </option>
                ))}
              </select>
              <input
                value={s.newFieldDefault}
                onChange={(e) => s.setNewFieldDefault(e.target.value)}
                placeholder="Default / sample value"
                className="md:col-span-2 h-9 px-3 rounded-[4px] bg-white dark:bg-[#151824] border border-[var(--border-strong)] text-[12.5px] text-[var(--text-primary)] focus:outline-none focus:border-[#c81e32]"
              />
              <button
                type="button"
                onClick={s.addCustomField}
                className="md:col-span-2 h-9 px-3 rounded-[4px] bg-[#c81e32] hover:bg-[#ad1729] text-white text-[12px] font-bold cursor-pointer"
              >
                + Add Field
              </button>
            </div>
            <label className="inline-flex items-center gap-2 text-[12px] font-medium text-[var(--text-secondary)] cursor-pointer">
              <input
                type="checkbox"
                checked={s.newFieldInSummary}
                onChange={(e) => s.setNewFieldInSummary(e.target.checked)}
                className="accent-[#c81e32]"
              />
              <span>Also display this field inside the Listing Card short summary</span>
            </label>
          </div>

          <div className="space-y-2">
            {s.orderedFields.map((field, idx) => (
              <div
                key={field.id}
                draggable
                onDragStart={() => s.setDragFieldIndex(idx)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (s.dragFieldIndex !== null) s.moveField(s.dragFieldIndex, idx);
                  s.setDragFieldIndex(null);
                }}
                className="p-3.5 rounded-[4px] bg-white dark:bg-white/[0.02] border border-[var(--border-subtle)] space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    <span className="cursor-grab text-[var(--text-tertiary)] font-bold select-none">
                      ⋮⋮
                    </span>
                    <input
                      value={field.label}
                      onChange={(e) =>
                        s.updateConfig((prev) => ({
                          ...prev,
                          customFields: prev.customFields.map((f) =>
                            f.id === field.id ? { ...f, label: e.target.value } : f,
                          ),
                        }))
                      }
                      className="h-8 px-2.5 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[13px] font-bold text-[var(--text-primary)]"
                    />
                    <span className="px-2 py-0.5 rounded-[2px] bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[10.5px] font-bold uppercase text-[var(--text-tertiary)]">
                      {field.type}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        s.updateConfig((prev) => ({
                          ...prev,
                          customFields: prev.customFields.map((f) =>
                            f.id === field.id ? { ...f, showInSummary: !f.showInSummary } : f,
                          ),
                        }))
                      }
                      className={`h-7 px-2.5 rounded-full text-[11px] font-bold cursor-pointer border ${
                        field.showInSummary
                          ? "bg-[#1e3a8a] border-transparent text-white"
                          : "bg-transparent border-[var(--border-subtle)] text-[var(--text-secondary)]"
                      }`}
                    >
                      {field.showInSummary ? "In Card Summary" : "Detail Only"}
                    </button>

                    <button
                      type="button"
                      onClick={() => s.deleteCustomField(field.id)}
                      className="h-7 px-2 rounded-[4px] text-[11px] font-bold text-[#c81e32] hover:bg-[#c81e32]/10 cursor-pointer"
                    >
                      Remove
                    </button>

                    <ToggleSwitch
                      checked={field.visible}
                      onChange={() =>
                        s.updateConfig((prev) => ({
                          ...prev,
                          customFields: prev.customFields.map((f) =>
                            f.id === field.id ? { ...f, visible: !f.visible } : f,
                          ),
                        }))
                      }
                      label={`Toggle ${field.label}`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-[11.5px]">
                  <label className="flex items-center gap-2">
                    <span className="text-[var(--text-tertiary)] font-bold shrink-0">Section:</span>
                    <select
                      value={field.sectionId}
                      onChange={(e) =>
                        s.updateConfig((prev) => ({
                          ...prev,
                          customFields: prev.customFields.map((f) =>
                            f.id === field.id ? { ...f, sectionId: e.target.value } : f,
                          ),
                        }))
                      }
                      className="flex-1 h-8 px-2 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-subtle)] font-bold text-[var(--text-primary)]"
                    >
                      {s.orderedSections.map((sec) => (
                        <option key={sec.id} value={sec.id}>
                          {sec.label}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="flex items-center gap-2">
                    <span className="text-[var(--text-tertiary)] font-bold shrink-0">Default:</span>
                    <input
                      value={field.defaultValue}
                      onChange={(e) =>
                        s.updateConfig((prev) => ({
                          ...prev,
                          customFields: prev.customFields.map((f) =>
                            f.id === field.id ? { ...f, defaultValue: e.target.value } : f,
                          ),
                        }))
                      }
                      className="flex-1 h-8 px-2.5 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-subtle)] font-medium text-[var(--text-primary)]"
                    />
                  </label>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {s.activeTab === "templates" && (
        <div className="space-y-5">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <strong className="text-[13.5px] font-bold text-[var(--text-primary)]">
                Supported Property Types ({config.propertyTypes.length})
              </strong>
              <div className="flex items-center gap-2">
                <input
                  value={s.newTypeName}
                  onChange={(e) => s.setNewTypeName(e.target.value)}
                  placeholder="Future property type (e.g. Co-Living)"
                  className="h-8 px-3 rounded-[4px] bg-white dark:bg-[#151824] border border-[var(--border-strong)] text-[12px] text-[var(--text-primary)]"
                />
                <select
                  value={s.newTypeCategory}
                  onChange={(e) =>
                    s.setNewTypeCategory(e.target.value as PropertyTypeConfig["category"])
                  }
                  className="h-8 px-2 rounded-[4px] bg-white dark:bg-[#151824] border border-[var(--border-strong)] text-[11.5px] font-bold text-[var(--text-primary)]"
                >
                  {["Residential", "Land", "Commercial", "Industrial", "Custom"].map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={s.addPropertyType}
                  className="h-8 px-3 rounded-[4px] bg-[#c81e32] text-white text-[11.5px] font-bold cursor-pointer"
                >
                  + Add Type
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {config.propertyTypes.map((pt) => (
                <div
                  key={pt.id}
                  className="p-3 rounded-[4px] bg-white dark:bg-white/[0.02] border border-[var(--border-subtle)] flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <strong className="block text-[13px] font-bold text-[var(--text-primary)] truncate">
                      {pt.pluralLabel}
                    </strong>
                    <span className="text-[11px] text-[var(--text-tertiary)]">{pt.category}</span>
                  </div>
                  <ToggleSwitch
                    checked={pt.enabled}
                    onChange={() =>
                      s.updateConfig((prev) => ({
                        ...prev,
                        propertyTypes: prev.propertyTypes.map((t) =>
                          t.id === pt.id ? { ...t, enabled: !t.enabled } : t,
                        ),
                      }))
                    }
                    label={`Toggle ${pt.pluralLabel}`}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3 pt-2 border-t border-[var(--border-subtle)]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <strong className="text-[13.5px] font-bold text-[var(--text-primary)]">
                Property Templates
              </strong>
              <div className="flex items-center gap-2">
                <input
                  value={s.newTemplateName}
                  onChange={(e) => s.setNewTemplateName(e.target.value)}
                  placeholder="Save current layout as template..."
                  className="h-8 px-3 rounded-[4px] bg-white dark:bg-[#151824] border border-[var(--border-strong)] text-[12px] text-[var(--text-primary)]"
                />
                <select
                  value={s.newTemplateType}
                  onChange={(e) => s.setNewTemplateType(e.target.value)}
                  className="h-8 px-2 rounded-[4px] bg-white dark:bg-[#151824] border border-[var(--border-strong)] text-[11.5px] font-bold text-[var(--text-primary)]"
                >
                  {config.propertyTypes.map((pt) => (
                    <option key={pt.id} value={pt.id}>
                      {pt.label}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={s.createCustomTemplate}
                  className="h-8 px-3 rounded-[4px] bg-[#11131a] dark:bg-white text-white dark:text-[#11131a] text-[11.5px] font-bold cursor-pointer"
                >
                  + Save Template
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {config.templates.map((tpl) => (
                <div
                  key={tpl.id}
                  className="p-4 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <strong className="text-[14px] font-bold text-[var(--text-primary)]">
                        {tpl.name}
                      </strong>
                      <span className="px-2 py-0.5 rounded-[2px] bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] text-[10px] font-bold uppercase text-[var(--accent)]">
                        {tpl.heroLayout}
                      </span>
                    </div>
                    <p className="text-[12px] text-[var(--text-secondary)] mt-1">
                      {tpl.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--border-subtle)]">
                    <span className="text-[11px] font-bold text-[var(--text-tertiary)]">
                      {tpl.enabledSections.length} sections · {tpl.cardLayout} cards
                    </span>
                    <button
                      type="button"
                      onClick={() => s.applyTemplate(tpl)}
                      className="h-8 px-3.5 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white text-[11.5px] font-bold cursor-pointer"
                    >
                      Apply Template
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {s.activeTab === "display" && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="p-4 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] space-y-3">
              <strong className="block text-[13.5px] font-bold text-[var(--text-primary)]">
                Listing Card Display Rules
              </strong>

              <div className="flex items-center gap-2">
                {(["horizontal", "grid", "compact"] as const).map((layout) => (
                  <button
                    key={layout}
                    type="button"
                    onClick={() =>
                      s.updateConfig((prev) => ({
                        ...prev,
                        listingCard: { ...prev.listingCard, layout },
                      }))
                    }
                    className={`flex-1 h-8 rounded-[4px] text-[11.5px] font-bold capitalize border cursor-pointer ${
                      config.listingCard.layout === layout
                        ? "bg-[#c81e32] border-transparent text-white"
                        : "bg-white dark:bg-white/[0.06] border-[var(--border-subtle)] text-[var(--text-secondary)]"
                    }`}
                  >
                    {layout}
                  </button>
                ))}
              </div>

              {(
                [
                  ["showVideoPreview", "Show Inline Video Preview"],
                  ["showThumbnailBadge", "Show Approval Badge on Thumbnail"],
                  ["showType", "Show Property Type"],
                  ["showLocation", "Show Location"],
                  ["showPrice", "Show Price & Rate"],
                  ["showArea", "Show Area Summary"],
                  ["showStatus", "Show Project Status"],
                  ["showHighlights", "Show Key Highlights"],
                  ["showAgentDetails", "Show Agent Details Strip"],
                  ["showEnquireButton", "Show Quick Enquire Button"],
                ] as const
              ).map(([key, label]) => (
                <div key={key} className="flex items-center justify-between gap-2 text-[12.5px]">
                  <span className="text-[var(--text-secondary)] font-medium">{label}</span>
                  <ToggleSwitch
                    checked={config.listingCard[key]}
                    onChange={() =>
                      s.updateConfig((prev) => ({
                        ...prev,
                        listingCard: { ...prev.listingCard, [key]: !prev.listingCard[key] },
                      }))
                    }
                    label={label}
                  />
                </div>
              ))}

              <div className="grid grid-cols-2 gap-2 pt-1">
                <label className="space-y-1">
                  <span className="text-[10.5px] font-bold uppercase text-[var(--text-tertiary)]">
                    Primary CTA Label
                  </span>
                  <input
                    value={config.listingCard.primaryCtaLabel}
                    onChange={(e) =>
                      s.updateConfig((prev) => ({
                        ...prev,
                        listingCard: { ...prev.listingCard, primaryCtaLabel: e.target.value },
                      }))
                    }
                    className="w-full h-8 px-2.5 rounded-[4px] bg-white dark:bg-[#151824] border border-[var(--border-strong)] text-[12px] font-bold text-[var(--text-primary)]"
                  />
                </label>
                <label className="space-y-1">
                  <span className="text-[10.5px] font-bold uppercase text-[var(--text-tertiary)]">
                    Secondary CTA Label
                  </span>
                  <input
                    value={config.listingCard.secondaryCtaLabel}
                    onChange={(e) =>
                      s.updateConfig((prev) => ({
                        ...prev,
                        listingCard: { ...prev.listingCard, secondaryCtaLabel: e.target.value },
                      }))
                    }
                    className="w-full h-8 px-2.5 rounded-[4px] bg-white dark:bg-[#151824] border border-[var(--border-strong)] text-[12px] font-bold text-[var(--text-primary)]"
                  />
                </label>
              </div>
            </div>

            <div className="p-4 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] space-y-4">
              <div className="space-y-2.5">
                <strong className="block text-[13.5px] font-bold text-[var(--text-primary)]">
                  Project Detail Layout &amp; Role Preview
                </strong>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      ["split-video", "Split Video"],
                      ["cinema-banner", "Cinema Hero"],
                      ["compact-header", "Compact"],
                    ] as const
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() =>
                        s.updateConfig((prev) => ({
                          ...prev,
                          detailDisplay: { ...prev.detailDisplay, heroLayout: id },
                        }))
                      }
                      className={`h-8 rounded-[4px] text-[11.5px] font-bold border cursor-pointer ${
                        config.detailDisplay.heroLayout === id
                          ? "bg-[#c81e32] border-transparent text-white"
                          : "bg-white dark:bg-white/[0.06] border-[var(--border-subtle)] text-[var(--text-secondary)]"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {(
                  [
                    ["showSummaryStrip", "Show Hero Summary Strip"],
                    ["showStickyEnquiry", "Show Sticky Advisor Sidebar"],
                    ["showBreadcrumbs", "Show Navigation Breadcrumbs"],
                    ["showApprovalBadgesInHero", "Show Legal Badges in Hero"],
                  ] as const
                ).map(([key, label]) => (
                  <div key={key} className="flex items-center justify-between gap-2 text-[12.5px]">
                    <span className="text-[var(--text-secondary)] font-medium">{label}</span>
                    <ToggleSwitch
                      checked={config.detailDisplay[key]}
                      onChange={() =>
                        s.updateConfig((prev) => ({
                          ...prev,
                          detailDisplay: {
                            ...prev.detailDisplay,
                            [key]: !prev.detailDisplay[key],
                          },
                        }))
                      }
                      label={label}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <strong className="block text-[13.5px] font-bold text-[var(--text-primary)]">
                  Custom Tab Controls &amp; Order by Property Type
                </strong>
                <p className="text-[11.5px] text-[var(--text-secondary)] mt-0.5">
                  Configure independent tab order, visibility, labels, and sections (such as Amenities) per property type.
                </p>
              </div>
              <button
                type="button"
                onClick={() => s.resetTabsForPropertyType(s.selectedTabPropertyType)}
                className="h-7 px-2.5 rounded-[4px] bg-white dark:bg-white/[0.06] border border-[var(--border-subtle)] hover:border-[#c81e32] text-[11px] font-bold text-[var(--text-secondary)] hover:text-[#c81e32] cursor-pointer transition"
              >
                Reset Type Tabs
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {config.propertyTypes.map((pt) => {
                const active = s.selectedTabPropertyType === pt.id;
                const activeTabsCount = s.selectedTypeTabs.length;
                return (
                  <button
                    key={pt.id}
                    type="button"
                    onClick={() => s.setSelectedTabPropertyType(pt.id)}
                    className={`h-8 px-3 rounded-full text-[11.5px] font-bold border cursor-pointer transition inline-flex items-center gap-1.5 ${
                      active
                        ? "bg-[#c81e32] border-transparent text-white"
                        : "bg-white dark:bg-white/[0.06] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <span>{pt.pluralLabel}</span>
                    {active && (
                      <span className="px-1.5 py-0.5 rounded-full bg-white/20 text-[10px]">
                        {activeTabsCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="p-3 rounded-[4px] bg-white dark:bg-white/[0.03] border border-[var(--border-subtle)] space-y-2">
              <strong className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                Sections Active for {config.propertyTypes.find((p) => p.id === s.selectedTabPropertyType)?.pluralLabel ?? s.selectedTabPropertyType}
              </strong>
              <div className="flex flex-wrap gap-1.5">
                {s.orderedSections.map((sec) => {
                  const enabled = s.isSectionEnabledForType(sec.id, s.selectedTabPropertyType);
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => s.toggleSectionForType(s.selectedTabPropertyType, sec.id)}
                      className={`h-7 px-2.5 rounded-full text-[11px] font-bold border cursor-pointer transition inline-flex items-center gap-1.5 ${
                        enabled
                          ? "bg-[#11131a] dark:bg-white border-transparent text-white dark:text-[#11131a]"
                          : "bg-[#f8fafc] dark:bg-white/[0.04] border-[var(--border-subtle)] text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      <span>{enabled ? "✓" : "+"}</span>
                      <span>{sec.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-2">
              <input
                value={s.newCustomTabLabel}
                onChange={(e) => s.setNewCustomTabLabel(e.target.value)}
                placeholder="Add custom tab label for this type..."
                className="md:col-span-6 h-8 px-3 rounded-[4px] bg-white dark:bg-[#151824] border border-[var(--border-strong)] text-[12px] text-[var(--text-primary)] focus:outline-none focus:border-[#c81e32]"
              />
              <select
                value={s.newCustomTabSectionId}
                onChange={(e) => s.setNewCustomTabSectionId(e.target.value)}
                aria-label="Assign initial section to custom tab"
                className="md:col-span-4 h-8 px-2.5 rounded-[4px] bg-white dark:bg-[#151824] border border-[var(--border-strong)] text-[11.5px] font-bold text-[var(--text-primary)]"
              >
                <option value="">Assign section (optional)...</option>
                {s.orderedSections.map((sec) => (
                  <option key={sec.id} value={sec.id}>
                    {sec.label}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => s.addCustomPropertyTypeTab(s.selectedTabPropertyType)}
                className="md:col-span-2 h-8 px-3 rounded-[4px] bg-[#c81e32] hover:bg-[#ad1729] text-white text-[11.5px] font-bold cursor-pointer"
              >
                + Add Tab
              </button>
            </div>

            <div className="space-y-2">
              {s.selectedTypeTabs.map((tab, idx) => {
                const assignedSections = s.orderedSections.filter(
                  (sec) =>
                    s.isSectionEnabledForType(sec.id, s.selectedTabPropertyType) &&
                    s.getTabIdForSectionInType(sec.id, s.selectedTabPropertyType) === tab.id,
                );
                return (
                  <div
                    key={tab.id}
                    draggable
                    onDragStart={() => s.setDragTabIndex(idx)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => {
                      if (s.dragTabIndex !== null) {
                        s.movePropertyTypeTab(s.selectedTabPropertyType, s.dragTabIndex, idx);
                      }
                      s.setDragTabIndex(null);
                    }}
                    className={`p-2.5 rounded-[4px] bg-white dark:bg-white/[0.04] border border-[var(--border-subtle)] space-y-2 ${
                      tab.visible ? "" : "opacity-65"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0 flex-1">
                        <span className="cursor-grab text-[var(--text-tertiary)] font-bold select-none">
                          ⋮⋮
                        </span>
                        <div className="flex flex-col gap-0.5">
                          <button
                            type="button"
                            onClick={() =>
                              s.movePropertyTypeTab(s.selectedTabPropertyType, idx, idx - 1)
                            }
                            disabled={idx === 0}
                            aria-label="Move tab up"
                            className="text-[10px] leading-none text-[var(--text-tertiary)] hover:text-[var(--text-primary)] disabled:opacity-30 cursor-pointer"
                          >
                            ▲
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              s.movePropertyTypeTab(s.selectedTabPropertyType, idx, idx + 1)
                            }
                            disabled={idx === s.selectedTypeTabs.length - 1}
                            aria-label="Move tab down"
                            className="text-[10px] leading-none text-[var(--text-tertiary)] hover:text-[var(--text-primary)] disabled:opacity-30 cursor-pointer"
                          >
                            ▼
                          </button>
                        </div>
                        <input
                          value={tab.label}
                          onChange={(e) =>
                            s.renamePropertyTypeTab(
                              s.selectedTabPropertyType,
                              tab.id,
                              e.target.value,
                            )
                          }
                          aria-label={`Tab label ${tab.label}`}
                          className="flex-1 min-w-[140px] h-7 px-2 rounded-[4px] bg-transparent border border-transparent focus:border-[#c81e32] text-[12.5px] font-bold text-[var(--text-primary)] focus:outline-none"
                        />
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="px-2 py-0.5 rounded-full bg-[#f1f5f9] dark:bg-white/[0.08] text-[10.5px] font-bold text-[var(--text-secondary)]">
                          {assignedSections.length} sections
                        </span>
                        {tab.isCustom && (
                          <button
                            type="button"
                            onClick={() =>
                              s.deleteCustomPropertyTypeTab(s.selectedTabPropertyType, tab.id)
                            }
                            className="h-7 px-2 rounded-[4px] text-[11px] font-bold text-[#c81e32] hover:bg-[#c81e32]/10 cursor-pointer"
                          >
                            Remove
                          </button>
                        )}
                        <ToggleSwitch
                          checked={tab.visible}
                          onChange={() =>
                            s.togglePropertyTypeTab(s.selectedTabPropertyType, tab.id)
                          }
                          label={`Toggle ${tab.label} tab`}
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 pl-6">
                      {assignedSections.length > 0 ? (
                        assignedSections.map((sec) => (
                          <span
                            key={sec.id}
                            className="px-2 py-0.5 rounded-[2px] bg-[#f8fafc] dark:bg-white/[0.05] border border-[var(--border-subtle)] text-[10.5px] font-medium text-[var(--text-secondary)]"
                          >
                            {sec.label}
                          </span>
                        ))
                      ) : (
                        <span className="text-[11px] text-[var(--text-tertiary)]">
                          No active sections in this tab for this type.
                        </span>
                      )}
                      <select
                        value=""
                        onChange={(e) => {
                          if (e.target.value) {
                            s.assignSectionToTabForType(
                              s.selectedTabPropertyType,
                              e.target.value,
                              tab.id,
                            );
                          }
                        }}
                        aria-label={`Assign section into ${tab.label}`}
                        className="h-6 px-2 rounded-[2px] bg-[#f8fafc] dark:bg-[#151824] border border-[var(--border-subtle)] text-[10.5px] font-bold text-[var(--text-secondary)] cursor-pointer"
                      >
                        <option value="">+ Move section here</option>
                        {s.orderedSections.map((sec) => (
                          <option key={sec.id} value={sec.id}>
                            {sec.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {s.activeTab === "agent-media" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="p-4 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] space-y-3">
            <strong className="block text-[13.5px] font-bold text-[var(--text-primary)]">
              Agent &amp; Advisor Display Settings
            </strong>
            {(
              [
                ["showAvatar", "Show Circular Advisor Photo"],
                ["showReraId", "Display Agent RERA Registration ID"],
                ["showAgency", "Display Advisory Firm / Agency"],
                ["showRating", "Display Verified Rating & Deals Closed"],
                ["showResponseTime", "Display Average Response Time"],
                ["showDirectCall", "Enable Direct Call Advisor Button"],
                ["showSiteVisitSlot", "Enable Quick Site Visit Slot Picker"],
              ] as const
            ).map(([key, label]) => (
              <div key={key} className="flex items-center justify-between gap-2 text-[12.5px]">
                <span className="text-[var(--text-secondary)] font-medium">{label}</span>
                <ToggleSwitch
                  checked={config.agent[key]}
                  onChange={() =>
                    s.updateConfig((prev) => ({
                      ...prev,
                      agent: { ...prev.agent, [key]: !prev.agent[key] },
                    }))
                  }
                  label={label}
                />
              </div>
            ))}
            <label className="block space-y-1 pt-1">
              <span className="text-[10.5px] font-bold uppercase text-[var(--text-tertiary)]">
                Enquiry Button Label
              </span>
              <input
                value={config.agent.enquiryCtaLabel}
                onChange={(e) =>
                  s.updateConfig((prev) => ({
                    ...prev,
                    agent: { ...prev.agent, enquiryCtaLabel: e.target.value },
                  }))
                }
                className="w-full h-9 px-3 rounded-[4px] bg-white dark:bg-[#151824] border border-[var(--border-strong)] text-[12.5px] font-bold text-[var(--text-primary)]"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-[10.5px] font-bold uppercase text-[var(--text-tertiary)]">
                Advisor Desk Hours
              </span>
              <input
                value={config.agent.officeHours}
                onChange={(e) =>
                  s.updateConfig((prev) => ({
                    ...prev,
                    agent: { ...prev.agent, officeHours: e.target.value },
                  }))
                }
                className="w-full h-9 px-3 rounded-[4px] bg-white dark:bg-[#151824] border border-[var(--border-strong)] text-[12.5px] text-[var(--text-primary)]"
              />
            </label>
          </div>

          <div className="p-4 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] space-y-3">
            <strong className="block text-[13.5px] font-bold text-[var(--text-primary)]">
              Media &amp; Walkthrough Settings
            </strong>
            {(
              [
                ["enableInlineVideoPreview", "Enable Inline Video Preview Playback"],
                ["showHdBadge", "Show 4K / HD Fullscreen Badge"],
                ["showVirtualTour", "Enable Virtual 3D Walkthrough Support"],
                ["showReraWatermark", "Show RERA Registration Overlay on Hero"],
              ] as const
            ).map(([key, label]) => (
              <div key={key} className="flex items-center justify-between gap-2 text-[12.5px]">
                <span className="text-[var(--text-secondary)] font-medium">{label}</span>
                <ToggleSwitch
                  checked={config.media[key]}
                  onChange={() =>
                    s.updateConfig((prev) => ({
                      ...prev,
                      media: { ...prev.media, [key]: !prev.media[key] },
                    }))
                  }
                  label={label}
                />
              </div>
            ))}
            <label className="block space-y-1.5 pt-2">
              <div className="flex justify-between text-[12px]">
                <span className="font-bold text-[var(--text-secondary)]">
                  Max Gallery Photos Displayed
                </span>
                <strong className="font-bold text-[var(--text-primary)]">
                  {config.media.maxGalleryPhotos} Photos
                </strong>
              </div>
              <input
                type="range"
                min={2}
                max={8}
                step={1}
                value={config.media.maxGalleryPhotos}
                onChange={(e) =>
                  s.updateConfig((prev) => ({
                    ...prev,
                    media: { ...prev.media, maxGalleryPhotos: Number(e.target.value) },
                  }))
                }
                className="w-full accent-[#c81e32]"
              />
            </label>
          </div>
        </div>
      )}

      {s.activeTab === "seo-crm" && (
        <div className="space-y-4">
          <div className="p-4 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] space-y-3">
            <strong className="block text-[13.5px] font-bold text-[var(--text-primary)]">
              SEO &amp; Structured Data Templates
            </strong>
            <div className="grid grid-cols-1 gap-2.5">
              <label className="block space-y-1">
                <span className="text-[10.5px] font-bold uppercase text-[var(--text-tertiary)]">
                  Meta Title Template
                </span>
                <input
                  value={config.seo.titleTemplate}
                  onChange={(e) =>
                    s.updateConfig((prev) => ({
                      ...prev,
                      seo: { ...prev.seo, titleTemplate: e.target.value },
                    }))
                  }
                  className="w-full h-9 px-3 rounded-[4px] bg-white dark:bg-[#151824] border border-[var(--border-strong)] text-[12.5px] text-[var(--text-primary)]"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-[10.5px] font-bold uppercase text-[var(--text-tertiary)]">
                  Meta Description Template
                </span>
                <textarea
                  rows={2}
                  value={config.seo.descriptionTemplate}
                  onChange={(e) =>
                    s.updateConfig((prev) => ({
                      ...prev,
                      seo: { ...prev.seo, descriptionTemplate: e.target.value },
                    }))
                  }
                  className="w-full p-2.5 rounded-[4px] bg-white dark:bg-[#151824] border border-[var(--border-strong)] text-[12.5px] text-[var(--text-primary)]"
                />
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-[10.5px] font-bold uppercase text-[var(--text-tertiary)]">
                    Canonical URL Slug Pattern
                  </span>
                  <input
                    value={config.seo.slugPattern}
                    onChange={(e) =>
                      s.updateConfig((prev) => ({
                        ...prev,
                        seo: { ...prev.seo, slugPattern: e.target.value },
                      }))
                    }
                    className="w-full h-9 px-3 rounded-[4px] bg-white dark:bg-[#151824] border border-[var(--border-strong)] text-[12.5px] text-[var(--text-primary)]"
                  />
                </label>
                <div className="flex flex-col justify-center gap-2 pt-2">
                  {(
                    [
                      ["enableSchemaMarkup", "Emit RealEstateListing JSON-LD"],
                      ["allowIndexing", "Allow Search Engine Indexing"],
                    ] as const
                  ).map(([key, label]) => (
                    <div key={key} className="flex items-center justify-between text-[12px]">
                      <span className="font-medium text-[var(--text-secondary)]">{label}</span>
                      <ToggleSwitch
                        checked={config.seo[key]}
                        onChange={() =>
                          s.updateConfig((prev) => ({
                            ...prev,
                            seo: { ...prev.seo, [key]: !prev.seo[key] },
                          }))
                        }
                        label={label}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <strong className="text-[13.5px] font-bold text-[var(--text-primary)]">
                Leads &amp; CRM Integration Mapping
              </strong>
              <div className="flex items-center gap-2">
                <select
                  value={config.leadsCrm.crmProvider}
                  onChange={(e) =>
                    s.updateConfig((prev) => ({
                      ...prev,
                      leadsCrm: {
                        ...prev.leadsCrm,
                        crmProvider: e.target.value as typeof prev.leadsCrm.crmProvider,
                      },
                    }))
                  }
                  className="h-8 px-2.5 rounded-[4px] bg-white dark:bg-[#151824] border border-[var(--border-strong)] text-[12px] font-bold text-[var(--text-primary)]"
                >
                  {["LeadSquared", "Salesforce", "HubSpot", "Zoho CRM", "Webhook API"].map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
                <select
                  value={config.leadsCrm.routingRule}
                  onChange={(e) =>
                    s.updateConfig((prev) => ({
                      ...prev,
                      leadsCrm: {
                        ...prev.leadsCrm,
                        routingRule: e.target.value as typeof prev.leadsCrm.routingRule,
                      },
                    }))
                  }
                  className="h-8 px-2.5 rounded-[4px] bg-white dark:bg-[#151824] border border-[var(--border-strong)] text-[12px] font-bold text-[var(--text-primary)]"
                >
                  {[
                    "By Property Type",
                    "Round Robin",
                    "Dedicated Project Desk",
                    "Geo-Corridor",
                  ].map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="block text-[10.5px] font-bold uppercase text-[var(--text-tertiary)]">
                Lead Capture Fields
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {config.leadsCrm.leadFields.map((lf) => (
                  <div
                    key={lf.id}
                    className="p-2.5 rounded-[4px] bg-white dark:bg-white/[0.04] border border-[var(--border-subtle)] flex items-center justify-between gap-2 text-[12px]"
                  >
                    <span className="font-bold text-[var(--text-primary)] truncate">
                      {lf.label}
                    </span>
                    <ToggleSwitch
                      checked={lf.enabled}
                      onChange={() =>
                        s.updateConfig((prev) => ({
                          ...prev,
                          leadsCrm: {
                            ...prev.leadsCrm,
                            leadFields: prev.leadsCrm.leadFields.map((item) =>
                              item.id === lf.id ? { ...item, enabled: !item.enabled } : item,
                            ),
                          },
                        }))
                      }
                      label={`Toggle ${lf.label}`}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)]">
              <span className="block text-[10.5px] font-bold uppercase text-[var(--text-tertiary)]">
                CRM Field Mappings ({config.leadsCrm.crmProvider})
              </span>
              <div className="space-y-1.5">
                {config.leadsCrm.mappings.map((mRow) => (
                  <div
                    key={mRow.id}
                    className="p-2 rounded-[4px] bg-white dark:bg-white/[0.04] border border-[var(--border-subtle)] grid grid-cols-12 gap-2 items-center text-[12px]"
                  >
                    <span className="col-span-4 font-bold text-[var(--text-primary)] truncate px-1.5">
                      {mRow.sourceField}
                    </span>
                    <Icon
                      name="arrow"
                      size={13}
                      className="col-span-1 text-[var(--text-tertiary)] justify-self-center"
                    />
                    <input
                      value={mRow.crmField}
                      onChange={(e) =>
                        s.updateConfig((prev) => ({
                          ...prev,
                          leadsCrm: {
                            ...prev.leadsCrm,
                            mappings: prev.leadsCrm.mappings.map((row) =>
                              row.id === mRow.id ? { ...row, crmField: e.target.value } : row,
                            ),
                          },
                        }))
                      }
                      className="col-span-5 h-7 px-2 rounded-[4px] bg-[#f8fafc] dark:bg-[#151824] border border-[var(--border-subtle)] font-medium text-[var(--text-primary)]"
                    />
                    <div className="col-span-2 flex justify-end">
                      <ToggleSwitch
                        checked={mRow.enabled}
                        onChange={() =>
                          s.updateConfig((prev) => ({
                            ...prev,
                            leadsCrm: {
                              ...prev.leadsCrm,
                              mappings: prev.leadsCrm.mappings.map((row) =>
                                row.id === mRow.id ? { ...row, enabled: !row.enabled } : row,
                              ),
                            },
                          }))
                        }
                        label={`Toggle mapping ${mRow.sourceField}`}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <input
                  value={s.newMapSource}
                  onChange={(e) => s.setNewMapSource(e.target.value)}
                  placeholder="Source field key"
                  className="flex-1 min-w-[140px] h-8 px-2.5 rounded-[4px] bg-white dark:bg-[#151824] border border-[var(--border-strong)] text-[12px] text-[var(--text-primary)]"
                />
                <input
                  value={s.newMapTarget}
                  onChange={(e) => s.setNewMapTarget(e.target.value)}
                  placeholder="CRM target key"
                  className="flex-1 min-w-[140px] h-8 px-2.5 rounded-[4px] bg-white dark:bg-[#151824] border border-[var(--border-strong)] text-[12px] text-[var(--text-primary)]"
                />
                <button
                  type="button"
                  onClick={s.addCrmMapping}
                  className="h-8 px-3 rounded-[4px] bg-[#c81e32] text-white text-[11.5px] font-bold cursor-pointer"
                >
                  + Map Field
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
