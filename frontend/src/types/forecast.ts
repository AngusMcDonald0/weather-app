import type { WindReading } from './weather';

export interface ForecastSlot {
  time: string;
  tempC: number;
  cloudbaseM: number;
  wind: WindReading;
}

export interface DayForecast {
  date: string;
  slots: ForecastSlot[];
}

export interface ForecastResponse {
  lat: number;
  lon: number;
  issuedAt: string;
  days: DayForecast[];
}
