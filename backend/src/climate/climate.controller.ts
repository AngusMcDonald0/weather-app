import { Controller, Get, Query } from '@nestjs/common';
import { ClimateService } from './climate.service';
import { GetWeatherDto } from './dto/get-weather.dto';

@Controller('weather')
export class ClimateController {
  constructor(private readonly climateService: ClimateService) {}

  @Get()
  getWeather(@Query() query: GetWeatherDto) {
    return this.climateService.getWeather(query.lat, query.lon);
  }

  @Get('forecast')
  getForecast(@Query() query: GetWeatherDto) {
    return this.climateService.getForecast(query.lat, query.lon);
  }
}
