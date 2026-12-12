import { useEffect, useMemo, useRef } from "react";
import { getInstagramSearchResults, type SearchProfileItem } from "../data";

export interface SearchPopupProps {
  isOpen: boolean;
  query: string;
  setQuery: (value: string) => void;
  onClose: () => void;
  onProfile: (profile: SearchProfileItem) => void;
  onPlace: () => void;
  compact?: boolean;
}

export function useSearchPopupState(isOpen: boolean, query: string, onClose: () => void) {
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

  return {
    inputRef,
    hasQuery,
    profiles,
    places,
  };
}
