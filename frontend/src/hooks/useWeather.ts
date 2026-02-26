import { useQuery } from '@tanstack/react-query';
import { fetchWeather } from '../api/weather';

export function useWeather(lat: number | null, lon: number | null) {
  return useQuery({
    queryKey: ['weather', lat, lon],
    queryFn: () => fetchWeather(lat!, lon!),
    enabled: lat !== null && lon !== null,
    staleTime: 300_000,
    refetchInterval: 600_000,
  });
}
