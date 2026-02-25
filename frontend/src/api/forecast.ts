import type { ForecastResponse } from '../types/forecast';
import { apiClient } from './client';

export async function fetchForecast(
  geohash: string,
): Promise<ForecastResponse> {
  const { data } = await apiClient.get<ForecastResponse>('/weather/forecast', {
    params: { geohash },
  });
  return data;
}
