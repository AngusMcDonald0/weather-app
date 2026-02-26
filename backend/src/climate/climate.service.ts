import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import {
  GfsVerticalProfile,
  GfsForecastResponse,
  WeatherAnalysisResponse,
  ForecastResponse,
  DayForecast,
  ForecastSlot,
  WindReading,
} from './climate.types';

@Injectable()
export class ClimateService {
  private readonly logger = new Logger(ClimateService.name);

  constructor(private readonly http: HttpService) {}

  private mapWind(gw: {
    speed_kmh: number;
    direction_deg: number;
    direction_compass: string;
    gust_kmh: number | null;
  }): WindReading {
    return {
      speedKmh: gw.speed_kmh,
      directionDeg: gw.direction_deg,
      directionCompass: gw.direction_compass,
      gustKmh: gw.gust_kmh,
    };
  }

  async getWeather(lat: number, lon: number): Promise<WeatherAnalysisResponse> {
    let profile: GfsVerticalProfile;
    try {
      const { data } = await firstValueFrom(
        this.http.get<GfsVerticalProfile>('/point', { params: { lat, lon, fxx: 0 } }),
      );
      profile = data;
    } catch (err) {
      this.logger.error(`GFS point fetch failed for ${lat},${lon}`, err);
      throw new InternalServerErrorException('Failed to fetch GFS point data');
    }

    return {
      lat,
      lon,
      validAt: profile.valid_time,
      modelRun: profile.model_run,
      cloudbase: {
        valueM: profile.surface.cloudbase_m,
        surfaceTempC: profile.surface.temp_c,
        dewpointC: profile.surface.dewpoint_c,
      },
      wind: this.mapWind(profile.wind),
    };
  }

  async getForecast(lat: number, lon: number): Promise<ForecastResponse> {
    let forecastData: GfsForecastResponse;
    try {
      const { data } = await firstValueFrom(
        this.http.get<GfsForecastResponse>('/forecast', { params: { lat, lon } }),
      );
      forecastData = data;
    } catch (err) {
      this.logger.error(`GFS forecast fetch failed for ${lat},${lon}`, err);
      throw new InternalServerErrorException('Failed to fetch GFS forecast');
    }

    const dayMap = new Map<string, ForecastSlot[]>();

    for (const slot of forecastData.slots) {
      const fs: ForecastSlot = {
        time: slot.valid_time,
        tempC: slot.temp_c,
        cloudbaseM: slot.cloudbase_m,
        wind: this.mapWind(slot.wind),
        wind1000m: this.mapWind(slot.wind_1000m),
        wind1500m: this.mapWind(slot.wind_1500m),
        wind2000m: this.mapWind(slot.wind_2000m),
      };

      // Group by UTC date; frontend regroups by local date
      const date = slot.valid_time.slice(0, 10);
      if (!dayMap.has(date)) dayMap.set(date, []);
      dayMap.get(date)!.push(fs);
    }

    const days: DayForecast[] = Array.from(dayMap.entries()).map(
      ([date, slots]) => ({ date, slots }),
    );

    return {
      lat,
      lon,
      issuedAt: forecastData.model_run,
      days,
    };
  }
}
