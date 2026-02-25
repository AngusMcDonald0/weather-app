import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { LocationController } from './location.controller';
import { LocationService } from './location.service';
import { bomHttpModuleConfig } from '../bom/bom-http.config';

@Module({
  imports: [
    HttpModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: bomHttpModuleConfig,
    }),
  ],
  controllers: [LocationController],
  providers: [LocationService],
})
export class LocationModule {}
