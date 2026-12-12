import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Icon, RV_EASE } from "../../../components/common";
import {
  CalendarGlyph,
  MONTH_NAMES,
  TIME_SLOTS,
  WEEKDAYS,
  format12Hour,
  formatReadableDate,
  parseIsoDate,
  toIsoDate,
  type ModernDatePickerProps,
  type ModernTimePickerProps,
} from "./data";

export function DesktopModernDatePicker({ value, onChange }: ModernDatePickerProps) {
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

export function DesktopModernTimePicker({ value, onChange }: ModernTimePickerProps) {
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
