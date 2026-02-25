import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { searchLocations } from '../api/locations';

export function useLocationSearch(rawQuery: string) {
  const [debouncedQuery, setDebouncedQuery] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(rawQuery), 300);
    return () => clearTimeout(timer);
  }, [rawQuery]);

  return useQuery({
    queryKey: ['locations', debouncedQuery],
    queryFn: () => searchLocations(debouncedQuery),
    enabled: debouncedQuery.length >= 3,
    staleTime: 60_000,
  });
}
