import { Icon } from "../../../components/common";
import { ScrollReveal, TiltCard } from "../10-motion-primitives";
import {
  PROFILE_CERTIFICATIONS,
  PROFILE_EDUCATION,
  PROFILE_EXPERTISE,
  PROFILE_FEATURED,
} from "../data";
import type { ProfileAboutSectionProps } from "./data";

function MobileSectionHeading({
  icon,
  title,
  action,
}: {
  icon: React.ReactNode;
  title: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-2">
      <div className="flex items-center gap-2 min-w-0">
        <span className="w-7.5 h-7.5 rounded-[8px] bg-[#f4f6f9] dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[var(--accent)] grid place-items-center shrink-0">
          {icon}
        </span>
        <h2 className="text-[14.5px] font-bold text-[var(--text-primary)] truncate">{title}</h2>
      </div>
      {action}
    </div>
  );
}

export function MobileProfileAboutSection({
  bio,
  displayedLocation,
  onEditLocation,
  onPlayVideo,
  onFeedback,
}: ProfileAboutSectionProps) {
  const copyCredentialId = (credentialId: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(credentialId).catch(() => undefined);
    }
    onFeedback?.(`Copied credential ID ${credentialId}`);
  };

  return (
    <div className="p-1.5 space-y-5">
      <ScrollReveal className="rounded-[12px] bg-white dark:bg-[#141724] border border-[var(--border-subtle)] shadow-[0_2px_10px_rgba(15,23,42,0.04)] p-3.5 space-y-3">
        <MobileSectionHeading
          icon={<Icon name="user" size={14} />}
          title="About"
        />
        <p className="text-[12.5px] text-[var(--text-secondary)] leading-relaxed">{bio}</p>
        <div className="p-3 rounded-[10px] bg-[#f8fafc] dark:bg-white/[0.03] border border-[var(--border-subtle)] flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-7.5 h-7.5 rounded-full bg-white dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[var(--accent)] grid place-items-center shrink-0">
              <Icon name="pin" size={12} />
            </span>
            <div className="min-w-0">
              <span className="block text-[9.5px] font-medium uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
                Search Region
              </span>
              <strong className="block text-[12px] font-bold text-[var(--text-primary)] truncate">
                {displayedLocation}
              </strong>
            </div>
          </div>
          <button
            type="button"
            onClick={onEditLocation}
            className="text-[11px] font-bold text-[var(--accent)] shrink-0"
          >
            Change
          </button>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.03} className="space-y-2.5">
        <MobileSectionHeading icon={<Icon name="sparkle" size={14} />} title="Featured Interests" />
        <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1">
          {PROFILE_FEATURED.map((item) => (
            <TiltCard
              key={item.id}
              onClick={onPlayVideo}
              className="w-[216px] shrink-0 text-left rounded-[12px] border border-[var(--border-subtle)] bg-white dark:bg-[#141724] shadow-[0_2px_10px_rgba(15,23,42,0.04)] overflow-hidden cursor-pointer"
            >
              <div className="aspect-[16/9] overflow-hidden bg-[#f1f5f9] dark:bg-white/[0.04]">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-2.5 space-y-1">
                <span className="inline-block px-2 py-0.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] text-[9.5px] font-medium text-[var(--text-secondary)]">
                  {item.subtitle}
                </span>
                <div className="flex items-center justify-between gap-1.5">
                  <strong className="text-[12px] font-bold text-[var(--text-primary)] truncate">
                    {item.title}
                  </strong>
                  <Icon name="arrow" size={11} className="text-[var(--text-tertiary)] shrink-0" />
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.05} className="space-y-2.5">
        <MobileSectionHeading
          icon={
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="2" y="7" width="20" height="14" rx="2" />
              <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
            </svg>
          }
          title="Experience"
        />
        <div className="space-y-2">
          {PROFILE_EXPERTISE.map((exp, idx) => (
            <div
              key={exp.title}
              className="rounded-[12px] bg-white dark:bg-[#141724] border border-[var(--border-subtle)] p-3.5 flex items-start gap-3 shadow-[0_2px_8px_rgba(15,23,42,0.03)]"
            >
              <img
                src={exp.image}
                alt={exp.organization}
                loading="lazy"
                className="w-10 h-10 rounded-[8px] object-cover border border-[var(--border-subtle)] shrink-0"
              />
              <div className="min-w-0 flex-1 space-y-0.5">
                <div className="flex items-start justify-between gap-2">
                  <strong className="block text-[12.5px] font-bold text-[var(--text-primary)] leading-snug">
                    {exp.title}
                  </strong>
                  {idx === 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-[#ecfdf5] dark:bg-[#10b981]/15 text-[9.5px] font-bold text-[#0d7a3e] dark:text-[#34d399] shrink-0">
                      Current
                    </span>
                  )}
                </div>
                <span className="block text-[11px] font-medium text-[var(--accent)]">
                  {exp.organization}
                </span>
                <span className="block text-[10.5px] text-[var(--text-tertiary)]">
                  {exp.period}
                </span>
                <p className="text-[11.5px] text-[var(--text-secondary)] leading-snug pt-0.5">
                  {exp.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.07} className="space-y-2.5">
        <MobileSectionHeading
          icon={
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
              <path d="M6 12v5c3 3 9 3 12 0v-5" />
            </svg>
          }
          title="Education"
        />
        <div className="space-y-2">
          {PROFILE_EDUCATION.map((edu) => (
            <div
              key={edu.degree}
              className="rounded-[12px] bg-white dark:bg-[#141724] border border-[var(--border-subtle)] p-3.5 flex items-start gap-3 shadow-[0_2px_8px_rgba(15,23,42,0.03)]"
            >
              <img
                src={edu.image}
                alt={edu.institution}
                loading="lazy"
                className="w-10 h-10 rounded-[8px] object-cover border border-[var(--border-subtle)] shrink-0"
              />
              <div className="min-w-0 space-y-0.5">
                <strong className="block text-[12.5px] font-bold text-[var(--text-primary)] leading-snug">
                  {edu.institution}
                </strong>
                <span className="block text-[11px] text-[var(--text-secondary)]">
                  {edu.degree}
                </span>
                <span className="block text-[10.5px] text-[var(--text-tertiary)]">
                  {edu.period}
                </span>
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.09} className="space-y-2.5">
        <MobileSectionHeading
          icon={<Icon name="verified" size={14} />}
          title="Licenses & Certifications"
        />
        <div className="space-y-2">
          {PROFILE_CERTIFICATIONS.map((cert) => (
            <div
              key={cert.credentialId}
              className="p-3.5 rounded-[12px] bg-white dark:bg-[#141724] border border-[var(--border-subtle)] shadow-[0_2px_8px_rgba(15,23,42,0.03)] space-y-2"
            >
              <div className="flex items-start gap-2.5">
                <img
                  src={cert.image}
                  alt={cert.issuer}
                  loading="lazy"
                  className="w-10 h-10 rounded-[8px] object-cover border border-[var(--border-subtle)] shrink-0"
                />
                <div className="min-w-0">
                  <strong className="block text-[12.5px] font-bold text-[var(--text-primary)] leading-snug">
                    {cert.title}
                  </strong>
                  <span className="block text-[11px] text-[var(--text-secondary)]">
                    {cert.issuer}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyCredentialId(cert.credentialId)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[10px] font-bold text-[var(--text-secondary)] tabular"
              >
                <Icon name="verified" size={10} className="text-[#0d7a3e] dark:text-[#34d399]" />
                <span>ID: {cert.credentialId}</span>
              </button>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </div>
  );
}
