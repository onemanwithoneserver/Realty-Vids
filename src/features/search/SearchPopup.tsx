import { useEffect, useMemo, useRef } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { Icon, RV_EASE } from "../../components/common";
import { getInstagramSearchResults, type SearchProfileItem } from "./data";

interface SearchPopupProps {
  isOpen: boolean;
  query: string;
  setQuery: (value: string) => void;
  onClose: () => void;
  onProfile: (profile: SearchProfileItem) => void;
  onPlace: () => void;
  compact?: boolean;
}

/** Top-centered popup search modal with standalone floating bar and ios-card results. */
export function SearchPopup({
  isOpen,
  query,
  setQuery,
  onClose,
  onProfile,
  onPlace,
  compact = false,
}: SearchPopupProps) {
  const reduceMotion = useReducedMotion();
  const inputRef = useRef<HTMLInputElement>(null);
  const hasQuery = query.trim().length > 0;

  const { profiles, places } = useMemo(() => getInstagramSearchResults(query), [query]);

  useEffect(() => {
    if (!isOpen) return;
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const avatarSize = compact ? "w-10 h-10" : "w-11 h-11";

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className={`fixed inset-0 z-[130] flex items-start justify-center px-4 ${
            compact ? "pt-4" : "pt-6 sm:pt-8"
          }`}
          role="dialog"
          aria-modal="true"
          aria-label="Search profiles and places"
        >
          <m.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/45 backdrop-blur-md"
          />

          <m.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, scale: 0.92 }}
            transition={
              reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 440, damping: 28 }
            }
            className={`relative z-10 w-full ${
              compact ? "max-w-[380px]" : "max-w-[480px]"
            } flex flex-col gap-2.5 max-h-[78vh]`}
          >
            <form onSubmit={(e) => e.preventDefault()} className="flex items-center gap-2">
              <div className="flex-1 h-12 px-4 rounded-full bg-[var(--bg-glass-heavy)] backdrop-blur-2xl border border-[var(--border-strong)] focus-within:border-[var(--accent)] focus-within:shadow-[0_0_0_3px_var(--accent-soft),0_18px_44px_rgba(0,0,0,0.28)] shadow-[0_16px_40px_rgba(0,0,0,0.24),inset_0_1px_0_var(--glass-edge)] flex items-center gap-2.5 transition">
                <Icon name="search" size={18} className="text-[var(--accent)] shrink-0" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search profiles or places…"
                  className="flex-1 bg-transparent border-0 focus:outline-none text-[13.5px] font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      inputRef.current?.focus();
                    }}
                    aria-label="Clear query"
                    className="w-6 h-6 rounded-full rv-glass-pill grid place-items-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer shrink-0"
                  >
                    <Icon name="close" size={13} />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="w-10 h-10 rounded-full bg-[var(--bg-glass-heavy)] backdrop-blur-2xl border border-[var(--border-strong)] shadow-[0_12px_28px_rgba(0,0,0,0.22),inset_0_1px_0_var(--glass-edge)] grid place-items-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer shrink-0 transition rv-pressable"
              >
                <Icon name="close" size={16} />
              </button>
            </form>

            <AnimatePresence>
              {hasQuery && (
                <m.div
                  initial={reduceMotion ? false : { opacity: 0, y: 6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: 4, scale: 0.98 }}
                  transition={{ duration: reduceMotion ? 0 : 0.18, ease: RV_EASE }}
                  className="ios-card overflow-y-auto no-scrollbar p-3 space-y-3 shadow-[0_24px_64px_rgba(0,0,0,0.34)]"
                >
                  {profiles.length === 0 && places.length === 0 ? (
                    <div className="py-8 px-4 text-center space-y-2">
                      <span className="w-10 h-10 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] grid place-items-center mx-auto">
                        <Icon name="search" size={18} />
                      </span>
                      <p className="text-[14px] font-bold text-[var(--text-primary)]">
                        No profiles or places found
                      </p>
                      <p className="text-[12px] text-[var(--text-secondary)]">
                        Try another builder handle, advisor, or Mumbai locality.
                      </p>
                    </div>
                  ) : (
                    <>
                      {profiles.length > 0 && (
                        <div className="space-y-1">
                          <span className="px-2 text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] block">
                            Profiles
                          </span>
                          <div className="divide-y divide-[var(--border-subtle)]">
                            {profiles.map((profile) => (
                              <button
                                key={profile.id}
                                type="button"
                                onClick={() => {
                                  onClose();
                                  onProfile(profile);
                                }}
                                className="w-full py-2.5 px-2 rounded-[10px] hover:bg-[var(--bg-glass-subtle)] flex items-center gap-3 text-left transition cursor-pointer"
                              >
                                <img
                                  src={profile.avatar}
                                  alt={profile.name}
                                  className={`${avatarSize} rounded-full object-cover border border-[var(--border-subtle)] shrink-0`}
                                />
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-[13.5px] font-bold text-[var(--text-primary)] truncate">
                                      @{profile.handle}
                                    </span>
                                    {profile.verified && (
                                      <Icon
                                        name="checkCircle"
                                        size={14}
                                        className="text-[var(--accent)] shrink-0"
                                      />
                                    )}
                                  </div>
                                  <p className="text-[12px] text-[var(--text-secondary)] truncate">
                                    {profile.name} · {profile.subtitle}
                                  </p>
                                </div>
                                <Icon
                                  name="chevron"
                                  size={17}
                                  className="text-[var(--text-tertiary)] shrink-0"
                                />
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {places.length > 0 && (
                        <div className="space-y-1">
                          <span className="px-2 text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] block">
                            Places
                          </span>
                          <div className="divide-y divide-[var(--border-subtle)]">
                            {places.map((place) => (
                              <button
                                key={place.id}
                                type="button"
                                onClick={() => {
                                  onClose();
                                  onPlace();
                                }}
                                className="w-full py-2.5 px-2 rounded-[10px] hover:bg-[var(--bg-glass-subtle)] flex items-center gap-3 text-left transition cursor-pointer"
                              >
                                <span
                                  className={`${avatarSize} rounded-full rv-glass-tile border border-[var(--border-subtle)] grid place-items-center text-[var(--accent)] shrink-0`}
                                >
                                  <Icon name="pin" size={18} />
                                </span>
                                <div className="min-w-0 flex-1">
                                  <div className="text-[13.5px] font-bold text-[var(--text-primary)] truncate">
                                    {place.name}
                                  </div>
                                  <p className="text-[12px] text-[var(--text-secondary)] truncate">
                                    {place.subtitle} · {place.metric}
                                  </p>
                                </div>
                                <Icon
                                  name="chevron"
                                  size={17}
                                  className="text-[var(--text-tertiary)] shrink-0"
                                />
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </m.div>
              )}
            </AnimatePresence>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}
