import { page as feed } from "../features/01-feed/data";
import { page as acrossTheIndia } from "../features/02-across-the-india/data";
import { page as discover } from "../features/03-discover/data";
import { page as opportunities } from "../features/04-opportunities/data";
import { page as search } from "../features/05-search/data";
import { page as insights } from "../features/06-insights/data";
import { page as notifications } from "../features/07-notifications/data";
import { page as lists } from "../features/08-upload-video/data";
import { page as profile } from "../features/09-profile/data";
import { page as primaryResults } from "../features/10-primary-market/data";
import { page as secondaryResults } from "../features/11-secondary-market/data";
import { page as project } from "../features/12-project-detail/data";
import { page as property } from "../features/13-property-detail/data";
import { page as opportunity } from "../features/14-opportunity-detail/data";
import { page as expert } from "../features/15-expert-profile/data";
import { page as thirdPartyProfile } from "../features/16-third-party-profile/data";
import { page as connections } from "../features/17-connections/data";
import { page as settings } from "../features/18-settings/data";
import { page as routes } from "../features/routes";
import type { Section, View } from "../lib/types";

export const pageRoutes = [
  feed,
  acrossTheIndia,
  discover,
  opportunities,
  insights,
  search,
  notifications,
  lists,
  profile,
  primaryResults,
  secondaryResults,
  project,
  property,
  opportunity,
  expert,
  thirdPartyProfile,
  connections,
  settings,
  routes,
] as const;

export const VIEW_PATHS: Record<Exclude<View, null>, string> = {
  notifications: "/notifications",
  lists: "/lists",
  profile: "/profile",
  "primary-results": "/primary-results",
  "secondary-results": "/secondary-results",
  project: "/project",
  property: "/property",
  opportunity: "/opportunity",
  expert: "/expert",
  "third-party-profile": "/third-party-profile",
  connections: "/connections",
  settings: "/settings",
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
