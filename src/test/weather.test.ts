import { describe, expect, it } from "vitest";

import { FORECAST_TTL_MS, isFresh } from "@/lib/weather/cache";
import { convertTemp, formatTemp } from "@/lib/weather/format";

describe("weather cache freshness", () => {
  const now = 1_000_000_000;
  it("uses cached data younger than 10 minutes", () => {
    expect(isFresh({ savedAt: now - 9 * 60_000 }, FORECAST_TTL_MS, now)).toBe(true);
  });
  it("refreshes cached data 10 minutes old or older", () => {
    expect(isFresh({ savedAt: now - 10 * 60_000 }, FORECAST_TTL_MS, now)).toBe(false);
  });
});

describe("temperature units", () => {
  it("converts Celsius to Fahrenheit", () => {
    expect(convertTemp(0, "F")).toBe(32);
    expect(convertTemp(100, "F")).toBe(212);
    expect(formatTemp(-10, "F")).toBe("14°");
  });
  it("keeps Celsius as is", () => {
    expect(formatTemp(21.6, "C")).toBe("22°");
  });
});
