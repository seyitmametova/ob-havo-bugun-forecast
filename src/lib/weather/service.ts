import { fetchForecast, searchCities } from "./api";
import { FORECAST_TTL_MS, GEOCODE_TTL_MS, isFresh, pruneCache, readCache, writeCache } from "./cache";
import type { City, WeatherData, WeatherResult } from "./types";

export function forecastKey(lat: number, lon: number) {
  return `forecast:${lat.toFixed(2)},${lon.toFixed(2)}`;
}

/**
 * Returns cached weather while it is fresh, otherwise fetches and caches it.
 * When the network fails but an older copy exists, that copy is returned marked stale.
 */
export async function getWeather(
  lat: number,
  lon: number,
  opts: { force?: boolean } = {},
): Promise<WeatherResult> {
  const key = forecastKey(lat, lon);
  const cached = readCache<WeatherData>(key);
  if (cached && !opts.force && isFresh(cached, FORECAST_TTL_MS)) {
    return { data: cached.data, savedAt: cached.savedAt, stale: false };
  }
  try {
    const data = await fetchForecast(lat, lon);
    const now = Date.now();
    writeCache(key, data, now);
    pruneCache("forecast:");
    return { data, savedAt: now, stale: false };
  } catch (err) {
    if (cached) return { data: cached.data, savedAt: cached.savedAt, stale: true };
    throw err;
  }
}

export async function findCities(query: string, signal?: AbortSignal): Promise<City[]> {
  const q = query.trim();
  if (q.length < 2) return [];
  const key = `geo:${q.toLowerCase()}`;
  const cached = readCache<City[]>(key);
  if (cached && isFresh(cached, GEOCODE_TTL_MS)) return cached.data;
  const cities = await searchCities(q, signal);
  writeCache(key, cities);
  pruneCache("geo:", 40);
  return cities;
}
