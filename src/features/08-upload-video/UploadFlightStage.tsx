import { m } from "framer-motion";
import { Icon, RV_EASE } from "../../components/common";
import { formatFileSize } from "./data";

function getUploadStageCopy(progress: number): string {
  if (progress < 30) return "Uploading video stream…";
  if (progress < 65) return "Optimizing playback frames…";
  if (progress < 90) return "Connecting property details…";
  return "Finalizing release…";
}

export function UploadFlightStage({
  phase,
  progress,
  fileName,
  fileSize,
  title,
  onBrowseHome,
  compact = false,
}: {
  phase: "uploading" | "blast";
  progress: number;
  fileName: string;
  fileSize: number;
  title: string;
  onBrowseHome?: () => void;
  compact?: boolean;
}) {
  if (phase === "blast") {
    return (
      <m.div
        key="blast-stage"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25, ease: RV_EASE }}
        className={`bg-white dark:bg-[var(--bg-elevated)] rounded-[4px] border border-[var(--border-subtle)] shadow-[var(--shadow-sm)] flex flex-col items-center justify-center text-center ${
          compact ? "min-h-[260px] p-6 space-y-4" : "min-h-[340px] p-10 space-y-5"
        }`}
      >
        <div className="relative flex items-center justify-center">
          <m.span
            initial={{ scale: 0.8, opacity: 0.5 }}
            animate={{ scale: 1.5, opacity: 0 }}
            transition={{ duration: 0.7, ease: RV_EASE }}
            className="absolute w-14 h-14 rounded-full border-2 border-[#10b981] pointer-events-none"
          />
          <m.div
            initial={{ scale: 0.75, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, ease: RV_EASE }}
            className="w-14 h-14 rounded-full bg-[#0d7a3e] dark:bg-[#10b981] text-white dark:text-[#052e16] grid place-items-center"
          >
            <Icon name="check" size={26} />
          </m.div>
        </div>

        <div className="space-y-1">
          <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#0d7a3e] dark:text-[#34d399]">
            Upload Complete
          </span>
          <h2
            className={`${
              compact ? "text-[20px]" : "text-[26px]"
            } font-bold tracking-[-0.025em] text-[var(--text-primary)]`}
          >
            Film Live on Home Feed
          </h2>
          <p className="text-[13px] text-[var(--text-secondary)] max-w-[380px] mx-auto truncate">
            {title || fileName}
          </p>
        </div>
      </m.div>
    );
  }

  return (
    <m.div
      key="uploading-stage"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.24, ease: RV_EASE }}
      className={`bg-white dark:bg-[var(--bg-elevated)] rounded-[4px] border border-[var(--border-subtle)] shadow-[var(--shadow-sm)] ${
        compact ? "p-5 space-y-5" : "p-8 lg:p-10 space-y-7"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 space-y-1">
          <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
            <span>Uploading</span>
          </span>
          <h2
            className={`${
              compact ? "text-[19px]" : "text-[24px]"
            } font-bold tracking-[-0.025em] text-[var(--text-primary)]`}
          >
            Publishing your film
          </h2>
          <p className="text-[13px] text-[var(--text-secondary)]">{getUploadStageCopy(progress)}</p>
        </div>

        <span
          className={`${
            compact ? "text-[28px]" : "text-[38px]"
          } font-bold tracking-[-0.03em] text-[var(--text-primary)] tabular leading-none shrink-0`}
        >
          {progress}
          <span className="text-[16px] text-[var(--accent)] ml-0.5">%</span>
        </span>
      </div>

      <div className="space-y-2.5">
        <div className="h-2 w-full rounded-full bg-[#e2e8f0] dark:bg-white/10 overflow-hidden">
          <m.div
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.18, ease: "linear" }}
            className="h-full rounded-full bg-[#c81e32]"
          />
        </div>

        <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-[var(--text-tertiary)]">
          <span className="truncate">{fileName}</span>
          <span className="shrink-0 tabular">{progress}% complete</span>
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
            className="h-9 px-4 rounded-full bg-[#f8fafc] dark:bg-white/5 border border-[var(--border-strong)] text-[12px] font-bold text-[var(--text-primary)] hover:border-[var(--accent-border)] hover:text-[var(--accent)] inline-flex items-center gap-1.5 cursor-pointer transition rv-pressable"
          >
            <span>Continue on Home Screen</span>
            <Icon name="arrow" size={13} />
          </button>
        )}
      </div>
    </m.div>
  );
}
