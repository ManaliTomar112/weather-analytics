"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WeatherService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("@nestjs/axios");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const city_entity_1 = require("../entities/city.entity");
const rxjs_1 = require("rxjs");
let WeatherService = class WeatherService {
    constructor(httpService, cityRepo) {
        this.httpService = httpService;
        this.cityRepo = cityRepo;
        this.apiKey = 'YOUR_API_KEY';
    }
    async fetchCityWeather(city) {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${this.apiKey}&units=metric`;
        const response = await (0, rxjs_1.firstValueFrom)(this.httpService.get(url));
        const temp = response.data.main.temp;
        const cityEntity = this.cityRepo.create({
            name: city,
            temperature: temp,
            fetchedAt: new Date(),
        });
        await this.cityRepo.save(cityEntity);
        return { city, temp };
    }
    async getAnalytics(cities) {
        const results = await Promise.all(cities.map((city) => this.fetchCityWeather(city)));
        const temps = results.map((r) => r.temp);
        const avg = temps.reduce((a, b) => a + b, 0) / temps.length;
        const highest = results.reduce((prev, curr) => curr.temp > prev.temp ? curr : prev);
        const lowest = results.reduce((prev, curr) => curr.temp < prev.temp ? curr : prev);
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
};
exports.WeatherService = WeatherService;
exports.WeatherService = WeatherService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, typeorm_1.InjectRepository)(city_entity_1.City)),
    __metadata("design:paramtypes", [axios_1.HttpService,
        typeorm_2.Repository])
], WeatherService);
//# sourceMappingURL=weather.service.js.map