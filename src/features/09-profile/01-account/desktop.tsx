import { useViewport } from "../../../lib/viewport";
import { formatRadiusKm, GlassReveal, Icon } from "../../../components/common";
import { ACCOUNT_DETAILS, PROFILE_VERIFICATIONS, type ProfileAccountProps } from "./data";

export function DesktopProfileAccount({ onEditLocation }: ProfileAccountProps) {
  const { locationLabel, radiusKm } = useViewport();

  return (
    <GlassReveal className="ios-card p-6 space-y-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="ios-eyebrow">Account & Identity</span>
          <h2 className="ios-section-title text-[22px] mt-1">Personal Dossier</h2>
        </div>
        <button
          type="button"
          onClick={onEditLocation}
          className="btn-ios-secondary !min-h-[38px] !px-4 !text-[13px]"
        >
          <Icon name="pin" size={17} className="text-[var(--accent)]" />
          <span className="tabular">
            {locationLabel} · {formatRadiusKm(radiusKm)}
          </span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rv-stagger">
        {ACCOUNT_DETAILS.map((item) => (
          <div key={item.label} className="ios-stat">
            <span className="block ios-label">{item.label}</span>
            <strong className="block text-[14px] font-bold text-[var(--text-primary)] mt-0.5 tabular">
              {item.value}
            </strong>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 pt-1">
        {PROFILE_VERIFICATIONS.map((badge) => (
          <span
            key={badge}
            className="rv-badge-verified !normal-case !tracking-normal !text-[12px]"
          >
            <Icon name="check" size={15} />
            <span>{badge}</span>
          </span>
        ))}
      </div>
    </GlassReveal>
  );
}
