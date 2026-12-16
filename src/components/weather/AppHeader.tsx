import { LocateFixed, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useNow } from "@/hooks/use-now";
import { formatClock, formatLongDate } from "@/lib/weather/format";
import type { TempUnit } from "@/lib/weather/types";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

interface AppHeaderProps {
  unit: TempUnit;
  onUnitChange: (u: TempUnit) => void;
  onLocate: () => void;
  locating: boolean;
  onRefresh: () => void;
  refreshing: boolean;
}

export function AppHeader({ unit, onUnitChange, onLocate, locating, onRefresh, refreshing }: AppHeaderProps) {
  const now = useNow(1000);

  return (
    <header className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 md:flex md:justify-between">
      <div className="flex min-w-0 items-center gap-3">
        <Logo className="h-11 w-11 shrink-0 drop-shadow-lg" />
        <div className="min-w-0">
          <p className="truncate font-display text-xl font-bold tracking-tight text-sky-foreground">
            Ob-Havo
          </p>
          <p className="truncate text-xs text-sky-muted">Ob-havo maʼlumotnomasi</p>
        </div>
      </div>

      <div className="hidden text-center lg:block" aria-live="off">
        <p className="font-display text-2xl font-semibold tabular-nums text-sky-foreground">
          {now ? formatClock(now, undefined, true) : "--:--:--"}
        </p>
        <p className="text-xs text-sky-muted">{now ? formatLongDate(now) : "\u00a0"}</p>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <div role="group" aria-label="Harorat birligi" className="glass-card flex rounded-full p-1">
          {(["C", "F"] as const).map((u) => (
            <button
              key={u}
              type="button"
              aria-pressed={unit === u}
              onClick={() => onUnitChange(u)}
              className={cn(
                "h-8 w-10 cursor-pointer rounded-full text-sm font-semibold transition-all",
                unit === u ? "bg-sky-foreground text-primary shadow" : "text-sky-foreground hover:bg-glass",
              )}
            >
              °{u}
            </button>
          ))}
        </div>
        <Button
          variant="glass"
          size="icon"
          className="h-10 w-10"
          onClick={onLocate}
          disabled={locating}
          aria-label="Joylashuvim boʻyicha ob-havo"
          title="Joylashuvim boʻyicha ob-havo"
        >
          <LocateFixed className={cn(locating && "animate-pulse")} />
        </Button>
        <Button
          variant="glass"
          size="icon"
          className="h-10 w-10"
          onClick={onRefresh}
          disabled={refreshing}
          aria-label="Ob-havoni yangilash"
          title="Ob-havoni yangilash"
        >
          <RefreshCw className={cn(refreshing && "animate-spin")} />
        </Button>
      </div>
    </header>
  );
}
