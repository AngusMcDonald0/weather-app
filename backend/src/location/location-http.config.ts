import { HttpModuleOptions } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';

export const geocodingHttpModuleConfig = (
  configService: ConfigService,
): HttpModuleOptions => ({
  baseURL: configService.get<string>('GEOCODING_API_URL'),
  timeout: 8000,
});
