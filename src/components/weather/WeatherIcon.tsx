import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  Moon,
  Sun,
} from "lucide-react";

import { weatherGroup, weatherLabel } from "@/lib/weather/codes";
import { cn } from "@/lib/utils";

interface WeatherIconProps {
  code: number;
  isDay?: boolean;
  className?: string;
  animated?: boolean;
}

/** Layered, colored weather icon for a WMO weather code. */
export function WeatherIcon({ code, isDay = true, className, animated = false }: WeatherIconProps) {
  const group = weatherGroup(code);
  const float = animated ? "animate-float" : "";
  const spin = animated ? "animate-spin-slow" : "";
  const label = weatherLabel(code, isDay);

  const Celestial = isDay ? (
    <Sun className={cn("h-full w-full fill-sun/40 text-sun drop-shadow-lg", spin)} strokeWidth={1.6} />
  ) : (
    <Moon className="h-full w-full fill-moon/30 text-moon drop-shadow-lg" strokeWidth={1.6} />
  );

  const precip = {
    drizzle: <CloudDrizzle className="h-full w-full fill-cloud/85 text-rain" strokeWidth={1.6} />,
    rain: <CloudRain className="h-full w-full fill-cloud/80 text-rain" strokeWidth={1.6} />,
    snow: <CloudSnow className="h-full w-full fill-cloud/85 text-snow" strokeWidth={1.6} />,
    storm: <CloudLightning className="h-full w-full fill-cloud-dark/80 text-bolt" strokeWidth={1.6} />,
    fog: <CloudFog className="h-full w-full fill-cloud/60 text-cloud" strokeWidth={1.6} />,
  } as const;

  return (
    <div role="img" aria-label={label} className={cn("relative aspect-square shrink-0", className)}>
      {group === "clear" && <div className="absolute inset-[6%]">{Celestial}</div>}

      {group === "partly" && (
        <>
          <div className="absolute right-[4%] top-[2%] h-[62%] w-[62%]">{Celestial}</div>
          <div className={cn("absolute bottom-[6%] left-[2%] h-[72%] w-[72%]", float)}>
            <Cloud className="h-full w-full fill-cloud text-cloud drop-shadow-xl" strokeWidth={1.6} />
          </div>
        </>
      )}

      {group === "cloudy" && (
        <>
          <div className="absolute right-[2%] top-[8%] h-[62%] w-[62%] opacity-80">
            <Cloud className="h-full w-full fill-cloud-dark text-cloud-dark" strokeWidth={1.6} />
          </div>
          <div className={cn("absolute bottom-[8%] left-[2%] h-[76%] w-[76%]", float)}>
            <Cloud className="h-full w-full fill-cloud text-cloud drop-shadow-xl" strokeWidth={1.6} />
          </div>
        </>
      )}

      {group in precip && (
        <div className={cn("absolute inset-[4%] drop-shadow-xl", float)}>
          {precip[group as keyof typeof precip]}
        </div>
      )}
    </div>
  );
}
