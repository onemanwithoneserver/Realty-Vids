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

function ToggleRow({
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
      className="w-full py-3.5 flex items-center justify-between gap-4 text-left cursor-pointer group"
    >
      <span className="text-[13.5px] font-medium text-[var(--text-primary)] group-hover:text-[#c81e32] transition">
        {label}
      </span>
      <span
        className={`w-10.5 h-6 rounded-full p-0.5 transition-colors shrink-0 flex items-center ${
          checked
            ? "bg-[#c81e32] justify-end"
            : "bg-[#cbd5e1] dark:bg-white/20 justify-start"
        }`}
      >
        <m.span
          layout
          transition={RV_SPRING}
          className="w-5 h-5 rounded-full bg-white shadow-sm"
        />
      </span>
    </button>
  );
}

export function DesktopSettingsReraVerification({ onFeedback }: SettingsReraVerificationProps) {
  const s = useSettingsReraVerificationState(onFeedback);

  return (
    <div className="max-w-[700px] space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
          RERA &amp; Verification
        </h2>

        <span className="h-7.5 px-3 rounded-full bg-[#ecfdf5] dark:bg-[#0d7a3e]/20 border border-[#0d7a3e]/20 text-[#0d7a3e] dark:text-[#4ade80] text-[11.5px] font-medium inline-flex items-center gap-1.5">
          <Icon name="verified" size={14} />
          <span>Verified</span>
        </span>
      </div>

      <div className="space-y-2.5">
        <span className="block text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
          Account Type
        </span>
        <div
          role="radiogroup"
          aria-label="Account type"
          className="grid grid-cols-1 md:grid-cols-3 gap-3"
        >
          {ACCOUNT_ROLES.map((item) => {
            const active = s.role === item.id;
            return (
              <m.button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={active}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.985 }}
                transition={RV_SPRING}
                onClick={() => s.selectRole(item.id, item.label)}
                className={`p-4 rounded-[10px] border text-left cursor-pointer transition flex flex-col gap-3 ${
                  active
                    ? "bg-[#c81e32]/[0.04] border-[#c81e32] shadow-[0_8px_20px_rgba(200,30,50,0.09)]"
                    : "bg-white dark:bg-[#141724] border-[var(--border-subtle)] hover:border-[var(--border-strong)] shadow-[0_2px_10px_rgba(15,23,42,0.04)]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <Modern3DTabIcon name={item.icon3d} active={active} size={26} />
                  <span
                    className={`w-4.5 h-4.5 rounded-full border-2 grid place-items-center shrink-0 transition ${
                      active ? "border-[#c81e32]" : "border-[var(--border-strong)]"
                    }`}
                  >
                    {active && (
                      <m.span
                        layoutId="rera-role-dot-desktop"
                        transition={RV_SPRING}
                        className="w-2 h-2 rounded-full bg-[#c81e32]"
                      />
                    )}
                  </span>
                </div>
                <span
                  className={`text-[13px] font-medium leading-snug ${
                    active ? "text-[#c81e32]" : "text-[var(--text-primary)]"
                  }`}
                >
                  {item.label}
                </span>
              </m.button>
            );
          })}
        </div>
      </div>

      <div className="pt-5 border-t border-[var(--border-subtle)] space-y-3.5">
        <span className="block text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
          Credential Details
        </span>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
          <div className="md:col-span-4 space-y-1.5">
            <label className="block text-[11px] font-medium uppercase tracking-[0.05em] text-[var(--text-tertiary)]">
              Authority
            </label>
            <ModernSelectDropdown
              value={s.authority}
              options={RERA_AUTHORITY_OPTIONS}
              onChange={s.setAuthority}
              ariaLabel="RERA authority"
            />
          </div>

          <div className="md:col-span-6 space-y-1.5">
            <label className="block text-[11px] font-medium uppercase tracking-[0.05em] text-[var(--text-tertiary)]">
              Registration ID
            </label>
            <input
              value={s.reraNumber}
              onChange={(e) => s.setReraNumber(e.target.value)}
              placeholder="e.g. A51900012345"
              className="w-full h-10 px-3.5 rounded-[8px] bg-[#f4f6f9] dark:bg-white/[0.05] border border-transparent focus:bg-white dark:focus:bg-[#141724] focus:border-[#c81e32] text-[13px] text-[var(--text-primary)] tabular placeholder:text-[var(--text-tertiary)] focus:outline-none transition"
            />
          </div>

          <div className="md:col-span-2">
            <button
              type="button"
              onClick={s.saveRera}
              className="w-full h-10 px-4 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white text-[12.5px] font-medium cursor-pointer transition rv-pressable shadow-[0_4px_14px_rgba(200,30,50,0.22)]"
            >
              Save
            </button>
          </div>
        </div>

        <div className="pt-1 space-y-2.5">
          <label className="h-10 px-4 rounded-[8px] bg-[#f4f6f9] dark:bg-white/[0.05] hover:border-[#c81e32] border border-transparent text-[12.5px] font-medium text-[var(--text-primary)] inline-flex items-center gap-2 cursor-pointer transition">
            <ReraCloudUploadIcon size={16} />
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
                key="cert-preview"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: RV_EASE }}
              >
                <UploadedImagePreview
                  src={s.certificatePreview}
                  alt={s.certificateName || "Certificate preview"}
                  onRemove={s.removeCertificate}
                  className="w-56 h-28"
                />
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="pt-2 border-t border-[var(--border-subtle)] divide-y divide-[var(--border-subtle)]">
        <ToggleRow
          label="Show Verified Badge on Profile"
          checked={s.showBadgePublicly}
          onToggle={() => {
            s.setShowBadgePublicly((v) => {
              onFeedback(!v ? "Verified badge visible on profile" : "Verified badge hidden");
              return !v;
            });
          }}
        />
        <ToggleRow
          label="Walkthrough Insights & Lead Desk"
          checked={s.leadDesk}
          onToggle={() => {
            s.setLeadDesk((v) => {
              onFeedback(!v ? "Walkthrough analytics enabled" : "Walkthrough analytics paused");
              return !v;
            });
          }}
        />
      </div>
    </div>
  );
}
