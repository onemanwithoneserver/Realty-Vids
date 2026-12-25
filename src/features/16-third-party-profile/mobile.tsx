import { AnimatePresence, m } from "framer-motion";
import { IMAGES } from "../../lib/assets";
import { queueComposeForHandle } from "../../lib/notifications-store";
import { useViewport } from "../../lib/viewport";
import { DetailHeader, Icon, RV_EASE, useBriefSkeleton } from "../../components/common";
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

export function MobileThirdPartyProfile({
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
    <section className="rv-page-mobile !pt-0 !px-0 min-h-full bg-white dark:bg-[var(--bg-elevated)]">
      <div className="px-4 pt-2 pb-1">
        <DetailHeader label="ADVISOR PROFILE" onBack={onBack} />
      </div>

      <article className="bg-white dark:bg-[var(--bg-elevated)] border-b border-[var(--border-subtle)]">
        <div className="relative h-24 w-full overflow-hidden bg-[#141926]">
          <img
            src={IMAGES.skyline}
            alt="Architectural cover"
            className="w-full h-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-[#0d1220]/45" />
        </div>

        <div className="px-4 pb-4 space-y-3">
          <div className="flex items-end justify-between gap-3 -mt-10 relative z-10">
            <div className="relative shrink-0">
              <div className="w-20 h-20 rounded-full border-[3px] border-white dark:border-[#1a1d2c] bg-[#0f766e] text-white font-bold text-[24px] grid place-items-center shadow-md overflow-hidden">
                <img
                  src={member.avatarImage}
                  alt={member.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <span className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-white border border-[#e2e8f0] grid place-items-center shadow-xs">
                <Icon name="verified" size={14} className="text-[#0d7a3e]" />
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0 flex-wrap justify-end">
              {profile.blocked ? (
                <>
                  <span className="h-8 px-3 rounded-full bg-[#fff1f2] dark:bg-[var(--accent-soft)] border border-[#c81e32]/25 text-[11.5px] font-bold text-[#c81e32] dark:text-[#ff7a85] inline-flex items-center">
                    Blocked
                  </span>
                  <button
                    type="button"
                    onClick={profile.toggleBlock}
                    className="h-8 px-3 rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-strong)] text-[11.5px] font-bold text-[var(--text-primary)]"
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
                      className="h-8 px-3 rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-strong)] text-[11.5px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1"
                    >
                      <Icon name="plus" size={12} />
                      <span>Connect</span>
                    </button>
                  )}

                  {profile.connectionStatus === "requested" && (
                    <button
                      type="button"
                      onClick={profile.handleConnectAction}
                      className="h-8 px-3 rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-strong)] text-[11.5px] font-bold text-[var(--text-secondary)] inline-flex items-center gap-1"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#d97706]" />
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
                        className="h-8 px-3 rounded-full bg-[#ecfdf5] dark:bg-[#10b981]/15 border border-[#0d7a3e]/30 text-[11.5px] font-bold text-[#0d7a3e] dark:text-[#34d399] inline-flex items-center gap-1"
                      >
                        <Icon name="check" size={12} />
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
                    className="h-8 px-3 rounded-full bg-[#c81e32] text-white text-[11.5px] font-bold inline-flex items-center gap-1"
                  >
                    <Icon name="mail" size={12} />
                    <span>Advisor</span>
                  </button>

                  {profile.connectionStatus === "connected" && (
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => profile.setMoreOpen((v) => !v)}
                        aria-label="More actions"
                        aria-expanded={profile.moreOpen}
                        className="w-8 h-8 rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-strong)] text-[var(--text-primary)] grid place-items-center"
                      >
                        <svg
                          width="14"
                          height="14"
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
                        <div className="absolute right-0 top-full mt-1.5 z-30 min-w-[165px] rounded-[4px] bg-white dark:bg-[#1a1d2c] border border-[var(--border-strong)] shadow-[var(--shadow-lg)] py-1">
                          <button
                            type="button"
                            onClick={profile.disconnect}
                            className="w-full px-3 py-2 text-left text-[12px] font-medium text-[var(--text-primary)] flex items-center gap-2"
                          >
                            <Icon name="close" size={12} className="text-[var(--text-secondary)]" />
                            <span>Unconnect</span>
                          </button>
                          <button
                            type="button"
                            onClick={profile.toggleBlock}
                            className="w-full px-3 py-2 text-left text-[12px] font-bold text-[#c81e32] dark:text-[#ff7a85] flex items-center gap-2"
                          >
                            <svg
                              width="12"
                              height="12"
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

          <div className="space-y-2.5">
            <div className="space-y-1">
              <span className="inline-block px-2 py-0.5 rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[10.5px] font-medium text-[var(--text-secondary)]">
                {member.handle}
              </span>
              <div className="flex items-center gap-1.5 flex-wrap">
                <h1 className="text-[18px] font-bold text-[var(--text-primary)]">
                  {member.name}
                </h1>
                <Icon
                  name="verified"
                  size={16}
                  className="text-[#0d7a3e] dark:text-[#34d399] shrink-0"
                />
              </div>
            </div>
            <p className="border-l-2 border-[#c81e32] dark:border-[var(--accent)] pl-2.5 text-[12.5px] font-medium text-[var(--text-secondary)] leading-snug">
              {member.headline}
            </p>
            <div className="pt-0.5 flex flex-wrap items-center gap-1.5">
              <span className="h-6 px-2.5 rounded-full bg-[#f8fafc] dark:bg-white/[0.05] border border-[var(--border-subtle)] text-[10.5px] font-medium text-[var(--text-primary)] inline-flex items-center gap-1">
                <Icon name="pin" size={10} className="text-[var(--accent)]" />
                <span>{member.location}</span>
              </span>
            </div>
          </div>
        </div>
      </article>

      <div className="bg-white dark:bg-[var(--bg-elevated)]">
        <div
          className="rv-mobile-sticky-tabs grid grid-cols-3 border-b border-[var(--border-subtle)] bg-white/95 dark:bg-[var(--bg-elevated)]/95 backdrop-blur-md"
          role="tablist"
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
                className={`relative py-3 flex items-center justify-center gap-1.5 text-[11.5px] font-bold transition ${
                  active ? "text-[var(--accent)]" : "text-[var(--text-secondary)]"
                }`}
              >
                <ProfileTabIcon
                  id={tab.id}
                  outlineIcon={tab.icon}
                  active={active}
                  size={15}
                />
                <span>{tab.label}</span>
                {active && (
                  <m.span
                    layoutId="third-party-mobile-wall-tab"
                    transition={{ duration: 0.22, ease: RV_EASE }}
                    className="absolute inset-x-3 bottom-0 h-[2.5px] rounded-full bg-[#c81e32] dark:bg-[var(--accent)]"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="p-2.5">
          {isTabLoading ? (
            profile.activeTab === "about" ? (
              <div className="p-2 space-y-3" aria-busy="true" aria-label="Loading profile details">
                <div className="h-4 w-32 rv-skeleton" />
                <div className="h-3 w-full rv-skeleton" />
                <div className="h-3 w-3/4 rv-skeleton" />
                <div className="grid grid-cols-1 gap-2">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="h-14 rounded-[4px] rv-skeleton" />
                  ))}
                </div>
              </div>
            ) : (
              <ProfileMediaSkeleton variant={profile.activeTab} />
            )
          ) : (
            <>
          {profile.activeTab === "reels" && (
            <div className="grid grid-cols-3 gap-1.5">
              {THIRD_PARTY_REELS.map((reel) => (
                <article
                  key={reel.id}
                  onClick={onPlayVideo}
                  className="relative aspect-[9/16] rounded-[4px] overflow-hidden bg-black cursor-pointer"
                >
                  <img src={reel.image} alt={reel.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/25" />
                  <div className="absolute inset-x-0 bottom-0 px-2 py-1.5 bg-black/60 flex items-center justify-between gap-1">
                    <span className="text-[10px] font-bold text-white truncate">{reel.title}</span>
                  </div>
                </article>
              ))}
            </div>
          )}

          {profile.activeTab === "long" && (
            <div className="space-y-2">
              {THIRD_PARTY_LONG_VIDEOS.map((vid) => (
                <article
                  key={vid.id}
                  onClick={onPlayVideo}
                  className="relative aspect-video rounded-[4px] overflow-hidden bg-black cursor-pointer"
                >
                  <img src={vid.image} alt={vid.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/25" />
                  <div className="absolute inset-x-0 bottom-0 px-2.5 py-1.5 bg-black/60 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-white truncate">{vid.title}</span>
                    <span className="text-[10px] font-bold text-white/85 tabular shrink-0">
                      {vid.duration}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}

          {profile.activeTab === "about" && (
            <div className="p-1.5 space-y-4 text-[12.5px]">
              <div className="space-y-2">
                <h2 className="text-[14px] font-bold text-[var(--text-primary)]">
                  Detailed Summary
                </h2>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  {member.aboutDetail}
                </p>
                <div className="p-3 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.03] border border-[var(--border-subtle)]">
                  <span className="block text-[9.5px] font-bold uppercase text-[var(--text-tertiary)]">
                    Active Coverage
                  </span>
                  <strong className="text-[var(--text-primary)]">
                    {member.coverage}
                  </strong>
                </div>
              </div>

              <div className="space-y-2">
                <h2 className="text-[14px] font-bold text-[var(--text-primary)]">
                  Expertise &amp; Experience
                </h2>
                {THIRD_PARTY_EXPERTISE.map((exp) => (
                  <div
                    key={exp.title}
                    className="p-3 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.03] border border-[var(--border-subtle)] space-y-1"
                  >
                    <strong className="block text-[12.5px] font-bold text-[var(--text-primary)]">
                      {exp.title}
                    </strong>
                    <span className="block text-[11px] font-medium text-[var(--accent)]">
                      {exp.organization} · {exp.period}
                    </span>
                    <p className="text-[11.5px] text-[var(--text-secondary)] leading-snug">
                      {exp.summary}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <h2 className="text-[14px] font-bold text-[var(--text-primary)]">Education</h2>
                {THIRD_PARTY_EDUCATION.map((edu) => (
                  <div
                    key={edu.degree}
                    className="p-3 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.03] border border-[var(--border-subtle)] space-y-0.5"
                  >
                    <strong className="block text-[12.5px] font-bold text-[var(--text-primary)]">
                      {edu.degree}
                    </strong>
                    <span className="block text-[11px] text-[var(--text-secondary)]">
                      {edu.institution} · {edu.period}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <h2 className="text-[14px] font-bold text-[var(--text-primary)]">
                  Licenses &amp; Certifications
                </h2>
                {THIRD_PARTY_CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.credentialId}
                    className="p-3 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.03] border border-[var(--border-subtle)] space-y-1"
                  >
                    <strong className="block text-[12.5px] font-bold text-[var(--text-primary)]">
                      {cert.title}
                    </strong>
                    <span className="block text-[11px] text-[var(--text-secondary)]">
                      {cert.issuer} · {cert.issued}
                    </span>
                    <span className="block text-[10.5px] text-[var(--text-tertiary)] tabular">
                      ID: {cert.credentialId}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
