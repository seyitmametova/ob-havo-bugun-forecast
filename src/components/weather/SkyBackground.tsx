import { Cloud } from "lucide-react";

import { SKY_THEMES, type SkyTheme } from "@/lib/weather/codes";
import { cn } from "@/lib/utils";

/** Full-page sky that cross-fades between weather themes. */
export function SkyBackground({ theme }: { theme: SkyTheme }) {
  const showClouds = theme.startsWith("cloudy") || theme === "rain" || theme === "storm" || theme === "fog";
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {SKY_THEMES.map((t) => (
        <div
          key={t}
          className={cn(
            "absolute inset-0 transition-opacity duration-[1500ms] ease-out",
            t === theme ? "opacity-100" : "opacity-0",
          )}
          style={{ backgroundImage: `var(--sky-${t})` }}
        />
      ))}

      {theme === "clear-night" && (
        <div
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              "radial-gradient(1px 1px at 20% 30%, var(--sky-foreground), transparent), radial-gradient(1px 1px at 70% 20%, var(--sky-foreground), transparent), radial-gradient(1.5px 1.5px at 40% 60%, var(--sky-foreground), transparent), radial-gradient(1px 1px at 85% 55%, var(--sky-foreground), transparent), radial-gradient(1px 1px at 10% 80%, var(--sky-foreground), transparent), radial-gradient(1.5px 1.5px at 55% 12%, var(--sky-foreground), transparent)",
            backgroundSize: "420px 420px",
          }}
        />
      )}

      {theme === "clear-day" && (
        <div className="absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-sun/30 blur-3xl" />
      )}

      {showClouds && (
        <>
          <Cloud className="animate-drift absolute top-[12%] h-40 w-40 fill-cloud/20 text-transparent" />
          <Cloud
            className="animate-drift absolute top-[38%] h-64 w-64 fill-cloud/10 text-transparent"
            style={{ animationDelay: "-30s", animationDuration: "95s" }}
          />
          <Cloud
            className="animate-drift absolute top-[70%] h-32 w-32 fill-cloud/15 text-transparent"
            style={{ animationDelay: "-55s" }}
          />
        </>
      )}

      {(theme === "rain" || theme === "storm") && <div className="rain-overlay absolute inset-0 opacity-60" />}
      {theme === "snow" && <div className="snow-overlay absolute inset-0" />}
    </div>
  );
}
