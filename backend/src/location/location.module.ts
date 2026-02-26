import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { LocationController } from './location.controller';
import { LocationService } from './location.service';
import { geocodingHttpModuleConfig } from './location-http.config';

@Module({
  imports: [
    HttpModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: geocodingHttpModuleConfig,
    }),
  ],
  controllers: [LocationController],
  providers: [LocationService],
})
export class LocationModule {}
