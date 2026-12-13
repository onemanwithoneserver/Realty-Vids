import { useMemo, useState } from "react";
import { REAL_ESTATE_PROJECTS, type RealEstateProject } from "../../lib/project-catalog";
import {
  isFieldVisibleFor,
  setSelectedProjectId,
  useProjectConfig,
} from "../../lib/project-config-store";
import type { SelectedVideo } from "../../lib/types";

export const page = { path: "/primary-results", label: "Real Estate Projects" } as const;

export interface PrimaryResultsProps {
  saved: Set<string>;
  toggle: (id: string) => void;
  onBack: () => void;
  onProject: () => void;
  onVideo: (selected?: SelectedVideo) => void;
  onFilters: () => void;
  onEnquire?: () => void;
  onConfigure?: () => void;
}

export function useProjectListingState() {
  const { config, updateConfig } = useProjectConfig();
  const [selectedType, setSelectedType] = useState<string>("all");
  const [selectedCity, setSelectedCity] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [playingId, setPlayingId] = useState<string | null>(null);

  const enabledTypes = useMemo(
    () => config.propertyTypes.filter((t) => t.enabled),
    [config.propertyTypes],
  );

  const cities = useMemo(() => {
    const unique = new Set(REAL_ESTATE_PROJECTS.map((p) => p.city));
    return ["All", ...Array.from(unique)];
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return REAL_ESTATE_PROJECTS.filter((project) => {
      if (selectedType !== "all" && project.propertyType !== selectedType) return false;
      if (selectedCity !== "All" && project.city !== selectedCity) return false;
      if (
        q &&
        !project.title.toLowerCase().includes(q) &&
        !project.location.toLowerCase().includes(q) &&
        !project.builderName.toLowerCase().includes(q) &&
        !project.propertyTypeLabel.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [searchQuery, selectedCity, selectedType]);

  const openProjectDetail = (project: RealEstateProject, onProject: () => void) => {
    setSelectedProjectId(project.id);
    onProject();
  };

  const getSummaryCustomFields = (project: RealEstateProject) =>
    config.customFields
      .filter(
        (field) =>
          field.showInSummary &&
          isFieldVisibleFor(field, project.propertyType, config.detailDisplay.activePreviewRole),
      )
      .sort((a, b) => a.order - b.order);

  return {
    config,
    updateConfig,
    enabledTypes,
    cities,
    selectedType,
    setSelectedType,
    selectedCity,
    setSelectedCity,
    searchQuery,
    setSearchQuery,
    playingId,
    setPlayingId,
    filteredProjects,
    openProjectDetail,
    getSummaryCustomFields,
  };
}
