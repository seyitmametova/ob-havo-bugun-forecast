import type { City, WeatherData } from "./types";

const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

export class WeatherApiError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "WeatherApiError";
  }
}

async function fetchJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12_000);
  const onAbort = () => controller.abort();
  signal?.addEventListener("abort", onAbort);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) {
      throw new WeatherApiError(
        res.status >= 500
          ? "Ob-havo xizmati vaqtincha ishlamayapti. Birozdan so‘ng qayta urinib ko‘ring."
          : "So‘rovda xatolik yuz berdi. Qayta urinib ko‘ring.",
      );
    }
    return (await res.json()) as T;
  } catch (err) {
    if (err instanceof WeatherApiError) throw err;
    if (signal?.aborted) throw err;
    if (controller.signal.aborted) {
      throw new WeatherApiError("Server javob bermadi. Internet aloqangizni tekshiring.");
    }
    throw new WeatherApiError("Internetga ulanib bo‘lmadi. Aloqani tekshirib, qayta urining.");
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener("abort", onAbort);
  }
}

interface GeoResponse {
  results?: {
    id: number;
    name: string;
    country?: string;
    admin1?: string;
    latitude: number;
    longitude: number;
  }[];
}

export async function searchCities(query: string, signal?: AbortSignal): Promise<City[]> {
  const params = new URLSearchParams({
    name: query,
    count: "7",
    language: "uz",
    format: "json",
  });
  const json = await fetchJson<GeoResponse>(`${GEO_URL}?${params}`, signal);
  return (json.results ?? []).map((r) => ({
    id: r.id,
    name: r.name,
    country: r.country ?? "",
    admin1: r.admin1 ?? null,
    latitude: r.latitude,
    longitude: r.longitude,
  }));
}

interface ForecastResponse {
  timezone: string;
  current: {
    time: string;
    temperature_2m: number;
    apparent_temperature: number;
    relative_humidity_2m: number;
    wind_speed_10m: number;
    wind_direction_10m: number;
    pressure_msl: number;
    weather_code: number;
    is_day: number;
  };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    sunrise: string[];
    sunset: string[];
    precipitation_probability_max?: (number | null)[];
  };
}

export async function fetchForecast(lat: number, lon: number): Promise<WeatherData> {
  const params = new URLSearchParams({
    latitude: lat.toFixed(4),
    longitude: lon.toFixed(4),
    current:
      "temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,wind_direction_10m,pressure_msl,weather_code,is_day",
    daily:
      "weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_probability_max",
    timezone: "auto",
    forecast_days: "7",
    wind_speed_unit: "ms",
  });
  const json = await fetchJson<ForecastResponse>(`${FORECAST_URL}?${params}`);
  if (!json.current || !json.daily) {
    throw new WeatherApiError("Ob-havo ma’lumotlari to‘liq kelmadi. Qayta urinib ko‘ring.");
  }
  const d = json.daily;
  return {
    timezone: json.timezone,
    current: {
      time: json.current.time,
      temperature: json.current.temperature_2m,
      apparent: json.current.apparent_temperature,
      humidity: json.current.relative_humidity_2m,
      windSpeed: json.current.wind_speed_10m,
      windDirection: json.current.wind_direction_10m,
      pressure: json.current.pressure_msl,
      weatherCode: json.current.weather_code,
      isDay: json.current.is_day === 1,
    },
    daily: d.time.map((date, i) => ({
      date,
      weatherCode: d.weather_code[i] ?? 0,
      max: d.temperature_2m_max[i] ?? 0,
      min: d.temperature_2m_min[i] ?? 0,
      sunrise: d.sunrise[i] ?? "",
      sunset: d.sunset[i] ?? "",
      precipitationProbability: d.precipitation_probability_max?.[i] ?? null,
    })),
  };
}
