import { useState, type ReactNode } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import DevicesOutlinedIcon from "@mui/icons-material/DevicesOutlined";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import FingerprintRoundedIcon from "@mui/icons-material/FingerprintRounded";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import PhonelinkLockOutlinedIcon from "@mui/icons-material/PhonelinkLockOutlined";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import SmsOutlinedIcon from "@mui/icons-material/SmsOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VpnKeyOutlinedIcon from "@mui/icons-material/VpnKeyOutlined";
import { Modern3DTabIcon, RV_EASE, RV_SPRING } from "../../../components/common";
import {
  generateFreshRecoveryCodes,
  maskPhoneMiddle,
  useAuthSecurityStore,
} from "../../../lib/auth-security-store";

export interface SettingsAuthenticationProps {
  onFeedback: (msg: string) => void;
}

type ExpandedMethodRow =
  | "authenticator"
  | "sms"
  | "passkey"
  | "mobile"
  | "recovery"
  | null;

function StatusPill({
  label,
  tone = "neutral",
}: {
  label: string;
  tone?: "green" | "red" | "neutral";
}) {
  const toneClass =
    tone === "green"
      ? "border-[#0d7a3e]/45 text-[#0d7a3e] dark:text-[#34d399] bg-[#0d7a3e]/8"
      : tone === "red"
        ? "border-[#c81e32]/50 text-[#c81e32] bg-[#c81e32]/8"
        : "border-[var(--border-strong)] text-[var(--text-secondary)] bg-black/[0.03] dark:bg-white/[0.05]";

  return (
    <span
      className={`px-2 py-0.5 rounded-full border text-[10.5px] font-bold leading-none whitespace-nowrap ${toneClass}`}
    >
      {label}
    </span>
  );
}

function AuthMethodRow({
  icon,
  iconToneClass,
  title,
  badges,
  description,
  actionLabel,
  onAction,
  expanded,
  children,
}: {
  icon: ReactNode;
  iconToneClass: string;
  title: string;
  badges?: ReactNode;
  description: ReactNode;
  actionLabel: string;
  onAction: () => void;
  expanded?: boolean;
  children?: ReactNode;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="p-4 sm:px-5 sm:py-4 transition-colors hover:bg-[#f8fafc]/80 dark:hover:bg-white/[0.03]">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0 flex-1">
          <span className={`mt-0.5 shrink-0 ${iconToneClass}`}>
            {icon}
          </span>
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <strong className="text-[13.5px] font-bold text-[var(--text-primary)] leading-snug">
                {title}
              </strong>
              {badges}
            </div>
            <p className="text-[12px] text-[var(--text-secondary)] leading-relaxed">
              {description}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onAction}
          aria-expanded={expanded}
          className="h-8 min-w-[74px] px-2.5 rounded-[4px] bg-transparent hover:bg-black/[0.04] dark:hover:bg-white/[0.06] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[12px] font-bold text-[var(--text-primary)] inline-flex items-center justify-center gap-1 cursor-pointer transition rv-pressable shrink-0"
        >
          <span>{actionLabel}</span>
          <ExpandMoreRoundedIcon
            sx={{ fontSize: 15 }}
            className={`text-[var(--text-tertiary)] transition-transform duration-200 ${
              expanded ? "rotate-180" : "rotate-0"
            }`}
          />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {expanded && children && (
          <m.div
            initial={reduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: RV_EASE }}
            className="overflow-hidden"
          >
            <div className="mt-3.5 pt-3.5 border-t border-[var(--border-subtle)] sm:pl-8">
              {children}
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function SettingsAuthenticationView({
  onFeedback,
  compact = false,
}: SettingsAuthenticationProps & { compact?: boolean }) {
  const [security, setSecurity] = useAuthSecurityStore();
  const [expandedRow, setExpandedRow] = useState<ExpandedMethodRow>(null);
  const [revealPhone, setRevealPhone] = useState(false);
  const [newKeyName, setNewKeyName] = useState("");
  const [editingPhone, setEditingPhone] = useState(security.phoneNumber);
  const reduceMotion = useReducedMotion();

  const enabled = security.twoFactorEnabled;

  const toggleMaster2FA = () => {
    const next = !enabled;
    setSecurity({ twoFactorEnabled: next });
    if (!next) setExpandedRow(null);
    onFeedback(
      next
        ? "Two-factor authentication enabled."
        : "Two-factor authentication paused.",
    );
  };

  const toggleRow = (row: Exclude<ExpandedMethodRow, null>) => {
    if (row === "recovery" && expandedRow !== "recovery") {
      setSecurity({ recoveryViewed: true });
    }
    setExpandedRow((prev) => (prev === row ? null : row));
  };

  const addPasskey = () => {
    const label = newKeyName.trim() || `Browser Passkey ${security.passkeys.length + 1}`;
    setSecurity((prev) => ({
      ...prev,
      passkeys: [
        ...prev.passkeys,
        {
          id: `pk-${Date.now()}`,
          name: label,
          addedAt: "Today",
          kind: "Passkey",
        },
      ],
    }));
    setNewKeyName("");
    onFeedback(`Added passkey: ${label}`);
  };

  const removePasskey = (id: string) => {
    setSecurity((prev) => ({
      ...prev,
      passkeys: prev.passkeys.filter((item) => item.id !== id),
    }));
    onFeedback("Removed passkey");
  };

  const savePhone = () => {
    const clean = editingPhone.trim();
    if (clean.replace(/\D/g, "").length < 8) {
      onFeedback("Enter a valid phone number");
      return;
    }
    setSecurity({ phoneNumber: clean, smsConfigured: true });
    onFeedback("SMS verification number updated");
  };

  const copyRecoveryCodes = () => {
    const text = security.recoveryCodes.join("\n");
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(text).catch(() => undefined);
    }
    onFeedback("Recovery codes copied");
  };

  const regenerateCodes = () => {
    setSecurity({
      recoveryCodes: generateFreshRecoveryCodes(),
      recoveryViewed: true,
    });
    onFeedback("Generated new recovery codes");
  };

  return (
    <m.div
      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: RV_EASE }}
      className={`${compact ? "space-y-4" : "max-w-[760px] space-y-5"}`}
    >
      {!compact && (
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Modern3DTabIcon
              name="settingsAuthentication"
              size={26}
              active={enabled}
              className="shrink-0"
            />
            <h2 className="text-[19px] font-bold tracking-[-0.015em] text-[var(--text-primary)] leading-tight truncate">
              Authentication
            </h2>
          </div>
          <StatusPill
            label={enabled ? "2FA Active" : "Disabled"}
            tone={enabled ? "green" : "neutral"}
          />
        </div>
      )}

      <button
        type="button"
        role="switch"
        aria-checked={enabled}
        onClick={toggleMaster2FA}
        className="w-full p-4 sm:px-5 sm:py-4 rounded-[8px] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] bg-white/95 dark:bg-[#161a29]/95 backdrop-blur-md shadow-[0_14px_38px_rgba(15,23,42,0.06)] dark:shadow-[0_18px_44px_rgba(0,0,0,0.4)] flex items-center justify-between gap-4 text-left cursor-pointer transition"
      >
        <div className="flex items-center gap-3 min-w-0">
          <span
            className={`shrink-0 transition-colors ${
              enabled
                ? "text-[#0d7a3e] dark:text-[#34d399]"
                : "text-[var(--text-tertiary)]"
            }`}
          >
            <LockOutlinedIcon sx={{ fontSize: 20 }} />
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <strong className="text-[14px] font-bold text-[var(--text-primary)]">
                Two-factor authentication
              </strong>
              <StatusPill
                label={enabled ? "Active" : "Off"}
                tone={enabled ? "green" : "neutral"}
              />
            </div>
            <span className="block text-[12px] text-[var(--text-secondary)] mt-0.5">
              {enabled
                ? "Manage your passkeys, mobile approval, authenticator app, SMS, and recovery codes."
                : "Enable to unlock passkeys, mobile prompt, authenticator, and recovery controls below."}
            </span>
          </div>
        </div>

        <span
          className={`w-12 h-6 rounded-full p-0.5 transition-colors duration-200 shrink-0 flex items-center ${
            enabled
              ? "bg-[#0d7a3e] justify-end shadow-[0_0_0_3px_rgba(13,122,62,0.14)]"
              : "bg-[#cbd5e1] dark:bg-white/20 justify-start"
          }`}
        >
          <m.span
            layout
            transition={RV_SPRING}
            className="w-5 h-5 rounded-full bg-white shadow-xs"
          />
        </span>
      </button>

      <div className="relative">
        <div
          aria-hidden={!enabled}
          className={`space-y-5 transition-all duration-300 ${
            enabled
              ? "blur-0 opacity-100"
              : "blur-[5px] opacity-55 pointer-events-none select-none"
          }`}
        >
          <div className="space-y-2.5">
            <h3 className="text-[13px] font-bold text-[var(--text-primary)]">
              Two-factor methods
            </h3>

            <div className="divide-y divide-[var(--border-subtle)] rounded-[8px] border border-[var(--border-subtle)] bg-white/95 dark:bg-[#161a29]/95 backdrop-blur-md shadow-[0_14px_38px_rgba(15,23,42,0.06)] dark:shadow-[0_18px_44px_rgba(0,0,0,0.4)] overflow-hidden">
              <AuthMethodRow
                icon={<PhonelinkLockOutlinedIcon sx={{ fontSize: 19 }} />}
                iconToneClass="text-[#1d4ed8] dark:text-[#60a5fa]"
                title="Authenticator app"
                badges={
                  <StatusPill
                    label={security.authenticatorConfigured ? "Configured" : "Off"}
                    tone={security.authenticatorConfigured ? "green" : "neutral"}
                  />
                }
                description="Use an authentication app or browser extension to get two-factor authentication codes when prompted."
                actionLabel={expandedRow === "authenticator" ? "Hide" : "Manage"}
                expanded={expandedRow === "authenticator"}
                onAction={() => toggleRow("authenticator")}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <span className="block text-[10.5px] font-bold uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
                      Setup Key
                    </span>
                    <code className="text-[12.5px] font-bold text-[var(--text-primary)]">
                      RV26 · AUTH · 8492 · KLMN
                    </code>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const next = !security.authenticatorConfigured;
                      setSecurity({ authenticatorConfigured: next });
                      onFeedback(next ? "Authenticator app enabled" : "Authenticator app paused");
                    }}
                    className={`h-9 px-3.5 rounded-[4px] border text-[12px] font-bold cursor-pointer transition rv-pressable ${
                      security.authenticatorConfigured
                        ? "border-[#c81e32]/40 text-[#c81e32] bg-[#c81e32]/8 hover:bg-[#c81e32]/12"
                        : "border-[#0d7a3e]/40 text-[#0d7a3e] dark:text-[#34d399] bg-[#0d7a3e]/8 hover:bg-[#0d7a3e]/12"
                    }`}
                  >
                    {security.authenticatorConfigured ? "Disable" : "Configure"}
                  </button>
                </div>
              </AuthMethodRow>

              <AuthMethodRow
                icon={<SmsOutlinedIcon sx={{ fontSize: 19 }} />}
                iconToneClass="text-[#b45309] dark:text-[#fbbf24]"
                title="SMS/Text message"
                badges={
                  <>
                    <StatusPill
                      label={security.smsConfigured ? "Configured" : "Off"}
                      tone={security.smsConfigured ? "green" : "neutral"}
                    />
                    <StatusPill label="Less secure" tone="red" />
                  </>
                }
                description={
                  <>
                    We advise using an authenticator or passkey over SMS when possible. You will
                    receive one-time codes at this phone number:{" "}
                    <span className="font-bold text-[var(--text-primary)] tabular">
                      {revealPhone ? security.phoneNumber : maskPhoneMiddle(security.phoneNumber)}
                    </span>{" "}
                    <button
                      type="button"
                      onClick={() => setRevealPhone((v) => !v)}
                      aria-label={revealPhone ? "Mask phone number" : "Reveal phone number"}
                      className="inline-flex align-middle items-center text-[var(--text-tertiary)] hover:text-[var(--text-primary)] bg-transparent border-0 p-0 cursor-pointer"
                    >
                      {revealPhone ? (
                        <VisibilityOutlinedIcon sx={{ fontSize: 15 }} />
                      ) : (
                        <VisibilityOffOutlinedIcon sx={{ fontSize: 15 }} />
                      )}
                    </button>
                  </>
                }
                actionLabel={expandedRow === "sms" ? "Hide" : "Manage"}
                expanded={expandedRow === "sms"}
                onAction={() => toggleRow("sms")}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="tel"
                    value={editingPhone}
                    onChange={(e) => setEditingPhone(e.target.value)}
                    aria-label="SMS phone number"
                    className="h-9 px-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[12.5px] font-medium text-[var(--text-primary)] outline-none focus:border-[#0d7a3e]"
                  />
                  <button
                    type="button"
                    onClick={savePhone}
                    className="h-9 px-3.5 rounded-[4px] bg-[#0d7a3e] hover:bg-[#096030] text-white text-[12px] font-bold border-0 cursor-pointer transition rv-pressable"
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const next = !security.smsConfigured;
                      setSecurity({ smsConfigured: next });
                      onFeedback(next ? "SMS fallback enabled" : "SMS fallback disabled");
                    }}
                    className="h-9 px-3.5 rounded-[4px] bg-transparent border border-[var(--border-strong)] hover:border-[var(--text-primary)] text-[12px] font-bold text-[var(--text-secondary)] cursor-pointer transition"
                  >
                    {security.smsConfigured ? "Turn off" : "Turn on"}
                  </button>
                </div>
              </AuthMethodRow>

              <AuthMethodRow
                icon={<FingerprintRoundedIcon sx={{ fontSize: 20 }} />}
                iconToneClass="text-[#0d7a3e] dark:text-[#34d399]"
                title="Passkeys & Security keys"
                badges={
                  <>
                    <StatusPill
                      label={security.passkeys.length > 0 ? "Configured" : "None"}
                      tone={security.passkeys.length > 0 ? "green" : "neutral"}
                    />
                    <StatusPill
                      label={`${security.passkeys.length} ${
                        security.passkeys.length === 1 ? "key" : "keys"
                      }`}
                    />
                  </>
                }
                description="Passkeys and WebAuthn security keys provide phishing-resistant biometric or hardware authentication."
                actionLabel={expandedRow === "passkey" ? "Done" : "Edit"}
                expanded={expandedRow === "passkey"}
                onAction={() => toggleRow("passkey")}
              >
                <div className="space-y-3">
                  <div className="divide-y divide-[var(--border-subtle)]">
                    {security.passkeys.map((key) => (
                      <div
                        key={key.id}
                        className="flex items-center justify-between gap-2 py-2 first:pt-0 last:pb-0"
                      >
                        <div className="min-w-0">
                          <strong className="block text-[12.5px] font-bold text-[var(--text-primary)] truncate">
                            {key.name}
                          </strong>
                          <span className="block text-[11px] text-[var(--text-tertiary)]">
                            {key.kind} · Added {key.addedAt}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => removePasskey(key.id)}
                          aria-label={`Remove ${key.name}`}
                          className="w-8 h-8 rounded-[4px] bg-transparent hover:bg-[#c81e32]/10 text-[var(--text-tertiary)] hover:text-[#c81e32] grid place-items-center border-0 cursor-pointer transition"
                        >
                          <DeleteOutlineRoundedIcon sx={{ fontSize: 16 }} />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 pt-0.5">
                    <input
                      type="text"
                      value={newKeyName}
                      onChange={(e) => setNewKeyName(e.target.value)}
                      placeholder="Passkey name (e.g. Windows Hello)"
                      className="flex-1 min-w-0 h-9 px-3 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[12px] text-[var(--text-primary)] outline-none focus:border-[#0d7a3e]"
                    />
                    <button
                      type="button"
                      onClick={addPasskey}
                      className="h-9 px-3.5 rounded-[4px] bg-[#0d7a3e] hover:bg-[#096030] text-white text-[12px] font-bold inline-flex items-center gap-1 border-0 cursor-pointer shrink-0 transition rv-pressable"
                    >
                      <AddRoundedIcon sx={{ fontSize: 15 }} />
                      <span>Add passkey</span>
                    </button>
                  </div>
                </div>
              </AuthMethodRow>

              <AuthMethodRow
                icon={<DevicesOutlinedIcon sx={{ fontSize: 19 }} />}
                iconToneClass="text-[#0d7a3e] dark:text-[#34d399]"
                title="Realty Vids Mobile"
                badges={
                  <>
                    <StatusPill
                      label={security.mobileConfigured ? "Configured" : "Off"}
                      tone={security.mobileConfigured ? "green" : "neutral"}
                    />
                    <StatusPill
                      label={`${security.mobileDevices.length} ${
                        security.mobileDevices.length === 1 ? "device" : "devices"
                      }`}
                    />
                  </>
                }
                description="Realty Vids Mobile can be used for two-factor authentication by approving sign-in prompts on your trusted device."
                actionLabel={expandedRow === "mobile" ? "Hide" : "Show"}
                expanded={expandedRow === "mobile"}
                onAction={() => toggleRow("mobile")}
              >
                <div className="divide-y divide-[var(--border-subtle)]">
                  {security.mobileDevices.map((dev) => (
                    <div
                      key={dev.id}
                      className="flex items-center justify-between gap-2 py-2 first:pt-0 last:pb-0"
                    >
                      <div className="min-w-0">
                        <strong className="block text-[12.5px] font-bold text-[var(--text-primary)] truncate">
                          {dev.name}
                        </strong>
                        <span className="block text-[11px] text-[var(--text-tertiary)]">
                          {dev.location} · {dev.lastActive}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          const next = !security.mobileConfigured;
                          setSecurity({ mobileConfigured: next });
                          onFeedback(next ? "Mobile approvals active" : "Mobile approvals paused");
                        }}
                        className="h-7 px-2.5 rounded-[4px] bg-transparent border border-[var(--border-strong)] hover:border-[var(--text-primary)] text-[11px] font-bold text-[var(--text-secondary)] cursor-pointer transition"
                      >
                        {security.mobileConfigured ? "Pause" : "Enable"}
                      </button>
                    </div>
                  ))}
                </div>
              </AuthMethodRow>
            </div>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-[13px] font-bold text-[var(--text-primary)]">
              Recovery options
            </h3>

            <div className="rounded-[8px] border border-[var(--border-subtle)] bg-white/95 dark:bg-[#161a29]/95 backdrop-blur-md shadow-[0_14px_38px_rgba(15,23,42,0.06)] dark:shadow-[0_18px_44px_rgba(0,0,0,0.4)] overflow-hidden">
              <AuthMethodRow
                icon={<VpnKeyOutlinedIcon sx={{ fontSize: 19 }} />}
                iconToneClass="text-[#c81e32]"
                title="Recovery codes"
                badges={
                  <StatusPill
                    label={security.recoveryViewed ? "Viewed" : "Ready"}
                    tone={security.recoveryViewed ? "green" : "neutral"}
                  />
                }
                description="Recovery codes can be used to access your account in the event you lose access to your device and cannot receive two-factor authentication codes."
                actionLabel={expandedRow === "recovery" ? "Hide" : "View"}
                expanded={expandedRow === "recovery"}
                onAction={() => toggleRow("recovery")}
              >
                <div className="space-y-3">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-2 py-1">
                    {security.recoveryCodes.map((code) => (
                      <code
                        key={code}
                        className="text-[12.5px] font-bold tracking-[0.04em] text-[var(--text-primary)] tabular"
                      >
                        {code}
                      </code>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={copyRecoveryCodes}
                      className="h-8 px-3 rounded-[4px] bg-transparent border border-[var(--border-strong)] hover:border-[var(--text-primary)] text-[12px] font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5 cursor-pointer transition rv-pressable"
                    >
                      <ContentCopyRoundedIcon sx={{ fontSize: 14 }} />
                      <span>Copy all</span>
                    </button>
                    <button
                      type="button"
                      onClick={regenerateCodes}
                      className="h-8 px-3 rounded-[4px] bg-transparent border border-[var(--border-subtle)] hover:border-[#c81e32] text-[12px] font-bold text-[var(--text-secondary)] hover:text-[#c81e32] inline-flex items-center gap-1.5 cursor-pointer transition"
                    >
                      <RefreshRoundedIcon sx={{ fontSize: 14 }} />
                      <span>Regenerate</span>
                    </button>
                  </div>
                </div>
              </AuthMethodRow>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {!enabled && (
            <m.div
              initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2, ease: RV_EASE }}
              className="absolute inset-0 z-[5] flex items-center justify-center p-4"
            >
              <div className="rounded-[8px] bg-white/95 dark:bg-[#161a29]/95 backdrop-blur-md border border-[var(--border-subtle)] shadow-[0_18px_46px_rgba(15,23,42,0.14)] dark:shadow-[0_22px_52px_rgba(0,0,0,0.52)] px-6 py-5 text-center max-w-[340px] space-y-3">
                <Modern3DTabIcon
                  name="settingsAuthentication"
                  size={32}
                  active={false}
                  className="mx-auto"
                />
                <div className="space-y-1">
                  <strong className="block text-[14px] font-bold text-[var(--text-primary)]">
                    2FA controls are locked
                  </strong>
                  <span className="block text-[12px] text-[var(--text-secondary)] leading-relaxed">
                    Turn on Two-factor authentication above to configure passkeys, mobile approval, authenticator, and SMS.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={toggleMaster2FA}
                  className="h-9 px-5 rounded-[4px] bg-[#0d7a3e] hover:bg-[#096030] text-white text-[12.5px] font-bold border-0 cursor-pointer shadow-[0_8px_20px_rgba(13,122,62,0.22)] transition rv-pressable"
                >
                  Turn On 2FA
                </button>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </m.div>
  );
}
