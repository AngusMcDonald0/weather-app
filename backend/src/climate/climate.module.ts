import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ClimateController } from './climate.controller';
import { ClimateService } from './climate.service';
import { gfsHttpModuleConfig } from '../gfs/gfs-http.config';

@Module({
  imports: [
    HttpModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: gfsHttpModuleConfig,
    }),
  ],
  controllers: [ClimateController],
  providers: [ClimateService],
})
export class ClimateModule {}
