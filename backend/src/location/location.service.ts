import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { GeocodingApiResponse, LocationResult } from './location.types';

@Injectable()
export class LocationService {
  constructor(private readonly http: HttpService) {}

  async search(query: string): Promise<LocationResult[]> {
    try {
      const { data } = await firstValueFrom(
        this.http.get<GeocodingApiResponse>('/search', {
          params: { name: query, count: 10, format: 'json' },
        }),
      );
      return (data.results ?? []).map((loc) => ({
        name: loc.name,
        country: loc.country,
        admin1: loc.admin1,
        lat: loc.latitude,
        lon: loc.longitude,
      }));
    } catch {
      throw new InternalServerErrorException('Failed to fetch geocoding results');
    }
  }
}
