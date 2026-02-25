import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { BomLocationResult, LocationResult } from './location.types';

@Injectable()
export class LocationService {
  constructor(private readonly http: HttpService) {}

  async search(query: string): Promise<LocationResult[]> {
    try {
      const { data } = await firstValueFrom(
        this.http.get<{ data: BomLocationResult[] }>('/locations', {
          params: { search: query },
        }),
      );
      return (data.data ?? []).slice(0, 10).map((loc) => ({
        geohash: loc.geohash.slice(0, 6),
        name: loc.name,
        state: loc.state,
        postcode: loc.postcode,
      }));
    } catch {
      throw new InternalServerErrorException('Failed to fetch BOM locations');
    }
  }
}
