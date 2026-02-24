import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { WeatherService } from './weather.service';

@Controller('analytics')
export class WeatherController {
  constructor(private weatherService: WeatherService) {}

  @Post('cities')
  async analyzeCities(@Body() body: { cities: string[] }) {
    return this.weatherService.getAnalytics(body.cities);
  }

  @Get('city/:name')
  async getCity(@Param('name') name: string) {
    return this.weatherService.fetchCityWeather(name);
  }
}