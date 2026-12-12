import { DetailHeader, Icon } from "../../components/common";
import { useConnectionsDirectory, type ConnectionsPageProps } from "./data";

export function DesktopConnections({
  onBack,
  onOpenThirdParty,
  onEnquire,
}: ConnectionsPageProps) {
  const dir = useConnectionsDirectory();

  return (
    <section className="rv-page">
      <div className="max-w-[940px] mx-auto space-y-5">
        <DetailHeader label="CONNECTIONS" onBack={onBack} />

        <div className="bg-white dark:bg-[var(--bg-elevated)] rounded-[4px] border border-[var(--border-subtle)] shadow-[var(--shadow-sm)] p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
                Network Directory
              </span>
              <h1 className="text-[22px] font-bold tracking-[-0.02em] text-[var(--text-primary)] mt-0.5">
                Connected Advisors, Developers &amp; Creators
              </h1>
            </div>

            <div className="h-9 w-64 px-3 rounded-full bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-strong)] focus-within:border-[var(--accent)] flex items-center gap-2">
              <Icon name="search" size={14} className="text-[var(--accent)] shrink-0" />
              <input
                value={dir.search}
                onChange={(e) => dir.setSearch(e.target.value)}
                placeholder="Search connections…"
                className="flex-1 bg-transparent border-0 focus:outline-none text-[12.5px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {["All", "Advisors", "Developers", "Creators"].map((cat) => {
              const active = dir.category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => dir.setCategory(cat)}
                  className={`h-8 px-3.5 rounded-full text-[12px] font-bold transition cursor-pointer ${
                    active
                      ? "bg-[#c81e32] text-white"
                      : "bg-[#f8fafc] dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {dir.filtered.length === 0 ? (
            <div className="p-8 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.03] border border-[var(--border-subtle)] text-center text-[13px] text-[var(--text-secondary)]">
              No matching connections found.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {dir.filtered.map((person) => (
                <div
                  key={person.id}
                  onClick={onOpenThirdParty}
                  className="p-4 rounded-[4px] bg-[#f8fafc] dark:bg-white/[0.03] border border-[var(--border-subtle)] hover:border-[var(--accent-border)] flex items-center justify-between gap-3 transition cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      style={{ backgroundColor: person.tone }}
                      className="w-12 h-12 rounded-full text-white font-bold text-[14px] grid place-items-center shrink-0"
                    >
                      {person.initials}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <strong className="text-[14px] font-bold text-[var(--text-primary)] truncate">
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
                      <span className="block text-[12px] font-medium text-[var(--text-secondary)] truncate">
                        {person.role} · {person.city}
                      </span>
                      <span className="block text-[11px] text-[var(--text-tertiary)] truncate">
                        {person.handle} · {person.mutualNote}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="px-2.5 py-1 rounded-full bg-[#ecfdf5] dark:bg-[#10b981]/15 text-[#0d7a3e] dark:text-[#34d399] text-[10.5px] font-bold">
                      Connected
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onEnquire();
                      }}
                      aria-label={`Message ${person.name}`}
                      title={`Message ${person.name}`}
                      className="w-8 h-8 rounded-full bg-white border border-[#e2e8f0] text-[#111116] hover:text-[#c81e32] grid place-items-center transition cursor-pointer"
                    >
                      <Icon name="mail" size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
