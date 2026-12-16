import { Loader2, MapPin, Search, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

import { useCitySearch } from "@/hooks/use-city-search";
import { findCities } from "@/lib/weather/service";
import type { City } from "@/lib/weather/types";
import { cn } from "@/lib/utils";

interface CitySearchProps {
  onSelect: (city: City) => void;
  recent: City[];
}

function cityDetail(c: City) {
  return [c.admin1, c.country].filter(Boolean).join(", ");
}

export function CitySearch({ onSelect, recent }: CitySearchProps) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const listId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);

  const { data: results = [], isFetching, isError, isSuccess } = useCitySearch(query);
  const typed = query.trim().length >= 2;

  useEffect(() => setActive(-1), [results]);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  const choose = (city: City) => {
    onSelect(city);
    setQuery("");
    setOpen(false);
    setError(null);
  };

  const submit = async () => {
    const q = query.trim();
    if (!q) {
      setError("Shahar nomini kiriting.");
      return;
    }
    const picked = active >= 0 ? results[active] : undefined;
    if (picked) return choose(picked);
    setSubmitting(true);
    try {
      const found = await findCities(q);
      const first = found[0];
      if (first) choose(first);
      else {
        setError(`“${q}” nomli shahar topilmadi. Nomini tekshirib, qayta urining.`);
        setOpen(false);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Qidiruvda xatolik yuz berdi.");
    } finally {
      setSubmitting(false);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActive((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, -1));
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  const showList = open && typed;

  return (
    <div ref={wrapRef} className="relative z-30 w-full">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          void submit();
        }}
        className="glass-card flex items-center gap-2 rounded-2xl px-4 py-1.5 transition-shadow focus-within:ring-2 focus-within:ring-sky-foreground/60"
      >
        <Search className="h-5 w-5 shrink-0 text-sky-muted" aria-hidden="true" />
        <input
          type="text"
          role="combobox"
          aria-label="Shahar nomi"
          aria-expanded={showList}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
          placeholder="Shaharni qidiring, masalan: Samarqand"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            setError(null);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          autoComplete="off"
          className="h-11 min-w-0 flex-1 bg-transparent text-base text-sky-foreground outline-hidden placeholder:text-sky-muted"
        />
        {(isFetching || submitting) && (
          <Loader2 className="h-4 w-4 shrink-0 animate-spin text-sky-muted" aria-hidden="true" />
        )}
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setError(null);
            }}
            aria-label="Tozalash"
            className="cursor-pointer rounded-full p-1 text-sky-muted hover:bg-glass hover:text-sky-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        )}
        <button
          type="submit"
          className="h-9 shrink-0 cursor-pointer rounded-xl bg-sky-foreground px-4 text-sm font-semibold text-primary shadow transition-transform hover:scale-[1.03] active:scale-95"
        >
          Qidirish
        </button>
      </form>

      {showList && (
        <ul
          id={listId}
          role="listbox"
          aria-label="Shahar takliflari"
          className="animate-in fade-in slide-in-from-top-2 absolute left-0 right-0 top-full mt-2 overflow-hidden rounded-2xl border border-border bg-popover p-1.5 text-popover-foreground shadow-2xl"
        >
          {results.map((c, i) => (
            <li
              key={c.id}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === active}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => choose(c)}
              onMouseEnter={() => setActive(i)}
              className={cn(
                "flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 transition-colors",
                i === active ? "bg-accent" : "hover:bg-accent",
              )}
            >
              <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span className="min-w-0">
                <span className="block truncate font-medium">{c.name}</span>
                <span className="block truncate text-xs text-muted-foreground">{cityDetail(c)}</span>
              </span>
            </li>
          ))}
          {isSuccess && results.length === 0 && !isFetching && (
            <li className="px-3 py-3 text-sm text-muted-foreground">Bunday shahar topilmadi</li>
          )}
          {isError && (
            <li className="px-3 py-3 text-sm text-destructive">Takliflarni yuklab boʻlmadi</li>
          )}
          {!isSuccess && !isError && (
            <li className="px-3 py-3 text-sm text-muted-foreground">Qidirilmoqda…</li>
          )}
        </ul>
      )}

      {error && (
        <p role="alert" className="animate-in fade-in mt-2 rounded-xl bg-destructive/85 px-4 py-2 text-sm text-destructive-foreground">
          {error}
        </p>
      )}

      {recent.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2" aria-label="Soʻnggi shaharlar">
          {recent.map((c) => (
            <button
              key={`${c.latitude},${c.longitude}`}
              type="button"
              onClick={() => choose(c)}
              className="glass-card cursor-pointer rounded-full px-3 py-1 text-xs font-medium text-sky-foreground transition-all hover:bg-glass-strong"
            >
              {c.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
