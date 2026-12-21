import { useEffect, useState } from "react";
import { AVATARS, IMAGES } from "../../lib/assets";
import type { FeedbackOptions } from "../../lib/viewport";

export const page = { path: "/third-party-profile", label: "3rd Party Profile" } as const;

export type ThirdPartyTabId = "reels" | "long" | "about";

export const THIRD_PARTY_TABS = [
  { id: "reels", label: "Short Reels", icon: "shortVideo" },
  { id: "long", label: "Video Tours", icon: "longVideo" },
  { id: "about", label: "About", icon: "user" },
] as const;

export const THIRD_PARTY_REELS = [
  {
    id: "tp-r1",
    title: "The Reserve courtyard pool",
    image: IMAGES.pool,
    duration: "0:54",
  },
  {
    id: "tp-r2",
    title: "Worli sea-face sky deck",
    image: IMAGES.tower,
    duration: "0:46",
  },
  {
    id: "tp-r3",
    title: "Assagao villa material tour",
    image: IMAGES.discover05,
    duration: "0:50",
  },
  {
    id: "tp-r4",
    title: "Pali Hill terrace duplex",
    image: IMAGES.lounge,
    duration: "0:41",
  },
] as const;

export const THIRD_PARTY_LONG_VIDEOS = [
  {
    id: "tp-l1",
    title: "Q4 Worli Registered Comps vs Launch Ask",
    image: IMAGES.skyline,
    duration: "08:24",
  },
  {
    id: "tp-l2",
    title: "Audit Carpet vs Loading Ratios Before Visiting",
    image: IMAGES.discover02,
    duration: "05:42",
  },
  {
    id: "tp-l3",
    title: "South Mumbai Luxury Supply & RERA Study",
    image: IMAGES.interior,
    duration: "12:10",
  },
] as const;

export const THIRD_PARTY_EXPERTISE = [
  {
    title: "Lead Property Economist · Residential & Coastal",
    organization: "Realty Vids Advisory Desk · Mumbai",
    period: "2020 – Present · 6 yrs",
    summary:
      "Authored 86+ verified video briefings benchmarking sub-registrar sale deeds against developer launch prices across Worli, South Mumbai, and Alibaug.",
  },
  {
    title: "Senior Real Estate Research Analyst",
    organization: "Knight & Partners India · BKC",
    period: "2014 – 2020 · 6 yrs",
    summary:
      "Led quarterly residential absorption, RERA escrow compliance, and coastal zoning research for institutional family offices.",
  },
] as const;

export const THIRD_PARTY_EDUCATION = [
  {
    degree: "M.Sc. Urban & Real Estate Economics",
    institution: "University of Cambridge",
    period: "2012 – 2013",
    detail: "Research on emerging-market residential price cycles and transit corridors.",
  },
  {
    degree: "B.A. (Hons) Economics",
    institution: "St. Xavier's College, Mumbai",
    period: "2009 – 2012",
    detail: "Econometrics, urban infrastructure finance & quantitative asset pricing.",
  },
] as const;

export const THIRD_PARTY_CERTIFICATIONS = [
  {
    title: "MahaRERA Registered Advisory Specialist",
    issuer: "Maharashtra RERA Authority",
    issued: "Issued Feb 2023 · Active",
    credentialId: "MRERA-ADV-11402",
    detail: "Certified for registered project audits, OC/CC verification & deed comps.",
  },
  {
    title: "Chartered Valuation Surveyor (MRICS)",
    issuer: "Royal Institution of Chartered Surveyors",
    issued: "Issued Nov 2019 · Active",
    credentialId: "MRICS-6628410",
    detail: "International Red Book valuation standards for residential & coastal assets.",
  },
  {
    title: "CFA Charterholder",
    issuer: "CFA Institute",
    issued: "Issued Sep 2017 · Active",
    credentialId: "CFA-391044",
    detail: "Capital allocation, IRR underwriting & real-asset risk management.",
  },
] as const;

export interface ThirdPartyAuthorRef {
  name: string;
  role?: string;
  avatar?: string;
}

export interface ThirdPartyMemberProfile {
  name: string;
  initials: string;
  avatarImage: string;
  handle: string;
  badge: string;
  headline: string;
  location: string;
  specialty: string;
  experience: string;
  coverage: string;
  aboutDetail: string;
}

export const THIRD_PARTY_MEMBER: ThirdPartyMemberProfile = {
  name: "Rhea Mehta",
  initials: "RM",
  avatarImage: AVATARS.rheaMehta,
  handle: "@rheamehta.econ",
  badge: "Verified Advisor",
  headline: "Lead Property Economist · Registered comps, RERA audits & coastal villa advisory.",
  location: "Worli, Mumbai · India",
  specialty: "₹4 Cr – ₹25 Cr · Primary & Coastal",
  experience: "12+ Years Advisory · 86 Briefings",
  coverage: "Worli · South Mumbai · Alibaug · North Goa",
  aboutDetail:
    "Translates sub-registrar transaction deeds, MahaRERA quarterly filings, and infrastructure timelines into clear, evidence-backed guidance for end-use families and long-horizon investors.",
};

const ADVISOR_DIRECTORY: readonly ThirdPartyMemberProfile[] = [
  THIRD_PARTY_MEMBER,
  {
    name: "Mira Shah",
    initials: "MS",
    avatarImage: AVATARS.miraShah,
    handle: "@mirashah.macro",
    badge: "Verified Economist",
    headline: "Senior Real Estate Economist · Housing credit cycles, RERA supply & yield underwriting.",
    location: "BKC, Mumbai · India",
    specialty: "Institutional Research & Market Cycles",
    experience: "11+ Years Research · 64 Briefings",
    coverage: "Mumbai MMR · Bengaluru · Hyderabad · Pune",
    aboutDetail:
      "Tracks quarterly housing absorption, institutional office-led residential spillover, and capital gains taxation across India's top eight property markets.",
  },
  {
    name: "Vikram Sethi",
    initials: "VS",
    avatarImage: AVATARS.vikramSethi,
    handle: "@vikramsethi.arch",
    badge: "Verified Architect",
    headline: "Principal Architect & Design Critic · Structural audits, Mivan formwork & sustainable housing.",
    location: "Indiranagar, Bengaluru · India",
    specialty: "Structural Quality · Transit & TOD Planning",
    experience: "14+ Years Practice · 52 Briefings",
    coverage: "Bengaluru · Pune · NCR · Coastal Corridors",
    aboutDetail:
      "Inspects high-rise structural execution, IGBC green-building performance, carpet-efficiency floor plates, and pedestrian TOD masterplans across Indian metros.",
  },
  {
    name: "Arjun Kapoor",
    initials: "AK",
    avatarImage: AVATARS.arjunKapoor,
    handle: "@arjunkapoor.realty",
    badge: "Verified Editorial Lead",
    headline: "Editorial Lead · Buyer checklists, RERA compliance & technical walkthroughs.",
    location: "Worli, Mumbai · India",
    specialty: "Legal Due Diligence & RERA Audits",
    experience: "9+ Years Advisory · 48 Briefings",
    coverage: "Mumbai · Thane · Navi Mumbai · Alibaug",
    aboutDetail:
      "Produces step-by-step legal checklists, carpet area audits, and developer agreement explainers for first-time and upgrade homebuyers.",
  },
];

export function resolveThirdPartyMember(author?: ThirdPartyAuthorRef | null): ThirdPartyMemberProfile {
  if (!author?.name) return THIRD_PARTY_MEMBER;
  const normalized = author.name.trim().toLowerCase();
  const matched = ADVISOR_DIRECTORY.find((item) => item.name.toLowerCase() === normalized);
  if (matched) {
    return {
      ...matched,
      avatarImage: author.avatar || matched.avatarImage,
      headline: author.role ? `${author.role} · ${matched.coverage}` : matched.headline,
    };
  }
  const parts = author.name.trim().split(/\s+/);
  const initials = parts
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
  const slug = author.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "");
  return {
    ...THIRD_PARTY_MEMBER,
    name: author.name.trim(),
    initials: initials || "RV",
    avatarImage: author.avatar || AVATARS.rheaMehta,
    handle: `@${slug || "advisor"}.realty`,
    headline: author.role || THIRD_PARTY_MEMBER.headline,
  };
}

export interface ThirdPartyProfileProps {
  onBack: () => void;
  onPlayVideo: () => void;
  onEnquire: () => void;
  author?: ThirdPartyAuthorRef | null;
}

export type ConnectionStatus = "none" | "requested" | "connected";

export function useThirdPartyProfile(
  onFeedback: (msg: string, options?: FeedbackOptions) => void,
  member: ThirdPartyMemberProfile = THIRD_PARTY_MEMBER,
) {
  const [activeTab, setActiveTab] = useState<ThirdPartyTabId>("reels");
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>("none");
  const [showConnectedBadge, setShowConnectedBadge] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  useEffect(() => {
    setActiveTab("reels");
    setConnectionStatus("none");
    setShowConnectedBadge(false);
    setBlocked(false);
    setMoreOpen(false);
  }, [member.name]);

  useEffect(() => {
    if (connectionStatus !== "requested" || blocked) return;
    const timer = window.setTimeout(() => {
      setConnectionStatus("connected");
      setShowConnectedBadge(true);
      onFeedback(`${member.name} accepted your connection request`, {
        durationMs: 5000,
      });
    }, 2200);
    return () => window.clearTimeout(timer);
  }, [blocked, connectionStatus, member.name, onFeedback]);

  useEffect(() => {
    if (!showConnectedBadge) return;
    const timer = window.setTimeout(() => {
      setShowConnectedBadge(false);
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [showConnectedBadge]);

  const handleConnectAction = () => {
    if (blocked) return;
    if (connectionStatus === "none") {
      setConnectionStatus("requested");
      onFeedback(`Connection request sent to ${member.name}`);
      return;
    }
    if (connectionStatus === "requested") {
      setConnectionStatus("none");
      onFeedback("Connection request withdrawn");
    }
  };

  const disconnect = () => {
    setConnectionStatus("none");
    setShowConnectedBadge(false);
    setMoreOpen(false);
    onFeedback(`Removed connection with ${member.name}`);
  };

  const toggleBlock = () => {
    setBlocked((prev) => {
      const next = !prev;
      if (next) {
        setConnectionStatus("none");
        setShowConnectedBadge(false);
      }
      setMoreOpen(false);
      onFeedback(
        next ? `Blocked ${member.name}` : `Unblocked ${member.name}`,
      );
      return next;
    });
  };

  return {
    activeTab,
    setActiveTab,
    connectionStatus,
    showConnectedBadge,
    blocked,
    moreOpen,
    setMoreOpen,
    handleConnectAction,
    disconnect,
    toggleBlock,
  };
}
