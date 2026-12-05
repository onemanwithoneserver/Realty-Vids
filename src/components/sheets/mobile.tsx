import { useEffect } from "react";
import { m } from "framer-motion";
import { useViewport } from "../../lib/viewport";
import { Icon } from "../common";
import { SHEET_TITLES, useActionSheetForm, type ActionSheetProps } from "./data";
import { SheetBodyContent } from "./desktop";

export function MobileActionSheet(props: ActionSheetProps) {
  const { type, close, onSearchNavigate } = props;
  const { isPreviewFrame } = useViewport();
  const form = useActionSheetForm(props);
  const meta = SHEET_TITLES[type];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  return (
    <div
      className="fixed inset-0 z-[130] flex items-end justify-center"
      role="dialog"
      aria-modal="true"
      aria-label={meta.title}
    >
      <m.button
        type="button"
        aria-label="Close sheet"
        onClick={close}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/48 backdrop-blur-md border-0"
      />
      <m.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", stiffness: 380, damping: 36 }}
        className={`relative z-10 w-full ${isPreviewFrame ? "max-w-[430px]" : ""} rounded-t-[4px] ${
          type === "feed" ? "overflow-hidden pb-5" : "max-h-[86vh] overflow-y-auto no-scrollbar pb-7"
        } ios-glass-heavy border-t border-[var(--border-strong)] px-5 pt-3 shadow-[var(--shadow-lg),var(--glass-inner-glow)]`}
      >
        <div className="w-10 h-1.5 rounded-full bg-[var(--border-strong)] mx-auto mb-4" />
        <header className="flex items-start justify-between gap-3 pb-4 mb-4 border-b border-[var(--border-subtle)]">
          <div>
            {meta.eyebrow ? <span className="ios-eyebrow">{meta.eyebrow}</span> : null}
            <h2 className="font-bold text-[20px] tracking-[-0.025em] text-[var(--text-primary)] mt-0.5">
              {meta.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="w-8 h-8 rounded-full rv-glass-pill grid place-items-center text-[var(--text-secondary)] shrink-0 rv-pressable"
          >
            <Icon name="close" size={18} />
          </button>
        </header>

        <SheetBodyContent
          type={type}
          form={form}
          close={close}
          onSearchNavigate={onSearchNavigate}
        />
      </m.div>
    </div>
  );
}
