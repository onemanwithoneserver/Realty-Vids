import { Icon } from "../../../components/common";
import { ScrollReveal, TiltCard } from "../10-motion-primitives";
import {
  PROFILE_CERTIFICATIONS,
  PROFILE_EDUCATION,
  PROFILE_EXPERTISE,
  PROFILE_FEATURED,
} from "../data";
import type { ProfileAboutSectionProps } from "./data";

function SectionTitle({
  icon,
  title,
  subtitle,
  action,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <span className="w-9 h-9 rounded-[8px] bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[var(--accent)] shadow-[0_1px_2px_rgba(15,23,42,0.05)] grid place-items-center shrink-0">
          {icon}
        </span>
        <div className="min-w-0">
          <h2 className="text-[16px] font-bold tracking-[-0.015em] text-[var(--text-primary)] truncate">
            {title}
          </h2>
          {subtitle && (
            <span className="block text-[11.5px] font-medium text-[var(--text-tertiary)] truncate">
              {subtitle}
            </span>
          )}
        </div>
      </div>
      {action}
    </div>
  );
}

export function DesktopProfileAboutSection({
  bio,
  displayedLocation,
  onEditBio,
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
    <div className="p-2 space-y-7">
      <ScrollReveal className="space-y-4">
        <SectionTitle
          icon={<Icon name="user" size={15} />}
          title="About"
          subtitle="Bio & active search region"
          action={
            <button
              type="button"
              onClick={onEditBio}
              className="h-8 px-3.5 rounded-full bg-white dark:bg-white/[0.06] border border-[var(--border-strong)] hover:border-[var(--accent-border)] text-[11.5px] font-bold text-[var(--text-primary)] hover:text-[var(--accent)] shadow-[0_1px_2px_rgba(15,23,42,0.05)] inline-flex items-center gap-1.5 cursor-pointer transition rv-pressable"
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z" />
              </svg>
              <span>Edit</span>
            </button>
          }
        />

        <p className="text-[14px] text-[var(--text-secondary)] leading-relaxed">{bio}</p>

        <div className="p-4 rounded-[8px] bg-[#f8fafc]/90 dark:bg-white/[0.03] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] flex items-center justify-between gap-3 transition">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-full bg-white dark:bg-white/[0.07] border border-[var(--border-subtle)] text-[var(--accent)] shadow-[0_2px_6px_rgba(15,23,42,0.06)] grid place-items-center shrink-0">
              <Icon name="pin" size={15} />
            </span>
            <div className="min-w-0">
              <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-tertiary)]">
                Search Region
              </span>
              <strong className="block text-[13.5px] font-bold text-[var(--text-primary)] truncate">
                {displayedLocation}
              </strong>
            </div>
          </div>
          <button
            type="button"
            onClick={onEditLocation}
            className="h-8 px-3.5 rounded-full bg-white dark:bg-white/[0.06] border border-[var(--border-strong)] hover:border-[var(--accent-border)] text-[11.5px] font-bold text-[var(--accent)] cursor-pointer transition shrink-0 rv-pressable"
          >
            Change Area
          </button>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.04} className="pt-6 border-t border-[var(--border-subtle)] space-y-4">
        <SectionTitle
          icon={<Icon name="sparkle" size={15} />}
          title="Featured Interests"
          subtitle="Curated architectural corridors"
        />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          {PROFILE_FEATURED.map((item) => (
            <TiltCard
              key={item.id}
              onClick={onPlayVideo}
              className="group rounded-[8px] border border-[var(--border-subtle)] hover:border-[var(--accent-border)] bg-white dark:bg-white/[0.03] shadow-[0_2px_10px_-6px_rgba(15,23,42,0.14)] hover:shadow-[0_14px_30px_-14px_rgba(15,23,42,0.28)] overflow-hidden cursor-pointer transition-all duration-300"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-[#111522]">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                <div
                  aria-hidden="true"
                  style={{
                    background:
                      "linear-gradient(180deg, transparent 25%, rgba(11,15,25,0.65) 100%)",
                  }}
                  className="absolute inset-0"
                />
                <span className="absolute bottom-2 left-2.5 px-2 py-0.5 rounded-[4px] bg-black/55 backdrop-blur-md text-[10px] font-bold text-white/95">
                  {item.subtitle}
                </span>
              </div>
              <div className="p-3.5 flex items-center justify-between gap-2">
                <strong className="text-[13px] font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] truncate transition">
                  {item.title}
                </strong>
                <Icon
                  name="arrow"
                  size={13}
                  className="text-[var(--text-tertiary)] group-hover:text-[var(--accent)] group-hover:translate-x-0.5 transition shrink-0"
                />
              </div>
            </TiltCard>
          ))}
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.06} className="pt-6 border-t border-[var(--border-subtle)] space-y-4">
        <SectionTitle
          icon={
            <svg
              width="15"
              height="15"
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
          subtitle="Portfolio advisory & acquisition track record"
        />
        <div className="divide-y divide-[var(--border-subtle)] rounded-[8px] border border-[var(--border-subtle)] bg-[#f8fafc]/60 dark:bg-white/[0.02] overflow-hidden">
          {PROFILE_EXPERTISE.map((exp, idx) => (
            <div
              key={exp.title}
              className="p-4 lg:p-5 flex items-start gap-4 hover:bg-white dark:hover:bg-white/[0.03] transition"
            >
              <img
                src={exp.image}
                alt={exp.organization}
                loading="lazy"
                className="w-12 h-12 rounded-[8px] object-cover border border-[var(--border-subtle)] shadow-[0_2px_8px_rgba(15,23,42,0.08)] shrink-0"
              />
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <strong className="text-[14px] font-bold text-[var(--text-primary)] leading-snug">
                    {exp.title}
                  </strong>
                  {idx === 0 && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#ecfdf5] dark:bg-[#10b981]/15 border border-[#0d7a3e]/25 text-[10.5px] font-bold text-[#0d7a3e] dark:text-[#34d399]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0d7a3e] dark:bg-[#34d399]" />
                      <span>Current</span>
                    </span>
                  )}
                </div>
                <span className="block text-[12.5px] font-medium text-[var(--accent)]">
                  {exp.organization}
                </span>
                <span className="block text-[11.5px] font-medium text-[var(--text-tertiary)]">
                  {exp.period}
                </span>
                <p className="text-[12.5px] text-[var(--text-secondary)] leading-relaxed pt-1">
                  {exp.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.08} className="pt-6 border-t border-[var(--border-subtle)] space-y-4">
        <SectionTitle
          icon={
            <svg
              width="15"
              height="15"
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
          subtitle="Architecture & real estate economics"
        />
        <div className="divide-y divide-[var(--border-subtle)] rounded-[8px] border border-[var(--border-subtle)] bg-[#f8fafc]/60 dark:bg-white/[0.02] overflow-hidden">
          {PROFILE_EDUCATION.map((edu) => (
            <div
              key={edu.degree}
              className="p-4 lg:p-5 flex items-start gap-4 hover:bg-white dark:hover:bg-white/[0.03] transition"
            >
              <img
                src={edu.image}
                alt={edu.institution}
                loading="lazy"
                className="w-12 h-12 rounded-[8px] object-cover border border-[var(--border-subtle)] shadow-[0_2px_8px_rgba(15,23,42,0.08)] shrink-0"
              />
              <div className="min-w-0 space-y-1">
                <strong className="block text-[14px] font-bold text-[var(--text-primary)] leading-snug">
                  {edu.institution}
                </strong>
                <span className="block text-[12.5px] font-medium text-[var(--text-secondary)]">
                  {edu.degree}
                </span>
                <span className="block text-[11.5px] font-medium text-[var(--text-tertiary)]">
                  {edu.period}
                </span>
                <p className="text-[12.5px] text-[var(--text-secondary)] leading-relaxed pt-1">
                  {edu.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.1} className="pt-6 border-t border-[var(--border-subtle)] space-y-4">
        <SectionTitle
          icon={<Icon name="verified" size={15} />}
          title="Licenses & Certifications"
          subtitle="Audited RERA & valuation credentials"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {PROFILE_CERTIFICATIONS.map((cert) => (
            <div
              key={cert.credentialId}
              className="group p-4 rounded-[8px] bg-white dark:bg-white/[0.03] border border-[var(--border-subtle)] hover:border-[var(--accent-border)] shadow-[0_2px_8px_-6px_rgba(15,23,42,0.12)] hover:shadow-[0_12px_28px_-14px_rgba(15,23,42,0.22)] space-y-3 transition-all duration-250"
            >
              <div className="flex items-start gap-3">
                <img
                  src={cert.image}
                  alt={cert.issuer}
                  loading="lazy"
                  className="w-11 h-11 rounded-[8px] object-cover border border-[var(--border-subtle)] shrink-0"
                />
                <div className="min-w-0">
                  <strong className="block text-[13px] font-bold text-[var(--text-primary)] leading-snug">
                    {cert.title}
                  </strong>
                  <span className="block text-[11.5px] font-medium text-[var(--text-secondary)] mt-0.5">
                    {cert.issuer}
                  </span>
                </div>
              </div>

              <div className="text-[11px] text-[var(--text-tertiary)] space-y-1.5">
                <span className="block font-medium">{cert.issued}</span>
                <button
                  type="button"
                  onClick={() => copyCredentialId(cert.credentialId)}
                  title="Copy credential ID"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-subtle)] hover:border-[var(--accent-border)] text-[10.5px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] tabular cursor-pointer transition"
                >
                  <Icon name="verified" size={11} className="text-[#0d7a3e] dark:text-[#34d399]" />
                  <span>ID: {cert.credentialId}</span>
                </button>
              </div>

              <p className="text-[12px] text-[var(--text-secondary)] leading-relaxed">
                {cert.detail}
              </p>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </div>
  );
}
