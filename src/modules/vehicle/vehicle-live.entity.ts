import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { Vehicle } from './vehicle.entity';

@Entity('vehicle_live')
export class VehicleLive {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @OneToOne(() => Vehicle, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'vehicle_id' })
  vehicle: Vehicle;

  @Column({ type: 'numeric' })
  lastSoc: number;

  @Column({ type: 'numeric' })
  lastKwhDeliveredDc: number;

  @Column({ type: 'numeric' })
  lastBatteryTemp: number;

  @Column({ type: 'timestamp' })
  lastUpdatedAt: Date;
}
