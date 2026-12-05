import { useViewport } from "../../../lib/viewport";
import { formatRadiusKm, GlassReveal, Icon } from "../../../components/common";
import { ACCOUNT_DETAILS, PROFILE_VERIFICATIONS, type ProfileAccountProps } from "./data";

export function MobileProfileAccount({ onEditLocation }: ProfileAccountProps) {
  const { locationLabel, radiusKm } = useViewport();

  return (
    <GlassReveal className="ios-card p-4 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <span className="ios-eyebrow">Account</span>
          <h2 className="ios-section-title text-[18px] mt-0.5">Personal Dossier</h2>
        </div>
        <button
          type="button"
          onClick={onEditLocation}
          className="h-8 px-3 rounded-full rv-glass-pill inline-flex items-center gap-1.5 text-[12px] font-semibold text-[var(--text-primary)] tabular rv-pressable"
        >
          <Icon name="pin" size={15} className="text-[var(--accent)]" />
          <span>
            {locationLabel} · {formatRadiusKm(radiusKm)}
          </span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-2.5">
        {ACCOUNT_DETAILS.map((item) => (
          <div
            key={item.label}
            className="p-3 rounded-[4px] rv-glass-tile flex items-center justify-between gap-3"
          >
            <span className="ios-label shrink-0">{item.label}</span>
            <strong className="text-[13px] font-bold text-[var(--text-primary)] truncate tabular text-right">
              {item.value}
            </strong>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-1.5">
        {PROFILE_VERIFICATIONS.map((badge) => (
          <span
            key={badge}
            className="rv-badge-verified !normal-case !tracking-normal !text-[11px]"
          >
            <Icon name="check" size={14} />
            <span>{badge}</span>
          </span>
        ))}
      </div>
    </GlassReveal>
  );
}
