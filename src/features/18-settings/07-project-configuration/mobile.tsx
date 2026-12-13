import { ALL_VIEWER_ROLES } from "../../../lib/project-config-store";
import {
  CONFIG_STUDIO_TABS,
  CUSTOM_FIELD_TYPES,
  useProjectConfigurationStudio,
  type SettingsProjectConfigurationProps,
} from "./data";

function MobileSwitch({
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
      className={`w-10 h-5.5 rounded-full p-0.5 transition shrink-0 ${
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

export function MobileSettingsProjectConfiguration({
  onFeedback,
  onPreviewListing,
  onPreviewProject,
}: SettingsProjectConfigurationProps) {
  const s = useProjectConfigurationStudio(onFeedback);
  const { config } = s;

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent)]">
          METADATA ENGINE
        </span>
        <h2 className="text-[18px] font-bold text-[var(--text-primary)]">Project Configuration</h2>
        <p className="text-[12px] text-[var(--text-secondary)]">
          Configure sections, fields, templates, cards, agent rules, SEO &amp; CRM live.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {onPreviewListing && (
          <button
            type="button"
            onClick={onPreviewListing}
            className="h-8 px-3 rounded-full border border-[var(--border-strong)] text-[11.5px] font-bold text-[var(--text-primary)]"
          >
            Preview Listing
          </button>
        )}
        {onPreviewProject && (
          <button
            type="button"
            onClick={onPreviewProject}
            className="h-8 px-3 rounded-full bg-[#c81e32] text-white text-[11.5px] font-bold"
          >
            Preview Project
          </button>
        )}
        <button
          type="button"
          onClick={s.handleReset}
          className="h-8 px-3 rounded-full border border-[var(--border-subtle)] text-[11.5px] font-bold text-[var(--text-secondary)]"
        >
          Reset
        </button>
      </div>

      <div className="-mx-4 px-4 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        {CONFIG_STUDIO_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => s.setActiveTab(tab.id)}
            className={`h-8 px-3 rounded-[4px] text-[11.5px] font-bold shrink-0 ${
              s.activeTab === tab.id
                ? "bg-[#c81e32] text-white"
                : "bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[var(--text-secondary)]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {s.activeTab === "sections" && (
        <div className="space-y-3">
          <div className="p-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] space-y-2">
            <input
              value={s.newSectionLabel}
              onChange={(e) => s.setNewSectionLabel(e.target.value)}
              placeholder="New custom section label..."
              className="w-full h-9 px-3 rounded-[4px] bg-white dark:bg-[#151824] border border-[var(--border-strong)] text-[12.5px] text-[var(--text-primary)]"
            />
            <button
              type="button"
              onClick={s.addCustomSection}
              className="w-full h-9 rounded-[4px] bg-[#c81e32] text-white text-[12px] font-bold"
            >
              + Add Custom Section
            </button>
          </div>

          <div className="space-y-2">
            {s.orderedSections.map((sec, idx) => (
              <div
                key={sec.id}
                className="p-3 rounded-[4px] bg-white dark:bg-white/[0.03] border border-[var(--border-subtle)] space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={() => s.moveSection(idx, idx - 1)}
                      disabled={idx === 0}
                      className="text-[11px] text-[var(--text-tertiary)] disabled:opacity-30 px-1"
                    >
                      ▲
                    </button>
                    <button
                      type="button"
                      onClick={() => s.moveSection(idx, idx + 1)}
                      disabled={idx === s.orderedSections.length - 1}
                      className="text-[11px] text-[var(--text-tertiary)] disabled:opacity-30 px-1"
                    >
                      ▼
                    </button>
                    <strong className="text-[12.5px] font-bold text-[var(--text-primary)] truncate">
                      {sec.label}
                    </strong>
                  </div>
                  <MobileSwitch
                    checked={sec.visible}
                    onChange={() => s.toggleSectionVisibility(sec.id)}
                    label={sec.label}
                  />
                </div>
                <div className="flex flex-wrap gap-1">
                  {ALL_VIEWER_ROLES.map((r) => {
                    const active = sec.roles.includes(r.id);
                    return (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => s.toggleSectionRole(sec.id, r.id)}
                        className={`h-6 px-2 rounded-full text-[10px] font-bold ${
                          active
                            ? "bg-[#0d7a3e] text-white"
                            : "bg-[#f8fafc] dark:bg-white/[0.06] text-[var(--text-tertiary)]"
                        }`}
                      >
                        {r.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {s.activeTab === "fields" && (
        <div className="space-y-3">
          <div className="p-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] space-y-2">
            <input
              value={s.newFieldLabel}
              onChange={(e) => s.setNewFieldLabel(e.target.value)}
              placeholder="Custom field label..."
              className="w-full h-9 px-3 rounded-[4px] bg-white dark:bg-[#151824] border border-[var(--border-strong)] text-[12.5px] text-[var(--text-primary)]"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={s.newFieldType}
                onChange={(e) => s.setNewFieldType(e.target.value as typeof s.newFieldType)}
                className="h-9 px-2 rounded-[4px] bg-white dark:bg-[#151824] border border-[var(--border-strong)] text-[12px] font-bold text-[var(--text-primary)]"
              >
                {CUSTOM_FIELD_TYPES.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
              </select>
              <input
                value={s.newFieldDefault}
                onChange={(e) => s.setNewFieldDefault(e.target.value)}
                placeholder="Default value"
                className="h-9 px-2.5 rounded-[4px] bg-white dark:bg-[#151824] border border-[var(--border-strong)] text-[12px] text-[var(--text-primary)]"
              />
            </div>
            <button
              type="button"
              onClick={s.addCustomField}
              className="w-full h-9 rounded-[4px] bg-[#c81e32] text-white text-[12px] font-bold"
            >
              + Add Custom Field
            </button>
          </div>

          {s.orderedFields.map((field) => (
            <div
              key={field.id}
              className="p-3 rounded-[4px] bg-white dark:bg-white/[0.03] border border-[var(--border-subtle)] flex items-center justify-between gap-2"
            >
              <div className="min-w-0">
                <strong className="block text-[12.5px] font-bold text-[var(--text-primary)] truncate">
                  {field.label}
                </strong>
                <span className="text-[11px] text-[var(--text-tertiary)]">
                  {field.type} · {field.defaultValue}
                </span>
              </div>
              <MobileSwitch
                checked={field.visible}
                onChange={() =>
                  s.updateConfig((prev) => ({
                    ...prev,
                    customFields: prev.customFields.map((f) =>
                      f.id === field.id ? { ...f, visible: !f.visible } : f,
                    ),
                  }))
                }
                label={field.label}
              />
            </div>
          ))}
        </div>
      )}

      {s.activeTab === "templates" && (
        <div className="space-y-3">
          <div className="p-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] flex gap-2">
            <input
              value={s.newTypeName}
              onChange={(e) => s.setNewTypeName(e.target.value)}
              placeholder="Add property type..."
              className="flex-1 h-9 px-3 rounded-[4px] bg-white dark:bg-[#151824] border border-[var(--border-strong)] text-[12.5px] text-[var(--text-primary)]"
            />
            <button
              type="button"
              onClick={s.addPropertyType}
              className="h-9 px-3 rounded-[4px] bg-[#c81e32] text-white text-[12px] font-bold"
            >
              + Add
            </button>
          </div>
          {config.templates.map((tpl) => (
            <div
              key={tpl.id}
              className="p-3.5 rounded-[4px] bg-white dark:bg-white/[0.03] border border-[var(--border-subtle)] space-y-2"
            >
              <strong className="block text-[13.5px] font-bold text-[var(--text-primary)]">
                {tpl.name}
              </strong>
              <p className="text-[11.5px] text-[var(--text-secondary)]">{tpl.description}</p>
              <button
                type="button"
                onClick={() => s.applyTemplate(tpl)}
                className="h-8 px-3.5 rounded-full bg-[#c81e32] text-white text-[11.5px] font-bold"
              >
                Apply Template
              </button>
            </div>
          ))}
        </div>
      )}

      {s.activeTab === "display" && (
        <div className="space-y-3">
          {(
            [
              ["showVideoPreview", "Show Card Video Preview"],
              ["showHighlights", "Show Key Highlights"],
              ["showAgentDetails", "Show Agent Strip"],
              ["showEnquireButton", "Show Enquire CTA"],
            ] as const
          ).map(([key, label]) => (
            <div
              key={key}
              className="p-3 rounded-[4px] bg-white dark:bg-white/[0.03] border border-[var(--border-subtle)] flex items-center justify-between text-[12.5px]"
            >
              <span className="font-bold text-[var(--text-primary)]">{label}</span>
              <MobileSwitch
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

          <div className="p-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] space-y-3">
            <div className="flex items-center justify-between gap-2">
              <strong className="text-[13px] font-bold text-[var(--text-primary)]">
                Custom Tabs by Type
              </strong>
              <button
                type="button"
                onClick={() => s.resetTabsForPropertyType(s.selectedTabPropertyType)}
                className="h-7 px-2.5 rounded-[4px] bg-white dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[10.5px] font-bold text-[var(--text-secondary)]"
              >
                Reset
              </button>
            </div>

            <div className="-mx-1 px-1 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {config.propertyTypes.map((pt) => {
                const active = s.selectedTabPropertyType === pt.id;
                return (
                  <button
                    key={pt.id}
                    type="button"
                    onClick={() => s.setSelectedTabPropertyType(pt.id)}
                    className={`h-7 px-2.5 rounded-full text-[11px] font-bold shrink-0 ${
                      active
                        ? "bg-[#c81e32] text-white"
                        : "bg-white dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[var(--text-secondary)]"
                    }`}
                  >
                    {pt.pluralLabel}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-1">
              {s.orderedSections.map((sec) => {
                const enabled = s.isSectionEnabledForType(sec.id, s.selectedTabPropertyType);
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => s.toggleSectionForType(s.selectedTabPropertyType, sec.id)}
                    className={`h-6 px-2 rounded-full text-[10px] font-bold border ${
                      enabled
                        ? "bg-[#11131a] dark:bg-white border-transparent text-white dark:text-[#11131a]"
                        : "bg-white dark:bg-white/[0.04] border-[var(--border-subtle)] text-[var(--text-tertiary)]"
                    }`}
                  >
                    {enabled ? "✓ " : "+ "}
                    {sec.label}
                  </button>
                );
              })}
            </div>

            <div className="flex gap-1.5">
              <input
                value={s.newCustomTabLabel}
                onChange={(e) => s.setNewCustomTabLabel(e.target.value)}
                placeholder="New custom tab..."
                className="flex-1 h-8 px-2.5 rounded-[4px] bg-white dark:bg-[#151824] border border-[var(--border-strong)] text-[12px] text-[var(--text-primary)]"
              />
              <button
                type="button"
                onClick={() => s.addCustomPropertyTypeTab(s.selectedTabPropertyType)}
                className="h-8 px-3 rounded-[4px] bg-[#c81e32] text-white text-[11.5px] font-bold shrink-0"
              >
                + Tab
              </button>
            </div>

            <div className="space-y-1.5">
              {s.selectedTypeTabs.map((tab, idx) => (
                <div
                  key={tab.id}
                  className="p-2.5 rounded-[4px] bg-white dark:bg-white/[0.03] border border-[var(--border-subtle)] flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-1 min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={() =>
                        s.movePropertyTypeTab(s.selectedTabPropertyType, idx, idx - 1)
                      }
                      disabled={idx === 0}
                      className="text-[11px] text-[var(--text-tertiary)] disabled:opacity-30 px-1"
                    >
                      ▲
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        s.movePropertyTypeTab(s.selectedTabPropertyType, idx, idx + 1)
                      }
                      disabled={idx === s.selectedTypeTabs.length - 1}
                      className="text-[11px] text-[var(--text-tertiary)] disabled:opacity-30 px-1"
                    >
                      ▼
                    </button>
                    <input
                      value={tab.label}
                      onChange={(e) =>
                        s.renamePropertyTypeTab(
                          s.selectedTabPropertyType,
                          tab.id,
                          e.target.value,
                        )
                      }
                      className="flex-1 min-w-0 h-7 px-1.5 rounded-[4px] bg-transparent text-[12px] font-bold text-[var(--text-primary)] focus:outline-none"
                    />
                  </div>
                  {tab.isCustom && (
                    <button
                      type="button"
                      onClick={() =>
                        s.deleteCustomPropertyTypeTab(s.selectedTabPropertyType, tab.id)
                      }
                      className="text-[10.5px] font-bold text-[#c81e32] px-1.5"
                    >
                      Del
                    </button>
                  )}
                  <MobileSwitch
                    checked={tab.visible}
                    onChange={() =>
                      s.togglePropertyTypeTab(s.selectedTabPropertyType, tab.id)
                    }
                    label={tab.label}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {s.activeTab === "agent-media" && (
        <div className="space-y-3">
          {(
            [
              ["showAvatar", "Show Advisor Photo"],
              ["showReraId", "Show Agent RERA ID"],
              ["showDirectCall", "Direct Call CTA"],
              ["showSiteVisitSlot", "Site Visit Slots"],
            ] as const
          ).map(([key, label]) => (
            <div
              key={key}
              className="p-3 rounded-[4px] bg-white dark:bg-white/[0.03] border border-[var(--border-subtle)] flex items-center justify-between text-[12.5px]"
            >
              <span className="font-bold text-[var(--text-primary)]">{label}</span>
              <MobileSwitch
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
        </div>
      )}

      {s.activeTab === "seo-crm" && (
        <div className="space-y-3">
          <div className="p-3 rounded-[4px] bg-white dark:bg-white/[0.03] border border-[var(--border-subtle)] space-y-2">
            <span className="block text-[10.5px] font-bold uppercase text-[var(--text-tertiary)]">
              CRM Provider
            </span>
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
              className="w-full h-9 px-3 rounded-[4px] bg-[#f8fafc] dark:bg-[#151824] border border-[var(--border-strong)] text-[12.5px] font-bold text-[var(--text-primary)]"
            >
              {["LeadSquared", "Salesforce", "HubSpot", "Zoho CRM", "Webhook API"].map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>
          {config.leadsCrm.mappings.map((row) => (
            <div
              key={row.id}
              className="p-2.5 rounded-[4px] bg-white dark:bg-white/[0.03] border border-[var(--border-subtle)] flex items-center justify-between text-[12px]"
            >
              <span className="font-bold text-[var(--text-primary)]">
                {row.sourceField} → {row.crmField}
              </span>
              <MobileSwitch
                checked={row.enabled}
                onChange={() =>
                  s.updateConfig((prev) => ({
                    ...prev,
                    leadsCrm: {
                      ...prev.leadsCrm,
                      mappings: prev.leadsCrm.mappings.map((m) =>
                        m.id === row.id ? { ...m, enabled: !m.enabled } : m,
                      ),
                    },
                  }))
                }
                label={row.sourceField}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
