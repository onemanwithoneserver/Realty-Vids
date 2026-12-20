import { AnimatePresence, m } from "framer-motion";
import { Icon, Modern3DTabIcon, RV_EASE, RV_SPRING } from "../../../components/common";
import {
  ModernSelectDropdown,
  UploadedImagePreview,
} from "../07-project-configuration/data";
import {
  ACCOUNT_ROLES,
  RERA_AUTHORITY_OPTIONS,
  ReraCloudUploadIcon,
  useSettingsReraVerificationState,
  type SettingsReraVerificationProps,
} from "./data";

function MobileToggleRow({
  label,
  checked,
  onToggle,
}: {
  label: string;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onToggle}
      className="w-full py-3 flex items-center justify-between gap-3 text-left"
    >
      <span className="text-[13px] font-medium text-[var(--text-primary)]">{label}</span>
      <span
        className={`w-10 h-5.5 rounded-full p-0.5 transition-colors shrink-0 flex items-center ${
          checked
            ? "bg-[#c81e32] justify-end"
            : "bg-[#cbd5e1] dark:bg-white/20 justify-start"
        }`}
      >
        <m.span
          layout
          transition={RV_SPRING}
          className="w-4.5 h-4.5 rounded-full bg-white shadow-sm"
        />
      </span>
    </button>
  );
}

export function MobileSettingsReraVerification({ onFeedback }: SettingsReraVerificationProps) {
  const s = useSettingsReraVerificationState(onFeedback);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10.5px] font-medium uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
          Account Type
        </span>
        <span className="h-6.5 px-2.5 rounded-full bg-[#ecfdf5] dark:bg-[#0d7a3e]/20 border border-[#0d7a3e]/20 text-[#0d7a3e] dark:text-[#4ade80] text-[11px] font-medium inline-flex items-center gap-1">
          <Icon name="verified" size={12} />
          <span>Verified</span>
        </span>
      </div>

      <div role="radiogroup" aria-label="Account type" className="space-y-2">
        {ACCOUNT_ROLES.map((item) => {
          const active = s.role === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => s.selectRole(item.id, item.label)}
              className={`w-full px-3.5 py-3 rounded-[10px] border flex items-center justify-between gap-3 text-left transition ${
                active
                  ? "bg-[#c81e32]/[0.04] border-[#c81e32]"
                  : "bg-white dark:bg-[#141724] border-[var(--border-subtle)]"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <Modern3DTabIcon name={item.icon3d} active={active} size={22} />
                <span
                  className={`text-[13px] font-medium truncate ${
                    active ? "text-[#c81e32]" : "text-[var(--text-primary)]"
                  }`}
                >
                  {item.label}
                </span>
              </div>
              <span
                className={`w-4.5 h-4.5 rounded-full border-2 grid place-items-center shrink-0 ${
                  active ? "border-[#c81e32]" : "border-[var(--border-strong)]"
                }`}
              >
                {active && (
                  <m.span
                    layoutId="rera-role-dot-mobile"
                    transition={RV_SPRING}
                    className="w-2 h-2 rounded-full bg-[#c81e32]"
                  />
                )}
              </span>
            </button>
          );
        })}
      </div>

      <div className="pt-3.5 border-t border-[var(--border-subtle)] space-y-2.5">
        <span className="block text-[10.5px] font-medium uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
          Credential Details
        </span>

        <div className="space-y-2.5">
          <div>
            <label className="block text-[10.5px] font-medium uppercase tracking-[0.05em] text-[var(--text-tertiary)] mb-1">
              Authority
            </label>
            <ModernSelectDropdown
              value={s.authority}
              options={RERA_AUTHORITY_OPTIONS}
              onChange={s.setAuthority}
              compact
              ariaLabel="RERA authority"
            />
          </div>

          <div>
            <label className="block text-[10.5px] font-medium uppercase tracking-[0.05em] text-[var(--text-tertiary)] mb-1">
              Registration ID
            </label>
            <input
              value={s.reraNumber}
              onChange={(e) => s.setReraNumber(e.target.value)}
              placeholder="e.g. A51900012345"
              className="w-full h-9 px-3 rounded-[8px] bg-[#f4f6f9] dark:bg-white/[0.05] border border-transparent focus:bg-white dark:focus:bg-[#141724] focus:border-[#c81e32] text-[12.5px] text-[var(--text-primary)] tabular placeholder:text-[var(--text-tertiary)] focus:outline-none transition"
            />
          </div>

          <div className="space-y-2.5">
            <label className="w-full h-9.5 px-3 rounded-[8px] bg-[#f4f6f9] dark:bg-white/[0.05] border border-transparent text-[12px] font-medium text-[var(--text-primary)] inline-flex items-center justify-center gap-1.5 cursor-pointer">
              <ReraCloudUploadIcon size={15} />
              <span>Upload Certificate</span>
              <input
                type="file"
                accept="image/*,.pdf"
                className="hidden"
                onChange={(e) => {
                  s.uploadCertificate(e.target.files?.[0]);
                  e.target.value = "";
                }}
              />
            </label>

            <AnimatePresence>
              {s.certificatePreview && (
                <m.div
                  key="mobile-cert-preview"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.15, ease: RV_EASE }}
                >
                  <UploadedImagePreview
                    src={s.certificatePreview}
                    alt={s.certificateName || "Certificate preview"}
                    onRemove={s.removeCertificate}
                    className="w-full h-36"
                  />
                </m.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={s.saveRera}
            className="w-full h-9 rounded-full bg-[#c81e32] text-white text-[12px] font-medium rv-pressable"
          >
            Save Credential
          </button>
        </div>
      </div>

      <div className="pt-1 border-t border-[var(--border-subtle)] divide-y divide-[var(--border-subtle)]">
        <MobileToggleRow
          label="Show Verified Badge"
          checked={s.showBadgePublicly}
          onToggle={() => {
            s.setShowBadgePublicly((v) => {
              onFeedback(!v ? "Badge visible" : "Badge hidden");
              return !v;
            });
          }}
        />
        <MobileToggleRow
          label="Walkthrough Insights"
          checked={s.leadDesk}
          onToggle={() => {
            s.setLeadDesk((v) => {
              onFeedback(!v ? "Analytics enabled" : "Analytics paused");
              return !v;
            });
          }}
        />
      </div>
    </div>
  );
}
