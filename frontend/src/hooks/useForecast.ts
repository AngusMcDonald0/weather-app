import { useQuery } from '@tanstack/react-query';
import { fetchForecast } from '../api/forecast';

export function useForecast(geohash: string | null) {
  return useQuery({
    queryKey: ['forecast', geohash],
    queryFn: () => fetchForecast(geohash!),
    enabled: geohash !== null,
    staleTime: 600_000,
    refetchInterval: 600_000,
  });
}
