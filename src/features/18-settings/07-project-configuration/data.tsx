import { useState } from "react";
import {
  DEFAULT_SECTION_TABS_BY_PROPERTY_TYPE,
  getDefaultTabsForPropertyType,
  getSectionTabForPropertyType,
  getTabsForPropertyType,
  reorderOrderedItems,
  useProjectConfig,
  type CustomFieldType,
  type PropertyTemplateConfig,
  type PropertyTypeConfig,
  type SectionLayoutMode,
  type ViewerRole,
} from "../../../lib/project-config-store";

export type ConfigStudioTabId =
  | "sections"
  | "fields"
  | "templates"
  | "display"
  | "agent-media"
  | "seo-crm";

export const CONFIG_STUDIO_TABS: readonly { id: ConfigStudioTabId; label: string }[] = [
  { id: "sections", label: "Sections & Order" },
  { id: "fields", label: "Custom Fields" },
  { id: "templates", label: "Templates & Types" },
  { id: "display", label: "Cards & Tabs" },
  { id: "agent-media", label: "Agent & Media" },
  { id: "seo-crm", label: "SEO, Leads & CRM" },
];

export const SECTION_LAYOUT_OPTIONS: readonly { id: SectionLayoutMode; label: string }[] = [
  { id: "split", label: "Split" },
  { id: "grid", label: "Grid" },
  { id: "cards", label: "Cards" },
  { id: "table", label: "Table" },
  { id: "compact", label: "Compact" },
];

export const CUSTOM_FIELD_TYPES: readonly { id: CustomFieldType; label: string }[] = [
  { id: "text", label: "Text" },
  { id: "number", label: "Number" },
  { id: "currency", label: "Currency" },
  { id: "badge", label: "Badge" },
  { id: "select", label: "Select" },
  { id: "boolean", label: "Yes / No" },
  { id: "date", label: "Date" },
  { id: "url", label: "URL" },
];

export interface SettingsProjectConfigurationProps {
  onFeedback: (msg: string) => void;
  onPreviewListing?: () => void;
  onPreviewProject?: () => void;
}

export function useProjectConfigurationStudio(onFeedback: (msg: string) => void) {
  const { config, updateConfig, reset } = useProjectConfig();
  const [activeTab, setActiveTab] = useState<ConfigStudioTabId>("sections");
  const [dragSectionIndex, setDragSectionIndex] = useState<number | null>(null);
  const [dragFieldIndex, setDragFieldIndex] = useState<number | null>(null);
  const [dragTabIndex, setDragTabIndex] = useState<number | null>(null);
  const [expandedSectionId, setExpandedSectionId] = useState<string | null>(null);
  const [selectedTabPropertyType, setSelectedTabPropertyType] = useState<string>("flats");
  const [newCustomTabLabel, setNewCustomTabLabel] = useState("");
  const [newCustomTabSectionId, setNewCustomTabSectionId] = useState("");

  const [newSectionLabel, setNewSectionLabel] = useState("");
  const [newSectionSubtitle, setNewSectionSubtitle] = useState("");
  const [newSectionTab, setNewSectionTab] = useState("overview");
  const [newSectionLayout, setNewSectionLayout] = useState<SectionLayoutMode>("cards");

  const [newFieldLabel, setNewFieldLabel] = useState("");
  const [newFieldType, setNewFieldType] = useState<CustomFieldType>("text");
  const [newFieldSection, setNewFieldSection] = useState("overview");
  const [newFieldDefault, setNewFieldDefault] = useState("");
  const [newFieldInSummary, setNewFieldInSummary] = useState(false);

  const [newTypeName, setNewTypeName] = useState("");
  const [newTypeCategory, setNewTypeCategory] =
    useState<PropertyTypeConfig["category"]>("Custom");

  const [newTemplateName, setNewTemplateName] = useState("");
  const [newTemplateType, setNewTemplateType] = useState("flats");

  const [newMapSource, setNewMapSource] = useState("");
  const [newMapTarget, setNewMapTarget] = useState("");

  const orderedSections = [...config.sections].sort((a, b) => a.order - b.order);
  const orderedFields = [...config.customFields].sort((a, b) => a.order - b.order);
  const orderedTabs = [...config.tabs].sort((a, b) => a.order - b.order);
  const selectedTypeTabs = getTabsForPropertyType(config, selectedTabPropertyType);

  const isSectionEnabledForType = (sectionId: string, typeId: string) => {
    const sec = config.sections.find((item) => item.id === sectionId);
    if (!sec || !sec.visible) return false;
    return (
      sec.propertyTypes.length === 0 ||
      sec.propertyTypes.includes("all") ||
      sec.propertyTypes.includes(typeId)
    );
  };

  const getTabIdForSectionInType = (sectionId: string, typeId: string) => {
    const sec = config.sections.find((item) => item.id === sectionId);
    if (!sec) return "overview";
    return getSectionTabForPropertyType(config, sec, typeId);
  };

  const movePropertyTypeTab = (typeId: string, fromIndex: number, toIndex: number) => {
    const current = getTabsForPropertyType(config, typeId);
    if (toIndex < 0 || toIndex >= current.length) return;
    const reordered = reorderOrderedItems(current, fromIndex, toIndex);
    updateConfig((prev) => ({
      ...prev,
      tabsByPropertyType: {
        ...prev.tabsByPropertyType,
        [typeId]: reordered,
      },
    }));
  };

  const renamePropertyTypeTab = (typeId: string, tabId: string, label: string) => {
    const current = getTabsForPropertyType(config, typeId);
    updateConfig((prev) => ({
      ...prev,
      tabsByPropertyType: {
        ...prev.tabsByPropertyType,
        [typeId]: current.map((t) => (t.id === tabId ? { ...t, label } : t)),
      },
    }));
  };

  const togglePropertyTypeTab = (typeId: string, tabId: string) => {
    const current = getTabsForPropertyType(config, typeId);
    updateConfig((prev) => ({
      ...prev,
      tabsByPropertyType: {
        ...prev.tabsByPropertyType,
        [typeId]: current.map((t) => (t.id === tabId ? { ...t, visible: !t.visible } : t)),
      },
    }));
  };

  const assignSectionToTabForType = (typeId: string, sectionId: string, tabId: string) => {
    const typeTabs = getTabsForPropertyType(config, typeId);
    updateConfig((prev) => ({
      ...prev,
      tabsByPropertyType: {
        ...prev.tabsByPropertyType,
        [typeId]: typeTabs.map((t) => (t.id === tabId ? { ...t, visible: true } : t)),
      },
      sectionTabsByPropertyType: {
        ...prev.sectionTabsByPropertyType,
        [typeId]: {
          ...(prev.sectionTabsByPropertyType?.[typeId] ?? {}),
          [sectionId]: tabId,
        },
      },
      sections: prev.sections.map((s) => {
        if (s.id !== sectionId) return s;
        if (s.propertyTypes.includes("all") || s.propertyTypes.includes(typeId)) {
          return { ...s, visible: true };
        }
        return { ...s, visible: true, propertyTypes: [...s.propertyTypes, typeId] };
      }),
    }));
  };

  const toggleSectionForType = (typeId: string, sectionId: string) => {
    const allTypeIds = config.propertyTypes.map((pt) => pt.id);
    const targetTabId = getTabIdForSectionInType(sectionId, typeId);
    const currentTabs = getTabsForPropertyType(config, typeId);
    updateConfig((prev) => {
      const nextSections = prev.sections.map((s) => {
        if (s.id !== sectionId) return s;
        const baseTypes = s.propertyTypes.includes("all")
          ? [...allTypeIds]
          : [...s.propertyTypes];
        const exists = baseTypes.includes(typeId);
        const nextTypes = exists
          ? baseTypes.filter((id) => id !== typeId)
          : [...baseTypes, typeId];
        return {
          ...s,
          visible: nextTypes.length > 0 ? true : s.visible,
          propertyTypes: nextTypes,
        };
      });
      const willEnable = !isSectionEnabledForType(sectionId, typeId);
      return {
        ...prev,
        sections: nextSections,
        tabsByPropertyType: willEnable
          ? {
              ...prev.tabsByPropertyType,
              [typeId]: currentTabs.map((t) =>
                t.id === targetTabId ? { ...t, visible: true } : t,
              ),
            }
          : prev.tabsByPropertyType,
      };
    });
  };

  const addCustomPropertyTypeTab = (typeId: string) => {
    const label = newCustomTabLabel.trim();
    if (!label) return;
    const slug = label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    const id = `tab-${slug || "custom"}-${Date.now().toString(36)}`;
    const current = getTabsForPropertyType(config, typeId);
    const nextTabs = [
      ...current,
      { id, label, visible: true, order: current.length, isCustom: true },
    ];
    updateConfig((prev) => ({
      ...prev,
      tabsByPropertyType: {
        ...prev.tabsByPropertyType,
        [typeId]: nextTabs,
      },
      sectionTabsByPropertyType: newCustomTabSectionId
        ? {
            ...prev.sectionTabsByPropertyType,
            [typeId]: {
              ...(prev.sectionTabsByPropertyType?.[typeId] ?? {}),
              [newCustomTabSectionId]: id,
            },
          }
        : prev.sectionTabsByPropertyType,
      sections: newCustomTabSectionId
        ? prev.sections.map((s) => {
            if (s.id !== newCustomTabSectionId) return s;
            if (s.propertyTypes.includes("all") || s.propertyTypes.includes(typeId)) {
              return { ...s, visible: true };
            }
            return { ...s, visible: true, propertyTypes: [...s.propertyTypes, typeId] };
          })
        : prev.sections,
    }));
    setNewCustomTabLabel("");
    setNewCustomTabSectionId("");
    const typeLabel = config.propertyTypes.find((pt) => pt.id === typeId)?.pluralLabel ?? typeId;
    onFeedback(`Added custom tab "${label}" for ${typeLabel}`);
  };

  const deleteCustomPropertyTypeTab = (typeId: string, tabId: string) => {
    const current = getTabsForPropertyType(config, typeId);
    const nextTabs = current
      .filter((t) => t.id !== tabId)
      .map((t, idx) => ({ ...t, order: idx }));
    updateConfig((prev) => {
      const prevMap = { ...(prev.sectionTabsByPropertyType?.[typeId] ?? {}) };
      Object.keys(prevMap).forEach((secId) => {
        if (prevMap[secId] === tabId) delete prevMap[secId];
      });
      return {
        ...prev,
        tabsByPropertyType: {
          ...prev.tabsByPropertyType,
          [typeId]: nextTabs,
        },
        sectionTabsByPropertyType: {
          ...prev.sectionTabsByPropertyType,
          [typeId]: prevMap,
        },
      };
    });
    onFeedback("Removed custom tab");
  };

  const resetTabsForPropertyType = (typeId: string) => {
    const defaults = getDefaultTabsForPropertyType(typeId);
    const defaultSectionMap = DEFAULT_SECTION_TABS_BY_PROPERTY_TYPE[typeId];
    updateConfig((prev) => {
      const nextOverrides = { ...(prev.sectionTabsByPropertyType ?? {}) };
      if (defaultSectionMap) {
        nextOverrides[typeId] = { ...defaultSectionMap };
      } else {
        delete nextOverrides[typeId];
      }
      return {
        ...prev,
        tabsByPropertyType: {
          ...prev.tabsByPropertyType,
          [typeId]: defaults,
        },
        sectionTabsByPropertyType: nextOverrides,
      };
    });
    const typeLabel = config.propertyTypes.find((pt) => pt.id === typeId)?.pluralLabel ?? typeId;
    onFeedback(`Reset tab controls & order for ${typeLabel}`);
  };

  const moveSection = (fromIndex: number, toIndex: number) => {
    if (toIndex < 0 || toIndex >= orderedSections.length) return;
    updateConfig((prev) => ({
      ...prev,
      sections: reorderOrderedItems(prev.sections, fromIndex, toIndex),
    }));
  };

  const moveField = (fromIndex: number, toIndex: number) => {
    if (toIndex < 0 || toIndex >= orderedFields.length) return;
    updateConfig((prev) => ({
      ...prev,
      customFields: reorderOrderedItems(prev.customFields, fromIndex, toIndex),
    }));
  };

  const moveTab = (fromIndex: number, toIndex: number) => {
    if (toIndex < 0 || toIndex >= orderedTabs.length) return;
    updateConfig((prev) => ({
      ...prev,
      tabs: reorderOrderedItems(prev.tabs, fromIndex, toIndex),
    }));
  };

  const toggleSectionVisibility = (id: string) => {
    updateConfig((prev) => ({
      ...prev,
      sections: prev.sections.map((s) => (s.id === id ? { ...s, visible: !s.visible } : s)),
    }));
  };

  const updateSectionLabel = (id: string, label: string) => {
    updateConfig((prev) => ({
      ...prev,
      sections: prev.sections.map((s) => (s.id === id ? { ...s, label } : s)),
    }));
  };

  const updateSectionLayout = (id: string, layout: SectionLayoutMode) => {
    updateConfig((prev) => ({
      ...prev,
      sections: prev.sections.map((s) => (s.id === id ? { ...s, layout } : s)),
    }));
  };

  const updateSectionTab = (id: string, tabId: string) => {
    updateConfig((prev) => ({
      ...prev,
      sections: prev.sections.map((s) => (s.id === id ? { ...s, tabId } : s)),
    }));
  };

  const toggleSectionPropertyType = (sectionId: string, typeId: string) => {
    updateConfig((prev) => ({
      ...prev,
      sections: prev.sections.map((s) => {
        if (s.id !== sectionId) return s;
        if (typeId === "all") return { ...s, propertyTypes: ["all"] };
        const base = s.propertyTypes.includes("all") ? [] : [...s.propertyTypes];
        const exists = base.includes(typeId);
        const next = exists ? base.filter((t) => t !== typeId) : [...base, typeId];
        return { ...s, propertyTypes: next.length === 0 ? ["all"] : next };
      }),
    }));
  };

  const toggleSectionRole = (sectionId: string, role: ViewerRole) => {
    updateConfig((prev) => ({
      ...prev,
      sections: prev.sections.map((s) => {
        if (s.id !== sectionId) return s;
        const exists = s.roles.includes(role);
        const next = exists ? s.roles.filter((r) => r !== role) : [...s.roles, role];
        return { ...s, roles: next.length > 0 ? next : [role] };
      }),
    }));
  };

  const addCustomSection = () => {
    const label = newSectionLabel.trim();
    if (!label) return;
    const slug = label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    const id = `custom-${slug || "section"}-${Date.now().toString(36)}`;
    updateConfig((prev) => ({
      ...prev,
      sections: [
        ...prev.sections,
        {
          id,
          label,
          subtitle: newSectionSubtitle.trim() || "Custom configurable metadata section",
          tabId: newSectionTab,
          visible: true,
          order: prev.sections.length,
          layout: newSectionLayout,
          propertyTypes: ["all"],
          roles: ["buyer", "investor", "agent", "admin"],
          isCustom: true,
        },
      ],
    }));
    setNewSectionLabel("");
    setNewSectionSubtitle("");
    onFeedback(`Created custom section "${label}"`);
  };

  const deleteCustomSection = (id: string) => {
    updateConfig((prev) => ({
      ...prev,
      sections: prev.sections
        .filter((s) => s.id !== id)
        .map((s, idx) => ({ ...s, order: idx })),
    }));
    onFeedback("Removed custom section");
  };

  const addCustomField = () => {
    const label = newFieldLabel.trim();
    if (!label) return;
    const key = label
      .replace(/[^a-zA-Z0-9 ]/g, "")
      .split(/\s+/)
      .map((w, idx) => (idx === 0 ? w.toLowerCase() : w[0].toUpperCase() + w.slice(1).toLowerCase()))
      .join("");
    const id = `cf-${Date.now().toString(36)}`;
    updateConfig((prev) => ({
      ...prev,
      customFields: [
        ...prev.customFields,
        {
          id,
          key: key || id,
          label,
          type: newFieldType,
          sectionId: newFieldSection,
          visible: true,
          showInSummary: newFieldInSummary,
          required: false,
          order: prev.customFields.length,
          propertyTypes: ["all"],
          roles: ["buyer", "investor", "agent", "admin"],
          defaultValue: newFieldDefault.trim() || "Configured Value",
        },
      ],
    }));
    setNewFieldLabel("");
    setNewFieldDefault("");
    setNewFieldInSummary(false);
    onFeedback(`Added custom field "${label}"`);
  };

  const deleteCustomField = (id: string) => {
    updateConfig((prev) => ({
      ...prev,
      customFields: prev.customFields
        .filter((f) => f.id !== id)
        .map((f, idx) => ({ ...f, order: idx })),
    }));
    onFeedback("Removed custom field");
  };

  const addPropertyType = () => {
    const label = newTypeName.trim();
    if (!label) return;
    const id = label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    if (config.propertyTypes.some((t) => t.id === id)) {
      onFeedback(`Property type "${label}" already exists`);
      return;
    }
    updateConfig((prev) => ({
      ...prev,
      propertyTypes: [
        ...prev.propertyTypes,
        {
          id,
          label,
          pluralLabel: label.endsWith("s") ? label : `${label}s`,
          category: newTypeCategory,
          enabled: true,
          accent: "#c81e32",
          isCustom: true,
        },
      ],
    }));
    setNewTypeName("");
    onFeedback(`Registered property type "${label}"`);
  };

  const applyTemplate = (template: PropertyTemplateConfig) => {
    updateConfig((prev) => ({
      ...prev,
      listingCard: {
        ...prev.listingCard,
        layout: template.cardLayout,
      },
      detailDisplay: {
        ...prev.detailDisplay,
        heroLayout: template.heroLayout,
        summaryFields: template.summaryMetrics,
      },
      sections: prev.sections.map((s) => ({
        ...s,
        visible: template.enabledSections.includes(s.id) || Boolean(s.isCustom),
      })),
    }));
    onFeedback(`Applied template "${template.name}" across listing and project detail`);
  };

  const createCustomTemplate = () => {
    const name = newTemplateName.trim();
    if (!name) return;
    const enabledSections = config.sections.filter((s) => s.visible).map((s) => s.id);
    updateConfig((prev) => ({
      ...prev,
      templates: [
        ...prev.templates,
        {
          id: `tpl-${Date.now().toString(36)}`,
          name,
          description: `Custom snapshot (${enabledSections.length} sections · ${prev.detailDisplay.heroLayout} hero)`,
          propertyTypeId: newTemplateType,
          heroLayout: prev.detailDisplay.heroLayout,
          cardLayout: prev.listingCard.layout,
          enabledSections,
          summaryMetrics: prev.detailDisplay.summaryFields,
          isCustom: true,
        },
      ],
    }));
    setNewTemplateName("");
    onFeedback(`Saved template "${name}"`);
  };

  const addCrmMapping = () => {
    const sourceField = newMapSource.trim();
    const crmField = newMapTarget.trim();
    if (!sourceField || !crmField) return;
    updateConfig((prev) => ({
      ...prev,
      leadsCrm: {
        ...prev.leadsCrm,
        mappings: [
          ...prev.leadsCrm.mappings,
          { id: `map-${Date.now().toString(36)}`, sourceField, crmField, enabled: true },
        ],
      },
    }));
    setNewMapSource("");
    setNewMapTarget("");
    onFeedback(`Mapped "${sourceField}" → "${crmField}"`);
  };

  const exportConfigJson = () => {
    try {
      const json = JSON.stringify(config, null, 2);
      navigator.clipboard?.writeText(json).catch(() => {});
      onFeedback("Copied metadata JSON configuration to clipboard");
    } catch {
      onFeedback("Metadata configuration ready");
    }
  };

  const handleReset = () => {
    reset();
    onFeedback("Restored default Project Configuration");
  };

  return {
    config,
    updateConfig,
    activeTab,
    setActiveTab,
    orderedSections,
    orderedFields,
    orderedTabs,
    selectedTabPropertyType,
    setSelectedTabPropertyType,
    selectedTypeTabs,
    newCustomTabLabel,
    setNewCustomTabLabel,
    newCustomTabSectionId,
    setNewCustomTabSectionId,
    isSectionEnabledForType,
    getTabIdForSectionInType,
    movePropertyTypeTab,
    renamePropertyTypeTab,
    togglePropertyTypeTab,
    assignSectionToTabForType,
    toggleSectionForType,
    addCustomPropertyTypeTab,
    deleteCustomPropertyTypeTab,
    resetTabsForPropertyType,
    dragSectionIndex,
    setDragSectionIndex,
    dragFieldIndex,
    setDragFieldIndex,
    dragTabIndex,
    setDragTabIndex,
    expandedSectionId,
    setExpandedSectionId,
    newSectionLabel,
    setNewSectionLabel,
    newSectionSubtitle,
    setNewSectionSubtitle,
    newSectionTab,
    setNewSectionTab,
    newSectionLayout,
    setNewSectionLayout,
    newFieldLabel,
    setNewFieldLabel,
    newFieldType,
    setNewFieldType,
    newFieldSection,
    setNewFieldSection,
    newFieldDefault,
    setNewFieldDefault,
    newFieldInSummary,
    setNewFieldInSummary,
    newTypeName,
    setNewTypeName,
    newTypeCategory,
    setNewTypeCategory,
    newTemplateName,
    setNewTemplateName,
    newTemplateType,
    setNewTemplateType,
    newMapSource,
    setNewMapSource,
    newMapTarget,
    setNewMapTarget,
    moveSection,
    moveField,
    moveTab,
    toggleSectionVisibility,
    updateSectionLabel,
    updateSectionLayout,
    updateSectionTab,
    toggleSectionPropertyType,
    toggleSectionRole,
    addCustomSection,
    deleteCustomSection,
    addCustomField,
    deleteCustomField,
    addPropertyType,
    applyTemplate,
    createCustomTemplate,
    addCrmMapping,
    exportConfigJson,
    handleReset,
  };
}
