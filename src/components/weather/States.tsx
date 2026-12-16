import { CloudOff, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";

export function WeatherSkeleton() {
  return (
    <div role="status" aria-label="Ob-havo yuklanmoqda" className="grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <div className="glass-card h-80 animate-pulse rounded-3xl p-8">
        <div className="h-8 w-40 rounded-lg bg-glass-strong" />
        <div className="mt-3 h-4 w-56 rounded bg-glass" />
        <div className="mt-12 h-24 w-48 rounded-2xl bg-glass-strong" />
      </div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="glass-card h-32 animate-pulse rounded-2xl" style={{ animationDelay: `${i * 90}ms` }} />
        ))}
      </div>
      <div className="glass-card h-96 animate-pulse rounded-3xl lg:col-span-2" />
      <span className="sr-only">Yuklanmoqda…</span>
    </div>
  );
}

export function WeatherError({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div role="alert" className="glass-card animate-rise mx-auto flex max-w-lg flex-col items-center rounded-3xl p-10 text-center text-sky-foreground">
      <CloudOff className="h-14 w-14 text-sky-muted" aria-hidden="true" />
      <h2 className="mt-4 font-display text-xl font-semibold">Maʼlumotni yuklab boʻlmadi</h2>
      <p className="mt-2 text-sm text-sky-muted">{message}</p>
      <Button variant="glass" className="mt-6 h-10 px-5" onClick={onRetry}>
        <RefreshCw /> Qayta urinish
      </Button>
    </div>
  );
}
