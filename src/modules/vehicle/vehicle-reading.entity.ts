import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  Index,
} from 'typeorm';
import { Vehicle } from './vehicle.entity';

@Entity('vehicle_readings')
@Index(['vehicle', 'timestamp'])
export class VehicleReading {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Vehicle, { onDelete: 'CASCADE' })
  vehicle: Vehicle;

  @Column({ type: 'numeric' })
  soc: number;

  @Column({ type: 'numeric' })
  kwhDeliveredDc: number;

  @Column({ type: 'numeric' })
  batteryTemp: number;

  @Column({ type: 'timestamp' })
  timestamp: Date;
}
