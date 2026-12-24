import { page as feed } from "../features/01-feed/data";
import { page as acrossTheIndia } from "../features/02-across-the-india/data";
import { page as discover } from "../features/03-discover/data";
import { page as opportunities } from "../features/04-opportunities/data";
import { page as search } from "../features/05-search/data";
import { page as insights } from "../features/06-insights/data";
import { page as insightsRead } from "../features/06-insights/detail/data";
import { page as notifications } from "../features/07-notifications/data";
import { page as lists } from "../features/08-upload-video/data";
import { page as profile } from "../features/09-profile/data";
import { page as secondaryResults } from "../features/11-secondary-market/data";
import { page as project } from "../features/12-project-detail/data";
import { page as thirdPartyProfile } from "../features/16-third-party-profile/data";
import { page as connections } from "../features/17-connections/data";
import { page as settings } from "../features/18-settings/data";
import { page as relatedVideos } from "../features/19-related-videos/data";
import { page as login } from "../features/20-login/data";
import { page as createAccount } from "../features/21-create-account/data";
import { page as routes } from "../features/routes";
import type { Section, View } from "../lib/types";

export const pageRoutes = [
  login,
  createAccount,
  feed,
  acrossTheIndia,
  discover,
  opportunities,
  insights,
  insightsRead,
  search,
  notifications,
  lists,
  profile,
  secondaryResults,
  project,
  thirdPartyProfile,
  connections,
  settings,
  relatedVideos,
  routes,
] as const;

export const VIEW_PATHS: Record<Exclude<View, null>, string> = {
  notifications: "/notifications",
  lists: "/lists",
  profile: "/profile",
  "secondary-results": "/secondary-results",
  project: "/project",
  "third-party-profile": "/third-party-profile",
  connections: "/connections",
  settings: "/settings",
  "related-videos": "/related-videos",
  "insight-detail": "/insights/read",
  login: "/login",
  "create-account": "/create-account",
  routes: "/routes",
};

export const PATH_VIEWS: Record<string, Exclude<View, null>> = Object.fromEntries(
  Object.entries(VIEW_PATHS).map(([view, path]) => [path, view]),
) as Record<string, Exclude<View, null>>;

export const SECTIONS = [
  "feed",
  "across-the-india",
  "discover",
  "opportunities",
  "insights",
  "search",
] as const;

export function isSection(value: unknown): value is Section {
  return typeof value === "string" && SECTIONS.includes(value as Section);
}
