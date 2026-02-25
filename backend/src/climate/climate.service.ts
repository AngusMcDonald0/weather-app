import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import {
  BomObservationsResponse,
  BomForecastResponse,
  WeatherAnalysisResponse,
  ForecastResponse,
  DayForecast,
  ForecastSlot,
  WindReading,
} from './climate.types';
import { compassToDeg, estimateDewpoint } from '../bom/wind.util';

@Injectable()
export class ClimateService {
  private readonly logger = new Logger(ClimateService.name);

  constructor(private readonly http: HttpService) {}

  async getWeather(geohash: string): Promise<WeatherAnalysisResponse> {
    let obsData: BomObservationsResponse;
    try {
      const { data } = await firstValueFrom(
        this.http.get<BomObservationsResponse>(`/locations/${geohash}/observations`),
      );
      obsData = data;
    } catch (err) {
      this.logger.error(`BOM observations fetch failed for ${geohash}`, err);
      throw new InternalServerErrorException('Failed to fetch BOM observations');
    }

    const obs = obsData.data;
    const tempC = obs.temp ?? null;
    const humidity = obs.humidity ?? null;

    const dewpointC =
      tempC !== null && humidity !== null ? estimateDewpoint(tempC, humidity) : null;

    const cloudbaseM =
      tempC !== null && dewpointC !== null
        ? Math.max(0, Math.round((tempC - dewpointC) * 122))
        : null;

    const wind: WindReading = {
      speedKmh: obs.wind?.speed_kilometre ?? null,
      directionDeg: compassToDeg(obs.wind?.direction ?? null),
      directionCompass: obs.wind?.direction ?? null,
      gustKmh: obs.gust?.speed_kilometre ?? null,
    };

    return {
      geohash,
      observedAt: obsData.metadata.observation_time,
      cloudbase: {
        valueM: cloudbaseM,
        surfaceTempC: tempC,
        dewpointC,
      },
      wind,
    };
  }

  async getForecast(geohash: string): Promise<ForecastResponse> {
    let forecastData: BomForecastResponse;
    try {
      const { data } = await firstValueFrom(
        this.http.get<BomForecastResponse>(`/locations/${geohash}/forecasts/hourly`),
      );
      forecastData = data;
    } catch (err) {
      this.logger.error(`BOM forecast fetch failed for ${geohash}`, err);
      throw new InternalServerErrorException('Failed to fetch BOM forecast');
    }

    const dayMap = new Map<string, ForecastSlot[]>();

    for (const entry of forecastData.data) {
      const tempC = entry.temp ?? null;
      const dewpointC = entry.dew_point ?? null;

      const cloudbaseM =
        tempC !== null && dewpointC !== null
          ? Math.max(0, Math.round((tempC - dewpointC) * 122))
          : null;

      const wind: WindReading = {
        speedKmh: entry.wind?.speed_kilometre ?? null,
        directionDeg: compassToDeg(entry.wind?.direction ?? null),
        directionCompass: entry.wind?.direction ?? null,
        gustKmh: entry.wind?.gust_speed_kilometre ?? null,
      };

      const slot: ForecastSlot = {
        time: entry.time,
        tempC,
        cloudbaseM,
        wind,
      };

      // Group by UTC date; frontend will regroup by local date
      const date = entry.time.slice(0, 10);
      if (!dayMap.has(date)) {
        dayMap.set(date, []);
      }
      dayMap.get(date)!.push(slot);
    }

    const days: DayForecast[] = Array.from(dayMap.entries()).map(
      ([date, slots]) => ({ date, slots }),
    );

    return {
      geohash,
      issuedAt: forecastData.metadata.issue_time,
      days,
    };
  }
}
