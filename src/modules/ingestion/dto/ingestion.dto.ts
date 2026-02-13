import {
  IsUUID,
  IsNumber,
  IsDateString,
} from 'class-validator';

export class MeterStreamDto {
  @IsUUID()
  meterId: string;

  @IsNumber()
  kwhConsumedAc: number;

  @IsNumber()
  voltage: number;

  @IsDateString()
  timestamp: string;
}

export class VehicleStreamDto {
  @IsUUID()
  vehicleId: string;

  @IsNumber()
  soc: number;

  @IsNumber()
  kwhDeliveredDc: number;

  @IsNumber()
  batteryTemp: number;

  @IsDateString()
  timestamp: string;
}
