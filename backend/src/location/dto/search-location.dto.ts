import { IsString, MinLength } from 'class-validator';

export class SearchLocationDto {
  @IsString()
  @MinLength(3)
  q: string;
}
