import { useEffect, useMemo, useState } from "react";
import { m } from "framer-motion";
import {
  FEATURED_SEARCH_RESULTS,
  POPULAR_LOCATIONS,
  RECENT_SEARCHES,
  SEARCH_CATEGORIES,
} from "../../features/search/data";
import { Icon } from "../common";
import {
  FILTER_GROUPS,
  NEARBY_INVENTORY,
  QUICK_LOCATIONS,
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
              className={`h-8 px-3 rounded-[4px] text-[12px] font-semibold border transition shrink-0 ${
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
                <div className="w-12 h-12 rounded-[4px] bg-[var(--accent-soft)] text-[var(--accent)] font-extrabold text-[15px] grid place-items-center shrink-0">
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
      <div className="py-14 px-6 text-center space-y-3">
        <div className="inline-flex gap-2">
          <span className="w-3 h-3 rounded-full bg-[var(--accent)] animate-bounce" />
          <span className="w-3 h-3 rounded-full bg-[var(--accent)] animate-bounce [animation-delay:120ms]" />
          <span className="w-3 h-3 rounded-full bg-[var(--accent)] animate-bounce [animation-delay:240ms]" />
        </div>
        <p className="text-[14px] font-medium text-[var(--text-secondary)]">
          Updating your experience…
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {type === "search" && <SearchDialogContent onSelect={onSearchNavigate} />}

      {type === "location" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 space-y-4">
            <label className="block">
              <span className="block text-[12px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-1.5">
                City, Locality or Landmark
              </span>
              <div className="h-11 px-3.5 rounded-[4px] bg-[var(--bg-subtle)] border border-[var(--border-strong)] flex items-center gap-2.5">
                <Icon name="search" size={19} className="text-[var(--text-tertiary)]" />
                <input
                  value={locationQuery}
                  onChange={(e) => setLocationQuery(e.target.value)}
                  placeholder="Search Mumbai, Worli or a landmark"
                  className="flex-1 bg-transparent border-0 focus:outline-none text-[14px] font-medium text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]"
                />
                {locationQuery && (
                  <button
                    type="button"
                    onClick={() => setLocationQuery("")}
                    className="w-5 h-5 rounded-[4px] bg-[var(--bg-chip)] grid place-items-center border-0 text-[var(--text-secondary)]"
                  >
                    <Icon name="close" size={12} />
                  </button>
                )}
              </div>
            </label>

            <ul className="flex flex-col gap-1.5 list-none p-0 m-0">
              {QUICK_LOCATIONS.map(({ place, kind, projects }) => {
                const selected = locationQuery.toLowerCase().startsWith(place.toLowerCase());
                return (
                  <li key={place}>
                    <button
                      type="button"
                      onClick={() => setLocationQuery(`${place}, Maharashtra`)}
                      className={`w-full px-3 py-2 rounded-[4px] border flex items-center gap-2.5 text-left transition ${
                        selected
                          ? "rv-accent-fill border-transparent text-white font-bold shadow-[var(--accent-glow)]"
                          : "bg-[var(--bg-subtle)] border-[var(--border-strong)] text-[var(--text-secondary)] hover:bg-[var(--bg-chip)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full shrink-0 transition-all ${
                          selected ? "bg-white scale-125" : "bg-[var(--accent)]"
                        }`}
                      />
                      <div className="flex-1 min-w-0">
                        <strong className="block text-[13px] font-semibold leading-tight truncate">
                          {place}
                        </strong>
                        <small
                          className={`block text-[11px] leading-tight truncate mt-0.5 ${
                            selected ? "text-white/80" : "text-[var(--text-tertiary)]"
                          }`}
                        >
                          {kind}
                        </small>
                      </div>
                      <span
                        className={`text-[11px] px-2 py-0.5 rounded-[4px] font-medium tabular shrink-0 ${
                          selected
                            ? "bg-white/20 text-white"
                            : "bg-[var(--bg-elevated)] text-[var(--text-tertiary)] border border-[var(--border-subtle)]"
                        }`}
                      >
                        {projects} projects
                      </span>
                      {selected && <Icon name="check" size={16} className="text-white shrink-0" />}
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                  Search Radius
                </span>
                <span className="px-2.5 py-0.5 rounded-[4px] text-[12px] font-bold tabular rv-accent-fill text-white shadow-xs">
                  {radius >= 100 ? "100+ km" : `${radius} km`}
                </span>
              </div>
              <div className="relative pt-1 pb-1">
                <input
                  type="range"
                  min="1"
                  max="105"
                  step="1"
                  value={radius}
                  onChange={(e) => setRadius(Number(e.target.value))}
                  className="rv-liquid-range w-full cursor-pointer"
                  aria-label="Search Radius"
                />
              </div>
              <div className="flex justify-between items-center text-[10px] text-[var(--text-tertiary)] font-medium tabular">
                <button
                  type="button"
                  onClick={() => setRadius(1)}
                  className="hover:text-[var(--text-primary)] cursor-pointer border-0 bg-transparent p-0"
                >
                  1 km
                </button>
                <button
                  type="button"
                  onClick={() => setRadius(25)}
                  className="hover:text-[var(--text-primary)] cursor-pointer border-0 bg-transparent p-0"
                >
                  25 km
                </button>
                <button
                  type="button"
                  onClick={() => setRadius(50)}
                  className="hover:text-[var(--text-primary)] cursor-pointer border-0 bg-transparent p-0"
                >
                  50 km
                </button>
                <button
                  type="button"
                  onClick={() => setRadius(75)}
                  className="hover:text-[var(--text-primary)] cursor-pointer border-0 bg-transparent p-0"
                >
                  75 km
                </button>
                <button
                  type="button"
                  onClick={() => setRadius(105)}
                  className="hover:text-[var(--text-primary)] cursor-pointer border-0 bg-transparent p-0 font-bold text-[var(--accent)]"
                >
                  100+ km
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3">
            <div className="rv-radar-map min-h-[240px] flex-1 p-4 flex flex-col justify-between rounded-[4px]">
              <span className="rv-radar-ring w-32 h-32" />
              <span className="rv-radar-ring w-52 h-52 opacity-60" />

              <div className="flex justify-between items-start relative z-10">
                <span className="px-2.5 py-1 rounded-[4px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[11px] font-bold text-[var(--text-primary)] shadow-xs tabular">
                  42 Verified Listings
                </span>
                <span className="px-2.5 py-1 rounded-[4px] rv-accent-fill text-white text-[11px] font-bold tabular">
                  {radius >= 100 ? "100+ km" : `${radius} km`}
                </span>
              </div>

              <div className="my-auto mx-auto relative z-10 px-4 py-2.5 rounded-[4px] bg-[var(--bg-elevated)] border border-[var(--accent-border)] shadow-md flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full rv-accent-fill text-white grid place-items-center">
                  <Icon name="pin" size={18} />
                </span>
                <div>
                  <strong className="block text-[13px] font-bold text-[var(--text-primary)]">
                    {locationQuery.split(",")[0] || "Mumbai"}
                  </strong>
                  <small className="block text-[11px] text-[var(--text-secondary)]">
                    Active search centre
                  </small>
                </div>
              </div>

              <div className="space-y-1.5 relative z-10">
                {NEARBY_INVENTORY.slice(0, 2).map((item) => (
                  <div
                    key={item.title}
                    className="px-3 py-2 rounded-[4px] ios-glass border border-[var(--border-subtle)] flex items-center justify-between text-[12px]"
                  >
                    <strong className="font-semibold text-[var(--text-primary)] truncate">
                      {item.title}
                    </strong>
                    <span className="text-[var(--text-secondary)] shrink-0 ml-2">{item.meta}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-12 flex items-center justify-end gap-2.5 pt-3 border-t border-[var(--border-subtle)]">
            <button
              type="button"
              onClick={close}
              className="btn-ios-secondary !w-auto !min-h-[38px] px-4 text-[13px] font-semibold rounded-[4px]"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={submit}
              className="btn-ios-primary !w-auto !min-h-[38px] px-5 text-[13px] font-bold rounded-[4px]"
            >
              Apply Location
            </button>
          </div>
        </div>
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
                className="w-full h-11 px-3.5 rounded-[4px] bg-[var(--bg-subtle)] border border-[var(--border-strong)] text-[14px] font-semibold"
              />
            </label>
            <label className="block">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-1.5">
                Maximum Budget
              </span>
              <input
                defaultValue="₹9 Cr"
                className="w-full h-11 px-3.5 rounded-[4px] bg-[var(--bg-subtle)] border border-[var(--border-strong)] text-[14px] font-semibold"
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
            <div className="space-y-3.5">
              <label className="block">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] mb-1">
                  Custom Feed Name
                </span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. South Mumbai Sea-Facing Watch"
                  className="w-full h-10 px-3.5 rounded-[8px] rv-glass-tile border-[var(--border-strong)] focus:outline-none focus:border-[var(--accent)] focus:shadow-[0_0_0_3px_var(--accent-soft)] text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] transition"
                />
              </label>

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <span className="text-[12px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                      Include Video Formats
                    </span>
                    <span className="px-2 py-0.5 rounded-full rv-glass-pill text-[11px] font-bold text-[var(--accent)] tabular">
                      {selectedFeedCount} active
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => selectChoices(allFeedFormatIds)}
                      className="h-7 px-2.5 rounded-full rv-glass-tile text-[11px] font-bold text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--accent-border)] transition rv-pressable cursor-pointer"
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
                        className={`p-2.5 sm:p-3 rounded-[8px] border flex items-center gap-2 text-left transition rv-pressable cursor-pointer ${
                          active
                            ? "rv-accent-fill border-transparent text-white shadow-[var(--accent-glow)]"
                            : "rv-glass-tile text-[var(--text-primary)] hover:border-[var(--accent-border)]"
                        }`}
                      >
                        <span
                          className={`w-7 h-7 sm:w-8 sm:h-8 rounded-[8px] grid place-items-center shrink-0 ${
                            active
                              ? "bg-white/20 text-white"
                              : "bg-[var(--accent-soft)] text-[var(--accent)]"
                          }`}
                        >
                          <Icon name={card.icon} size={15} />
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

                <div className="space-y-2.5 pt-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                      Topics & Content Focus
                    </span>
                  </div>

                  <div className="h-9 px-3.5 rounded-full rv-glass-tile border-[var(--border-strong)] focus-within:border-[var(--accent)] flex items-center gap-2 transition">
                    <Icon name="search" size={16} className="text-[var(--accent)] shrink-0" />
                    <input
                      value={formatSearch}
                      onChange={(e) => setFormatSearch(e.target.value)}
                      placeholder="Filter topics…"
                      className="flex-1 bg-transparent border-0 focus:outline-none text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]"
                    />
                    {formatSearch && (
                      <button
                        type="button"
                        onClick={() => setFormatSearch("")}
                        aria-label="Clear topic filter"
                        className="w-5 h-5 rounded-full rv-glass-pill grid place-items-center text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      >
                        <Icon name="close" size={12} />
                      </button>
                    )}
                  </div>

                  {matchingTopics.length === 0 ? (
                    <div className="p-3.5 rounded-[8px] rv-glass-tile text-center space-y-2">
                      <p className="text-[12px] text-[var(--text-secondary)]">
                        No topics match “{formatSearch}”.
                      </p>
                      <button
                        type="button"
                        onClick={() => setFormatSearch("")}
                        className="h-7 px-3 rounded-full rv-glass-pill text-[11px] font-bold text-[var(--accent)]"
                      >
                        Show All Topics
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-1.5 max-h-40 overflow-y-auto pr-1">
                      {matchingTopics.map((topic) => {
                        const active = choices.has(topic);
                        return (
                          <button
                            key={topic}
                            type="button"
                            role="checkbox"
                            aria-checked={active}
                            onClick={() => toggleChoice(topic)}
                            className={`w-full h-9 px-3 rounded-[8px] border text-[12px] inline-flex items-center gap-2.5 text-left transition rv-pressable cursor-pointer shrink-0 ${
                              active
                                ? "bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--text-primary)] font-bold"
                                : "rv-glass-tile text-[var(--text-secondary)] font-medium hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className={`w-4 h-4 rounded-[4px] grid place-items-center shrink-0 transition ${
                                active
                                  ? "rv-accent-fill border border-transparent text-white shadow-xs"
                                  : "border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-transparent"
                              }`}
                            >
                              {active && <Icon name="check" size={12} />}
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
        <p className="text-[13px] font-semibold text-[var(--accent)] bg-[var(--accent-soft)] px-3.5 py-2 rounded-[4px]">
          {error}
        </p>
      )}

      {type !== "location" && type !== "search" && (
        <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[var(--border-subtle)] mt-5">
          <button
            type="button"
            onClick={close}
            className="btn-ios-secondary !w-auto !min-h-[38px] px-4 text-[13px] font-semibold rounded-[4px]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={submit}
            className="btn-ios-primary !w-auto !min-h-[38px] px-5 text-[13px] font-bold rounded-[4px]"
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
          type === "location" ? "max-w-3xl" : type === "search" ? "max-w-xl" : "max-w-lg"
        } ${
          type === "feed" ? "overflow-hidden p-5" : "max-h-[88vh] overflow-y-auto p-6"
        } rounded-[8px] ios-glass-heavy border border-[var(--border-strong)] shadow-[var(--shadow-lg),var(--glass-inner-glow)]`}
      >
        <header
          className={`flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] ${
            type === "feed" ? "pb-3 mb-3.5" : "pb-4 mb-4"
          }`}
        >
          <div>
            {meta.eyebrow ? <span className="ios-eyebrow">{meta.eyebrow}</span> : null}
            <h2 className="ios-section-title text-[22px] mt-1">{meta.title}</h2>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="w-9 h-9 rounded-[4px] bg-[var(--bg-subtle)] hover:bg-[var(--bg-chip-hover)] border border-[var(--border-strong)] grid place-items-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition"
          >
            <Icon name="close" size={20} />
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
