export interface City {
  id: number;
  name: string;
  country: string;
  admin1: string | null;
  latitude: number;
  longitude: number;
}

export interface CurrentWeather {
  time: string;
  temperature: number;
  apparent: number;
  humidity: number;
  windSpeed: number;
  windDirection: number;
  pressure: number;
  weatherCode: number;
  isDay: boolean;
}

export interface DailyForecast {
  date: string;
  weatherCode: number;
  max: number;
  min: number;
  sunrise: string;
  sunset: string;
  precipitationProbability: number | null;
}

export interface WeatherData {
  timezone: string;
  current: CurrentWeather;
  daily: DailyForecast[];
}

export interface WeatherResult {
  data: WeatherData;
  savedAt: number;
  /** True when the network failed and older cached data is shown instead. */
  stale: boolean;
}

export type TempUnit = "C" | "F";
