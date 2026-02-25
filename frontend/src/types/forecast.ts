import type { WindReading } from './weather';

export interface ForecastSlot {
  time: string;
  tempC: number | null;
  cloudbaseFt: number | null;
  wind: WindReading;
}

export interface DayForecast {
  date: string;
  slots: ForecastSlot[];
}

export interface ForecastResponse {
  geohash: string;
  issuedAt: string;
  days: DayForecast[];
}
