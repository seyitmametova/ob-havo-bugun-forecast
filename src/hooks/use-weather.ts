import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect, useState } from "react";

import { FORECAST_TTL_MS, readPref, writePref } from "@/lib/weather/cache";
import { getWeather } from "@/lib/weather/service";
import type { City, TempUnit } from "@/lib/weather/types";

export const DEFAULT_CITY: City = {
  id: 1512569,
  name: "Toshkent",
  country: "Oʻzbekiston",
  admin1: null,
  latitude: 41.2647,
  longitude: 69.2163,
};

const weatherKey = (city: City) => ["weather", city.latitude.toFixed(2), city.longitude.toFixed(2)];

/** Selected city and unit, persisted in localStorage; null until restored on the client. */
export function useWeatherPrefs() {
  const [city, setCityState] = useState<City | null>(null);
  const [unit, setUnitState] = useState<TempUnit>("C");

  useEffect(() => {
    setCityState(readPref<City>("city", DEFAULT_CITY));
    setUnitState(readPref<TempUnit>("unit", "C"));
  }, []);

  const setCity = useCallback((c: City) => {
    setCityState(c);
    writePref("city", c);
  }, []);
  const setUnit = useCallback((u: TempUnit) => {
    setUnitState(u);
    writePref("unit", u);
  }, []);

  return { city, setCity, unit, setUnit };
}

export function useWeather(city: City | null) {
  const queryClient = useQueryClient();
  const [refreshing, setRefreshing] = useState(false);

  const query = useQuery({
    queryKey: city ? weatherKey(city) : ["weather", "none"],
    queryFn: () => getWeather(city!.latitude, city!.longitude),
    enabled: city !== null,
    staleTime: FORECAST_TTL_MS,
    // Re-check every TTL so an open tab replaces outdated cached data on its own.
    refetchInterval: FORECAST_TTL_MS,
    refetchOnWindowFocus: true,
    retry: 1,
  });

  const refresh = useCallback(async () => {
    if (!city) return;
    setRefreshing(true);
    try {
      const result = await getWeather(city.latitude, city.longitude, { force: true });
      queryClient.setQueryData(weatherKey(city), result);
      return result;
    } finally {
      setRefreshing(false);
    }
  }, [city, queryClient]);

  return { ...query, refresh, refreshing };
}
