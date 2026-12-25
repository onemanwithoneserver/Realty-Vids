import { useSyncExternalStore } from "react";
import { IMAGES, VIDEOS } from "./assets";

export type ActivityMediaFormat = "portrait" | "landscape";
export type ActivityMediaSource = "Feed" | "Discover" | "Opportunities" | "Insights" | "Profile";
export type HistoryBucket = "Today" | "Earlier This Week";

export interface ActivityHistoryItem {
  id: string;
  targetId: string;
  title: string;
  creator: string;
  locationOrMeta: string;
  viewsCountLabel?: string;
  description?: string;
  poster: string;
  videoSrc: string;
  duration: string;
  format: ActivityMediaFormat;
  sourceSection: ActivityMediaSource;
  viewedAtLabel: string;
  bucket: HistoryBucket;
  viewedTimestamp: number;
  progressPct: number;
  insightSlug?: string;
}

export interface ActivityCommentRecord {
  id: string;
  targetId: string;
  targetTitle: string;
  targetCreator: string;
  targetPoster: string;
  targetDuration: string;
  targetFormat: ActivityMediaFormat;
  sourceSection: Exclude<ActivityMediaSource, "Profile">;
  text: string;
  audioUrl?: string;
  audioDurationSec?: number;
  transcript?: string;
  createdAt: string;
  likes: number;
  repliesCount: number;
  insightSlug?: string;
}

export interface ActivityPollOption {
  id: string;
  label: string;
  votes: number;
}

export interface ActivityPollRecord {
  id: string;
  targetId: string;
  targetTitle: string;
  targetCreator: string;
  targetSubtitle: string;
  targetPoster: string;
  targetDuration: string;
  targetFormat: ActivityMediaFormat;
  sourceSection: Exclude<ActivityMediaSource, "Profile">;
  question: string;
  options: ActivityPollOption[];
  votedOptionId: string | null;
  createdAt: string;
  status: "Live" | "Closed";
  insightSlug?: string;
}

export interface ActivityStoreState {
  history: ActivityHistoryItem[];
  comments: ActivityCommentRecord[];
  polls: ActivityPollRecord[];
}

const STORAGE_KEY = "realty-vids:activity-store:v4";

const INITIAL_HISTORY: ActivityHistoryItem[] = [
  {
    id: "hist-1",
    targetId: "disc-p1",
    title: "Aurelia Residences · Seafront Sky Decks",
    creator: "K Raheja Corp",
    locationOrMeta: "Worli Seaface · 3 & 4 BHK",
    viewsCountLabel: "24.8K views",
    description:
      "Full walkthrough of Worli's seafront sky decks, corner carpet efficiency ratios, and tower elevation milestones.",
    poster: IMAGES.tower,
    videoSrc: VIDEOS.discoverPrimary,
    duration: "06:24",
    format: "landscape",
    sourceSection: "Discover",
    viewedAtLabel: "1 hour ago",
    bucket: "Today",
    viewedTimestamp: 1798128000000,
    progressPct: 84,
  },
  {
    id: "hist-2",
    targetId: "ins-07",
    title: "Occupancy Certificate (OC) vs Completion Certificate (CC): Why Both Matter",
    creator: "Mira Shah",
    locationOrMeta: "Expert Advice · Legal Short",
    viewsCountLabel: "18.2K views",
    description:
      "Plain-English legal checklist on fire NOC, utility clearance, and fit-out possession risks before final OC.",
    poster: IMAGES.discover04,
    videoSrc: VIDEOS.discoverSecondary,
    duration: "0:48",
    format: "portrait",
    sourceSection: "Insights",
    viewedAtLabel: "3 hours ago",
    bucket: "Today",
    viewedTimestamp: 1798120800000,
    progressPct: 92,
    insightSlug: "occupancy-certificate-vs-completion-certificate-legal-guide",
  },
  {
    id: "hist-3",
    targetId: "deal-04",
    title: "Aurelia Sky Decks · Stamp Duty Waiver",
    creator: "South Mumbai Advisory",
    locationOrMeta: "Worli · 4 BHK Corner Sky Deck",
    viewsCountLabel: "14.5K views",
    description:
      "Limited-inventory ₹18L all-in savings brief with two tandem EV parking bays included in the allotment annexure.",
    poster: IMAGES.city,
    videoSrc: VIDEOS.feedBanner,
    duration: "0:42",
    format: "portrait",
    sourceSection: "Opportunities",
    viewedAtLabel: "5 hours ago",
    bucket: "Today",
    viewedTimestamp: 1798113600000,
    progressPct: 100,
  },
  {
    id: "hist-4",
    targetId: "disc-p2",
    title: "The Reserve · Coastal Courtyard Villas",
    creator: "Lodha Luxury",
    locationOrMeta: "Alibaug · Mandwa",
    viewsCountLabel: "31.4K views",
    description:
      "Low-density 4 BHK coastal courtyard residences 18 minutes from South Mumbai via Mandwa Ro-Ro jetty.",
    poster: IMAGES.pool,
    videoSrc: VIDEOS.feedBanner,
    duration: "07:12",
    format: "landscape",
    sourceSection: "Discover",
    viewedAtLabel: "Yesterday",
    bucket: "Earlier This Week",
    viewedTimestamp: 1798041600000,
    progressPct: 46,
  },
  {
    id: "hist-5",
    targetId: "deal-05",
    title: "Andheri East Media Workspace Floor",
    creator: "Suburban Commercial Desk",
    locationOrMeta: "Andheri East · 24M Assured Escrow",
    viewsCountLabel: "9.6K views",
    description:
      "Pre-leased commercial strata floor 300m from Aqua Line interchange with 24-month escrow-backed rental flow.",
    poster: IMAGES.skyline,
    videoSrc: VIDEOS.discoverSecondary,
    duration: "03:52",
    format: "landscape",
    sourceSection: "Opportunities",
    viewedAtLabel: "2 days ago",
    bucket: "Earlier This Week",
    viewedTimestamp: 1797955200000,
    progressPct: 72,
  },
  {
    id: "hist-6",
    targetId: "ins-06",
    title: "Expert Roundtable: Balancing Lifestyle End-Use With Long-Term Asset Liquidity",
    creator: "Vikram Sethi",
    locationOrMeta: "Expert Talks · Macro Research",
    viewsCountLabel: "21.9K views",
    description:
      "Three independent specialists compare residential livability premiums against Grade-A commercial yield benchmarks.",
    poster: IMAGES.lounge,
    videoSrc: VIDEOS.insightsBanner,
    duration: "11:20",
    format: "landscape",
    sourceSection: "Insights",
    viewedAtLabel: "4 days ago",
    bucket: "Earlier This Week",
    viewedTimestamp: 1797782400000,
    progressPct: 68,
    insightSlug: "expert-roundtable-balancing-lifestyle-end-use-with-long-term-asset-liquidity",
  },
  {
    id: "hist-7",
    targetId: "short-reel-01",
    title: "Why this room feels 30% larger",
    creator: "Studio Ardete",
    locationOrMeta: "Architecture Short · Discover",
    viewsCountLabel: "19.1K views",
    description:
      "How 11.6ft slab heights and recessed cove lighting open up corner living bays.",
    poster: IMAGES.interior,
    videoSrc: VIDEOS.feedBanner,
    duration: "0:48",
    format: "portrait",
    sourceSection: "Discover",
    viewedAtLabel: "3 days ago",
    bucket: "Earlier This Week",
    viewedTimestamp: 1797868800000,
    progressPct: 100,
  },
  {
    id: "hist-8",
    targetId: "short-reel-02",
    title: "Worli Seafront in 60 seconds",
    creator: "Rhea Mehta",
    locationOrMeta: "Education Short · Insights",
    viewsCountLabel: "24.1K views",
    poster: IMAGES.city,
    videoSrc: VIDEOS.insightsBanner,
    duration: "0:57",
    format: "portrait",
    sourceSection: "Insights",
    viewedAtLabel: "3 days ago",
    bucket: "Earlier This Week",
    viewedTimestamp: 1797865200000,
    progressPct: 100,
    insightSlug: "rera-carpet-area-audit-guide",
  },
  {
    id: "hist-9",
    targetId: "short-reel-03",
    title: "The quiet luxury material check",
    creator: "Mira Shah",
    locationOrMeta: "Coastal Villas Short · Discover",
    viewsCountLabel: "14.9K views",
    poster: IMAGES.pool,
    videoSrc: VIDEOS.discoverPrimary,
    duration: "0:42",
    format: "portrait",
    sourceSection: "Discover",
    viewedAtLabel: "4 days ago",
    bucket: "Earlier This Week",
    viewedTimestamp: 1797778800000,
    progressPct: 100,
  },
  {
    id: "hist-10",
    targetId: "short-reel-04",
    title: "1 rental yield trap to avoid",
    creator: "Vikram Sethi",
    locationOrMeta: "Yield Alert Short · Opportunities",
    viewsCountLabel: "21.3K views",
    poster: IMAGES.lounge,
    videoSrc: VIDEOS.opportunitiesBanner,
    duration: "0:51",
    format: "portrait",
    sourceSection: "Opportunities",
    viewedAtLabel: "5 days ago",
    bucket: "Earlier This Week",
    viewedTimestamp: 1797696000000,
    progressPct: 100,
  },
];

const INITIAL_COMMENTS: ActivityCommentRecord[] = [
  {
    id: "vid-cmt-1",
    targetId: "disc-p1",
    targetTitle: "Aurelia Residences · Seafront Sky Decks",
    targetCreator: "K Raheja Corp",
    targetPoster: IMAGES.tower,
    targetDuration: "06:24",
    targetFormat: "landscape",
    sourceSection: "Discover",
    text: "Clean sky-deck setback ratios. Does the 3 BHK corner stack include dual-aspect sea breeze ventilation toward the south wing?",
    createdAt: "2h ago",
    likes: 14,
    repliesCount: 2,
  },
  {
    id: "vid-cmt-2",
    targetId: "deal-04",
    targetTitle: "Aurelia Sky Decks · Stamp Duty Waiver",
    targetCreator: "South Mumbai Advisory",
    targetPoster: IMAGES.city,
    targetDuration: "0:42",
    targetFormat: "portrait",
    sourceSection: "Opportunities",
    text: "Helpful breakdown on the ₹18L all-in savings. Confirming if both EV tandem bays appear on the registered allotment annexure.",
    createdAt: "Yesterday",
    likes: 19,
    repliesCount: 3,
  },
  {
    id: "vid-cmt-3",
    targetId: "disc-p2",
    targetTitle: "The Reserve · Coastal Courtyard Villas",
    targetCreator: "Lodha Luxury",
    targetPoster: IMAGES.pool,
    targetDuration: "07:12",
    targetFormat: "landscape",
    sourceSection: "Discover",
    text: "Are monsoon saltwater finishes covered under the builder defect liability schedule for the plunge pool deck?",
    createdAt: "2 days ago",
    likes: 11,
    repliesCount: 1,
  },
  {
    id: "vid-cmt-4",
    targetId: "deal-05",
    targetTitle: "Andheri East Media Workspace Floor",
    targetCreator: "Suburban Commercial Desk",
    targetPoster: IMAGES.skyline,
    targetDuration: "03:52",
    targetFormat: "landscape",
    sourceSection: "Opportunities",
    text: "Factoring CAM charges and the 24-month assured escrow over the Aqua Line catchment gave a strong net yield baseline.",
    createdAt: "4 days ago",
    likes: 23,
    repliesCount: 4,
  },
];

const INITIAL_POLLS: ActivityPollRecord[] = [
  {
    id: "act-poll-opp-1",
    targetId: "deal-04",
    targetTitle: "Aurelia Sky Decks · Stamp Duty Waiver",
    targetCreator: "South Mumbai Advisory",
    targetSubtitle: "Worli · 4 BHK Corner Sky Deck",
    targetPoster: IMAGES.city,
    targetDuration: "0:42",
    targetFormat: "portrait",
    sourceSection: "Opportunities",
    question: "Which developer incentive matters most when closing this Aurelia deal?",
    options: [
      { id: "apo1-a", label: "Full Stamp Duty & Registration Waiver", votes: 64 },
      { id: "apo1-b", label: "Complimentary Tandem EV Parking Bays", votes: 38 },
      { id: "apo1-c", label: "25:75 Possession Payment Plan", votes: 51 },
    ],
    votedOptionId: "apo1-a",
    createdAt: "3h ago",
    status: "Live",
  },
  {
    id: "act-poll-opp-2",
    targetId: "deal-01",
    targetTitle: "Parkside Residences · 3 BHK Ready",
    targetCreator: "Lower Parel Real Estate Desk",
    targetSubtitle: "Lower Parel · 1,740 sq ft Carpet",
    targetPoster: IMAGES.interior,
    targetDuration: "04:36",
    targetFormat: "landscape",
    sourceSection: "Opportunities",
    question: "What makes this Lower Parel sub-comp deal stand out most for you?",
    options: [
      { id: "apo2-a", label: "₹80L Equity Cushion Below Comp Deeds", votes: 72 },
      { id: "apo2-b", label: "Ready OC & 0% GST Handover", votes: 59 },
      { id: "apo2-c", label: "14.2% Projected IRR Over 3 Years", votes: 33 },
    ],
    votedOptionId: "apo2-a",
    createdAt: "Yesterday",
    status: "Live",
  },
  {
    id: "act-poll-opp-3",
    targetId: "deal-02",
    targetTitle: "BKC Grade-A Executive Suite",
    targetCreator: "BKC Institutional Realty",
    targetSubtitle: "BKC Mumbai · 1,180 sq ft Carpet",
    targetPoster: IMAGES.lounge,
    targetDuration: "0:48",
    targetFormat: "portrait",
    sourceSection: "Opportunities",
    question: "Do you prefer locked 5-year corporate leases or higher short-term flex yields?",
    options: [
      { id: "apo3-a", label: "Locked 5-Yr Lease (5.8% Yield + 15% Esc.)", votes: 81 },
      { id: "apo3-b", label: "Short-Term Managed Co-Working Yield", votes: 29 },
      { id: "apo3-c", label: "Owner Self-Use Capital Appreciation", votes: 24 },
    ],
    votedOptionId: "apo3-a",
    createdAt: "2 days ago",
    status: "Live",
  },
  {
    id: "act-poll-opp-4",
    targetId: "deal-05",
    targetTitle: "Andheri East Media Workspace Floor",
    targetCreator: "Suburban Commercial Desk",
    targetSubtitle: "Andheri East · 2,400 sq ft",
    targetPoster: IMAGES.skyline,
    targetDuration: "03:52",
    targetFormat: "landscape",
    sourceSection: "Opportunities",
    question: "Would Aqua Line metro proximity make you allocate to suburban strata offices?",
    options: [
      { id: "apo4-a", label: "Yes — Transit + 24M Escrow Lowers Risk", votes: 66 },
      { id: "apo4-b", label: "Only If Ticket Size Stays Under ₹4 Cr", votes: 42 },
      { id: "apo4-c", label: "Prefer Residential Ready-OC Inventory", votes: 18 },
    ],
    votedOptionId: null,
    createdAt: "4 days ago",
    status: "Closed",
  },
];

const INITIAL_STATE: ActivityStoreState = {
  history: INITIAL_HISTORY,
  comments: INITIAL_COMMENTS,
  polls: INITIAL_POLLS,
};

function loadInitialActivity(): ActivityStoreState {
  if (typeof window === "undefined") return INITIAL_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw) as Partial<ActivityStoreState>;
    const cachedOppPolls = Array.isArray(parsed.polls)
      ? parsed.polls.filter((poll) => poll.sourceSection === "Opportunities")
      : [];
    return {
      history: Array.isArray(parsed.history) ? parsed.history : INITIAL_STATE.history,
      comments: Array.isArray(parsed.comments) ? parsed.comments : INITIAL_STATE.comments,
      polls: cachedOppPolls.length > 0 ? cachedOppPolls : INITIAL_STATE.polls,
    };
  } catch {
    return INITIAL_STATE;
  }
}

let snapshot: ActivityStoreState = loadInitialActivity();
const listeners = new Set<() => void>();

function commit(next: ActivityStoreState) {
  snapshot = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      return;
    }
  }
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useActivityStore(): ActivityStoreState {
  return useSyncExternalStore(subscribe, () => snapshot, () => snapshot);
}

export function recordWatchHistory(
  entry: Omit<ActivityHistoryItem, "id" | "viewedAtLabel" | "bucket" | "viewedTimestamp">,
) {
  const existing = snapshot.history.filter((item) => item.targetId !== entry.targetId);
  const nextItem: ActivityHistoryItem = {
    ...entry,
    id: `hist-${Date.now()}`,
    viewedAtLabel: "Just now",
    bucket: "Today",
    viewedTimestamp: Date.now(),
  };
  commit({
    ...snapshot,
    history: [nextItem, ...existing].slice(0, 24),
  });
}

export function removeHistoryEntry(id: string) {
  commit({
    ...snapshot,
    history: snapshot.history.filter((item) => item.id !== id),
  });
}

export function clearWatchHistory() {
  commit({
    ...snapshot,
    history: [],
  });
}

export function restoreWatchHistory(items: ActivityHistoryItem[]) {
  commit({
    ...snapshot,
    history: items,
  });
}

export function updateActivityComment(commentId: string, nextText: string) {
  const clean = nextText.trim();
  if (!clean) return;
  commit({
    ...snapshot,
    comments: snapshot.comments.map((cmt) =>
      cmt.id === commentId ? { ...cmt, text: clean } : cmt,
    ),
  });
}

export function deleteActivityComment(commentId: string) {
  commit({
    ...snapshot,
    comments: snapshot.comments.filter((cmt) => cmt.id !== commentId),
  });
}

export function voteActivityPoll(pollId: string, optionId: string) {
  commit({
    ...snapshot,
    polls: snapshot.polls.map((poll) => {
      if (poll.id !== pollId || poll.votedOptionId === optionId) return poll;
      return {
        ...poll,
        votedOptionId: optionId,
        options: poll.options.map((opt) => {
          if (opt.id === optionId) return { ...opt, votes: opt.votes + 1 };
          if (opt.id === poll.votedOptionId) {
            return { ...opt, votes: Math.max(0, opt.votes - 1) };
          }
          return opt;
        }),
      };
    }),
  });
}

export function deleteActivityPoll(pollId: string) {
  commit({
    ...snapshot,
    polls: snapshot.polls.filter((poll) => poll.id !== pollId),
  });
}
