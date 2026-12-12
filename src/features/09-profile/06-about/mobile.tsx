import { Icon } from "../../../components/common";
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
        <span className="w-7 h-7 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[var(--accent)] grid place-items-center shrink-0">
          {icon}
        </span>
        <h2 className="text-[14px] font-bold text-[var(--text-primary)] truncate">{title}</h2>
      </div>
      {action}
    </div>
  );
}

export function MobileProfileAboutSection({
  bio,
  displayedLocation,
  onEditBio,
  onEditLocation,
  onPlayVideo,
}: ProfileAboutSectionProps) {
  return (
    <div className="p-2 space-y-5">
      <section className="space-y-3">
        <MobileSectionHeading
          icon={<Icon name="user" size={14} />}
          title="About"
          action={
            <button
              type="button"
              onClick={onEditBio}
              className="h-7 px-2.5 rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-strong)] text-[11px] font-bold text-[var(--text-primary)]"
            >
              Edit
            </button>
          }
        />
        <p className="text-[12.5px] text-[var(--text-secondary)] leading-relaxed">{bio}</p>
        <div className="p-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.03] border border-[var(--border-subtle)] flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-7 h-7 rounded-full bg-white dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[var(--accent)] grid place-items-center shrink-0">
              <Icon name="pin" size={12} />
            </span>
            <div className="min-w-0">
              <span className="block text-[9.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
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
      </section>

      <section className="pt-4 border-t border-[var(--border-subtle)] space-y-2.5">
        <MobileSectionHeading icon={<Icon name="sparkle" size={14} />} title="Featured Interests" />
        <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1">
          {PROFILE_FEATURED.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={onPlayVideo}
              className="w-[210px] shrink-0 text-left rounded-[4px] border border-[var(--border-subtle)] bg-[#f8fafc] dark:bg-white/[0.03] overflow-hidden"
            >
              <div className="aspect-[16/9] overflow-hidden bg-[#141926]">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-2.5 space-y-0.5">
                <strong className="block text-[12px] font-bold text-[var(--text-primary)] truncate">
                  {item.title}
                </strong>
                <span className="block text-[10.5px] text-[var(--text-secondary)] truncate">
                  {item.subtitle}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="pt-4 border-t border-[var(--border-subtle)] space-y-2.5">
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
        <div className="divide-y divide-[var(--border-subtle)] rounded-[4px] border border-[var(--border-subtle)] bg-[#f8fafc]/60 dark:bg-white/[0.02]">
          {PROFILE_EXPERTISE.map((exp) => (
            <div key={exp.title} className="p-3 flex items-start gap-3">
              <img
                src={exp.image}
                alt={exp.organization}
                loading="lazy"
                className="w-10 h-10 rounded-[4px] object-cover border border-[var(--border-subtle)] shrink-0"
              />
              <div className="min-w-0 space-y-0.5">
                <strong className="block text-[12.5px] font-bold text-[var(--text-primary)] leading-snug">
                  {exp.title}
                </strong>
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
      </section>

      <section className="pt-4 border-t border-[var(--border-subtle)] space-y-2.5">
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
        <div className="divide-y divide-[var(--border-subtle)] rounded-[4px] border border-[var(--border-subtle)] bg-[#f8fafc]/60 dark:bg-white/[0.02]">
          {PROFILE_EDUCATION.map((edu) => (
            <div key={edu.degree} className="p-3 flex items-start gap-3">
              <img
                src={edu.image}
                alt={edu.institution}
                loading="lazy"
                className="w-10 h-10 rounded-[4px] object-cover border border-[var(--border-subtle)] shrink-0"
              />
              <div className="min-w-0 space-y-0.5">
                <strong className="block text-[12.5px] font-bold text-[var(--text-primary)] leading-snug">
                  {edu.institution}
                </strong>
                <span className="block text-[11px] text-[var(--text-secondary)]">{edu.degree}</span>
                <span className="block text-[10.5px] text-[var(--text-tertiary)]">
                  {edu.period}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="pt-4 border-t border-[var(--border-subtle)] space-y-2.5">
        <MobileSectionHeading
          icon={<Icon name="verified" size={14} />}
          title="Licenses & Certifications"
        />
        <div className="space-y-2">
          {PROFILE_CERTIFICATIONS.map((cert) => (
            <div
              key={cert.credentialId}
              className="p-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.03] border border-[var(--border-subtle)] space-y-1.5"
            >
              <div className="flex items-start gap-2.5">
                <img
                  src={cert.image}
                  alt={cert.issuer}
                  loading="lazy"
                  className="w-10 h-10 rounded-[4px] object-cover border border-[var(--border-subtle)] shrink-0"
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
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[10px] font-medium text-[var(--text-secondary)] tabular">
                <Icon name="verified" size={10} className="text-[#0d7a3e] dark:text-[#34d399]" />
                <span>ID: {cert.credentialId}</span>
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
