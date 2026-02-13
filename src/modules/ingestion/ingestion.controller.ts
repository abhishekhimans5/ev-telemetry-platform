import { Body, Controller, Post, BadRequestException } from '@nestjs/common';
import { IngestionService } from './ingestion.service';

@Controller('ingestion')
export class IngestionController {
    
  constructor(private readonly ingestionService: IngestionService) {}

  @Post()
  async ingest(@Body() body: any) {
    console.log('------------')
    if (body.meterId) {
      return this.ingestionService.handleMeterStream(body);
    }

    if (body.vehicleId) {
      return this.ingestionService.handleVehicleStream(body);
    }

    throw new BadRequestException('Invalid telemetry payload');
  }
}
