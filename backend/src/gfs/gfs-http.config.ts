import { HttpModuleOptions } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';

export const gfsHttpModuleConfig = (
  configService: ConfigService,
): HttpModuleOptions => ({
  baseURL: configService.get<string>('GFS_SERVICE_URL'),
  // Forecast endpoint fetches 169 GRIB subsets on a cold cache — allow up to 2 min.
  timeout: 120_000,
});
