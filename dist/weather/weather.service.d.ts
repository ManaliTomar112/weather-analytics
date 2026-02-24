import { HttpService } from '@nestjs/axios';
import { Repository } from 'typeorm';
import { City } from '../entities/city.entity';
export declare class WeatherService {
    private httpService;
    private cityRepo;
    private apiKey;
    constructor(httpService: HttpService, cityRepo: Repository<City>);
    fetchCityWeather(city: string): Promise<{
        city: string;
        temp: any;
    }>;
    getAnalytics(cities: string[]): Promise<{
        averageTemperature: number;
        highestTemperature: {
            city: string;
            temp: any;
        };
        lowestTemperature: {
            city: string;
            temp: any;
        };
        hotCities: string[];
    }>;
}
