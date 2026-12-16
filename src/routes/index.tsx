import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

import { AppHeader } from "@/components/weather/AppHeader";
import { CitySearch } from "@/components/weather/CitySearch";
import { CurrentWeatherCard } from "@/components/weather/CurrentWeatherCard";
import { ForecastList } from "@/components/weather/ForecastList";
import { SkyBackground } from "@/components/weather/SkyBackground";
import { WeatherError, WeatherSkeleton } from "@/components/weather/States";
import { WeatherDetails } from "@/components/weather/WeatherDetails";
import { useWeather, useWeatherPrefs } from "@/hooks/use-weather";
import { readPref, writePref } from "@/lib/weather/cache";
import { skyTheme } from "@/lib/weather/codes";
import type { City } from "@/lib/weather/types";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ob-Havo | Weather Forecast — ob-havo maʼlumotnomasi" },
      {
        name: "description",
        content: "Istalgan shahar uchun hozirgi ob-havo, 7 kunlik prognoz, namlik, shamol, bosim va quyosh chiqish-botish vaqtlari.",
      },
      { property: "og:title", content: "Ob-Havo | Weather Forecast" },
      { property: "og:description", content: "Hozirgi ob-havo va 7 kunlik prognoz — istalgan shahar uchun." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const MAX_RECENT = 5;

function Index() {
  const { city, setCity, unit, setUnit } = useWeatherPrefs();
  const weather = useWeather(city);
  const [locating, setLocating] = useState(false);
  const [recent, setRecent] = useState<City[]>([]);

  useEffect(() => setRecent(readPref<City[]>("recent", [])), []);

  const selectCity = useCallback(
    (c: City) => {
      setCity(c);
      if (c.id < 0) return;
      setRecent((prev) => {
        const next = [c, ...prev.filter((p) => p.id !== c.id)].slice(0, MAX_RECENT);
        writePref("recent", next);
        return next;
      });
    },
    [setCity],
  );

  const locate = () => {
    if (!("geolocation" in navigator)) {
      toast.error("Brauzeringiz joylashuvni aniqlashni qoʻllab-quvvatlamaydi.");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocating(false);
        selectCity({
          id: -1,
          name: "Mening joylashuvim",
          country: `${pos.coords.latitude.toFixed(2)}°, ${pos.coords.longitude.toFixed(2)}°`,
          admin1: null,
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        });
        toast.success("Joylashuvingiz aniqlandi");
      },
      (err) => {
        setLocating(false);
        toast.error(
          err.code === err.PERMISSION_DENIED
            ? "Joylashuvga ruxsat berilmadi. Brauzer sozlamalarida ruxsat bering."
            : "Joylashuvni aniqlab boʻlmadi. Qayta urinib koʻring.",
        );
      },
      { enableHighAccuracy: false, timeout: 10_000, maximumAge: 5 * 60_000 },
    );
  };

  const refresh = async () => {
    try {
      const res = await weather.refresh();
      if (res?.stale) toast.warning("Internet yoʻq — saqlangan maʼlumot koʻrsatilmoqda.");
      else if (res) toast.success("Ob-havo yangilandi");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Yangilab boʻlmadi.");
    }
  };

  const result = weather.data;
  const theme = result ? skyTheme(result.data.current.weatherCode, result.data.current.isDay) : "clear-day";

  return (
    <div className="relative min-h-screen">
      <SkyBackground theme={theme} />
      <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 sm:py-8">
        <AppHeader
          unit={unit}
          onUnitChange={setUnit}
          onLocate={locate}
          locating={locating}
          onRefresh={() => void refresh()}
          refreshing={weather.refreshing || weather.isFetching}
        />

        <div className="mx-auto w-full max-w-2xl">
          <CitySearch onSelect={selectCity} recent={recent.filter((r) => r.id !== city?.id)} />
        </div>

        {!city || (weather.isPending && !result) ? (
          <WeatherSkeleton />
        ) : weather.isError && !result ? (
          <WeatherError
            message={weather.error instanceof Error ? weather.error.message : "Nomaʼlum xatolik."}
            onRetry={() => void weather.refetch()}
          />
        ) : result ? (
          <div key={`${city.latitude},${city.longitude}`} className="grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
            <CurrentWeatherCard city={city} result={result} unit={unit} />
            <WeatherDetails data={result.data} unit={unit} />
            <div className="lg:col-span-2">
              <ForecastList days={result.data.daily} unit={unit} />
            </div>
          </div>
        ) : null}

        <footer className="pb-2 text-center text-xs text-sky-muted">
          Maʼlumotlar manbasi:{" "}
          <a href="https://open-meteo.com/" target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-sky-foreground">
            Open-Meteo
          </a>
        </footer>
      </main>
    </div>
  );
}
