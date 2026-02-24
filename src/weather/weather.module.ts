import { Module } from '@nestjs/common';
import { WeatherController } from './weather.controller';
import { WeatherService } from './weather.service';
import { HttpModule } from '@nestjs/axios';
import{TypeOrmModule} from '@nestjs/typeorm';
import { City } from 'src/entities/city.entity';
@Module({
  imports:[
    HttpModule,
    TypeOrmModule.forFeature([City]),
  ],
  controllers: [WeatherController],
  providers: [WeatherService]
})
export class WeatherModule {}
