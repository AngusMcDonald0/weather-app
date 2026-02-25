import { useQuery } from '@tanstack/react-query';
import { fetchWeather } from '../api/weather';

export function useWeather(geohash: string | null) {
  return useQuery({
    queryKey: ['weather', geohash],
    queryFn: () => fetchWeather(geohash!),
    enabled: geohash !== null,
    staleTime: 300_000,
    refetchInterval: 600_000,
  });
}
