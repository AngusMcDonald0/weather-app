import { Controller, Get, Query } from '@nestjs/common';
import { LocationService } from './location.service';
import { SearchLocationDto } from './dto/search-location.dto';

@Controller('locations')
export class LocationController {
  constructor(private readonly locationService: LocationService) {}

  @Get()
  search(@Query() query: SearchLocationDto) {
    return this.locationService.search(query.q);
  }
}
