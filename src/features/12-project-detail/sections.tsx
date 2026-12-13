import { useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m } from "framer-motion";
import { Icon, PlayButton, RV_EASE, RV_SPRING } from "../../components/common";
import {
  type ProjectWalkthroughVideo,
  type RealEstateProject,
} from "../../lib/project-catalog";
import {
  type ProjectCustomField,
  type ProjectModuleConfig,
  type ProjectSectionConfig,
} from "../../lib/project-config-store";
import type { SelectedVideo } from "../../lib/types";
import {
  renderSeoTemplate,
  type useProjectDetailController,
} from "./data";

type Controller = ReturnType<typeof useProjectDetailController>;

function SectionShell({
  section,
  compact,
  badge,
  action,
  children,
}: {
  section: ProjectSectionConfig;
  compact?: boolean;
  badge?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <m.section
      id={`project-sec-${section.id}`}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.34, ease: RV_EASE }}
      className={`bg-white dark:bg-[var(--bg-elevated)] rounded-[8px] shadow-[var(--shadow-sm)] ${
        compact ? "p-4 space-y-3.5" : "p-5 lg:p-6 space-y-4"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            aria-hidden="true"
            className="w-1 h-5 rounded-full bg-[#c81e32] shrink-0"
          />
          <h2
            className={`${
              compact ? "text-[16px]" : "text-[18px]"
            } font-bold tracking-[-0.015em] text-[var(--text-primary)] truncate`}
          >
            {section.label}
          </h2>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {badge && (
            <span className="px-2.5 py-1 rounded-full bg-[#f1f5f9] dark:bg-white/[0.07] text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-secondary)] shrink-0">
              {badge}
            </span>
          )}
          {action}
        </div>
      </div>
      {children}
    </m.section>
  );
}

function WalkthroughVideoCard({
  videoId,
  vid,
  builderName,
  metaLabel,
  ctrl,
  onVideo,
  relatedProject,
}: {
  videoId: string;
  vid: ProjectWalkthroughVideo;
  builderName: string;
  metaLabel: string;
  ctrl: Controller;
  onVideo: (selected?: SelectedVideo) => void;
  relatedProject?: RealEstateProject;
}) {
  const playing = ctrl.activeVideoId === videoId;
  return (
    <div className="rounded-[4px] overflow-hidden border border-[var(--border-subtle)] bg-[#f8fafc] dark:bg-white/[0.04]">
      <div className="relative aspect-[16/9] bg-black">
        {playing ? (
          <video
            src={vid.videoSrc}
            poster={vid.image}
            autoPlay
            controls
            playsInline
            className="w-full h-full object-cover"
          />
        ) : (
          <button
            type="button"
            onClick={() => ctrl.setActiveVideoId(videoId)}
            className="w-full h-full block p-0 border-0 cursor-pointer relative group"
          >
            <img
              src={vid.image}
              alt={vid.title}
              className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-500"
            />
            <div className="absolute inset-0 bg-black/35" />
            <span className="absolute inset-0 grid place-items-center">
              <PlayButton small />
            </span>
            {relatedProject && (
              <span className="absolute top-2 left-2 px-2 py-0.5 rounded-[4px] bg-[#11131a]/85 text-white text-[10px] font-bold">
                {relatedProject.propertyTypeLabel}
              </span>
            )}
            <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-[4px] bg-black/80 text-white text-[10.5px] font-bold tabular">
              {vid.duration}
            </span>
          </button>
        )}
      </div>
      <div className="p-3 space-y-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent)] truncate">
            {relatedProject ? `${relatedProject.title} · ${relatedProject.location}` : vid.category}
          </span>
          {relatedProject && (
            <button
              type="button"
              onClick={() => ctrl.selectProject(relatedProject.id)}
              className="text-[10.5px] font-bold text-[#c81e32] hover:underline bg-transparent border-0 p-0 cursor-pointer shrink-0"
            >
              View Project
            </button>
          )}
        </div>
        <strong className="block text-[13.5px] font-bold text-[var(--text-primary)]">
          {vid.title}
        </strong>
        <p className="text-[11.5px] text-[var(--text-secondary)] line-clamp-2">
          {vid.summary}
        </p>
      </div>
    </div>
  );
}

function CustomFieldsStrip({
  fields,
  project,
}: {
  fields: ProjectCustomField[];
  project: RealEstateProject;
}) {
  if (fields.length === 0) return null;
  return (
    <div className="pt-3 border-t border-[var(--border-subtle)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
      {fields.map((field) => {
        const value = project.customFieldValues[field.key] || field.defaultValue || "—";
        return (
          <div
            key={field.id}
            className="p-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)]"
          >
            <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
              {field.label}
            </span>
            <strong className="mt-1 block text-[13px] font-bold text-[var(--text-primary)]">
              {value}
            </strong>
          </div>
        );
      })}
    </div>
  );
}

function SpecKeyValueGrid({
  rows,
  emptyLabel,
}: {
  rows: readonly { label: string; value: string }[];
  emptyLabel: string;
}) {
  if (rows.length === 0) {
    return (
      <div className="p-4 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] text-[12.5px] text-[var(--text-secondary)]">
        {emptyLabel}
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {rows.map((row, idx) => (
        <m.div
          key={row.label}
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.25, delay: Math.min(idx * 0.04, 0.24), ease: RV_EASE }}
          whileHover={{ y: -2 }}
          className="p-3.5 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] hover:bg-[#f1f5f9] dark:hover:bg-white/[0.07] transition-colors flex items-start gap-2.5"
        >
          <span
            aria-hidden="true"
            className="w-1.5 h-1.5 rounded-full bg-[#c81e32] mt-1.5 shrink-0"
          />
          <div className="min-w-0">
            <span className="block text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
              {row.label}
            </span>
            <strong className="mt-0.5 block text-[13.5px] font-bold text-[var(--text-primary)] leading-snug">
              {row.value}
            </strong>
          </div>
        </m.div>
      ))}
    </div>
  );
}

export function AdminSeoPreviewBanner({
  config,
  project,
}: {
  config: ProjectModuleConfig;
  project: RealEstateProject;
}) {
  if (config.detailDisplay.activePreviewRole !== "admin") return null;
  const metaTitle = renderSeoTemplate(config.seo.titleTemplate, project);
  const metaDesc = renderSeoTemplate(config.seo.descriptionTemplate, project);
  const slug = renderSeoTemplate(config.seo.slugPattern, project);

  return (
    <div className="p-4 rounded-[4px] bg-[#11131a] text-white border border-white/10 space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#fda4af]">
          Admin Live SEO & Schema Preview
        </span>
        <div className="flex items-center gap-2 text-[10.5px] font-bold">
          <span className="px-2 py-0.5 rounded-[2px] bg-white/10">
            Schema: {config.seo.enableSchemaMarkup ? "RealEstateListing JSON-LD" : "Off"}
          </span>
          <span className="px-2 py-0.5 rounded-[2px] bg-white/10">
            Indexing: {config.seo.allowIndexing ? "index, follow" : "noindex"}
          </span>
        </div>
      </div>
      <div className="text-[12px] text-[#34d399] font-medium truncate">{slug}</div>
      <div className="text-[14px] font-bold text-white">{metaTitle}</div>
      <p className="text-[12px] text-white/75 leading-relaxed">{metaDesc}</p>
    </div>
  );
}

const AGENT_AVAILABILITY_DAYS = [
  {
    id: "today",
    label: "Today",
    dateTag: "Sun · Dec 13",
    slots: [
      { time: "3:30 PM", available: true },
      { time: "4:30 PM", available: true },
      { time: "5:30 PM", available: false },
      { time: "6:30 PM", available: true },
      { time: "7:30 PM", available: true },
    ],
  },
  {
    id: "tomorrow",
    label: "Tomorrow",
    dateTag: "Mon · Dec 14",
    slots: [
      { time: "10:30 AM", available: true },
      { time: "12:00 PM", available: false },
      { time: "2:00 PM", available: true },
      { time: "4:00 PM", available: true },
      { time: "6:00 PM", available: true },
    ],
  },
  {
    id: "tue",
    label: "Tue",
    dateTag: "Dec 15",
    slots: [
      { time: "11:00 AM", available: true },
      { time: "1:00 PM", available: true },
      { time: "3:00 PM", available: false },
      { time: "5:00 PM", available: true },
      { time: "7:00 PM", available: false },
    ],
  },
] as const;

export function AgentContactCard({
  project,
  config,
  onFeedback,
  compact,
}: {
  project: RealEstateProject;
  config: ProjectModuleConfig;
  onFeedback: (msg: string) => void;
  onEnquire?: () => void;
  compact?: boolean;
}) {
  const agentCfg = config.agent;
  const { agent } = project;
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [callMode, setCallMode] = useState<"Phone Call" | "Video Tour" | "Site Visit">("Phone Call");
  const [selectedDayId, setSelectedDayId] = useState<string>(AGENT_AVAILABILITY_DAYS[0].id);
  const activeDay =
    AGENT_AVAILABILITY_DAYS.find((d) => d.id === selectedDayId) ?? AGENT_AVAILABILITY_DAYS[0];
  const firstOpenSlot = activeDay.slots.find((s) => s.available)?.time ?? activeDay.slots[0].time;
  const [selectedSlot, setSelectedSlot] = useState<string>(firstOpenSlot);
  const [bookedSlot, setBookedSlot] = useState<string | null>(null);

  const handleSelectDay = (dayId: string) => {
    setSelectedDayId(dayId);
    const dayObj = AGENT_AVAILABILITY_DAYS.find((d) => d.id === dayId);
    const open = dayObj?.slots.find((s) => s.available)?.time ?? "";
    setSelectedSlot(open);
    setBookedSlot(null);
  };

  const handleConfirmBooking = () => {
    if (!selectedSlot) return;
    const summary = `${callMode} · ${activeDay.label} (${activeDay.dateTag}) at ${selectedSlot}`;
    setBookedSlot(summary);
    onFeedback(`Scheduled ${callMode} with ${agent.name} for ${activeDay.label} at ${selectedSlot}`);
  };

  return (
    <div className="space-y-3">
      <div
        className={`bg-white dark:bg-[var(--bg-elevated)] rounded-[8px] shadow-[var(--shadow-sm)] ${
          compact ? "p-4 space-y-3.5" : "p-5 space-y-4"
        }`}
      >
        <div className="flex items-start gap-3">
          {agentCfg.showAvatar && (
            <div className="relative shrink-0">
              <img
                src={agent.avatar}
                alt={agent.name}
                className="w-12 h-12 rounded-full object-cover object-top shrink-0"
              />
              <span
                title="Advisor Available Today"
                className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-[#10b981] ring-2 ring-white dark:ring-[var(--bg-elevated)]"
              />
            </div>
          )}
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <strong className="text-[14.5px] font-bold text-[var(--text-primary)] truncate">
                  {agent.name}
                </strong>
                {agent.verified && (
                  <Icon
                    name="verified"
                    size={14}
                    className="text-[#0d7a3e] dark:text-[#34d399] shrink-0"
                  />
                )}
              </div>
              <span className="px-2 py-0.5 rounded-full bg-[#ecfdf5] dark:bg-[#10b981]/15 text-[#0d7a3e] dark:text-[#34d399] text-[10px] font-bold shrink-0">
                Available
              </span>
            </div>
            <span className="block text-[12px] text-[var(--text-secondary)] truncate mt-0.5">
              {agent.role}
              {agentCfg.showAgency ? ` · ${agent.agency}` : ""}
            </span>
            <div className="flex flex-wrap items-center gap-2 mt-1 text-[11px] text-[var(--text-tertiary)]">
              {agentCfg.showRating && (
                <span className="font-bold text-[#b45309] dark:text-[#fbbf24]">
                  ★ {agent.rating} ({agent.dealsClosed})
                </span>
              )}
              {agentCfg.showResponseTime && <span>· {agent.responseTime}</span>}
            </div>
          </div>
        </div>

        {(agentCfg.showReraId || agentCfg.officeHours) && (
          <div className="px-3 py-2 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] flex flex-wrap items-center justify-between gap-2 text-[11px]">
            {agentCfg.showReraId ? (
              <span className="text-[var(--text-secondary)] font-medium">
                RERA <strong className="font-bold text-[var(--text-primary)] tabular">{agent.reraId}</strong>
              </span>
            ) : (
              <span />
            )}
            <span className="text-[var(--text-tertiary)]">{agentCfg.officeHours}</span>
          </div>
        )}

        <div className="flex items-center gap-2">
          <m.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            transition={RV_SPRING}
            onClick={() => setScheduleOpen((v) => !v)}
            aria-expanded={scheduleOpen}
            className={`flex-1 h-10 px-4 rounded-full text-[12px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition ${
              scheduleOpen
                ? "bg-[#fff1f2] dark:bg-[#c81e32]/18 border border-[#c81e32]/40 text-[#c81e32] dark:text-[#ff7a85]"
                : "bg-[#c81e32] hover:bg-[#ad1729] text-white shadow-[0_6px_18px_rgba(200,30,50,0.24)]"
            }`}
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="4" width="18" height="17" rx="2" />
              <path d="M16 2v4M8 2v4M3 10h18" />
            </svg>
            <span>{scheduleOpen ? "Scheduling Call" : "Schedule a Call"}</span>
            <Icon
              name="expand"
              size={14}
              className={`transition-transform duration-200 ${scheduleOpen ? "rotate-180" : ""}`}
            />
          </m.button>

          {agentCfg.showDirectCall && (
            <m.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              transition={RV_SPRING}
              onClick={() => onFeedback(`Dialing ${agent.name} (${agent.phone})`)}
              className="h-10 px-4 rounded-full bg-[#f1f5f9] dark:bg-white/[0.08] hover:bg-[#e2e8f0] dark:hover:bg-white/[0.14] text-[var(--text-primary)] text-[12px] font-bold cursor-pointer transition shrink-0"
            >
              Call Advisor
            </m.button>
          )}
        </div>
      </div>

      <AnimatePresence initial={false}>
        {scheduleOpen && (
          <m.div
            initial={{ opacity: 0, height: 0, y: -10 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -8 }}
            transition={{ duration: 0.28, ease: RV_EASE }}
            className="overflow-hidden"
          >
            <div
              className={`bg-white dark:bg-[var(--bg-elevated)] rounded-[8px] border border-[#e2e8f0] dark:border-white/10 shadow-[0_14px_34px_rgba(15,23,42,0.08)] ${
                compact ? "p-4 space-y-3.5" : "p-5 space-y-4"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#0d7a3e] dark:text-[#34d399]">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10b981]" />
                    </span>
                    <span>Live Advisor Availability</span>
                  </span>
                  <h3 className="text-[15px] font-bold text-[var(--text-primary)] mt-0.5">
                    Pick a Slot with {agent.name}
                  </h3>
                </div>
                <m.button
                  type="button"
                  whileHover={{ scale: 1.08, rotate: 90 }}
                  whileTap={{ scale: 0.92 }}
                  transition={RV_SPRING}
                  onClick={() => setScheduleOpen(false)}
                  aria-label="Close scheduler"
                  className="w-7 h-7 rounded-full bg-[#f1f5f9] dark:bg-white/[0.08] text-[var(--text-secondary)] hover:text-[#c81e32] grid place-items-center cursor-pointer shrink-0"
                >
                  <Icon name="close" size={13} />
                </m.button>
              </div>

              <div className="grid grid-cols-3 gap-1 p-1 rounded-full bg-[#f1f5f9] dark:bg-white/[0.06]">
                {(["Phone Call", "Video Tour", "Site Visit"] as const).map((mode) => {
                  const active = callMode === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => {
                        setCallMode(mode);
                        setBookedSlot(null);
                      }}
                      className={`relative isolate h-8 rounded-full text-[11px] font-bold cursor-pointer transition bg-transparent border-0 ${
                        active
                          ? "text-white"
                          : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {active && (
                        <m.span
                          layoutId={`schedule-mode-${project.id}`}
                          transition={RV_SPRING}
                          className="absolute inset-0 z-0 rounded-full bg-[#c81e32] shadow-[0_4px_12px_rgba(200,30,50,0.26)]"
                        />
                      )}
                      <span className="relative z-10">{mode}</span>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-3 gap-2">
                {AGENT_AVAILABILITY_DAYS.map((day) => {
                  const openCount = day.slots.filter((s) => s.available).length;
                  const active = activeDay.id === day.id;
                  return (
                    <m.button
                      key={day.id}
                      type="button"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      transition={RV_SPRING}
                      onClick={() => handleSelectDay(day.id)}
                      className={`relative p-2.5 rounded-[8px] text-left cursor-pointer border transition ${
                        active
                          ? "bg-[#fff1f2] dark:bg-[#c81e32]/18 border-[#c81e32] text-[#9f1239] dark:text-[#fda4af] shadow-[0_6px_16px_rgba(200,30,50,0.12)]"
                          : "bg-[#f8fafc] dark:bg-white/[0.04] border-[#e2e8f0] dark:border-white/10 hover:border-[#cbd5e1] text-[var(--text-primary)]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <strong className="block text-[12px] font-bold">{day.label}</strong>
                        {active && (
                          <m.span
                            layoutId={`schedule-day-dot-${project.id}`}
                            transition={RV_SPRING}
                            className="w-1.5 h-1.5 rounded-full bg-[#c81e32]"
                          />
                        )}
                      </div>
                      <span
                        className={`block text-[10px] mt-0.5 font-medium ${
                          active
                            ? "text-[#c81e32] dark:text-[#fda4af]"
                            : "text-[#0d7a3e] dark:text-[#34d399]"
                        }`}
                      >
                        {openCount} slots
                      </span>
                    </m.button>
                  );
                })}
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] text-[var(--text-tertiary)] font-medium">
                  <span>{activeDay.dateTag}</span>
                  <span>IST · Instant Confirmation</span>
                </div>
                <AnimatePresence mode="wait">
                  <m.div
                    key={activeDay.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18, ease: RV_EASE }}
                    className="grid grid-cols-3 gap-2"
                  >
                    {activeDay.slots.map((slot, idx) => {
                      const selected = selectedSlot === slot.time && slot.available;
                      return (
                        <m.button
                          key={slot.time}
                          type="button"
                          disabled={!slot.available}
                          initial={{ opacity: 0, scale: 0.94 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.18, delay: idx * 0.03, ease: RV_EASE }}
                          whileHover={slot.available ? { y: -1.5 } : undefined}
                          whileTap={slot.available ? { scale: 0.96 } : undefined}
                          onClick={() => {
                            setSelectedSlot(slot.time);
                            setBookedSlot(null);
                          }}
                          className={`h-9 px-2 rounded-[6px] text-[11.5px] font-bold border transition tabular ${
                            !slot.available
                              ? "bg-[#f8fafc] dark:bg-white/[0.02] border-transparent text-[var(--text-tertiary)]/50 line-through cursor-not-allowed"
                              : selected
                                ? "bg-[#c81e32] border-transparent text-white shadow-[0_6px_14px_rgba(200,30,50,0.24)] cursor-pointer"
                                : "bg-[#f8fafc] dark:bg-white/[0.05] border-[#e2e8f0] dark:border-white/10 hover:border-[#c81e32]/50 hover:bg-[#fff1f2] dark:hover:bg-[#c81e32]/15 text-[var(--text-primary)] cursor-pointer"
                          }`}
                        >
                          {slot.time}
                        </m.button>
                      );
                    })}
                  </m.div>
                </AnimatePresence>
              </div>

              <AnimatePresence mode="wait">
                {bookedSlot ? (
                  <m.div
                    key="booked"
                    initial={{ opacity: 0, scale: 0.96, y: 6 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={RV_SPRING}
                    className="p-3.5 rounded-[8px] bg-[#ecfdf5] dark:bg-[#10b981]/15 border border-[#10b981]/30 text-[#0d7a3e] dark:text-[#34d399] text-[12px] flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <m.span
                        initial={{ scale: 0.4 }}
                        animate={{ scale: 1 }}
                        transition={RV_SPRING}
                        className="w-7 h-7 rounded-full bg-[#10b981] text-white grid place-items-center shrink-0"
                      >
                        <Icon name="check" size={14} />
                      </m.span>
                      <div className="min-w-0">
                        <strong className="block font-bold">Slot Confirmed</strong>
                        <span className="block text-[11px] truncate">{bookedSlot}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setBookedSlot(null)}
                      className="h-7 px-2.5 rounded-full bg-white dark:bg-white/15 text-[#0d7a3e] dark:text-[#34d399] text-[10.5px] font-bold cursor-pointer shrink-0"
                    >
                      Change
                    </button>
                  </m.div>
                ) : (
                  <m.button
                    key="confirm-cta"
                    type="button"
                    disabled={!selectedSlot}
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    transition={RV_SPRING}
                    onClick={handleConfirmBooking}
                    className="w-full h-10 px-4 rounded-full bg-[#c81e32] hover:bg-[#ad1729] disabled:opacity-45 text-white text-[12px] font-bold cursor-pointer transition shadow-[0_8px_20px_rgba(200,30,50,0.24)]"
                  >
                    Confirm {callMode} · {activeDay.label}, {selectedSlot}
                  </m.button>
                )}
              </AnimatePresence>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function getPricingColumnHeaders(propertyType: string): [string, string, string, string, string] {
  if (propertyType === "plots" || propertyType === "farm-lands") {
    return ["Parcel / Plot", "Sq Ft Area", "Plot / Acre Size", "All-In Price", "Availability"];
  }
  if (
    propertyType === "commercial" ||
    propertyType === "office-spaces" ||
    propertyType === "retail-shops" ||
    propertyType === "warehouses"
  ) {
    return ["Unit / Bay", "Net / Carpet", "Chargeable Area", "Capital Value", "Status"];
  }
  return ["Configuration", "RERA Carpet", "Built-Up / Super", "All-In Price", "Availability"];
}

export function ProjectSectionRenderer({
  section,
  ctrl,
  onVideo,
  onFeedback,
  compact = false,
}: {
  section: ProjectSectionConfig;
  ctrl: Controller;
  onVideo: (selected?: SelectedVideo) => void;
  onFeedback: (msg: string) => void;
  compact?: boolean;
}) {
  const { project, config } = ctrl;
  const customFields = ctrl.getFieldsForSection(section.id);

  switch (section.id) {
    case "overview": {
      const selfUsePointers = [
        ...project.highlights.slice(0, 3),
        `${project.overview.ownership} · Possession ${project.possession} (${project.status})`,
        project.connectivity[0]
          ? `${project.connectivity[0].name} within ${project.connectivity[0].duration} (${project.connectivity[0].distance})`
          : `${project.location}, ${project.city}`,
      ];
      const investorPointers = [
        `Desk Score ${project.investmentInsights.score}/100 · ${project.investmentInsights.estIrr}`,
        `${project.investmentInsights.rentalYield} · ${project.investmentInsights.compGap} vs ${project.investmentInsights.benchmarkRate}`,
        project.investmentInsights.verdict,
        `${project.primaryApprovalBadge} (${project.reraNumber}) · ${project.overview.totalUnits}`,
      ];
      const activePointers =
        ctrl.overviewAudience === "investor" ? investorPointers : selfUsePointers;

      return (
        <SectionShell section={section} compact={compact} badge={project.propertyTypeLabel}>
          <p className="text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
            {project.overview.summary}
          </p>

          <div className="pt-1 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                Key Highlights
              </span>
              <div
                role="tablist"
                aria-label="Highlight perspective"
                className="inline-flex items-center p-1 rounded-full bg-[#f1f5f9] dark:bg-white/[0.06]"
              >
                {(
                  [
                    { id: "self-use", label: "For Self Use" },
                    { id: "investor", label: "For Investors" },
                  ] as const
                ).map((tab) => {
                  const active = ctrl.overviewAudience === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => ctrl.setOverviewAudience(tab.id)}
                      className={`relative isolate h-7 px-3.5 rounded-full text-[11.5px] font-bold cursor-pointer transition bg-transparent border-0 ${
                        active
                          ? "text-white"
                          : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {active && (
                        <m.span
                          layoutId="overview-audience-pill"
                          transition={RV_SPRING}
                          className={`absolute inset-0 z-0 rounded-full ${
                            tab.id === "investor" ? "bg-[#1e3a8a]" : "bg-[#c81e32]"
                          }`}
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <m.div
                key={ctrl.overviewAudience}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: RV_EASE }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
              >
                {activePointers.map((item, idx) => (
                  <m.div
                    key={item}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, delay: idx * 0.04, ease: RV_EASE }}
                    whileHover={{ y: -2 }}
                    className="px-3.5 py-2.5 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] hover:bg-[#f1f5f9] dark:hover:bg-white/[0.07] flex items-start gap-2.5 text-[12.5px] text-[var(--text-primary)] transition-colors"
                  >
                    <Icon
                      name="check"
                      size={14}
                      className={`shrink-0 mt-0.5 ${
                        ctrl.overviewAudience === "investor"
                          ? "text-[#1e3a8a] dark:text-[#60a5fa]"
                          : "text-[#0d7a3e] dark:text-[#34d399]"
                      }`}
                    />
                    <span className="leading-snug">{item}</span>
                  </m.div>
                ))}
              </m.div>
            </AnimatePresence>
          </div>
        </SectionShell>
      );
    }

    case "pricing": {
      const priceHeaders = getPricingColumnHeaders(project.propertyType);
      return (
        <SectionShell section={section} compact={compact} badge={project.pricePerSqFt}>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[540px]">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                  <th className="py-2.5 pr-3">{priceHeaders[0]}</th>
                  <th className="py-2.5 px-3">{priceHeaders[1]}</th>
                  <th className="py-2.5 px-3">{priceHeaders[2]}</th>
                  <th className="py-2.5 px-3">{priceHeaders[3]}</th>
                  <th className="py-2.5 pl-3 text-right">{priceHeaders[4]}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)] text-[13px]">
                {project.pricingTiers.map((tier) => (
                  <tr key={tier.unitType}>
                    <td className="py-3 pr-3 font-bold text-[var(--text-primary)]">
                      {tier.unitType}
                    </td>
                    <td className="py-3 px-3 text-[var(--text-secondary)] tabular">
                      {tier.carpetArea}
                    </td>
                    <td className="py-3 px-3 text-[var(--text-secondary)] tabular">
                      {tier.superArea}
                    </td>
                    <td className="py-3 px-3">
                      <strong className="font-bold text-[#c81e32] dark:text-[#ff7a85] tabular block">
                        {tier.priceRange}
                      </strong>
                      <span className="text-[11px] text-[var(--text-tertiary)] tabular">
                        {tier.pricePerSqFt}
                      </span>
                    </td>
                    <td className="py-3 pl-3 text-right">
                      <span className="px-2.5 py-1 rounded-full bg-[#ecfdf5] dark:bg-[#10b981]/15 text-[#0d7a3e] dark:text-[#34d399] text-[11px] font-bold">
                        {tier.availability}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pt-2 space-y-2">
            <h3 className="text-[12px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
              Milestone Payment Schedule
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {project.paymentPlan.map((mItem) => (
                <div
                  key={mItem.stage}
                  className="p-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)]"
                >
                  <span className="text-[16px] font-bold text-[#c81e32] dark:text-[#ff7a85] tabular">
                    {mItem.percentage}
                  </span>
                  <strong className="block text-[12.5px] font-bold text-[var(--text-primary)] mt-0.5">
                    {mItem.stage}
                  </strong>
                  <span className="block text-[11px] text-[var(--text-tertiary)] mt-0.5">
                    {mItem.note}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <CustomFieldsStrip fields={customFields} project={project} />
        </SectionShell>
      );
    }

    case "flat-specs":
      return (
        <SectionShell section={section} compact={compact} badge="Residential Specs">
          <SpecKeyValueGrid
            rows={project.flatSpecs}
            emptyLabel="Flat interior specifications apply when configured for apartment or multi-storey residential inventory."
          />
          <CustomFieldsStrip fields={customFields} project={project} />
        </SectionShell>
      );

    case "villa-details":
      return (
        <SectionShell section={section} compact={compact} badge="Villa Architecture">
          <SpecKeyValueGrid
            rows={project.villaDetails}
            emptyLabel="Villa architecture metrics apply to gated villas and bespoke independent residences."
          />
          <CustomFieldsStrip fields={customFields} project={project} />
        </SectionShell>
      );

    case "land-plot":
      return (
        <SectionShell
          section={section}
          compact={compact}
          badge={
            project.propertyType === "farm-lands"
              ? "Farm Land & Soil"
              : project.propertyType === "plots"
                ? "Plot & Layout"
                : "Land Parcel"
          }
        >
          <SpecKeyValueGrid
            rows={project.landPlotDetails}
            emptyLabel="Land parcel, plot sizing, road width and soil parameters are configurable via Project Configuration."
          />
          <CustomFieldsStrip fields={customFields} project={project} />
        </SectionShell>
      );

    case "commercial-details":
      return (
        <SectionShell section={section} compact={compact} badge="Commercial / Industrial">
          <SpecKeyValueGrid
            rows={project.commercialDetails}
            emptyLabel="Commercial floor plates, clear heights, loading docks and tenant lease specs apply to commercial, office, retail, and warehouse assets."
          />
          <CustomFieldsStrip fields={customFields} project={project} />
        </SectionShell>
      );

    case "amenities":
      return (
        <SectionShell section={section} compact={compact} badge={`${project.amenities.length} Zones`}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {project.amenities.map((group) => (
              <div
                key={group.category}
                className="p-3.5 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] space-y-2.5"
              >
                <h3 className="text-[12px] font-bold uppercase tracking-wider text-[var(--accent)]">
                  {group.category}
                </h3>
                <ul className="space-y-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-[12.5px] font-medium text-[var(--text-primary)]"
                    >
                      <Icon
                        name="check"
                        size={12}
                        className="text-[#0d7a3e] dark:text-[#34d399] shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <CustomFieldsStrip fields={customFields} project={project} />
        </SectionShell>
      );

    case "legal-approvals":
      return (
        <SectionShell section={section} compact={compact} badge="Verified Compliance">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {project.legalApprovals.map((app) => (
              <div
                key={app.authority + app.code}
                className="p-3.5 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <strong className="text-[13.5px] font-bold text-[var(--text-primary)]">
                    {app.authority}
                  </strong>
                  <span className="px-2 py-0.5 rounded-full bg-[#ecfdf5] dark:bg-[#10b981]/15 text-[#0d7a3e] dark:text-[#34d399] text-[10.5px] font-bold inline-flex items-center gap-1 shrink-0">
                    <Icon name="verified" size={11} />
                    <span>{app.status}</span>
                  </span>
                </div>
                <div className="text-[12px] font-bold text-[var(--accent)] tabular">
                  ID: {app.code} · {app.validUntil}
                </div>
                <p className="text-[12px] text-[var(--text-secondary)] leading-snug">{app.note}</p>
              </div>
            ))}
          </div>
          <CustomFieldsStrip fields={customFields} project={project} />
        </SectionShell>
      );

    case "floor-plans": {
      const selectedPlan =
        project.floorPlans.find((fp) => fp.id === ctrl.activeFloorPlanId) ?? project.floorPlans[0];
      return (
        <SectionShell section={section} compact={compact} badge={`${project.floorPlans.length} Plans`}>
          <div className="flex flex-wrap gap-2">
            {project.floorPlans.map((fp) => {
              const active = selectedPlan?.id === fp.id;
              return (
                <button
                  key={fp.id}
                  type="button"
                  onClick={() => ctrl.setActiveFloorPlanId(fp.id)}
                  className={`h-9 px-3.5 rounded-full text-[12px] font-bold transition cursor-pointer ${
                    active
                      ? "bg-[#c81e32] text-white"
                      : "bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {fp.label}
                </button>
              );
            })}
          </div>

          {selectedPlan && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
              <div className="lg:col-span-6 relative rounded-[4px] overflow-hidden border border-[var(--border-subtle)] bg-black aspect-[16/10]">
                <img
                  src={selectedPlan.image}
                  alt={selectedPlan.label}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-[4px] bg-black/75 text-white text-[11px] font-bold">
                  {selectedPlan.facing} · {selectedPlan.builtUpArea}
                </div>
              </div>

              <div className="lg:col-span-6 space-y-3">
                <div className="flex items-baseline justify-between gap-2">
                  <div>
                    <h3 className="text-[15.5px] font-bold text-[var(--text-primary)]">
                      {selectedPlan.label}
                    </h3>
                    <span className="text-[12px] text-[var(--text-secondary)]">
                      {selectedPlan.configuration}
                    </span>
                  </div>
                  <strong className="text-[17px] font-bold text-[#c81e32] dark:text-[#ff7a85] tabular">
                    {selectedPlan.price}
                  </strong>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2.5 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)]">
                    <span className="block text-[10px] font-bold uppercase text-[var(--text-tertiary)]">
                      Carpet / Net Area
                    </span>
                    <strong className="text-[13px] font-bold text-[var(--text-primary)]">
                      {selectedPlan.carpetArea}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)]">
                    <span className="block text-[10px] font-bold uppercase text-[var(--text-tertiary)]">
                      Built-Up / Plot
                    </span>
                    <strong className="text-[13px] font-bold text-[var(--text-primary)]">
                      {selectedPlan.builtUpArea}
                    </strong>
                  </div>
                </div>

                <div className="space-y-1.5">
                  {selectedPlan.dimensions.map((d) => (
                    <div
                      key={d.room}
                      className="flex items-center justify-between py-1.5 border-b border-[var(--border-subtle)] text-[12.5px]"
                    >
                      <span className="text-[var(--text-secondary)]">{d.room}</span>
                      <strong className="font-bold text-[var(--text-primary)] tabular">
                        {d.size}
                      </strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
          <CustomFieldsStrip fields={customFields} project={project} />
        </SectionShell>
      );
    }

    case "gallery": {
      const categories = ["All", "Exteriors", "Interiors", "Masterplan", "Site Progress"];
      const filtered = project.gallery
        .filter((g) => ctrl.galleryCategory === "All" || g.category === ctrl.galleryCategory)
        .slice(0, config.media.maxGalleryPhotos);
      return (
        <SectionShell section={section} compact={compact} badge={`${filtered.length} Photos`}>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = ctrl.galleryCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => ctrl.setGalleryCategory(cat)}
                  className={`h-8 px-3 rounded-full text-[11.5px] font-bold cursor-pointer transition ${
                    active
                      ? "bg-[#c81e32] text-white"
                      : "bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[var(--text-secondary)]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  ctrl.setLightboxImage({
                    image: item.image,
                    title: item.title,
                    caption: item.caption,
                  })
                }
                className="group text-left rounded-[4px] overflow-hidden border border-[var(--border-subtle)] bg-black p-0 cursor-pointer relative aspect-[4/3]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 p-2 bg-black/65 text-white">
                  <strong className="block text-[11.5px] font-bold truncate">{item.title}</strong>
                  <span className="block text-[10px] text-white/75">{item.category}</span>
                </div>
              </button>
            ))}
          </div>
          <CustomFieldsStrip fields={customFields} project={project} />
        </SectionShell>
      );
    }

    case "videos":
      return (
        <SectionShell section={section} compact={compact} badge={`${project.videos.length} Films`}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {project.videos.map((vid) => (
              <WalkthroughVideoCard
                key={vid.id}
                videoId={vid.id}
                vid={vid}
                builderName={project.builderName}
                metaLabel={`${project.location} · ${project.price}`}
                ctrl={ctrl}
                onVideo={onVideo}
              />
            ))}
          </div>
          <CustomFieldsStrip fields={customFields} project={project} />
        </SectionShell>
      );

    case "documents":
      return (
        <SectionShell section={section} compact={compact} badge="Audited Vault">
          <div className="space-y-2.5">
            {project.documents.map((doc) => (
              <div
                key={doc.id}
                className="p-3.5 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="px-1.5 py-0.5 rounded-[2px] bg-[#c81e32]/12 text-[#c81e32] dark:text-[#ff7a85] text-[10px] font-bold">
                      {doc.format}
                    </span>
                    <strong className="text-[13px] font-bold text-[var(--text-primary)] truncate">
                      {doc.title}
                    </strong>
                  </div>
                  <span className="block mt-0.5 text-[11px] text-[var(--text-tertiary)]">
                    {doc.category} · {doc.size} · Updated {doc.updatedAt}
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => ctrl.setActiveDocument(doc)}
                    className="h-8 px-3.5 rounded-full bg-[#fff1f2] dark:bg-[#c81e32]/18 border border-[#c81e32]/30 hover:bg-[#c81e32] text-[#c81e32] hover:text-white dark:text-[#ff7a85] dark:hover:text-white text-[11.5px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition rv-pressable"
                  >
                    <Icon name="eye" size={13} />
                    <span>View</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onFeedback(`Downloading "${doc.title}" (${doc.size})`)}
                    className="h-8 px-3.5 rounded-full bg-white dark:bg-white/[0.08] border border-[var(--border-strong)] hover:border-[#c81e32] text-[11.5px] font-bold text-[var(--text-primary)] cursor-pointer transition rv-pressable"
                  >
                    Download
                  </button>
                </div>
              </div>
            ))}
          </div>
          <CustomFieldsStrip fields={customFields} project={project} />
        </SectionShell>
      );

    case "location":
      return (
        <SectionShell section={section} compact={compact} badge={project.locationInfo.corridorTag}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-6 space-y-2.5">
              <div className="p-3.5 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                  Project Address
                </span>
                <p className="text-[13.5px] font-bold text-[var(--text-primary)] leading-snug">
                  {project.locationInfo.address}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div className="p-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)]">
                  <span className="block text-[10px] font-bold uppercase text-[var(--text-tertiary)]">
                    Micro-Market
                  </span>
                  <strong className="text-[12.5px] font-bold text-[var(--text-primary)]">
                    {project.locationInfo.microMarket}
                  </strong>
                </div>
                <div className="p-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)]">
                  <span className="block text-[10px] font-bold uppercase text-[var(--text-tertiary)]">
                    Coordinates · PIN
                  </span>
                  <strong className="text-[12px] font-bold text-[var(--text-primary)] tabular">
                    {project.locationInfo.pincode} · {project.locationInfo.coordinates}
                  </strong>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 relative rounded-[4px] overflow-hidden border border-[var(--border-subtle)] aspect-[16/9] bg-black">
              <img
                src={project.locationInfo.mapImage}
                alt={project.locationInfo.microMarket}
                className="w-full h-full object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-black/30" />
              <div className="absolute inset-0 grid place-items-center">
                <div className="px-3.5 py-2 rounded-full bg-[#c81e32] text-white text-[12px] font-bold shadow-md inline-flex items-center gap-1.5">
                  <Icon name="pin" size={14} />
                  <span>{project.location}</span>
                </div>
              </div>
            </div>
          </div>
          <CustomFieldsStrip fields={customFields} project={project} />
        </SectionShell>
      );

    case "connectivity":
      return (
        <SectionShell section={section} compact={compact} badge="Drive & Walk Radius">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {project.connectivity.map((item) => (
              <div
                key={item.name}
                className="p-3.5 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] flex items-start justify-between gap-2"
              >
                <div className="min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent)]">
                    {item.category}
                  </span>
                  <strong className="block text-[13px] font-bold text-[var(--text-primary)] leading-snug mt-0.5">
                    {item.name}
                  </strong>
                  <span className="text-[11px] text-[var(--text-tertiary)]">{item.distance}</span>
                </div>
                <span className="px-2 py-0.5 rounded-[4px] bg-white dark:bg-white/[0.08] border border-[var(--border-subtle)] text-[11px] font-bold text-[var(--text-primary)] shrink-0 tabular">
                  {item.duration}
                </span>
              </div>
            ))}
          </div>
          <CustomFieldsStrip fields={customFields} project={project} />
        </SectionShell>
      );

    case "builder-architect":
      return (
        <SectionShell section={section} compact={compact} badge="Credentials">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] space-y-2.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent)]">
                Developer / Builder
              </span>
              <h3 className="text-[16px] font-bold text-[var(--text-primary)]">
                {project.builderProfile.name}
              </h3>
              <p className="text-[12.5px] text-[var(--text-secondary)] leading-relaxed">
                {project.builderProfile.bio}
              </p>
              <div className="grid grid-cols-2 gap-2 pt-1 text-[11.5px]">
                <div>
                  <span className="text-[var(--text-tertiary)] block">Delivered</span>
                  <strong className="font-bold text-[var(--text-primary)]">
                    {project.builderProfile.deliveredArea}
                  </strong>
                </div>
                <div>
                  <span className="text-[var(--text-tertiary)] block">Track Record</span>
                  <strong className="font-bold text-[#0d7a3e] dark:text-[#34d399]">
                    {project.builderProfile.onTimeRecord}
                  </strong>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] space-y-2.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent)]">
                Lead Architect & Design Studio
              </span>
              <h3 className="text-[16px] font-bold text-[var(--text-primary)]">
                {project.architectProfile.name}
              </h3>
              <p className="text-[12.5px] text-[var(--text-secondary)] leading-relaxed">
                {project.architectProfile.bio}
              </p>
              <div className="grid grid-cols-2 gap-2 pt-1 text-[11.5px]">
                <div>
                  <span className="text-[var(--text-tertiary)] block">Studio · HQ</span>
                  <strong className="font-bold text-[var(--text-primary)]">
                    {project.architectProfile.studio} ({project.architectProfile.headquarters})
                  </strong>
                </div>
                <div>
                  <span className="text-[var(--text-tertiary)] block">Signature Style</span>
                  <strong className="font-bold text-[var(--text-primary)]">
                    {project.architectProfile.signatureStyle}
                  </strong>
                </div>
              </div>
            </div>
          </div>
          <CustomFieldsStrip fields={customFields} project={project} />
        </SectionShell>
      );

    case "investment-insights": {
      const ins = project.investmentInsights;
      const maxRate = Math.max(...ins.appreciationTrend.map((t) => t.rate), 1);
      return (
        <SectionShell section={section} compact={compact} badge={`Desk Score ${ins.score}/100`}>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              ["Estimated IRR", ins.estIrr],
              ["Yield Profile", ins.rentalYield],
              ["Comp Advantage", ins.compGap],
              ["Area Benchmark", ins.benchmarkRate],
            ].map(([k, v]) => (
              <div
                key={k}
                className="p-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)]"
              >
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                  {k}
                </span>
                <strong className="mt-1 block text-[14px] font-bold text-[var(--text-primary)] tabular">
                  {v}
                </strong>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] space-y-3">
            <div className="flex items-center justify-between text-[12px]">
              <strong className="font-bold text-[var(--text-primary)]">
                5-Year Micro-Market Price Trajectory
              </strong>
              <span className="text-[var(--text-tertiary)]">Audited Sub-Registrar Median</span>
            </div>
            <div className="grid grid-cols-5 gap-3 items-end h-32 pt-4">
              {ins.appreciationTrend.map((pt, idx) => {
                const heightPct = Math.max(24, Math.round((pt.rate / maxRate) * 100));
                const isLatest = idx === ins.appreciationTrend.length - 1;
                return (
                  <div key={pt.year} className="flex flex-col items-center gap-1.5 h-full justify-end">
                    <span className="text-[10.5px] font-bold text-[var(--text-secondary)] tabular">
                      ₹{pt.rate.toLocaleString("en-IN")}
                    </span>
                    <m.div
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.45, delay: idx * 0.06, ease: RV_EASE }}
                      style={{ height: `${heightPct}%`, originY: 1 }}
                      className={`w-full max-w-[44px] rounded-t-[4px] ${
                        isLatest ? "bg-[#c81e32]" : "bg-[#1e3a8a]/75 dark:bg-[#60a5fa]/70"
                      }`}
                    />
                    <span className="text-[11px] font-bold text-[var(--text-tertiary)]">
                      {pt.year}
                    </span>
                  </div>
                );
              })}
            </div>
            <p className="text-[12.5px] text-[var(--text-secondary)] leading-relaxed pt-1 border-t border-[var(--border-subtle)]">
              {ins.verdict}
            </p>
          </div>
          <CustomFieldsStrip fields={customFields} project={project} />
        </SectionShell>
      );
    }

    case "related-projects":
      return (
        <SectionShell
          section={section}
          compact={compact}
          action={
            <button
              type="button"
              onClick={ctrl.openRelatedVideos}
              className="group/explore inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#c81e32] dark:text-[#ff7a85] hover:underline bg-transparent border-0 p-0 cursor-pointer shrink-0"
            >
              <span>Explore More</span>
              <span className="relative inline-flex items-center justify-center w-4 h-4">
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full bg-current transition-all duration-200 group-hover/explore:opacity-0 group-hover/explore:scale-50"
                />
                <Icon
                  name="arrow"
                  size={14}
                  className="absolute transition-all duration-200 opacity-0 -translate-x-1.5 group-hover/explore:opacity-100 group-hover/explore:translate-x-0"
                />
              </span>
            </button>
          }
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {ctrl.relatedProjects.map((rel) => (
              <button
                key={rel.id}
                type="button"
                onClick={() => ctrl.selectProject(rel.id)}
                className="group text-left rounded-[4px] overflow-hidden border border-[var(--border-subtle)] hover:border-[#c81e32] bg-[#f8fafc] dark:bg-white/[0.04] p-0 cursor-pointer transition"
              >
                <div className="relative aspect-[16/10] bg-black overflow-hidden">
                  <img
                    src={rel.thumbnail}
                    alt={rel.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded-[4px] bg-[#11131a]/85 text-white text-[10px] font-bold">
                    {rel.propertyTypeLabel}
                  </span>
                </div>
                <div className="p-3 space-y-1">
                  <span className="text-[10.5px] font-bold text-[var(--accent)]">
                    {rel.location} · {rel.city}
                  </span>
                  <strong className="block text-[13.5px] font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] truncate">
                    {rel.title}
                  </strong>
                  <div className="flex items-center justify-between text-[12px] pt-1">
                    <strong className="font-bold text-[var(--text-primary)] tabular">
                      {rel.price}
                    </strong>
                    <span className="text-[11px] text-[var(--text-tertiary)]">{rel.area}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
          <CustomFieldsStrip fields={customFields} project={project} />
        </SectionShell>
      );

    default:
      return (
        <SectionShell section={section} compact={compact} badge="Custom Section">
          {customFields.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {customFields.map((field) => (
                <div
                  key={field.id}
                  className="p-3.5 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)]"
                >
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                    {field.label}
                  </span>
                  <strong className="mt-1 block text-[13.5px] font-bold text-[var(--text-primary)]">
                    {project.customFieldValues[field.key] || field.defaultValue || "Configured"}
                  </strong>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-[12.5px] text-[var(--text-secondary)]">
              This custom section is live for {project.propertyTypeLabel} projects. Add custom fields
              in Settings → Project Configuration to populate structured values here.
            </p>
          )}
        </SectionShell>
      );
  }
}

export function DocumentPreviewModal({
  ctrl,
  onFeedback,
}: {
  ctrl: Controller;
  onFeedback: (msg: string) => void;
}) {
  const doc = ctrl.activeDocument;
  const { project } = ctrl;
  if (!doc || typeof document === "undefined") return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={doc.title}
      onClick={() => ctrl.setActiveDocument(null)}
      className="fixed inset-0 z-[150] bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
    >
      <m.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.22, ease: RV_EASE }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[740px] max-h-[88vh] flex flex-col bg-white dark:bg-[var(--bg-elevated)] rounded-[8px] border border-[var(--border-subtle)] shadow-[0_24px_60px_rgba(15,23,42,0.28)] overflow-hidden"
      >
        <div className="px-5 py-3.5 border-b border-[var(--border-subtle)] flex items-center justify-between gap-3">
          <div className="min-w-0 flex items-center gap-2.5">
            <span className="px-2 py-0.5 rounded-[4px] bg-[#c81e32]/12 text-[#c81e32] dark:text-[#ff7a85] text-[10.5px] font-bold shrink-0">
              {doc.format}
            </span>
            <div className="min-w-0">
              <strong className="block text-[14px] font-bold text-[var(--text-primary)] truncate">
                {doc.title}
              </strong>
              <span className="block text-[11px] text-[var(--text-tertiary)] truncate">
                {doc.category} · {doc.size} · Updated {doc.updatedAt}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => ctrl.setActiveDocument(null)}
            aria-label="Close document preview"
            className="w-8 h-8 rounded-full bg-[#f1f5f9] dark:bg-white/[0.08] text-[var(--text-secondary)] hover:text-[#c81e32] grid place-items-center cursor-pointer shrink-0 transition"
          >
            <Icon name="close" size={14} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 bg-[#f8fafc] dark:bg-[#0f1422] space-y-4">
          <div className="p-5 rounded-[6px] bg-white dark:bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]">
              <div>
                <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#c81e32] dark:text-[#ff7a85]">
                  {project.builderName} · {doc.category}
                </span>
                <h3 className="text-[17px] font-bold text-[var(--text-primary)] mt-0.5">
                  {project.title}
                </h3>
                <span className="text-[12px] text-[var(--text-secondary)]">
                  {project.location} · {project.city}
                </span>
              </div>
              {doc.verified && (
                <span className="px-2.5 py-1 rounded-full bg-[#ecfdf5] dark:bg-[#10b981]/15 text-[#0d7a3e] dark:text-[#34d399] text-[11px] font-bold inline-flex items-center gap-1 shrink-0">
                  <Icon name="verified" size={12} />
                  <span>Audited Document</span>
                </span>
              )}
            </div>

            {doc.category === "Pricing" && (
              <div className="space-y-2.5">
                <strong className="block text-[12px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                  Unit Pricing Matrix
                </strong>
                <div className="space-y-2">
                  {project.pricingTiers.map((tier) => (
                    <div
                      key={tier.unitType}
                      className="p-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 text-[12.5px]"
                    >
                      <div>
                        <strong className="font-bold text-[var(--text-primary)] block">
                          {tier.unitType}
                        </strong>
                        <span className="text-[11px] text-[var(--text-tertiary)]">
                          {tier.carpetArea} · {tier.superArea}
                        </span>
                      </div>
                      <div className="text-right">
                        <strong className="font-bold text-[#c81e32] dark:text-[#ff7a85] tabular block">
                          {tier.priceRange}
                        </strong>
                        <span className="text-[11px] text-[var(--text-tertiary)] tabular">
                          {tier.pricePerSqFt}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {doc.category === "RERA & Legal" && (
              <div className="space-y-2.5">
                <strong className="block text-[12px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                  Regulatory &amp; Compliance Record
                </strong>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.legalApprovals.map((app) => (
                    <div
                      key={app.authority + app.code}
                      className="p-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04] border border-[var(--border-subtle)] space-y-1"
                    >
                      <strong className="block text-[12.5px] font-bold text-[var(--text-primary)]">
                        {app.authority}
                      </strong>
                      <span className="block text-[11px] font-bold text-[#c81e32] dark:text-[#ff7a85] tabular">
                        {app.code} · {app.validUntil}
                      </span>
                      <p className="text-[11.5px] text-[var(--text-secondary)]">{app.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {doc.category === "Floor Plans" && project.floorPlans[0] && (
              <div className="space-y-2.5">
                <div className="rounded-[4px] overflow-hidden border border-[var(--border-subtle)] aspect-[16/9] bg-slate-950">
                  <img
                    src={project.floorPlans[0].image}
                    alt={project.floorPlans[0].label}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
                  <strong className="font-bold text-[var(--text-primary)]">
                    {project.floorPlans[0].label} ({project.floorPlans[0].configuration})
                  </strong>
                  <span className="font-bold text-[#c81e32] dark:text-[#ff7a85] tabular">
                    {project.floorPlans[0].carpetArea} · {project.floorPlans[0].price}
                  </span>
                </div>
              </div>
            )}

            {doc.category === "Brochure" && (
              <div className="space-y-3">
                <div className="rounded-[4px] overflow-hidden border border-[var(--border-subtle)] aspect-[16/8] bg-slate-950">
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed">
                  {project.overview.summary}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11.5px]">
                  <div className="p-2.5 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04]">
                    <span className="text-[var(--text-tertiary)] block">Price</span>
                    <strong className="font-bold text-[var(--text-primary)]">{project.price}</strong>
                  </div>
                  <div className="p-2.5 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04]">
                    <span className="text-[var(--text-tertiary)] block">Scale</span>
                    <strong className="font-bold text-[var(--text-primary)]">{project.area}</strong>
                  </div>
                  <div className="p-2.5 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04]">
                    <span className="text-[var(--text-tertiary)] block">Status</span>
                    <strong className="font-bold text-[var(--text-primary)]">{project.status}</strong>
                  </div>
                  <div className="p-2.5 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.04]">
                    <span className="text-[var(--text-tertiary)] block">Possession</span>
                    <strong className="font-bold text-[var(--text-primary)]">{project.possession}</strong>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="px-5 py-3 border-t border-[var(--border-subtle)] bg-white dark:bg-[var(--bg-elevated)] flex items-center justify-between gap-3">
          <span className="text-[11.5px] text-[var(--text-tertiary)]">
            RERA Ref: <strong className="font-bold text-[var(--text-primary)] tabular">{project.reraNumber}</strong>
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => ctrl.setActiveDocument(null)}
              className="h-8 px-3.5 rounded-full bg-[#f1f5f9] dark:bg-white/[0.08] text-[var(--text-primary)] text-[11.5px] font-bold cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onFeedback(`Downloading "${doc.title}" (${doc.size})`)}
              className="h-8 px-4 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white text-[11.5px] font-bold cursor-pointer transition rv-pressable"
            >
              Download {doc.format}
            </button>
          </div>
        </div>
      </m.div>
    </div>,
    document.body,
  );
}
