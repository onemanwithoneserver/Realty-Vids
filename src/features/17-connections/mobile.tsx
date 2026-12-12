import { DetailHeader, Icon } from "../../components/common";
import { useConnectionsDirectory, type ConnectionsPageProps } from "./data";

export function MobileConnections({
  onBack,
  onOpenThirdParty,
  onEnquire,
}: ConnectionsPageProps) {
  const dir = useConnectionsDirectory();

  return (
    <section className="rv-page-mobile !pt-1.5 space-y-3.5">
      <DetailHeader label="CONNECTIONS" onBack={onBack} />

      <div className="h-10 px-3 rounded-full bg-white dark:bg-[var(--bg-elevated)] border border-[var(--border-strong)] flex items-center gap-2">
        <Icon name="search" size={14} className="text-[var(--accent)] shrink-0" />
        <input
          value={dir.search}
          onChange={(e) => dir.setSearch(e.target.value)}
          placeholder="Search connections…"
          className="flex-1 bg-transparent border-0 focus:outline-none text-[12.5px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]"
        />
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        {["All", "Advisors", "Developers", "Creators"].map((cat) => {
          const active = dir.category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => dir.setCategory(cat)}
              className={`h-8 px-3 rounded-full text-[11.5px] font-bold shrink-0 ${
                active
                  ? "bg-[#c81e32] text-white"
                  : "bg-white dark:bg-white/[0.06] border border-[var(--border-subtle)] text-[var(--text-secondary)]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="space-y-2.5">
        {dir.filtered.map((person) => (
          <div
            key={person.id}
            onClick={onOpenThirdParty}
            className="bg-white dark:bg-[var(--bg-elevated)] rounded-[4px] border border-[var(--border-subtle)] p-3 flex items-center justify-between gap-2.5 cursor-pointer"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                style={{ backgroundColor: person.tone }}
                className="w-10 h-10 rounded-full text-white font-bold text-[12px] grid place-items-center shrink-0"
              >
                {person.initials}
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-1">
                  <strong className="text-[13px] font-bold text-[var(--text-primary)] truncate">
                    {person.name}
                  </strong>
                  {person.verified && (
                    <Icon
                      name="verified"
                      size={13}
                      className="text-[#0d7a3e] dark:text-[#34d399] shrink-0"
                    />
                  )}
                </div>
                <span className="block text-[11px] text-[var(--text-secondary)] truncate">
                  {person.role} · {person.city}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="px-2 py-0.5 rounded-full bg-[#ecfdf5] dark:bg-[#10b981]/15 text-[#0d7a3e] dark:text-[#34d399] text-[10px] font-bold">
                Connected
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onEnquire();
                }}
                aria-label={`Message ${person.name}`}
                className="w-7 h-7 rounded-full bg-white border border-[#e2e8f0] text-[#111116] grid place-items-center"
              >
                <Icon name="mail" size={13} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
