import { useQuery } from "@tanstack/react-query";

import { findCities } from "@/lib/weather/service";
import { useDebounced } from "./use-debounced";

export function useCitySearch(query: string) {
  const debounced = useDebounced(query.trim(), 300);
  return useQuery({
    queryKey: ["cities", debounced.toLowerCase()],
    queryFn: ({ signal }) => findCities(debounced, signal),
    enabled: debounced.length >= 2,
    staleTime: 60 * 60 * 1000,
    retry: 0,
  });
}
