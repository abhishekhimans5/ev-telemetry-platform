import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class IngestionService {
  constructor(private dataSource: DataSource) {}

  async handleMeterStream(payload: any) {
    try {
        return await this.dataSource.transaction(async (manager) => {
            const meter = await manager.findOne('Meter', {
                where: { id: payload.meterId },
            });

            if (!meter) throw new Error('Meter not found');

            // Cold Insert
            await manager.insert('MeterReading', {
                meter,
                kwhConsumedAc: payload.kwhConsumedAc,
                voltage: payload.voltage,
                timestamp: new Date(payload.timestamp),
            });

            // Hot Upsert
            await manager.upsert(
                'MeterLive',
                {
                meter,
                lastKwhConsumedAc: payload.kwhConsumedAc,
                lastVoltage: payload.voltage,
                lastUpdatedAt: new Date(payload.timestamp),
                },
                ['meter'],
            );

            return { status: 'Meter ingested' };
        });
    } catch (error) {
        return error.message;
    }
  }

  async handleVehicleStream(payload: any) {
    try{
        return await this.dataSource.transaction(async (manager) => {
            const vehicle = await manager.findOne('Vehicle', {
                where: { id: payload.vehicleId },
            });

            if (!vehicle) throw new Error('Vehicle not found');

            await manager.insert('VehicleReading', {
                vehicle,
                soc: payload.soc,
                kwhDeliveredDc: payload.kwhDeliveredDc,
                batteryTemp: payload.batteryTemp,
                timestamp: new Date(payload.timestamp),
            });

            await manager.upsert(
                'VehicleLive',
                {
                vehicle,
                lastSoc: payload.soc,
                lastKwhDeliveredDc: payload.kwhDeliveredDc,
                lastBatteryTemp: payload.batteryTemp,
                lastUpdatedAt: new Date(payload.timestamp),
                },
                ['vehicle'],
            );

            return { status: 'Vehicle ingested' };
        });
    }catch(error){
        return error.message;
    }
  }
}
