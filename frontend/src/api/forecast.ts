import type { ForecastResponse } from '../types/forecast';
import { apiClient } from './client';

export async function fetchForecast(
  lat: number,
  lon: number,
): Promise<ForecastResponse> {
  const { data } = await apiClient.get<ForecastResponse>('/weather/forecast', {
    params: { lat, lon },
  });
  return data;
}
