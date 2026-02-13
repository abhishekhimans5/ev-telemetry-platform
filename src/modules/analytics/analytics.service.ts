import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Vehicle } from '../vehicle/vehicle.entity';
import { VehicleReading } from '../vehicle/vehicle-reading.entity';
import { MeterReading } from '../meter/meter-reading.entity';
import { MeterLive } from '../meter/meter-live.entity';
import { VehicleLive } from '../vehicle/vehicle-live.entity';

@Injectable()
export class AnalyticsService {
  constructor(
    @InjectRepository(Vehicle)
    private vehicleRepo: Repository<Vehicle>,

    @InjectRepository(VehicleReading)
    private vehicleReadingRepo: Repository<VehicleReading>,

    @InjectRepository(MeterReading)
    private meterReadingRepo: Repository<MeterReading>,

    @InjectRepository(MeterLive)
    private meterLiveRepo : Repository<MeterLive>,

    @InjectRepository(VehicleLive)
    private vehicleLiveRepo : Repository<VehicleLive>
  ) {}

  async get24HourPerformance(vehicleId: string) {
    const vehicle = await this.vehicleRepo.findOne({
      where: { id: vehicleId },
      relations: ['meter'],
    });

    if (!vehicle) throw new NotFoundException('Vehicle not found');

    const since = new Date(Date.now() - 24 * 60 * 60 * 1000);


    const dcResult = await this.vehicleReadingRepo
      .createQueryBuilder('vr')
      .select('SUM(vr.kwhDeliveredDc)', 'totalDc')
      .addSelect('AVG(vr.batteryTemp)', 'avgTemp')
      .where('vr.vehicleId = :vehicleId', { vehicleId })
      .andWhere('vr.timestamp >= :since', { since })
      .getRawOne();


    const acResult = await this.meterReadingRepo
      .createQueryBuilder('mr')
      .select('SUM(mr.kwhConsumedAc)', 'totalAc')
      .where('mr.meterId = :meterId', { meterId: vehicle.meter.id })
      .andWhere('mr.timestamp >= :since', { since })
      .getRawOne();

    const totalDc = Number(dcResult.totalDc) || 0;
    const totalAc = Number(acResult.totalAc) || 0;
    const avgTemp = Number(dcResult.avgTemp) || 0;

    const efficiency =
      totalAc > 0 ? Number((totalDc / totalAc).toFixed(4)) : 0;

    return {
      vehicleId,
      totalAc,
      totalDc,
      efficiency,
      avgBatteryTemp: avgTemp,
    };
  }

  

  async getCurrentStatusOfVehicle(vehicleId: string) {
    const vehicle = await this.vehicleRepo.findOne({
        where: { id: vehicleId },
        relations: ['meter'],
    });

    if (!vehicle) {
        throw new NotFoundException('Vehicle not found');
    }

    const vehicleLive = await this.vehicleLiveRepo.findOne({
        where: { vehicle: { id: vehicleId } },
    });

    const meterLive = await this.meterLiveRepo.findOne({
        where: { meter: { id: vehicle.meter.id } },
    });

    return {
        vehicle: {
        id: vehicle.id,
        model: vehicle.model,
        },
        meter: {
        id: vehicle.meter?.id,
        location: vehicle.meter?.location,
        },
        vehicleLive: vehicleLive
        ? {
            soc: vehicleLive.lastSoc,
            kwhDeliveredDc: vehicleLive.lastKwhDeliveredDc,
            batteryTemp: vehicleLive.lastBatteryTemp,
            lastUpdatedAt: vehicleLive.lastUpdatedAt,
            }
        : null,
        meterLive: meterLive
        ? {
            kwhConsumedAc: meterLive.lastKwhConsumedAc,
            voltage: meterLive.lastVoltage,
            lastUpdatedAt: meterLive.lastUpdatedAt,
            }
        : null,
    };
    }

}
