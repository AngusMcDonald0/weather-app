import { HttpModuleOptions } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';

export const bomHttpModuleConfig = (
  configService: ConfigService,
): HttpModuleOptions => ({
  baseURL: configService.get<string>('BOM_BASE_URL'),
  headers: {
    'User-Agent': configService.get<string>('BOM_USER_AGENT'),
    Accept: 'application/json',
  },
  timeout: 8000,
});
