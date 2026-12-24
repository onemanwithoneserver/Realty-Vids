import { useId, useState, type ReactNode } from "react";
import { m, useReducedMotion } from "framer-motion";
import { RV_EASE } from "../../components/common";

export interface AnimatedAuthFieldProps {
  label: string;
  comment?: string;
  activeComment?: string;
  type?: string;
  value: string;
  onChange: (next: string) => void;
  placeholder?: string;
  autoComplete?: string;
  icon?: ReactNode;
  prefix?: string;
  rightSlot?: ReactNode;
  hasRightSlot?: boolean;
  error?: boolean;
  valid?: boolean;
  boldValue?: boolean;
  delay?: number;
}

export function AnimatedAuthField({
  label,
  type = "text",
  value,
  onChange,
  autoComplete,
  icon,
  prefix,
  rightSlot,
  hasRightSlot = Boolean(rightSlot),
  error = false,
  valid = false,
  boldValue = false,
  delay = 0,
}: AnimatedAuthFieldProps) {
  const inputId = useId();
  const reduceMotion = useReducedMotion();
  const [focused, setFocused] = useState(false);

  const isFloating = focused || value.length > 0;

  return (
    <m.div
      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, delay, ease: RV_EASE }}
      className={`relative h-[52px] rounded-[8px] bg-white dark:bg-[#161a29] border transition-colors shadow-[0_2px_10px_rgba(15,23,42,0.04)] dark:shadow-[0_4px_14px_rgba(0,0,0,0.22)] overflow-hidden ${
        error
          ? "border-[#c81e32] ring-2 ring-[#c81e32]/14"
          : valid
            ? "border-[#0d7a3e]/55"
            : focused
              ? "border-[#c81e32]/65 ring-2 ring-[#c81e32]/12"
              : "border-transparent hover:border-[var(--border-subtle)]"
      }`}
    >
      {icon && (
        <span
          className={`absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none transition-colors ${
            focused ? "text-[#c81e32]" : "text-[var(--text-tertiary)]"
          }`}
        >
          {icon}
        </span>
      )}

      {prefix && !icon && isFloating && (
        <span className="absolute left-3.5 bottom-[7px] text-[14px] font-bold text-[#c81e32] pointer-events-none">
          {prefix}
        </span>
      )}

      <m.label
        htmlFor={inputId}
        initial={false}
        animate={
          isFloating
            ? { y: 7, scale: 0.78 }
            : { y: 17, scale: 1 }
        }
        transition={{ duration: reduceMotion ? 0 : 0.18, ease: RV_EASE }}
        style={{ originX: 0 }}
        className={`absolute top-0 pointer-events-none cursor-text truncate font-medium leading-none transition-colors ${
          icon ? "left-10.5" : "left-3.5"
        } ${hasRightSlot ? "max-w-[calc(100%-64px)]" : "max-w-[calc(100%-28px)]"} ${
          error
            ? "text-[#c81e32] font-bold"
            : valid && isFloating
              ? "text-[#0d7a3e] dark:text-[#34d399] font-bold"
              : focused
                ? "text-[#c81e32] font-bold"
                : isFloating
                  ? "text-[var(--text-secondary)] font-bold"
                  : "text-[13.5px] text-[var(--text-tertiary)]"
        }`}
      >
        {label}
      </m.label>

      <input
        id={inputId}
        type={type}
        value={value}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        className={`w-full h-full pt-5 pb-1.5 bg-transparent border-0 outline-none text-[var(--text-primary)] ${
          boldValue ? "text-[14px] font-bold" : "text-[13.5px] font-medium"
        } ${icon ? "pl-10.5" : prefix && isFloating ? "pl-8" : "pl-3.5"} ${
          hasRightSlot ? "pr-10.5" : "pr-3.5"
        }`}
      />

      {rightSlot && (
        <div className="absolute right-2.5 top-1/2 -translate-y-1/2">{rightSlot}</div>
      )}

      <m.span
        aria-hidden="true"
        initial={false}
        animate={{ scaleX: focused ? 1 : 0, opacity: focused ? 1 : 0 }}
        transition={{ duration: 0.2, ease: RV_EASE }}
        style={{ originX: 0.5 }}
        className="absolute inset-x-0 bottom-0 h-[2px] bg-[#c81e32] pointer-events-none"
      />
    </m.div>
  );
}
