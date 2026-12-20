import { m } from "framer-motion";
import { RV_EASE, RV_SPRING } from "../../../components/common";
import {
  ENQUIRY_ACCESS_OPTIONS,
  useSettingsMessagesEnquiriesState,
  type SettingsMessagesEnquiriesProps,
} from "./data";

export function DesktopSettingsMessagesEnquiries({ onFeedback }: SettingsMessagesEnquiriesProps) {
  const state = useSettingsMessagesEnquiriesState(onFeedback);

  const interactionToggles = [
    {
      label: "Allow comments on uploaded walkthroughs",
      detail: "Let buyers ask questions on carpet area, pricing, and possession timelines.",
      value: state.allowComments,
      onToggle: () => {
        state.setAllowComments((v) => {
          onFeedback(!v ? "Walkthrough comments enabled" : "Walkthrough comments disabled");
          return !v;
        });
      },
    },
    {
      label: "Allow sharing property films",
      detail: "Let connections share your public reels via link or direct message.",
      value: state.allowSharing,
      onToggle: () => {
        state.setAllowSharing((v) => {
          onFeedback(!v ? "Film sharing enabled" : "Film sharing disabled");
          return !v;
        });
      },
    },
    {
      label: "Direct site visit scheduling",
      detail: "Receive calendar requests for weekend or private property tours.",
      value: state.siteVisitSlots,
      onToggle: () => {
        state.setSiteVisitSlots((v) => {
          onFeedback(!v ? "Site visit requests enabled" : "Site visit requests paused");
          return !v;
        });
      },
    },
  ];

  return (
    <m.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: RV_EASE }}
      className="max-w-[600px] space-y-6"
    >
      <h2 className="text-[20px] font-bold text-[var(--text-primary)]">
        Messages &amp; Enquiries
      </h2>

      <div className="space-y-2.5">
        <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
          Who can message or send property enquiries
        </span>
        <div className="space-y-2">
          {ENQUIRY_ACCESS_OPTIONS.map((opt) => {
            const active = state.enquiryAccess === opt.id;
            return (
              <m.button
                key={opt.id}
                type="button"
                whileTap={{ scale: 0.99 }}
                onClick={() => state.selectAccess(opt.id, opt.label)}
                className={`w-full p-3.5 rounded-[8px] border backdrop-blur-md flex items-center justify-between gap-3 text-left cursor-pointer transition ${
                  active
                    ? "bg-[#fff1f2] dark:bg-[var(--accent-soft)] border-[#c81e32]/35 dark:border-[var(--accent-border)]"
                    : "bg-white/85 dark:bg-white/[0.03] border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                }`}
              >
                <div className="min-w-0">
                  <strong className="block text-[13px] font-bold text-[var(--text-primary)]">
                    {opt.label}
                  </strong>
                  <span className="block text-[11.5px] text-[var(--text-secondary)] mt-0.5">
                    {opt.detail}
                  </span>
                </div>
                <span
                  className={`w-5 h-5 rounded-full border-2 grid place-items-center shrink-0 transition-colors ${
                    active ? "border-[#c81e32]" : "border-[var(--border-strong)]"
                  }`}
                >
                  {active && (
                    <m.span
                      layoutId="desktop-enquiry-radio"
                      transition={RV_SPRING}
                      className="w-2.5 h-2.5 rounded-full bg-[#c81e32]"
                    />
                  )}
                </span>
              </m.button>
            );
          })}
        </div>
      </div>

      <div className="divide-y divide-[var(--border-subtle)] rounded-[8px] border border-[var(--border-subtle)] bg-white/85 dark:bg-white/[0.03] backdrop-blur-md overflow-hidden">
        {interactionToggles.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={item.onToggle}
            className="w-full p-4 flex items-center justify-between gap-4 text-left hover:bg-[#f8fafc] dark:hover:bg-white/[0.04] cursor-pointer transition"
          >
            <div className="min-w-0">
              <strong className="block text-[13.5px] font-bold text-[var(--text-primary)]">
                {item.label}
              </strong>
              <span className="block text-[12px] text-[var(--text-secondary)] mt-0.5">
                {item.detail}
              </span>
            </div>
            <span
              className={`w-11 h-6 rounded-full p-0.5 transition-colors duration-200 shrink-0 flex items-center ${
                item.value
                  ? "bg-[#c81e32] justify-end"
                  : "bg-[#cbd5e1] dark:bg-white/20 justify-start"
              }`}
            >
              <m.span layout transition={RV_SPRING} className="w-5 h-5 rounded-full bg-white shadow-xs" />
            </span>
          </button>
        ))}
      </div>
    </m.div>
  );
}
