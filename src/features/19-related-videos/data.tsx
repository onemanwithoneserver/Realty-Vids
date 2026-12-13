import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  getProjectById,
  REAL_ESTATE_PROJECTS,
  type ProjectWalkthroughVideo,
  type RealEstateProject,
} from "../../lib/project-catalog";
import { useProjectConfig, useSelectedProjectId } from "../../lib/project-config-store";
import type { SelectedVideo } from "../../lib/types";

export const page = { path: "/related-videos", label: "Related Videos" } as const;

export interface RelatedVideosPageProps {
  saved: Set<string>;
  toggle: (id: string) => void;
  onBack: () => void;
  onVideo: (selected?: SelectedVideo) => void;
}

export interface RelatedVideoEntry {
  uniqueId: string;
  vid: ProjectWalkthroughVideo;
  project: RealEstateProject;
}

export function useRelatedVideosController() {
  const navigate = useNavigate();
  const { pathname, state } = useLocation();
  const { config } = useProjectConfig();
  const [selectedProjectId, setSelectedProjectId] = useSelectedProjectId();

  const routeStateProjectId = (state as { projectId?: string } | null)?.projectId;
  const sourceProject = useMemo(
    () => getProjectById(routeStateProjectId || selectedProjectId),
    [routeStateProjectId, selectedProjectId],
  );

  const allVideos = useMemo<RelatedVideoEntry[]>(() => {
    const otherProjects = REAL_ESTATE_PROJECTS.filter((p) => p.id !== sourceProject.id);
    return otherProjects.flatMap((proj) =>
      proj.videos.map((vid) => ({
        uniqueId: `${proj.id}-${vid.id}`,
        vid,
        project: proj,
      })),
    );
  }, [sourceProject.id]);

  const filterTypes = useMemo(() => {
    const labels = Array.from(new Set(allVideos.map((entry) => entry.project.propertyTypeLabel)));
    return ["All", ...labels];
  }, [allVideos]);

  const [selectedType, setSelectedType] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  const filteredVideos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allVideos.filter((entry) => {
      if (selectedType !== "All" && entry.project.propertyTypeLabel !== selectedType) {
        return false;
      }
      if (!q) return true;
      return (
        entry.vid.title.toLowerCase().includes(q) ||
        entry.vid.summary.toLowerCase().includes(q) ||
        entry.project.title.toLowerCase().includes(q) ||
        entry.project.location.toLowerCase().includes(q) ||
        entry.project.city.toLowerCase().includes(q) ||
        entry.project.propertyTypeLabel.toLowerCase().includes(q)
      );
    });
  }, [allVideos, searchQuery, selectedType]);

  const openProject = (projectId: string) => {
    const target = getProjectById(projectId);
    setSelectedProjectId(target.id);
    const [, theme = "light", viewMode = "desktop"] = pathname.split("/");
    const basePrefix = `/${theme === "dark" ? "dark" : "light"}/${
      viewMode === "mobile" ? "mobile" : "desktop"
    }`;
    navigate(`${basePrefix}/project/${target.propertyType}`, { state });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return {
    sourceProject,
    config,
    allVideos,
    filteredVideos,
    filterTypes,
    selectedType,
    setSelectedType,
    searchQuery,
    setSearchQuery,
    activeVideoId,
    setActiveVideoId,
    openProject,
  };
}
