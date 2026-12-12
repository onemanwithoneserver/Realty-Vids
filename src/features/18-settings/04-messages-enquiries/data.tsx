import { useState } from "react";

export const ENQUIRY_ACCESS_OPTIONS = [
  {
    id: "verified",
    label: "Verified Advisors & Developers Only",
    detail: "Only RERA-verified professionals can send direct property proposals.",
  },
  {
    id: "connections",
    label: "Connections Only",
    detail: "Restrict direct enquiries to people already in your connected network.",
  },
  {
    id: "everyone",
    label: "Everyone on Realty Vids",
    detail: "Allow enquiries from all buyers, sellers, and property advisors.",
  },
] as const;

export interface SettingsMessagesEnquiriesProps {
  onFeedback: (msg: string) => void;
}

export function useSettingsMessagesEnquiriesState(onFeedback: (msg: string) => void) {
  const [enquiryAccess, setEnquiryAccess] = useState<string>("verified");
  const [allowComments, setAllowComments] = useState(true);
  const [allowSharing, setAllowSharing] = useState(true);
  const [siteVisitSlots, setSiteVisitSlots] = useState(true);

  const selectAccess = (id: string, label: string) => {
    setEnquiryAccess(id);
    onFeedback(`Enquiries set to ${label}`);
  };

  return {
    enquiryAccess,
    selectAccess,
    allowComments,
    setAllowComments,
    allowSharing,
    setAllowSharing,
    siteVisitSlots,
    setSiteVisitSlots,
  };
}
