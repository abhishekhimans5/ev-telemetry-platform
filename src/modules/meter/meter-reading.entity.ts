import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  Index,
} from 'typeorm';
import { Meter } from './meter.entity';

@Entity('meter_readings')
@Index(['meter', 'timestamp'])
export class MeterReading {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Meter, { onDelete: 'CASCADE' })
  meter: Meter;

  @Column({ type: 'numeric' })
  kwhConsumedAc: number;

  @Column({ type: 'numeric' })
  voltage: number;

  @Column({ type: 'timestamp' })
  timestamp: Date;
}
