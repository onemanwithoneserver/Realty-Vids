import { AnimatePresence, m } from "framer-motion";
import { Icon, RV_EASE } from "../../components/common";
import { useViewport } from "../../lib/viewport";
import { useConnectionsDirectory, type ConnectionsPageProps } from "./data";

export function DesktopConnections({ onBack, onOpenThirdParty }: ConnectionsPageProps) {
  const { onShareFeedback } = useViewport();
  const dir = useConnectionsDirectory(onShareFeedback);

  return (
    <section className="rv-page">
      <div className="max-w-[680px] mx-auto space-y-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back"
            className="w-9 h-9 rounded-full bg-white dark:bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--accent-border)] hover:text-[var(--accent)] grid place-items-center cursor-pointer transition rv-pressable shrink-0"
          >
            <Icon name="back" size={14} />
          </button>
          <h1 className="text-[20px] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
            My Network
          </h1>
        </div>

        <div className="ios-card rounded-[4px] overflow-hidden">
          <div className="p-4 border-b border-[var(--border-subtle)]">
            <div className="h-10 px-3.5 rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-strong)] focus-within:border-[var(--accent)] flex items-center gap-2.5 transition">
              <Icon name="search" size={15} className="text-[var(--accent)] shrink-0" />
              <input
                value={dir.search}
                onChange={(e) => dir.setSearch(e.target.value)}
                placeholder="Search"
                aria-label="Search network"
                className="flex-1 bg-transparent border-0 focus:outline-none text-[13px] font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]"
              />
              {dir.search && (
                <button
                  type="button"
                  onClick={() => dir.setSearch("")}
                  aria-label="Clear search"
                  className="w-5 h-5 rounded-full text-[var(--text-tertiary)] hover:text-[var(--text-primary)] grid place-items-center cursor-pointer"
                >
                  <Icon name="close" size={12} />
                </button>
              )}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {dir.filtered.length === 0 ? (
              <m.div
                key="connections-empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
                className="p-8 text-center text-[13px] text-[var(--text-secondary)]"
              >
                No matching users found.
              </m.div>
            ) : (
              <m.div
                key="connections-list"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="divide-y divide-[var(--border-subtle)]"
              >
                {dir.filtered.map((person, idx) => {
                  const isConnected = dir.connectedIds.has(person.id);
                  return (
                    <m.div
                      key={person.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.22, delay: Math.min(idx * 0.03, 0.2), ease: RV_EASE }}
                      className="px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-[#f8fafc]/70 dark:hover:bg-white/[0.03] transition"
                    >
                      <button
                        type="button"
                        onClick={onOpenThirdParty}
                        className="flex items-center gap-3 min-w-0 text-left cursor-pointer bg-transparent border-0 p-0"
                      >
                        <span
                          style={{ backgroundColor: person.tone }}
                          className="w-11 h-11 rounded-full text-white font-bold text-[13px] grid place-items-center shrink-0 shadow-xs"
                        >
                          {person.initials}
                        </span>
                        <div className="flex items-center gap-1.5 min-w-0">
                          <strong className="text-[14px] font-bold text-[var(--text-primary)] hover:text-[var(--accent)] truncate transition">
                            {person.name}
                          </strong>
                          {person.verified && (
                            <Icon
                              name="verified"
                              size={14}
                              className="text-[#0d7a3e] dark:text-[#34d399] shrink-0"
                            />
                          )}
                        </div>
                      </button>

                      <m.button
                        type="button"
                        whileTap={{ scale: 0.94 }}
                        onClick={() => dir.toggleConnection(person)}
                        className={`h-8 px-3.5 rounded-full text-[12px] font-bold inline-flex items-center gap-1.5 cursor-pointer transition shrink-0 ${
                          isConnected
                            ? "bg-[#ecfdf5] dark:bg-[#10b981]/15 border border-[#0d7a3e]/30 dark:border-[#10b981]/35 text-[#0d7a3e] dark:text-[#34d399]"
                            : "bg-[#c81e32] hover:bg-[#ad1729] text-white"
                        }`}
                      >
                        <Icon name={isConnected ? "check" : "plus"} size={12} />
                        <span>{isConnected ? "Connected" : "Connect"}</span>
                      </m.button>
                    </m.div>
                  );
                })}
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
