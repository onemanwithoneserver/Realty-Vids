import { m } from "framer-motion";
import { Icon, RV_EASE } from "../../components/common";
import { formatFileSize } from "./data";

function VideoFileSymbol({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6.5 2.75H13.75L18.5 7.5V19.25C18.5 20.3546 17.6046 21.25 16.5 21.25H6.5C5.39543 21.25 4.5 20.3546 4.5 19.25V4.75C4.5 3.64543 5.39543 2.75 6.5 2.75Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M13.5 2.75V7.75H18.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M10 11.25L14.5 13.75L10 16.25V11.25Z" fill="currentColor" />
    </svg>
  );
}

const BLAST_PARTICLES = Array.from({ length: 24 }, (_, idx) => {
  const angle = (idx / 24) * Math.PI * 2;
  const ring = idx % 2 === 0 ? 115 : 78;
  const jitter = (idx % 3) * 14;
  const dist = ring + jitter;
  const colors = ["#e11d48", "#fb7185", "#f59e0b", "#10b981", "#fda4af", "#ffffff"];
  return {
    id: idx,
    x: Math.cos(angle) * dist,
    y: Math.sin(angle) * dist,
    size: idx % 3 === 0 ? 9 : idx % 3 === 1 ? 6 : 11,
    color: colors[idx % colors.length],
    rotate: (idx * 37) % 360,
    isRay: idx % 3 === 2,
  };
});

function getUploadStageCopy(progress: number): string {
  if (progress < 25) return "Securing master video stream…";
  if (progress < 55) return "Optimizing 4K HDR playback frames…";
  if (progress < 85) return "Binding verified property address & channel…";
  return "Finalizing premiere on Realty Vids…";
}

export function UploadFlightStage({
  phase,
  progress,
  fileName,
  fileSize,
  title,
  compact = false,
}: {
  phase: "uploading" | "blast";
  progress: number;
  fileName: string;
  fileSize: number;
  title: string;
  compact?: boolean;
}) {
  if (phase === "blast") {
    return (
      <m.div
        key="blast-stage"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 1.04 }}
        transition={{ duration: 0.28, ease: RV_EASE }}
        className={`ios-card rounded-[4px] relative overflow-hidden flex flex-col items-center justify-center text-center ${
          compact ? "min-h-[340px] p-6" : "min-h-[430px] p-12"
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(225,29,72,0.18),rgba(16,185,129,0.08)_42%,transparent_72%)]"
        />

        <div className="relative flex items-center justify-center w-52 h-52">
          {[0, 0.12, 0.24].map((delay, ringIdx) => (
            <m.span
              key={ringIdx}
              initial={{ scale: 0.25, opacity: 0.95 }}
              animate={{ scale: 2.5 + ringIdx * 0.35, opacity: 0 }}
              transition={{ duration: 0.85, delay, ease: RV_EASE }}
              className={`absolute w-20 h-20 rounded-full border-2 pointer-events-none ${
                ringIdx === 0
                  ? "border-[var(--accent)]"
                  : ringIdx === 1
                    ? "border-[#f59e0b]"
                    : "border-[var(--emerald)]"
              }`}
            />
          ))}

          {BLAST_PARTICLES.map((p) => (
            <m.span
              key={p.id}
              initial={{ x: 0, y: 0, scale: 0.2, opacity: 1, rotate: 0 }}
              animate={{
                x: p.x * (compact ? 0.78 : 1.05),
                y: p.y * (compact ? 0.78 : 1.05),
                scale: [0.2, 1.15, 0],
                opacity: [1, 1, 0],
                rotate: p.rotate + 160,
              }}
              transition={{ duration: 0.92, ease: [0.16, 1, 0.3, 1] }}
              style={{
                width: p.isRay ? 4 : p.size,
                height: p.isRay ? 14 : p.size,
                backgroundColor: p.color,
              }}
              className={`absolute pointer-events-none shadow-sm ${
                p.isRay ? "rounded-full" : "rounded-[2px]"
              }`}
            />
          ))}

          <m.div
            initial={{ scale: 0.4, rotate: -18 }}
            animate={{ scale: [0.4, 1.18, 1], rotate: 0 }}
            transition={{ duration: 0.55, ease: RV_EASE }}
            className="relative z-10 w-20 h-20 rounded-full bg-[var(--emerald)] text-white grid place-items-center shadow-[0_0_48px_rgba(16,185,129,0.55)] ring-4 ring-white/25"
          >
            <Icon name="check" size={34} />
          </m.div>
        </div>

        <m.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.16, ease: RV_EASE }}
          className="relative z-10 space-y-1.5 mt-2"
        >
          <span className="inline-block text-[10.5px] font-bold uppercase tracking-[0.22em] text-[var(--emerald)]">
            Upload Complete
          </span>
          <h2
            className={`${
              compact ? "text-[22px]" : "text-[30px]"
            } font-extrabold tracking-[-0.03em] text-[var(--text-primary)]`}
          >
            Film Live on Realty Vids
          </h2>
          <p className="text-[13px] text-[var(--text-secondary)] max-w-[400px] mx-auto truncate">
            {title || fileName}
          </p>
        </m.div>
      </m.div>
    );
  }

  return (
    <m.div
      key="uploading-stage"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.28, ease: RV_EASE }}
      className={`ios-card rounded-[4px] relative overflow-hidden ${
        compact ? "p-6 space-y-6" : "p-10 lg:p-12 space-y-9"
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,var(--accent-soft),transparent_65%)] opacity-75"
      />

      <div className="relative z-10 flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
            <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
            Live Transfer In Progress
          </span>
          <h2
            className={`${
              compact ? "text-[20px]" : "text-[28px]"
            } font-extrabold tracking-[-0.025em] text-[var(--text-primary)]`}
          >
            Uploading your property film
          </h2>
          <p className="text-[13px] text-[var(--text-secondary)]">{getUploadStageCopy(progress)}</p>
        </div>

        <div className="text-right">
          <span
            className={`${
              compact ? "text-[32px]" : "text-[44px]"
            } font-extrabold tracking-[-0.04em] text-[var(--text-primary)] tabular leading-none`}
          >
            {progress}
            <span className="text-[18px] text-[var(--accent)] ml-0.5">%</span>
          </span>
        </div>
      </div>

      <div className="relative z-10 py-6">
        <div className="flex items-center justify-between text-[10.5px] font-bold uppercase tracking-[0.14em] text-[var(--text-tertiary)] mb-4">
          <span className="inline-flex items-center gap-1.5 min-w-0">
            <span className="w-2 h-2 rounded-full bg-[var(--accent)] shrink-0" />
            <span className="truncate max-w-[160px] sm:max-w-[240px]">
              Start · {fileName}
            </span>
          </span>
          <span className="inline-flex items-center gap-1.5 shrink-0">
            <span>Realty Vids Live</span>
            <span
              className={`w-2 h-2 rounded-full transition-colors ${
                progress >= 95 ? "bg-[var(--emerald)]" : "bg-[var(--border-strong)]"
              }`}
            />
          </span>
        </div>

        <div className="relative h-16 flex items-center px-6">
          <div className="absolute left-6 right-6 h-1.5 rounded-full bg-[var(--bg-chip)] overflow-hidden">
            <m.div
              initial={{ width: "0%" }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.24, ease: RV_EASE }}
              className="h-full rounded-full rv-accent-fill shadow-[0_0_16px_var(--accent)]"
            />
          </div>

          <div className="absolute left-2 w-9 h-9 rounded-[4px] rv-glass-tile border border-[var(--border-strong)] text-[var(--text-secondary)] grid place-items-center">
            <VideoFileSymbol size={17} />
          </div>

          <div
            className={`absolute right-2 w-9 h-9 rounded-[4px] border grid place-items-center transition-all duration-300 ${
              progress >= 92
                ? "bg-[var(--emerald-soft)] border-[var(--emerald)] text-[var(--emerald)] scale-110 shadow-[0_0_24px_rgba(16,185,129,0.4)]"
                : "rv-glass-tile border-[var(--border-strong)] text-[var(--text-tertiary)]"
            }`}
          >
            <Icon name="spark" size={17} />
          </div>

          <div className="relative w-full h-full">
            <m.div
              initial={{ left: "0%" }}
              animate={{ left: `${progress}%` }}
              transition={{ duration: 0.24, ease: RV_EASE }}
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 z-20"
            >
              <m.div
                animate={{ y: [-2, 2, -2], rotate: [-2, 2, -2] }}
                transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-12 h-12 rounded-[4px] rv-accent-fill text-white grid place-items-center shadow-[0_10px_30px_rgba(225,29,72,0.48)] ring-2 ring-white/40"
              >
                <VideoFileSymbol size={22} />
                <span className="pointer-events-none absolute -left-5 top-1/2 -translate-y-1/2 w-5 h-1 rounded-full bg-gradient-to-l from-[var(--accent)] to-transparent opacity-80" />
              </m.div>
            </m.div>
          </div>
        </div>
      </div>

      <div className="relative z-10 pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-[var(--text-secondary)]">
        <span className="truncate font-semibold">{title || fileName}</span>
        <span className="tabular font-bold text-[var(--text-tertiary)]">
          {formatFileSize(fileSize)} · Encrypted Transfer
        </span>
      </div>
    </m.div>
  );
}
