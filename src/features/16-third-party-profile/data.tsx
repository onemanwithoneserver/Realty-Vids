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

export const THIRD_PARTY_MEMBER = {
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
} as const;

export interface ThirdPartyProfileProps {
  onBack: () => void;
  onPlayVideo: () => void;
  onEnquire: () => void;
}

export type ConnectionStatus = "none" | "requested" | "connected";

export function useThirdPartyProfile(
  onFeedback: (msg: string, options?: FeedbackOptions) => void,
) {
  const [activeTab, setActiveTab] = useState<ThirdPartyTabId>("reels");
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>("none");
  const [showConnectedBadge, setShowConnectedBadge] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  useEffect(() => {
    if (connectionStatus !== "requested" || blocked) return;
    const timer = window.setTimeout(() => {
      setConnectionStatus("connected");
      setShowConnectedBadge(true);
      onFeedback(`${THIRD_PARTY_MEMBER.name} accepted your connection request`, {
        durationMs: 5000,
      });
    }, 2200);
    return () => window.clearTimeout(timer);
  }, [blocked, connectionStatus, onFeedback]);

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
      onFeedback(`Connection request sent to ${THIRD_PARTY_MEMBER.name}`);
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
    onFeedback(`Removed connection with ${THIRD_PARTY_MEMBER.name}`);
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
        next ? `Blocked ${THIRD_PARTY_MEMBER.name}` : `Unblocked ${THIRD_PARTY_MEMBER.name}`,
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
