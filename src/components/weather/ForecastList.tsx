import { Droplet } from "lucide-react";

import { weatherLabel } from "@/lib/weather/codes";
import { WEEKDAYS, dayOfWeek, formatTemp, shortDate } from "@/lib/weather/format";
import type { DailyForecast, TempUnit } from "@/lib/weather/types";
import { WeatherIcon } from "./WeatherIcon";

export function ForecastList({ days, unit }: { days: DailyForecast[]; unit: TempUnit }) {
  const lows = days.map((d) => d.min);
  const highs = days.map((d) => d.max);
  const weekMin = Math.min(...lows);
  const weekMax = Math.max(...highs);
  const span = Math.max(weekMax - weekMin, 1);

  return (
    <section aria-labelledby="forecast-title" className="glass-card animate-rise rounded-3xl p-5 text-sky-foreground sm:p-6">
      <h2 id="forecast-title" className="mb-4 font-display text-lg font-semibold">7 kunlik prognoz</h2>
      <ul className="divide-y divide-glass-border">
        {days.map((d, i) => {
          const left = ((d.min - weekMin) / span) * 100;
          const width = Math.max(((d.max - d.min) / span) * 100, 6);
          return (
            <li
              key={d.date}
              className="animate-rise grid grid-cols-[5.5rem_2.5rem_minmax(0,1fr)] items-center gap-3 py-3 sm:grid-cols-[8rem_3rem_minmax(0,9rem)_minmax(0,1fr)] sm:gap-4"
              style={{ animationDelay: `${80 + i * 50}ms` }}
            >
              <div className="min-w-0">
                <p className="truncate font-semibold">{i === 0 ? "Bugun" : WEEKDAYS[dayOfWeek(d.date)]}</p>
                <p className="text-xs text-sky-muted">{shortDate(d.date)}</p>
              </div>
              <WeatherIcon code={d.weatherCode} className="w-10 sm:w-11" />
              <div className="hidden min-w-0 sm:block">
                <p className="truncate text-sm">{weatherLabel(d.weatherCode)}</p>
                {d.precipitationProbability !== null && d.precipitationProbability > 0 && (
                  <p className="flex items-center gap-1 text-xs text-sky-muted">
                    <Droplet className="h-3 w-3" aria-hidden="true" /> {d.precipitationProbability}%
                  </p>
                )}
              </div>
              <div className="grid grid-cols-[2.5rem_minmax(0,1fr)_2.5rem] items-center gap-2 text-sm tabular-nums">
                <span className="text-right text-sky-muted" aria-label="Eng past">{formatTemp(d.min, unit)}</span>
                <div className="relative h-2 rounded-full bg-glass" aria-hidden="true">
                  <div
                    className="absolute h-full rounded-full bg-linear-to-r from-rain via-sky-foreground to-sun"
                    style={{ left: `${left}%`, width: `${Math.min(width, 100 - left)}%` }}
                  />
                </div>
                <span className="font-semibold" aria-label="Eng yuqori">{formatTemp(d.max, unit)}</span>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
