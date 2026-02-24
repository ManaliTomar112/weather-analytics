import { Module } from '@nestjs/common';
import {TypeOrmModule} from '@nestjs/typeorm'
import { ConfigModule } from '@nestjs/config';
// import { WeatherModule } from '';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { WeatherModule } from './weather/weather.module';

@Module({
  imports: [
  ConfigModule.forRoot(),
  TypeOrmModule.forRoot({
    type:'postgres',
    host:'localhost',
    port:5432,
    username:'manali',
    password:'manali@123',
    database:'weatherDb',
    autoLoadEntities:true,
    synchronize:true
  }),
  WeatherModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
