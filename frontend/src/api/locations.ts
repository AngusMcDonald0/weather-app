import type { LocationResult } from '../types/location';
import { apiClient } from './client';

export async function searchLocations(q: string): Promise<LocationResult[]> {
  const { data } = await apiClient.get<LocationResult[]>('/locations', {
    params: { q },
  });
  return data;
}
