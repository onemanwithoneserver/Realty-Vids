import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { RV_EASE } from "../../../components/common";

export function DropzoneFilmIcon({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2.75" y="4.75" width="18.5" height="14.5" rx="3" stroke="currentColor" strokeWidth="1.75" />
      <path d="M7.25 4.75V19.25M16.75 4.75V19.25" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2.75 9.5H7.25M2.75 14.5H7.25M16.75 9.5H21.25M16.75 14.5H21.25" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10.4 9.6L14.8 12L10.4 14.4V9.6Z" fill="currentColor" />
    </svg>
  );
}

export function RefreshGlyph({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20 12a8 8 0 1 1-2.34-5.66L20 8.5M20 4v4.5h-4.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CalendarGlyph({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8 3.2V6.4M16 3.2V6.4M3.5 9.8H20.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function UploadImageGlyph({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="9" cy="10" r="1.5" fill="currentColor" />
      <path
        d="M5.5 17.5l4.4-4.4a1.2 1.2 0 0 1 1.7 0l2.1 2.1 2-2a1.2 1.2 0 0 1 1.7 0l2.1 2.1"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function InfoTip({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <span
      ref={wrapRef}
      className="relative inline-flex items-center"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-label={text}
        aria-expanded={open}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        className="w-4 h-4 rounded-full border border-[var(--border-strong)] bg-[var(--bg-glass-tile)] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--accent)] text-[10px] font-bold grid place-items-center cursor-pointer transition shrink-0"
      >
        i
      </button>
      <AnimatePresence>
        {open && (
          <m.span
            role="tooltip"
            initial={{ opacity: 0, y: 4, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 3, scale: 0.96 }}
            transition={{ duration: 0.14, ease: RV_EASE }}
            className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 z-40 w-52 px-2.5 py-2 rounded-[4px] bg-[#111116] border border-black/10 dark:border-white/15 text-white text-[11px] font-medium leading-snug shadow-lg pointer-events-none text-left"
          >
            {text}
          </m.span>
        )}
      </AnimatePresence>
    </span>
  );
}

export const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

export const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"] as const;

export const TIME_SLOTS = [
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "12:30",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "17:30",
  "18:00",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
] as const;

export function parseIsoDate(iso: string): Date {
  const parts = iso.split("-").map(Number);
  if (parts.length === 3 && parts.every((n) => Number.isFinite(n))) {
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }
  return new Date();
}

export function toIsoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function formatReadableDate(iso: string): string {
  const d = parseIsoDate(iso);
  return d.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function format12Hour(hhmm: string): string {
  const [hRaw, mRaw] = hhmm.split(":").map(Number);
  const h = Number.isFinite(hRaw) ? hRaw : 18;
  const min = Number.isFinite(mRaw) ? mRaw : 0;
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(min).padStart(2, "0")} ${suffix}`;
}

export interface ModernDatePickerProps {
  value: string;
  onChange: (nextDate: string) => void;
}

export interface ModernTimePickerProps {
  value: string;
  onChange: (nextTime: string) => void;
}
