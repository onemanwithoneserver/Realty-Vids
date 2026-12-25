import { useEffect, useMemo, useState } from "react";
import { m } from "framer-motion";
import {
  FEATURED_SEARCH_RESULTS,
  POPULAR_LOCATIONS,
  RECENT_SEARCHES,
  SEARCH_CATEGORIES,
} from "../../features/05-search/data";
import { Icon } from "../common";
import { LocationPicker } from "./LocationPicker";
import {
  FILTER_GROUPS,
  SHEET_TITLES,
  useActionSheetForm,
  VIDEO_FORMAT_CARDS,
  type ActionSheetProps,
} from "./data";

function SearchDialogContent({
  onSelect,
}: {
  onSelect?: (target: "project" | "property" | "location") => void;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");

  const filtered = useMemo(() => {
    return FEATURED_SEARCH_RESULTS.filter((item) => {
      const catMatch = category === "All" || item.category === category;
      const q = query.trim().toLowerCase();
      const qMatch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [category, query]);

  const handleSelect = (target: "project" | "property" | "location") => {
    onSelect?.(target);
  };

  return (
    <div className="space-y-4">
      <div className="h-11 px-3.5 rounded-[4px] bg-[var(--bg-subtle)] border border-[var(--border-strong)] focus-within:border-[var(--accent)] flex items-center gap-2.5 transition">
        <Icon name="search" size={19} className="text-[var(--accent)] shrink-0" />
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Projects, builders, homes, localities…"
          className="flex-1 bg-transparent border-0 focus:outline-none text-[14px] font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear query"
            className="w-6 h-6 rounded-[4px] bg-[var(--bg-chip)] grid place-items-center border-0 text-[var(--text-secondary)]"
          >
            <Icon name="close" size={14} />
          </button>
        )}
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
        {SEARCH_CATEGORIES.map((item) => {
          const active = category === item;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`h-8 px-3 rounded-[4px] text-[12px] font-medium border transition shrink-0 ${
                active
                  ? "rv-accent-fill border-transparent text-white font-bold shadow-[var(--accent-glow)]"
                  : "bg-[var(--bg-subtle)] border-[var(--border-strong)] text-[var(--text-secondary)] hover:bg-[var(--bg-chip)] hover:text-[var(--text-primary)]"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      {query || category !== "All" ? (
        <div className="space-y-2 max-h-[320px] overflow-y-auto pr-1">
          <div className="flex items-center justify-between">
            <span className="ios-eyebrow">Matches</span>
            <span className="ios-caption tabular">
              {filtered.length} result{filtered.length === 1 ? "" : "s"}
            </span>
          </div>
          {(filtered.length ? filtered : FEATURED_SEARCH_RESULTS).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.target)}
              className="w-full p-2.5 rounded-[4px] bg-[var(--bg-subtle)] hover:bg-[var(--bg-chip-hover)] flex items-center gap-3 text-left border border-[var(--border-subtle)] transition rv-pressable"
            >
              {"image" in item ? (
                <img
                  src={item.image}
                  alt=""
                  className="w-12 h-12 rounded-[4px] object-cover shrink-0"
                />
              ) : "monogram" in item ? (
                <div className="w-12 h-12 rounded-[4px] bg-[var(--accent-soft)] text-[var(--accent)] font-bold text-[15px] grid place-items-center shrink-0">
                  {item.monogram}
                </div>
              ) : (
                <div className="w-12 h-12 rounded-[4px] bg-[var(--bg-elevated)] text-[var(--accent)] grid place-items-center shrink-0">
                  <Icon name="pin" size={20} />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <span className="ios-eyebrow">{item.type}</span>
                <strong className="block text-[14px] font-bold text-[var(--text-primary)] truncate">
                  {item.title}
                </strong>
                <small className="block ios-caption truncate">{item.meta}</small>
              </div>
              <Icon name="chevron" size={18} className="text-[var(--text-tertiary)] shrink-0" />
            </button>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <span className="ios-eyebrow block mb-1">Recent Searches</span>
            {RECENT_SEARCHES.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setQuery(item)}
                className="w-full h-10 px-3 rounded-[4px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] flex items-center gap-2.5 text-left transition rv-pressable"
              >
                <Icon name="clock" size={16} className="text-[var(--text-tertiary)] shrink-0" />
                <span className="flex-1 text-[13px] font-medium text-[var(--text-primary)] truncate">
                  {item}
                </span>
                <Icon name="arrow" size={15} className="text-[var(--text-tertiary)] shrink-0" />
              </button>
            ))}
          </div>

          <div className="space-y-1.5">
            <span className="ios-eyebrow block mb-1">Popular Locations</span>
            {POPULAR_LOCATIONS.slice(0, 3).map(({ rank, place, count }) => (
              <button
                key={place}
                type="button"
                onClick={() => handleSelect("location")}
                className="w-full h-10 px-3 rounded-[4px] bg-[var(--bg-subtle)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] flex items-center gap-2.5 text-left transition rv-pressable"
              >
                <span className="w-6 h-6 rounded-[4px] bg-[var(--accent-soft)] text-[var(--accent)] font-bold text-[11px] grid place-items-center tabular shrink-0">
                  {rank}
                </span>
                <strong className="flex-1 text-[13px] font-bold text-[var(--text-primary)] truncate">
                  {place}
                </strong>
                <small className="ios-caption tabular shrink-0">{count}</small>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function SheetBodyContent({
  type,
  form,
  close,
  onSearchNavigate,
}: {
  type: ActionSheetProps["type"];
  form: ReturnType<typeof useActionSheetForm>;
  close: () => void;
  onSearchNavigate?: ActionSheetProps["onSearchNavigate"];
}) {
  const {
    step,
    radius,
    setRadius,
    name,
    setName,
    error,
    locationQuery,
    setLocationQuery,
    choices,
    toggleChoice,
    selectChoices,
    clearChoices,
    submit,
  } = form;
  const [formatSearch, setFormatSearch] = useState("");

  if (step === "success") {
    return (
      <div className="py-12 px-6 text-center">
        <div className="w-16 h-16 mx-auto rounded-full bg-[var(--emerald-soft)] text-[var(--emerald)] grid place-items-center mb-4">
          <Icon name="checkCircle" size={36} />
        </div>
        <h3 className="ios-section-title text-[22px]">All set</h3>
        <p className="mt-1.5 text-[14px] text-[var(--text-secondary)]">
          Your preferences have been saved to your workspace.
        </p>
      </div>
    );
  }

  if (step === "loading") {
    return (
      <div className="py-6 space-y-4" role="status" aria-busy="true" aria-label="Updating preferences">
        <div className="space-y-2.5">
          <div className="h-10 w-full rounded-[4px] rv-skeleton" />
          <div className="grid grid-cols-2 gap-2.5">
            <div className="h-14 rounded-[4px] rv-skeleton" />
            <div className="h-14 rounded-[4px] rv-skeleton" />
          </div>
          <div className="h-9 w-2/3 rounded-[4px] rv-skeleton" />
        </div>
        <div className="flex items-center justify-center gap-2.5 pt-2">
          <span className="rv-spinner shrink-0" aria-hidden="true" />
          <p className="text-[13px] font-medium text-[var(--text-secondary)]">
            Updating your preferences…
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={type === "location" || type === "feed" ? "space-y-3" : "space-y-5"}>
      {type === "search" && <SearchDialogContent onSelect={onSearchNavigate} />}

      {type === "location" && (
        <LocationPicker
          locationQuery={locationQuery}
          setLocationQuery={setLocationQuery}
          radius={radius}
          setRadius={setRadius}
          close={close}
          submit={submit}
        />
      )}

      {type === "filters" && (
        <div className="space-y-5">
          {[
            ["Property Type", FILTER_GROUPS.propertyType],
            ["Project Status", FILTER_GROUPS.projectStatus],
            ["Listed By", FILTER_GROUPS.listedBy],
          ].map(([legend, items]) => (
            <div key={String(legend)}>
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-2">
                {legend}
              </span>
              <div className="flex flex-wrap gap-2">
                {(items as readonly string[]).map((item) => {
                  const active = choices.has(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => toggleChoice(item)}
                      className={`h-9 px-3.5 rounded-[4px] text-[13px] font-medium border transition ${
                        active
                          ? "rv-accent-fill border-transparent text-white font-bold shadow-[var(--accent-glow)]"
                          : "bg-[var(--bg-subtle)] border-[var(--border-strong)] text-[var(--text-secondary)] hover:bg-[var(--bg-chip)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-1.5">
                Minimum Budget
              </span>
              <input
                defaultValue="₹3 Cr"
                className="w-full h-11 px-3.5 rounded-[4px] bg-[var(--bg-subtle)] border border-[var(--border-strong)] text-[14px] font-medium"
              />
            </label>
            <label className="block">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-1.5">
                Maximum Budget
              </span>
              <input
                defaultValue="₹9 Cr"
                className="w-full h-11 px-3.5 rounded-[4px] bg-[var(--bg-subtle)] border border-[var(--border-strong)] text-[14px] font-medium"
              />
            </label>
          </div>

          <div>
            <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-2">
              Bedrooms
            </span>
            <div className="grid grid-cols-4 gap-2">
              {FILTER_GROUPS.bedrooms.map((b) => {
                const active = choices.has(b);
                return (
                  <button
                    key={b}
                    type="button"
                    onClick={() => toggleChoice(b)}
                    className={`h-9 rounded-[4px] text-[13px] font-medium border transition ${
                      active
                        ? "rv-accent-fill border-transparent text-white font-bold shadow-[var(--accent-glow)]"
                        : "bg-[var(--bg-subtle)] border-[var(--border-strong)] text-[var(--text-secondary)] hover:bg-[var(--bg-chip)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {b} BHK
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {type === "feed" &&
        (() => {
          const formatQuery = formatSearch.trim().toLowerCase();
          const allFeedFormatIds = [
            ...VIDEO_FORMAT_CARDS.map((card) => card.id),
            ...FILTER_GROUPS.feedTopics,
          ];
          const selectedFeedCount = allFeedFormatIds.filter((id) => choices.has(id)).length;
          const matchingTopics = FILTER_GROUPS.feedTopics.filter((topic) =>
            topic.toLowerCase().includes(formatQuery),
          );

          return (
            <div className="space-y-3">
              <label className="block">
                <span className="block text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--text-tertiary)] mb-1">
                  Custom Feed Name
                </span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Hyderabad Villa Walkthroughs"
                  className="w-full h-10 px-3.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] border border-[var(--border-subtle)] focus:bg-white dark:focus:bg-[#141724] focus:outline-none focus:border-[#c81e32] focus:ring-2 focus:ring-[#c81e32]/15 text-[13px] font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] transition"
                />
              </label>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
                      Include Video Formats
                    </span>
                    <span className="px-2 py-0.5 rounded-full rv-glass-pill text-[10.5px] font-bold text-[#c81e32] tabular">
                      {selectedFeedCount} active
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => selectChoices(allFeedFormatIds)}
                      className="h-7 px-2.5 rounded-full rv-glass-tile text-[11px] font-bold text-[var(--text-secondary)] hover:text-[#c81e32] hover:border-[var(--accent-border)] transition rv-pressable cursor-pointer"
                    >
                      Select All
                    </button>
                    {selectedFeedCount > 0 && (
                      <button
                        type="button"
                        onClick={() => clearChoices(allFeedFormatIds)}
                        className="h-7 px-2.5 rounded-full rv-glass-tile text-[11px] font-bold text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition rv-pressable cursor-pointer"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {VIDEO_FORMAT_CARDS.map((card) => {
                    const active = choices.has(card.id);
                    return (
                      <button
                        key={card.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleChoice(card.id)}
                        className={`p-2.5 rounded-[4px] border flex items-center gap-2 text-left transition rv-pressable cursor-pointer ${
                          active
                            ? "rv-accent-fill border-transparent text-white shadow-[var(--accent-glow)]"
                            : "rv-glass-tile text-[var(--text-primary)] hover:border-[var(--accent-border)]"
                        }`}
                      >
                        <span
                          className={`w-8 h-8 rounded-[4px] grid place-items-center shrink-0 ${
                            active
                              ? "bg-white/20 text-white"
                              : "bg-[#c81e32]/[0.09] text-[#c81e32]"
                          }`}
                        >
                          <Icon name={card.icon} size={18} />
                        </span>
                        <strong className="flex-1 min-w-0 text-[12px] font-bold truncate">
                          {card.label}
                        </strong>
                        <Icon
                          name={active ? "checkCircle" : "plus"}
                          size={15}
                          className={
                            active ? "text-white shrink-0" : "text-[var(--text-tertiary)] shrink-0"
                          }
                        />
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-2 pt-0.5">
                  <span className="block text-[10.5px] font-bold uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
                    Topics &amp; Content Focus
                  </span>

                  <div className="h-9.5 px-3.5 rounded-full bg-[#f4f6f9] dark:bg-white/[0.06] border border-[var(--border-subtle)] focus-within:bg-white dark:focus-within:bg-[#141724] focus-within:border-[#c81e32] flex items-center gap-2 transition">
                    <Icon name="search" size={15} className="text-[#c81e32] shrink-0" />
                    <input
                      value={formatSearch}
                      onChange={(e) => setFormatSearch(e.target.value)}
                      placeholder="Filter topics…"
                      className="flex-1 bg-transparent border-0 focus:outline-none text-[12.5px] font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]"
                    />
                    {formatSearch && (
                      <button
                        type="button"
                        onClick={() => setFormatSearch("")}
                        aria-label="Clear topic filter"
                        className="w-5 h-5 rounded-full rv-glass-pill grid place-items-center text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      >
                        <Icon name="close" size={11} />
                      </button>
                    )}
                  </div>

                  {matchingTopics.length === 0 ? (
                    <div className="p-3 rounded-[4px] rv-glass-tile text-center space-y-2">
                      <p className="text-[12px] text-[var(--text-secondary)]">
                        No topics match “{formatSearch}”.
                      </p>
                      <button
                        type="button"
                        onClick={() => setFormatSearch("")}
                        className="h-7 px-3 rounded-full rv-glass-pill text-[11px] font-bold text-[#c81e32]"
                      >
                        Show All Topics
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-1.5 max-h-[168px] overflow-y-auto pr-0.5">
                      {matchingTopics.map((topic) => {
                        const active = choices.has(topic);
                        return (
                          <button
                            key={topic}
                            type="button"
                            role="checkbox"
                            aria-checked={active}
                            onClick={() => toggleChoice(topic)}
                            className={`w-full h-8.5 px-3 rounded-[4px] border text-[12px] inline-flex items-center gap-2.5 text-left transition rv-pressable cursor-pointer shrink-0 ${
                              active
                                ? "bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--text-primary)] font-bold"
                                : "rv-glass-tile text-[var(--text-secondary)] font-medium hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className={`w-4 h-4 rounded-[2px] grid place-items-center shrink-0 transition ${
                                active
                                  ? "rv-accent-fill border border-transparent text-white shadow-xs"
                                  : "border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-transparent"
                              }`}
                            >
                              {active && <Icon name="check" size={11} />}
                            </span>
                            <span className="truncate">{topic}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })()}

      {type === "list" && (
        <div className="space-y-4">
          <label className="block">
            <span className="block text-[12px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-1.5">
              Collection Name
            </span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Homes to Tour This Month"
              className="w-full h-11 px-3.5 rounded-[4px] bg-[var(--bg-subtle)] border border-[var(--border-strong)] text-[14px]"
            />
          </label>
          <label className="block">
            <span className="block text-[12px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-1.5">
              Research Notes
            </span>
            <textarea
              rows={2}
              placeholder="What are you comparing across these homes?"
              className="w-full p-3 rounded-[4px] bg-[var(--bg-subtle)] border border-[var(--border-strong)] text-[14px]"
            />
          </label>
          <div className="space-y-2">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
              Add From Saved Items
            </span>
            {FILTER_GROUPS.savedItems.map((item) => {
              const active = choices.has(item);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleChoice(item)}
                  className={`w-full p-3 rounded-[4px] border flex items-center justify-between text-left text-[13px] font-medium transition ${
                    active
                      ? "rv-accent-fill border-transparent text-white font-bold shadow-[var(--accent-glow)]"
                      : "bg-[var(--bg-subtle)] border-[var(--border-strong)] text-[var(--text-secondary)] hover:bg-[var(--bg-chip)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span>{item}</span>
                  <Icon name={active ? "check" : "bookmark"} size={16} />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {type === "enquiry" && (
        <div className="space-y-4">
          <label className="block">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-1.5">
              Full Name
            </span>
            <input
              defaultValue="Arjun Kapoor"
              className="w-full h-11 px-3.5 rounded-[4px] bg-[var(--bg-subtle)] border border-[var(--border-strong)] text-[14px]"
            />
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="block">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-1.5">
                Mobile
              </span>
              <input
                defaultValue="+91 98765 43210"
                className="w-full h-11 px-3.5 rounded-[4px] bg-[var(--bg-subtle)] border border-[var(--border-strong)] text-[14px]"
              />
            </label>
            <label className="block">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-1.5">
                Email
              </span>
              <input
                defaultValue="arjun@example.com"
                className="w-full h-11 px-3.5 rounded-[4px] bg-[var(--bg-subtle)] border border-[var(--border-strong)] text-[14px]"
              />
            </label>
          </div>
          <label className="block">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-1.5">
              Message
            </span>
            <textarea
              rows={3}
              defaultValue="I’d like current availability, verified pricing and a private viewing slot."
              className="w-full p-3 rounded-[4px] bg-[var(--bg-subtle)] border border-[var(--border-strong)] text-[14px]"
            />
          </label>
          <label className="flex items-center gap-2.5 text-[12px] text-[var(--text-secondary)]">
            <input
              type="checkbox"
              defaultChecked
              className="accent-[var(--accent)] w-4 h-4 rounded-[2px]"
            />
            <span>
              I agree to be contacted by a verified Realty Vids advisor regarding this request.
            </span>
          </label>
        </div>
      )}

      {error && (
        <p className="text-[13px] font-medium text-[var(--accent)] bg-[var(--accent-soft)] px-3.5 py-2 rounded-[4px]">
          {error}
        </p>
      )}

      {type !== "location" && type !== "search" && (
        <div
          className={`flex items-center justify-end gap-2 border-t border-[var(--border-subtle)] ${
            type === "feed" ? "pt-2.5 mt-3" : "pt-3 mt-5"
          }`}
        >
          <button
            type="button"
            onClick={close}
            className="h-9 px-4 rounded-full bg-[#f1f5f9] dark:bg-white/[0.07] hover:bg-[#e2e8f0] dark:hover:bg-white/[0.12] text-[var(--text-primary)] text-[12.5px] font-medium cursor-pointer transition border-0"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={submit}
            className="h-9 px-5 rounded-full bg-[#c81e32] hover:bg-[#ad1729] text-white text-[12.5px] font-bold cursor-pointer transition rv-pressable border-0 shadow-[0_6px_16px_rgba(200,30,50,0.24)]"
          >
            {type === "enquiry"
              ? "Submit Private Enquiry"
              : type === "filters"
                ? "Show 42 Verified Results"
                : "Save Feed"}
          </button>
        </div>
      )}
    </div>
  );
}

export function DesktopActionSheet(props: ActionSheetProps) {
  const { type, close, onSearchNavigate } = props;
  const form = useActionSheetForm(props);
  const meta = SHEET_TITLES[type];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  return (
    <div
      className="fixed inset-0 z-[130] grid place-items-center p-6"
      role="dialog"
      aria-modal="true"
      aria-label={meta.title}
    >
      <m.button
        type="button"
        aria-label="Close modal"
        onClick={close}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/45 backdrop-blur-md border-0"
      />
      <m.div
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 10 }}
        transition={{ type: "spring", stiffness: 420, damping: 34 }}
        className={`relative z-10 w-full ${
          type === "location" || type === "search" ? "max-w-xl" : "max-w-lg"
        } ${
          type === "feed" || type === "location"
            ? "max-h-[88vh] overflow-y-auto no-scrollbar p-5"
            : "max-h-[88vh] overflow-y-auto no-scrollbar p-6"
        } rounded-[4px] ios-glass-heavy border border-[var(--border-strong)] shadow-[var(--shadow-lg),var(--glass-inner-glow)]`}
      >
        <header
          className={`flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] ${
            type === "feed" || type === "location" ? "pb-3 mb-3" : "pb-4 mb-4"
          }`}
        >
          <div>
            {meta.eyebrow ? <span className="ios-eyebrow">{meta.eyebrow}</span> : null}
            <h2
              className={`ios-section-title ${
                type === "location" || type === "feed" ? "text-[19px]" : "text-[22px] mt-1"
              }`}
            >
              {meta.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="w-8 h-8 rounded-full rv-glass-tile hover:bg-[var(--bg-chip-hover)] border border-[var(--border-subtle)] grid place-items-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition rv-pressable"
          >
            <Icon name="close" size={17} />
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
