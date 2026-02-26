import { IsLatitude, IsLongitude } from 'class-validator';
import { Type } from 'class-transformer';

export class GetWeatherDto {
  @Type(() => Number)
  @IsLatitude()
  lat: number;

  @Type(() => Number)
  @IsLongitude()
  lon: number;
}
