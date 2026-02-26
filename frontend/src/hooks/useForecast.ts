import { useQuery } from '@tanstack/react-query';
import { fetchForecast } from '../api/forecast';

export function useForecast(lat: number | null, lon: number | null) {
  return useQuery({
    queryKey: ['forecast', lat, lon],
    queryFn: () => fetchForecast(lat!, lon!),
    enabled: lat !== null && lon !== null,
    staleTime: 600_000,
    refetchInterval: 600_000,
  });
}
