import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ClimateController } from './climate.controller';
import { ClimateService } from './climate.service';
import { bomHttpModuleConfig } from '../bom/bom-http.config';

@Module({
  imports: [
    HttpModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: bomHttpModuleConfig,
    }),
  ],
  controllers: [ClimateController],
  providers: [ClimateService],
})
export class ClimateModule {}
