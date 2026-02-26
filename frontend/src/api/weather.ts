import type { WeatherAnalysisResponse } from '../types/weather';
import { apiClient } from './client';

export async function fetchWeather(
  lat: number,
  lon: number,
): Promise<WeatherAnalysisResponse> {
  const { data } = await apiClient.get<WeatherAnalysisResponse>('/weather', {
    params: { lat, lon },
  });
  return data;
}
