import { IsString, Length, Matches } from 'class-validator';

export class GetWeatherDto {
  @IsString()
  @Length(6, 6)
  @Matches(/^[a-z0-9]{6}$/, {
    message: 'geohash must be a 6-character lowercase alphanumeric string',
  })
  geohash: string;
}
