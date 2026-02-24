import { WeatherService } from './weather.service';
export declare class WeatherController {
    private weatherService;
    constructor(weatherService: WeatherService);
    analyzeCities(body: {
        cities: string[];
    }): Promise<{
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
    getCity(name: string): Promise<{
        city: string;
        temp: any;
    }>;
}
