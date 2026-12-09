import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Icon, RV_EASE } from "../../components/common";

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

const MONTH_NAMES = [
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

const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"] as const;

function parseIsoDate(iso: string): Date {
  const parts = iso.split("-").map(Number);
  if (parts.length === 3 && parts.every((n) => Number.isFinite(n))) {
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }
  return new Date();
}

function toIsoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function formatReadableDate(iso: string): string {
  const d = parseIsoDate(iso);
  return d.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function ModernDatePicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (nextDate: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const selected = useMemo(() => parseIsoDate(value), [value]);
  const [viewYear, setViewYear] = useState(() => selected.getFullYear());
  const [viewMonth, setViewMonth] = useState(() => selected.getMonth());

  useEffect(() => {
    setViewYear(selected.getFullYear());
    setViewMonth(selected.getMonth());
  }, [selected]);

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

  const calendarCells = useMemo(() => {
    const firstOfMonth = new Date(viewYear, viewMonth, 1);
    const startOffset = (firstOfMonth.getDay() + 6) % 7;
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: (number | null)[] = [];
    for (let i = 0; i < startOffset; i += 1) cells.push(null);
    for (let d = 1; d <= daysInMonth; d += 1) cells.push(d);
    return cells;
  }, [viewMonth, viewYear]);

  const shiftMonth = (delta: number) => {
    const next = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(next.getFullYear());
    setViewMonth(next.getMonth());
  };

  const applyQuickOffset = (days: number) => {
    const base = new Date();
    base.setDate(base.getDate() + days);
    onChange(toIsoDate(base));
    setOpen(false);
  };

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`w-full h-10 px-3 rounded-[4px] bg-white dark:bg-[var(--bg-page)] border flex items-center justify-between gap-2 text-left transition cursor-pointer ${
          open
            ? "border-[#c81e32] shadow-[0_0_0_3px_rgba(200,30,50,0.12)]"
            : "border-[var(--border-strong)] hover:border-[#c81e32]/50"
        }`}
      >
        <span className="inline-flex items-center gap-2 min-w-0">
          <span className="text-[var(--accent)] shrink-0">
            <CalendarGlyph size={14} />
          </span>
          <span className="text-[12.5px] font-medium text-[var(--text-primary)] truncate tabular">
            {formatReadableDate(value)}
          </span>
        </span>
        <Icon
          name="expand"
          size={14}
          className={`text-[var(--text-tertiary)] shrink-0 transition-transform ${
            open ? "rotate-180 text-[var(--accent)]" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <m.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.16, ease: RV_EASE }}
            className="absolute left-0 bottom-[calc(100%+6px)] z-40 w-[276px] p-3 rounded-[4px] bg-white dark:bg-[#141724] border border-[var(--border-strong)] shadow-[var(--shadow-xl)] space-y-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => shiftMonth(-1)}
                aria-label="Previous month"
                className="w-7 h-7 rounded-full rv-glass-tile text-[var(--text-primary)] grid place-items-center cursor-pointer hover:text-[var(--accent)]"
              >
                <Icon name="back" size={11} />
              </button>
              <strong className="text-[12.5px] font-bold text-[var(--text-primary)]">
                {MONTH_NAMES[viewMonth]} {viewYear}
              </strong>
              <button
                type="button"
                onClick={() => shiftMonth(1)}
                aria-label="Next month"
                className="w-7 h-7 rounded-full rv-glass-tile text-[var(--text-primary)] grid place-items-center cursor-pointer hover:text-[var(--accent)]"
              >
                <Icon name="back" size={11} className="rotate-180" />
              </button>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center">
              {WEEKDAYS.map((wd) => (
                <span
                  key={wd}
                  className="text-[10px] font-bold uppercase text-[var(--text-tertiary)] py-1"
                >
                  {wd}
                </span>
              ))}
              {calendarCells.map((day, idx) => {
                if (day === null) return <span key={`empty-${idx}`} className="h-7" />;
                const cellDate = new Date(viewYear, viewMonth, day);
                const cellIso = toIsoDate(cellDate);
                const isSelected = cellIso === value;
                return (
                  <button
                    key={cellIso}
                    type="button"
                    onClick={() => {
                      onChange(cellIso);
                      setOpen(false);
                    }}
                    className={`h-7 rounded-[4px] text-[11.5px] tabular transition cursor-pointer ${
                      isSelected
                        ? "bg-[#c81e32] text-white font-bold"
                        : "text-[var(--text-primary)] font-medium hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>

            <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center gap-1.5">
              {[
                { label: "Tomorrow", offset: 1 },
                { label: "+3 Days", offset: 3 },
                { label: "+1 Week", offset: 7 },
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => applyQuickOffset(preset.offset)}
                  className="flex-1 h-7 rounded-[4px] rv-glass-tile border border-[var(--border-subtle)] text-[10.5px] font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] cursor-pointer"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const TIME_SLOTS = [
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

function format12Hour(hhmm: string): string {
  const [hRaw, mRaw] = hhmm.split(":").map(Number);
  const h = Number.isFinite(hRaw) ? hRaw : 18;
  const min = Number.isFinite(mRaw) ? mRaw : 0;
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(min).padStart(2, "0")} ${suffix}`;
}

export function ModernTimePicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (nextTime: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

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
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`w-full h-10 px-3 rounded-[4px] bg-white dark:bg-[var(--bg-page)] border flex items-center justify-between gap-2 text-left transition cursor-pointer ${
          open
            ? "border-[#c81e32] shadow-[0_0_0_3px_rgba(200,30,50,0.12)]"
            : "border-[var(--border-strong)] hover:border-[#c81e32]/50"
        }`}
      >
        <span className="inline-flex items-center gap-2 min-w-0">
          <Icon name="clock" size={14} className="text-[var(--accent)] shrink-0" />
          <span className="text-[12.5px] font-medium text-[var(--text-primary)] truncate tabular">
            {format12Hour(value)}
          </span>
        </span>
        <Icon
          name="expand"
          size={14}
          className={`text-[var(--text-tertiary)] shrink-0 transition-transform ${
            open ? "rotate-180 text-[var(--accent)]" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <m.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.16, ease: RV_EASE }}
            className="absolute right-0 bottom-[calc(100%+6px)] z-40 w-[236px] p-2.5 rounded-[4px] bg-white dark:bg-[#141724] border border-[var(--border-strong)] shadow-[var(--shadow-xl)] space-y-2"
          >
            <div className="flex items-center justify-between px-1">
              <span className="text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                Premiere Time (IST)
              </span>
              <span className="text-[11px] font-bold text-[var(--accent)] tabular">
                {format12Hour(value)}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-1.5 max-h-[192px] overflow-y-auto no-scrollbar p-0.5">
              {TIME_SLOTS.map((slot) => {
                const active = value === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => {
                      onChange(slot);
                      setOpen(false);
                    }}
                    className={`h-8 rounded-[4px] text-[11px] tabular transition cursor-pointer ${
                      active
                        ? "bg-[#c81e32] text-white font-bold"
                        : "rv-glass-tile border border-[var(--border-subtle)] text-[var(--text-primary)] font-medium hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
                    }`}
                  >
                    {format12Hour(slot)}
                  </button>
                );
              })}
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
