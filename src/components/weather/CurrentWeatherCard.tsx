import { ArrowDown, ArrowUp, Clock, Database, MapPin } from "lucide-react";

import { useNow } from "@/hooks/use-now";
import { weatherLabel } from "@/lib/weather/codes";
import { formatClock, formatLongDate, formatTemp, timeAgo } from "@/lib/weather/format";
import type { City, TempUnit, WeatherResult } from "@/lib/weather/types";
import { WeatherIcon } from "./WeatherIcon";

interface Props {
  city: City;
  result: WeatherResult;
  unit: TempUnit;
}

export function CurrentWeatherCard({ city, result, unit }: Props) {
  const now = useNow(30_000);
  const { current, daily, timezone } = result.data;
  const today = daily[0];
  const detail = [city.admin1, city.country].filter(Boolean).join(", ");

  return (
    <section
      aria-label="Hozirgi ob-havo"
      className="glass-card animate-rise relative overflow-hidden rounded-3xl p-6 text-sky-foreground sm:p-8"
    >
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
        <div className="min-w-0">
          <h1 className="flex min-w-0 items-center gap-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            <MapPin className="h-6 w-6 shrink-0" aria-hidden="true" />
            <span className="truncate">{city.name}</span>
          </h1>
          {detail && <p className="mt-1 truncate text-sm text-sky-muted">{detail}</p>}
          <p className="mt-3 flex items-center gap-1.5 text-sm text-sky-muted">
            <Clock className="h-4 w-4" aria-hidden="true" />
            {now ? `${formatLongDate(now, timezone)} · ${formatClock(now, timezone)}` : "\u00a0"}
          </p>
        </div>
        <WeatherIcon code={current.weatherCode} isDay={current.isDay} animated className="w-24 sm:w-32" />
      </div>

      <div className="mt-6 flex flex-wrap items-end gap-x-6 gap-y-3">
        <p className="font-display text-8xl font-light leading-none tracking-tighter tabular-nums sm:text-9xl">
          {formatTemp(current.temperature, unit)}
          <span className="align-top text-3xl font-normal text-sky-muted sm:text-4xl">{unit}</span>
        </p>
        <div className="pb-2">
          <p className="font-display text-2xl font-semibold">{weatherLabel(current.weatherCode, current.isDay)}</p>
          <p className="text-sm text-sky-muted">
            Seziladi: <span className="font-semibold text-sky-foreground">{formatTemp(current.apparent, unit)}</span>
          </p>
          {today && (
            <p className="mt-1 flex items-center gap-3 text-sm">
              <span className="flex items-center gap-0.5">
                <ArrowUp className="h-4 w-4" aria-hidden="true" /> {formatTemp(today.max, unit)}
              </span>
              <span className="flex items-center gap-0.5 text-sky-muted">
                <ArrowDown className="h-4 w-4" aria-hidden="true" /> {formatTemp(today.min, unit)}
              </span>
            </p>
          )}
        </div>
      </div>

      <p className="mt-6 flex items-center gap-1.5 text-xs text-sky-muted">
        <Database className="h-3.5 w-3.5" aria-hidden="true" />
        {result.stale
          ? `Internet yoʻq — saqlangan maʼlumot (${timeAgo(result.savedAt, now?.getTime())})`
          : `Yangilangan: ${timeAgo(result.savedAt, now?.getTime())}`}
      </p>
    </section>
  );
}
