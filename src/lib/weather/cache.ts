// localStorage cache with timestamps. Every read/write is wrapped so private mode or a full
// quota degrades to "no cache" instead of breaking the app.
export interface CacheEntry<T> {
  savedAt: number;
  data: T;
}

const PREFIX = "obhavo:";
const MAX_FORECAST_ENTRIES = 20;

export const FORECAST_TTL_MS = 10 * 60 * 1000;
export const GEOCODE_TTL_MS = 24 * 60 * 60 * 1000;

function storage(): Storage | null {
  try {
    return typeof window === "undefined" ? null : window.localStorage;
  } catch {
    return null;
  }
}

export function isFresh(entry: { savedAt: number }, ttlMs: number, now = Date.now()): boolean {
  return now - entry.savedAt < ttlMs && entry.savedAt <= now;
}

export function readCache<T>(key: string): CacheEntry<T> | null {
  const store = storage();
  if (!store) return null;
  try {
    const raw = store.getItem(PREFIX + key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CacheEntry<T>;
    if (typeof parsed.savedAt !== "number" || parsed.data == null) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function writeCache<T>(key: string, data: T, now = Date.now()): void {
  const store = storage();
  if (!store) return;
  const entry: CacheEntry<T> = { savedAt: now, data };
  try {
    store.setItem(PREFIX + key, JSON.stringify(entry));
  } catch {
    pruneCache("forecast:", 0);
    try {
      store.setItem(PREFIX + key, JSON.stringify(entry));
    } catch {
      /* storage full or blocked: run without cache */
    }
  }
}

/** Keeps only the newest `keep` entries whose key starts with `group`. */
export function pruneCache(group: string, keep = MAX_FORECAST_ENTRIES): void {
  const store = storage();
  if (!store) return;
  const entries: { key: string; savedAt: number }[] = [];
  for (let i = 0; i < store.length; i++) {
    const key = store.key(i);
    if (!key || !key.startsWith(PREFIX + group)) continue;
    try {
      const parsed = JSON.parse(store.getItem(key) ?? "") as { savedAt?: number };
      entries.push({ key, savedAt: parsed.savedAt ?? 0 });
    } catch {
      entries.push({ key, savedAt: 0 });
    }
  }
  entries
    .sort((a, b) => b.savedAt - a.savedAt)
    .slice(keep)
    .forEach((e) => store.removeItem(e.key));
}

export function readPref<T>(key: string, fallback: T): T {
  return readCache<T>(`pref:${key}`)?.data ?? fallback;
}

export function writePref<T>(key: string, value: T): void {
  writeCache(`pref:${key}`, value);
}
