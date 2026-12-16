import { Droplets, Gauge, Sunrise, Sunset, Thermometer, Wind } from "lucide-react";
import type { ReactNode } from "react";

import { formatTemp, hpaToMmHg, localTime, windDirection } from "@/lib/weather/format";
import type { TempUnit, WeatherData } from "@/lib/weather/types";

interface DetailProps {
  icon: ReactNode;
  label: string;
  value: string;
  hint?: string;
  delay: number;
  children?: ReactNode;
}

function Detail({ icon, label, value, hint, delay, children }: DetailProps) {
  return (
    <div
      className="glass-card animate-rise flex flex-col gap-3 rounded-2xl p-4 text-sky-foreground transition-transform duration-300 hover:-translate-y-1 sm:p-5"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-center gap-2 text-sm text-sky-muted">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-glass-strong text-sky-foreground [&_svg]:h-4 [&_svg]:w-4">
          {icon}
        </span>
        {label}
      </div>
      <p className="font-display text-2xl font-semibold tabular-nums sm:text-3xl">{value}</p>
      {children}
      {hint && <p className="text-xs text-sky-muted">{hint}</p>}
    </div>
  );
}

export function WeatherDetails({ data, unit }: { data: WeatherData; unit: TempUnit }) {
  const { current } = data;
  const today = data.daily[0];

  return (
    <section aria-label="Batafsil maʼlumot" className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
      <Detail icon={<Thermometer />} label="Seziladigan harorat" value={formatTemp(current.apparent, unit)} delay={60}
        hint={current.apparent < current.temperature ? "Haqiqiydan sovuqroq seziladi" : "Haqiqiy haroratga yaqin"} />
      <Detail icon={<Droplets />} label="Namlik" value={`${Math.round(current.humidity)}%`} delay={120}>
        <div className="h-1.5 overflow-hidden rounded-full bg-glass" aria-hidden="true">
          <div className="h-full rounded-full bg-sky-foreground transition-all duration-700" style={{ width: `${current.humidity}%` }} />
        </div>
      </Detail>
      <Detail icon={<Wind />} label="Shamol tezligi" value={`${current.windSpeed.toFixed(1)} m/s`}
        hint={`Yoʻnalish: ${windDirection(current.windDirection)}`} delay={180} />
      <Detail icon={<Gauge />} label="Atmosfera bosimi" value={`${Math.round(current.pressure)} hPa`}
        hint={`${hpaToMmHg(current.pressure)} mm sim. ust.`} delay={240} />
      <Detail icon={<Sunrise />} label="Quyosh chiqishi" value={today ? localTime(today.sunrise) : "—"} delay={300} />
      <Detail icon={<Sunset />} label="Quyosh botishi" value={today ? localTime(today.sunset) : "—"} delay={360} />
    </section>
  );
}
