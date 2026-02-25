import type { WeatherAnalysisResponse } from '../types/weather';
import { apiClient } from './client';

export async function fetchWeather(
  geohash: string,
): Promise<WeatherAnalysisResponse> {
  const { data } = await apiClient.get<WeatherAnalysisResponse>('/weather', {
    params: { geohash },
  });
  return data;
}
