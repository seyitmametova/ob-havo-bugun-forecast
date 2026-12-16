export type WeatherGroup = "clear" | "partly" | "cloudy" | "fog" | "drizzle" | "rain" | "snow" | "storm";

const LABELS: Record<number, string> = {
  0: "Ochiq osmon",
  1: "Asosan ochiq",
  2: "Qisman bulutli",
  3: "Bulutli",
  45: "Tuman",
  48: "Qirovli tuman",
  51: "Yengil shivalama",
  53: "Shivalama yomgʻir",
  55: "Kuchli shivalama",
  56: "Muzli shivalama",
  57: "Kuchli muzli shivalama",
  61: "Yengil yomgʻir",
  63: "Yomgʻir",
  65: "Kuchli yomgʻir",
  66: "Muzli yomgʻir",
  67: "Kuchli muzli yomgʻir",
  71: "Yengil qor",
  73: "Qor",
  75: "Kuchli qor",
  77: "Qor donachalari",
  80: "Yengil jala",
  81: "Jala",
  82: "Kuchli jala",
  85: "Qor yogʻishi",
  86: "Kuchli qor yogʻishi",
  95: "Momaqaldiroq",
  96: "Doʻlli momaqaldiroq",
  99: "Kuchli doʻlli momaqaldiroq",
};

export function weatherLabel(code: number, isDay = true): string {
  if (code === 0) return isDay ? "Quyoshli" : "Ochiq osmon";
  return LABELS[code] ?? "Nomaʼlum";
}

export function weatherGroup(code: number): WeatherGroup {
  if (code === 0 || code === 1) return "clear";
  if (code === 2) return "partly";
  if (code === 3) return "cloudy";
  if (code === 45 || code === 48) return "fog";
  if (code >= 51 && code <= 57) return "drizzle";
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return "rain";
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "snow";
  if (code >= 95) return "storm";
  return "cloudy";
}

export type SkyTheme =
  | "clear-day"
  | "clear-night"
  | "cloudy-day"
  | "cloudy-night"
  | "rain"
  | "snow"
  | "storm"
  | "fog";

export const SKY_THEMES: SkyTheme[] = [
  "clear-day",
  "clear-night",
  "cloudy-day",
  "cloudy-night",
  "rain",
  "snow",
  "storm",
  "fog",
];

export function skyTheme(code: number, isDay: boolean): SkyTheme {
  const g = weatherGroup(code);
  switch (g) {
    case "clear":
    case "partly":
      return isDay ? "clear-day" : "clear-night";
    case "cloudy":
      return isDay ? "cloudy-day" : "cloudy-night";
    case "drizzle":
    case "rain":
      return "rain";
    case "snow":
      return "snow";
    case "storm":
      return "storm";
    case "fog":
      return "fog";
  }
}
