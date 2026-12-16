import type { TempUnit } from "./types";

export const MONTHS = [
  "yanvar", "fevral", "mart", "aprel", "may", "iyun",
  "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr",
];
export const WEEKDAYS = ["Yakshanba", "Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba"];
export const WEEKDAYS_SHORT = ["Yak", "Dush", "Sesh", "Chor", "Pay", "Jum", "Shan"];

export function convertTemp(celsius: number, unit: TempUnit): number {
  return unit === "F" ? (celsius * 9) / 5 + 32 : celsius;
}

export function formatTemp(celsius: number, unit: TempUnit): string {
  return `${Math.round(convertTemp(celsius, unit))}°`;
}

/** hPa to millimetres of mercury. */
export function hpaToMmHg(hpa: number): number {
  return Math.round(hpa * 0.750062);
}

/** "2026-12-16T07:58" -> "07:58" (already in the city's local time). */
export function localTime(iso: string): string {
  return iso.slice(11, 16) || "—";
}

function partsIn(date: Date, timeZone?: string) {
  const fmt = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "numeric",
    day: "numeric",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  });
  const get = (t: string) => fmt.formatToParts(date).find((p) => p.type === t)?.value ?? "";
  const weekdayIdx = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return {
    year: get("year"),
    month: Number(get("month")) - 1,
    day: Number(get("day")),
    weekday: weekdayIdx < 0 ? 0 : weekdayIdx,
    time: `${get("hour")}:${get("minute")}`,
    seconds: get("second"),
  };
}

export function safeTimeZone(tz: string | undefined): string | undefined {
  if (!tz) return undefined;
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: tz });
    return tz;
  } catch {
    return undefined;
  }
}

export function formatLongDate(date: Date, timeZone?: string): string {
  const p = partsIn(date, safeTimeZone(timeZone));
  return `${WEEKDAYS[p.weekday]}, ${p.day}-${MONTHS[p.month]}, ${p.year}`;
}

export function formatClock(date: Date, timeZone?: string, withSeconds = false): string {
  const p = partsIn(date, safeTimeZone(timeZone));
  return withSeconds ? `${p.time}:${p.seconds}` : p.time;
}

/** "2026-12-16" -> weekday index without timezone drift. */
export function dayOfWeek(isoDate: string): number {
  const [y, m, d] = isoDate.split("-").map(Number);
  return new Date(Date.UTC(y ?? 1970, (m ?? 1) - 1, d ?? 1)).getUTCDay();
}

export function shortDate(isoDate: string): string {
  const [, m, d] = isoDate.split("-").map(Number);
  return `${d ?? ""}-${MONTHS[(m ?? 1) - 1] ?? ""}`;
}

const DIRECTIONS = ["Shimol", "Shimoli-sharq", "Sharq", "Janubi-sharq", "Janub", "Janubi-gʻarb", "Gʻarb", "Shimoli-gʻarb"];

export function windDirection(deg: number): string {
  return DIRECTIONS[Math.round((((deg % 360) + 360) % 360) / 45) % 8] ?? "";
}

export function timeAgo(savedAt: number, now = Date.now()): string {
  const mins = Math.floor((now - savedAt) / 60000);
  if (mins < 1) return "hozirgina";
  if (mins < 60) return `${mins} daqiqa oldin`;
  const hours = Math.floor(mins / 60);
  return `${hours} soat oldin`;
}
