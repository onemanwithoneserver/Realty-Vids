import { AnimatePresence, m } from "framer-motion";
import { IMAGES } from "../../lib/assets";
import { queueComposeForHandle } from "../../lib/notifications-store";
import { useViewport } from "../../lib/viewport";
import { DetailHeader, Icon, PlayButton, RV_EASE, useBriefSkeleton } from "../../components/common";
import { ProfileTabIcon } from "../09-profile/08-tab-icon";
import { ProfileMediaSkeleton } from "../09-profile/10-motion-primitives";
import {
  resolveThirdPartyMember,
  THIRD_PARTY_CERTIFICATIONS,
  THIRD_PARTY_EDUCATION,
  THIRD_PARTY_EXPERTISE,
  THIRD_PARTY_LONG_VIDEOS,
  THIRD_PARTY_REELS,
  THIRD_PARTY_TABS,
  useThirdPartyProfile,
  type ThirdPartyProfileProps,
} from "./data";

export function DesktopThirdPartyProfile({
  onBack,
  onPlayVideo,
  onEnquire,
  author,
}: ThirdPartyProfileProps) {
  const { onShareFeedback } = useViewport();
  const member = resolveThirdPartyMember(author);
  const profile = useThirdPartyProfile(onShareFeedback, member);
  const isTabLoading = useBriefSkeleton(profile.activeTab, 130);

  return (
    <section className="rv-page">
      <div className="max-w-[940px] mx-auto space-y-5">
        <DetailHeader label="ADVISOR PROFILE" onBack={onBack} />

        <article className="bg-white dark:bg-[var(--bg-elevated)] rounded-[4px] border border-[var(--border-subtle)] shadow-[var(--shadow-sm)]">
          <div className="relative h-36 lg:h-44 w-full rounded-t-[4px] overflow-hidden bg-[#141926]">
            <img
              src={IMAGES.skyline}
              alt="Architectural skyline cover"
              className="w-full h-full object-cover opacity-55"
            />
            <div className="absolute inset-0 bg-[#0d1220]/45" />
          </div>

          <div className="px-6 pb-6">
            <div className="flex flex-wrap items-end justify-between gap-4 -mt-14 lg:-mt-16 relative z-10">
              <div className="relative shrink-0">
                <div className="w-28 h-28 lg:w-32 lg:h-32 rounded-full border-4 border-white dark:border-[#1a1d2c] bg-[#0f766e] text-white font-bold text-[34px] grid place-items-center shadow-[0_10px_28px_rgba(15,23,42,0.18)] overflow-hidden select-none">
                  <img
                    src={member.avatarImage}
                    alt={member.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <span
                  title={member.badge}
                  className="absolute bottom-1 right-1 w-8 h-8 rounded-full bg-white border border-[#e2e8f0] shadow-sm grid place-items-center"
                >
                  <Icon name="verified" size={18} className="text-[#0d7a3e]" />
                </span>
              </div>

              <div className="flex items-center gap-2.5 flex-wrap pt-2">
                {profile.blocked ? (
                  <>
                    <span className="h-9 px-4 rounded-full bg-[#fff1f2] dark:bg-[var(--accent-soft)] border border-[#c81e32]/25 text-[12.5px] font-bold text-[#c81e32] dark:text-[#ff7a85] inline-flex items-center gap-1.5">
                      <span>Blocked</span>
                    </span>
                    <button
                      type="button"
                      onClick={profile.toggleBlock}
                      className="h-9 px-4 rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-strong)] hover:border-[var(--accent-border)] text-[12.5px] font-bold text-[var(--text-primary)] cursor-pointer transition"
                    >
                      Unblock
                    </button>
                  </>
                ) : (
                  <>
                    {profile.connectionStatus === "none" && (
                      <button
                        type="button"
                        onClick={profile.handleConnectAction}
                        className="h-9 px-4 rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-strong)] hover:border-[var(--accent-border)] text-[12.5px] font-bold text-[var(--text-primary)] hover:text-[var(--accent)] inline-flex items-center gap-1.5 cursor-pointer transition"
                      >
                        <Icon name="plus" size={14} />
                        <span>Connect</span>
                      </button>
                    )}

                    {profile.connectionStatus === "requested" && (
                      <button
                        type="button"
                        onClick={profile.handleConnectAction}
                        title="Click to withdraw request"
                        className="h-9 px-4 rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-strong)] text-[12.5px] font-bold text-[var(--text-secondary)] inline-flex items-center gap-1.5 cursor-pointer transition"
                      >
                        <span className="w-2 h-2 rounded-full bg-[#d97706]" />
                        <span>Requested</span>
                      </button>
                    )}

                    <AnimatePresence>
                      {profile.connectionStatus === "connected" && profile.showConnectedBadge && (
                        <m.span
                          initial={{ opacity: 0, scale: 0.94 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.94 }}
                          transition={{ duration: 0.2, ease: RV_EASE }}
                          className="h-9 px-4 rounded-full bg-[#ecfdf5] dark:bg-[#10b981]/15 border border-[#0d7a3e]/30 dark:border-[#10b981]/35 text-[12.5px] font-bold text-[#0d7a3e] dark:text-[#34d399] inline-flex items-center gap-1.5"
                        >
                          <Icon name="check" size={14} />
                          <span>Connected</span>
                        </m.span>
                      )}
                    </AnimatePresence>

                    <button
                      type="button"
                      onClick={() => {
                        queueComposeForHandle(member.handle);
                        onEnquire();
                      }}
                      className="h-9 px-4 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white text-[12.5px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition shadow-[0_6px_16px_rgba(200,30,50,0.22)]"
                    >
                      <Icon name="mail" size={14} />
                      <span>Message Advisor</span>
                    </button>

                    {profile.connectionStatus === "connected" && (
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => profile.setMoreOpen((v) => !v)}
                          aria-label="More actions"
                          aria-expanded={profile.moreOpen}
                          title="More actions"
                          className="w-9 h-9 rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-strong)] hover:border-[var(--accent-border)] text-[var(--text-primary)] grid place-items-center cursor-pointer transition"
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <circle cx="5" cy="12" r="2" />
                            <circle cx="12" cy="12" r="2" />
                            <circle cx="19" cy="12" r="2" />
                          </svg>
                        </button>
                        {profile.moreOpen && (
                          <div className="absolute right-0 top-full mt-1.5 z-30 min-w-[180px] rounded-[4px] bg-white dark:bg-[#1a1d2c] border border-[var(--border-strong)] shadow-[var(--shadow-lg)] py-1">
                            <button
                              type="button"
                              onClick={profile.disconnect}
                              className="w-full px-3.5 py-2 text-left text-[12.5px] font-medium text-[var(--text-primary)] hover:bg-[#f8fafc] dark:hover:bg-white/[0.06] flex items-center gap-2 cursor-pointer"
                            >
                              <Icon name="close" size={13} className="text-[var(--text-secondary)]" />
                              <span>Unconnect</span>
                            </button>
                            <button
                              type="button"
                              onClick={profile.toggleBlock}
                              className="w-full px-3.5 py-2 text-left text-[12.5px] font-bold text-[#c81e32] dark:text-[#ff7a85] hover:bg-[#fff1f2] dark:hover:bg-[var(--accent-soft)] flex items-center gap-2 cursor-pointer"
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
                                <circle cx="12" cy="12" r="10" />
                                <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
                              </svg>
                              <span>Block</span>
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>

            <div className="mt-5 space-y-3.5">
              <div className="space-y-1">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[11.5px] font-medium text-[var(--text-secondary)]">
                  {member.handle}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-[24px] font-bold tracking-[-0.025em] text-[var(--text-primary)]">
                    {member.name}
                  </h1>
                </div>
              </div>

              <p className="border-l-2 border-[#c81e32] dark:border-[var(--accent)] pl-3.5 py-0.5 text-[13.5px] font-medium text-[var(--text-secondary)] leading-relaxed">
                {member.headline}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                <span className="h-7 px-3 rounded-full bg-[#f8fafc] dark:bg-white/[0.05] border border-[var(--border-subtle)] text-[11.5px] font-medium text-[var(--text-primary)] inline-flex items-center gap-1.5">
                  <Icon name="pin" size={12} className="text-[var(--accent)]" />
                  <span>{member.location}</span>
                </span>
                <span className="h-7 px-3 rounded-full bg-[#f8fafc] dark:bg-white/[0.05] border border-[var(--border-subtle)] text-[11.5px] font-medium text-[var(--text-secondary)] inline-flex items-center">
                  {member.specialty}
                </span>
              </div>
            </div>
          </div>
        </article>

        <div className="bg-white dark:bg-[var(--bg-elevated)] rounded-[4px] border border-[var(--border-subtle)] shadow-[var(--shadow-sm)] overflow-hidden">
          <div
            className="px-6 border-b border-[var(--border-subtle)] flex items-center justify-center gap-10 sm:gap-14 overflow-x-auto no-scrollbar"
            role="tablist"
            aria-label="Advisor media and info"
          >
            {THIRD_PARTY_TABS.map((tab) => {
              const active = profile.activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => profile.setActiveTab(tab.id)}
                  className={`relative px-3 py-3.5 inline-flex items-center justify-center gap-2 text-[13px] font-bold transition shrink-0 cursor-pointer bg-transparent border-0 ${
                    active
                      ? "text-[var(--accent)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <ProfileTabIcon
                    id={tab.id}
                    outlineIcon={tab.icon}
                    active={active}
                    size={17}
                  />
                  <span>{tab.label}</span>
                  {active && (
                    <m.span
                      layoutId="third-party-desktop-wall-tab"
                      transition={{ duration: 0.22, ease: RV_EASE }}
                      className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-[#c81e32] dark:bg-[var(--accent)]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="p-4">
            {isTabLoading ? (
              profile.activeTab === "about" ? (
                <div className="p-2 space-y-4" aria-busy="true" aria-label="Loading profile details">
                  <div className="h-4 w-36 rv-skeleton" />
                  <div className="space-y-2">
                    <div className="h-3.5 w-full rv-skeleton" />
                    <div className="h-3.5 w-4/5 rv-skeleton" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[0, 1, 2].map((i) => (
                      <div key={i} className="h-16 rounded-[4px] rv-skeleton" />
                    ))}
                  </div>
                </div>
              ) : (
                <ProfileMediaSkeleton variant={profile.activeTab} />
              )
            ) : (
              <>
            {profile.activeTab === "reels" && (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                {THIRD_PARTY_REELS.map((reel) => (
                  <article
                    key={reel.id}
                    onClick={onPlayVideo}
                    className="group relative aspect-[9/16] rounded-[4px] overflow-hidden bg-black cursor-pointer"
                  >
                    <img
                      src={reel.image}
                      alt={reel.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-black/25 group-hover:bg-black/35 transition" />
                    <span className="absolute inset-0 grid place-items-center pointer-events-none opacity-85 group-hover:opacity-100 transition">
                      <PlayButton small />
                    </span>
                    <div className="absolute inset-x-0 bottom-0 px-2.5 py-2 bg-black/60 flex items-center justify-between gap-2">
                      <strong className="text-[11.5px] font-bold text-white truncate">
                        {reel.title}
                      </strong>
                      <span className="text-[10px] font-bold text-white/85 tabular shrink-0">
                        {reel.duration}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {profile.activeTab === "long" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                {THIRD_PARTY_LONG_VIDEOS.map((vid) => (
                  <article
                    key={vid.id}
                    onClick={onPlayVideo}
                    className="group relative aspect-video rounded-[4px] overflow-hidden bg-black cursor-pointer"
                  >
                    <img
                      src={vid.image}
                      alt={vid.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-black/25 group-hover:bg-black/35 transition" />
                    <span className="absolute inset-0 grid place-items-center pointer-events-none opacity-85 group-hover:opacity-100 transition">
                      <PlayButton small />
                    </span>
                    <div className="absolute inset-x-0 bottom-0 px-2.5 py-2 bg-black/60 flex items-center justify-between gap-2">
                      <strong className="text-[11.5px] font-bold text-white truncate">
                        {vid.title}
                      </strong>
                      <span className="text-[10px] font-bold text-white/85 tabular shrink-0">
                        {vid.duration}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {profile.activeTab === "about" && (
              <div className="p-2 space-y-6">
                <section className="space-y-3">
                  <h2 className="text-[16px] font-bold text-[var(--text-primary)]">
                    Detailed Summary
                  </h2>
                  <p className="text-[13.5px] text-[var(--text-secondary)] leading-relaxed">
                    {member.aboutDetail}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-3.5 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.03] border border-[var(--border-subtle)] space-y-1">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                        Active Coverage
                      </span>
                      <strong className="block text-[13px] font-bold text-[var(--text-primary)]">
                        {member.coverage}
                      </strong>
                    </div>
                    <div className="p-3.5 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.03] border border-[var(--border-subtle)] space-y-1">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                        Experience
                      </span>
                      <strong className="block text-[13px] font-bold text-[var(--text-primary)]">
                        {member.experience}
                      </strong>
                    </div>
                    <div className="p-3.5 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.03] border border-[var(--border-subtle)] space-y-1">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                        Advisory Segment
                      </span>
                      <strong className="block text-[13px] font-bold text-[var(--text-primary)]">
                        {member.specialty}
                      </strong>
                    </div>
                  </div>
                </section>

                <section className="pt-4 border-t border-[var(--border-subtle)] space-y-3">
                  <h2 className="text-[16px] font-bold text-[var(--text-primary)]">
                    Expertise &amp; Experience
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {THIRD_PARTY_EXPERTISE.map((exp) => (
                      <div
                        key={exp.title}
                        className="p-4 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.03] border border-[var(--border-subtle)] space-y-1.5"
                      >
                        <strong className="block text-[13.5px] font-bold text-[var(--text-primary)]">
                          {exp.title}
                        </strong>
                        <span className="block text-[12px] font-medium text-[var(--accent)]">
                          {exp.organization}
                        </span>
                        <span className="block text-[11px] text-[var(--text-tertiary)]">
                          {exp.period}
                        </span>
                        <p className="text-[12.5px] text-[var(--text-secondary)] leading-relaxed pt-1">
                          {exp.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="pt-4 border-t border-[var(--border-subtle)] space-y-3">
                  <h2 className="text-[16px] font-bold text-[var(--text-primary)]">
                    Education
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {THIRD_PARTY_EDUCATION.map((edu) => (
                      <div
                        key={edu.degree}
                        className="p-4 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.03] border border-[var(--border-subtle)] space-y-1"
                      >
                        <strong className="block text-[13.5px] font-bold text-[var(--text-primary)]">
                          {edu.degree}
                        </strong>
                        <span className="block text-[12px] font-medium text-[var(--text-secondary)]">
                          {edu.institution} · {edu.period}
                        </span>
                        <p className="text-[12px] text-[var(--text-tertiary)] leading-relaxed pt-1">
                          {edu.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="pt-4 border-t border-[var(--border-subtle)] space-y-3">
                  <h2 className="text-[16px] font-bold text-[var(--text-primary)]">
                    Licenses &amp; Certifications
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {THIRD_PARTY_CERTIFICATIONS.map((cert) => (
                      <div
                        key={cert.credentialId}
                        className="p-4 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.03] border border-[var(--border-subtle)] space-y-2"
                      >
                        <div className="flex items-start gap-2.5">
                          <span className="w-8 h-8 rounded-[4px] bg-white border border-[#e2e8f0] text-[#0d7a3e] grid place-items-center shrink-0">
                            <Icon name="verified" size={15} />
                          </span>
                          <div className="min-w-0">
                            <strong className="block text-[13px] font-bold text-[var(--text-primary)] leading-snug">
                              {cert.title}
                            </strong>
                            <span className="block text-[11px] font-medium text-[var(--text-secondary)] mt-0.5">
                              {cert.issuer}
                            </span>
                          </div>
                        </div>
                        <div className="text-[11px] text-[var(--text-tertiary)] space-y-0.5">
                          <span className="block">{cert.issued}</span>
                          <span className="block tabular">ID: {cert.credentialId}</span>
                        </div>
                        <p className="text-[11.5px] text-[var(--text-secondary)] leading-snug">
                          {cert.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            )}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
