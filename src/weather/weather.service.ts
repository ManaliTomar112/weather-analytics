import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { City } from '../entities/city.entity';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class WeatherService {
  private apiKey = '42dad538794abc79036bf51ceabd1f20';

  constructor(
    private httpService: HttpService,
    @InjectRepository(City)
    private cityRepo: Repository<City>,
  ) {}

  async fetchCityWeather(city: string) {
    // const url = https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${this.apiKey}&units=metric;
const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${this.apiKey}&units=metric`;
    const response = await firstValueFrom(this.httpService.get(url));
    const temp = response.data.main.temp;

    const cityEntity = this.cityRepo.create({
      name: city,
      temperature: temp,
      fetchedAt: new Date(),
    });

    await this.cityRepo.save(cityEntity);

    return { city, temp };
  }

  async getAnalytics(cities: string[]) {
    const results = await Promise.all(
      cities.map((city) => this.fetchCityWeather(city)),
    );

    const temps = results.map((r) => r.temp);

    const avg =
      temps.reduce((a, b) => a + b, 0) / temps.length;

    const highest = results.reduce((prev, curr) =>
      curr.temp > prev.temp ? curr : prev,
    );

    const lowest = results.reduce((prev, curr) =>
      curr.temp < prev.temp ? curr : prev,
    );

    const hotCities = results
      .filter((r) => r.temp > 35)
      .map((r) => r.city);

    return {
      averageTemperature: Number(avg.toFixed(2)),
      highestTemperature: highest,
      lowestTemperature: lowest,
      hotCities,
    };
  }
}