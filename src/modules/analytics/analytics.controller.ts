import { Controller, Get, Param } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { Vehicle } from '../vehicle/vehicle.entity';

@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('performance/:vehicleId')
  async getPerformance(@Param('vehicleId') vehicleId: string) {
    try {
        return this.analyticsService.get24HourPerformance(vehicleId);
    } catch (error) {
        return error.message;
    }
  }

  @Get('current-status/:vehicleId')
  async getCurrentStatus(@Param('vehicleId') VehicleId: string){
    try {
        return this.analyticsService.getCurrentStatusOfVehicle(VehicleId);
    } catch (error) {
        return error.message;
    }
  }
}
