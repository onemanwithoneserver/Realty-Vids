import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { Icon, RV_EASE } from "../../../components/common";
import { useSearchPopupState, type SearchPopupProps } from "./data";

export function MobileSearchPopup({
  isOpen,
  query,
  setQuery,
  onClose,
  onProfile,
  onPlace,
}: SearchPopupProps) {
  const reduceMotion = useReducedMotion();
  const { inputRef, hasQuery, profiles, places } = useSearchPopupState(isOpen, query, onClose);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[130] flex items-start justify-center px-3 pt-4"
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
            initial={reduceMotion ? false : { opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: reduceMotion ? 0 : 0.16, ease: RV_EASE }}
            className="relative z-10 w-full max-w-[380px] flex flex-col gap-2 max-h-[80vh]"
          >
            <form onSubmit={(e) => e.preventDefault()} className="flex items-center gap-2">
              <div className="flex-1 h-11 px-3.5 rounded-full bg-[var(--bg-glass-heavy)] backdrop-blur-md border border-[var(--border-strong)] focus-within:border-[var(--accent)] shadow-[var(--shadow-sm)] flex items-center gap-2 transition">
                <Icon name="search" size={16} className="text-[var(--accent)] shrink-0" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search profiles or places…"
                  className="flex-1 bg-transparent border-0 focus:outline-none text-[13px] font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      inputRef.current?.focus();
                    }}
                    aria-label="Clear query"
                    className="w-6 h-6 rounded-full rv-glass-pill grid place-items-center text-[var(--text-secondary)] shrink-0"
                  >
                    <Icon name="close" size={12} />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="w-9 h-9 rounded-full bg-[var(--bg-glass-heavy)] backdrop-blur-md border border-[var(--border-strong)] shadow-[var(--shadow-sm)] grid place-items-center text-[var(--text-secondary)] shrink-0"
              >
                <Icon name="close" size={15} />
              </button>
            </form>

            <AnimatePresence>
              {hasQuery && (
                <m.div
                  initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: 4 }}
                  transition={{ duration: reduceMotion ? 0 : 0.16, ease: RV_EASE }}
                  className="ios-card overflow-y-auto no-scrollbar p-2.5 space-y-2.5 shadow-[var(--shadow-lg)]"
                >
                  {profiles.length === 0 && places.length === 0 ? (
                    <div className="py-7 px-3 text-center space-y-1.5">
                      <span className="w-9 h-9 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] grid place-items-center mx-auto">
                        <Icon name="search" size={16} />
                      </span>
                      <p className="text-[13px] font-bold text-[var(--text-primary)]">
                        No profiles or places found
                      </p>
                      <p className="text-[11.5px] text-[var(--text-secondary)]">
                        Try another builder handle, advisor, or locality.
                      </p>
                    </div>
                  ) : (
                    <>
                      {profiles.length > 0 && (
                        <div className="space-y-1">
                          <span className="px-2 text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] block">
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
                                className="w-full py-2 px-1.5 rounded-[4px] flex items-center gap-2.5 text-left"
                              >
                                <img
                                  src={profile.avatar}
                                  alt={profile.name}
                                  className="w-10 h-10 rounded-full object-cover border border-[var(--border-subtle)] shrink-0"
                                />
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-center gap-1">
                                    <span className="text-[13px] font-bold text-[var(--text-primary)] truncate">
                                      @{profile.handle}
                                    </span>
                                    {profile.verified && (
                                      <Icon
                                        name="checkCircle"
                                        size={13}
                                        className="text-[var(--accent)] shrink-0"
                                      />
                                    )}
                                  </div>
                                  <p className="text-[11.5px] text-[var(--text-secondary)] truncate">
                                    {profile.name} · {profile.subtitle}
                                  </p>
                                </div>
                                <Icon
                                  name="chevron"
                                  size={16}
                                  className="text-[var(--text-tertiary)] shrink-0"
                                />
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {places.length > 0 && (
                        <div className="space-y-1">
                          <span className="px-2 text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] block">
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
                                className="w-full py-2 px-1.5 rounded-[4px] flex items-center gap-2.5 text-left"
                              >
                                <span className="w-10 h-10 rounded-full rv-glass-tile border border-[var(--border-subtle)] grid place-items-center text-[var(--accent)] shrink-0">
                                  <Icon name="pin" size={16} />
                                </span>
                                <div className="min-w-0 flex-1">
                                  <div className="text-[13px] font-bold text-[var(--text-primary)] truncate">
                                    {place.name}
                                  </div>
                                  <p className="text-[11.5px] text-[var(--text-secondary)] truncate">
                                    {place.subtitle} · {place.metric}
                                  </p>
                                </div>
                                <Icon
                                  name="chevron"
                                  size={16}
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
