import { m } from "framer-motion";
import { Icon, RV_EASE } from "../../../components/common";
import { formatFileSize } from "../data";
import { UPLOAD_STAGES, type UploadFlightStageProps } from "./data";

export function DesktopUploadFlightStage({
  progress,
  fileName,
  fileSize,
  title,
  onBrowseHome,
}: UploadFlightStageProps) {
  const safeProgress = Math.max(0, Math.min(100, progress));

  return (
    <m.div
      key="uploading-stage"
      initial={{ opacity: 0, y: 14, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.985 }}
      transition={{ duration: 0.3, ease: RV_EASE }}
      className="bg-white dark:bg-[var(--bg-elevated)] rounded-[4px] border border-[var(--border-subtle)] shadow-[var(--shadow-md)] p-8 lg:p-10 space-y-7"
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <div className="relative shrink-0">
            <m.span
              aria-hidden="true"
              animate={{ scale: [1, 1.32, 1], opacity: [0.35, 0, 0.35] }}
              transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 rounded-[4px] border border-[#c81e32]/45 pointer-events-none"
            />
            <m.div
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="w-12 h-12 rounded-[4px] bg-white border border-[#e2e8f0] shadow-[0_4px_14px_rgba(15,23,42,0.08)] text-[#c81e32] grid place-items-center"
            >
              <svg
                width={21}
                height={21}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
            </m.div>
          </div>

          <div className="min-w-0 space-y-1">
            <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
              <span>{safeProgress >= 100 ? "Finishing" : "Uploading"}</span>
            </span>
            <h2 className="text-[24px] font-bold tracking-[-0.025em] text-[var(--text-primary)]">
              Publishing your film
            </h2>
          </div>
        </div>

        <m.span
          key={safeProgress}
          initial={{ scale: 0.96 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.14 }}
          className="text-[38px] font-bold tracking-[-0.03em] text-[var(--text-primary)] tabular leading-none shrink-0"
        >
          {safeProgress}
          <span className="text-[16px] text-[var(--accent)] ml-0.5">%</span>
        </m.span>
      </div>

      <div className="space-y-3">
        <div className="relative h-2.5 w-full rounded-full bg-[#e2e8f0] dark:bg-white/10 overflow-hidden">
          <m.div
            initial={{ width: "0%" }}
            animate={{ width: `${safeProgress}%` }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="h-full rounded-full bg-[#c81e32] dark:bg-[var(--accent)] relative"
          >
            {safeProgress > 4 && safeProgress < 100 && (
              <m.span
                aria-hidden="true"
                animate={{ opacity: [0.45, 1, 0.45] }}
                transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
                className="absolute right-0.5 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-white"
              />
            )}
          </m.div>
        </div>

        <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-[var(--text-tertiary)]">
          <span className="truncate">{fileName}</span>
          <span className="shrink-0 tabular">{safeProgress}% complete</span>
        </div>

        <div className="grid grid-cols-4 gap-2 pt-1">
          {UPLOAD_STAGES.map((stage, idx) => {
            const nextThreshold = UPLOAD_STAGES[idx + 1]?.threshold ?? 100;
            const completed = safeProgress >= nextThreshold;
            const active = !completed && safeProgress >= stage.threshold;
            return (
              <div
                key={stage.id}
                className={`px-2.5 py-2 rounded-[4px] border flex items-center gap-2 transition-colors ${
                  completed
                    ? "bg-[#ecfdf5] dark:bg-[#10b981]/12 border-[#0d7a3e]/25 dark:border-[#10b981]/30"
                    : active
                      ? "bg-[#fff5f6] dark:bg-[var(--accent-soft)] border-[#c81e32]/30 dark:border-[var(--accent-border)]"
                      : "bg-[#f8fafc] dark:bg-white/[0.03] border-[var(--border-subtle)]"
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-full bg-white border shadow-[0_1px_4px_rgba(15,23,42,0.08)] grid place-items-center shrink-0 ${
                    completed
                      ? "border-[#0d7a3e]/30 text-[#0d7a3e]"
                      : active
                        ? "border-[#c81e32]/35 text-[#c81e32]"
                        : "border-[#e2e8f0] text-[#94a3b8]"
                  }`}
                >
                  {completed ? (
                    <Icon name="check" size={11} />
                  ) : (
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        active ? "bg-[#c81e32] animate-pulse" : "bg-[#cbd5e1]"
                      }`}
                    />
                  )}
                </span>
                <span
                  className={`text-[11px] font-bold truncate ${
                    completed
                      ? "text-[#0d7a3e] dark:text-[#34d399]"
                      : active
                        ? "text-[var(--accent)]"
                        : "text-[var(--text-tertiary)]"
                  }`}
                >
                  {stage.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3 text-[12px] text-[var(--text-secondary)]">
        <span className="truncate font-medium">
          {title || fileName} · {formatFileSize(fileSize)}
        </span>
        {onBrowseHome && (
          <button
            type="button"
            onClick={onBrowseHome}
            className="h-9 px-4 rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-strong)] text-[12px] font-bold text-[var(--text-primary)] hover:border-[var(--accent-border)] hover:text-[var(--accent)] inline-flex items-center gap-1.5 cursor-pointer transition rv-pressable"
          >
            <span>Continue on Home Screen</span>
            <Icon name="arrow" size={13} />
          </button>
        )}
      </div>
    </m.div>
  );
}
