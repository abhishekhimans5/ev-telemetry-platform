import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnalyticsService } from './analytics.service';
import { AnalyticsController } from './analytics.controller';
import { Vehicle } from '../vehicle/vehicle.entity';
import { VehicleReading } from '../vehicle/vehicle-reading.entity';
import { MeterReading } from '../meter/meter-reading.entity';
import { MeterLive } from '../meter/meter-live.entity';
import { VehicleLive } from '../vehicle/vehicle-live.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Vehicle, VehicleReading, MeterReading, MeterLive,VehicleLive]),
  ],
  controllers: [AnalyticsController],
  providers: [AnalyticsService],
})
export class AnalyticsModule {}
