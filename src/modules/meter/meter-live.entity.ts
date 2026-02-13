import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { Meter } from './meter.entity';

@Entity('meter_live')
export class MeterLive {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @OneToOne(() => Meter, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'meter_id' })
  meter: Meter;

  @Column({ type: 'numeric' })
  lastKwhConsumedAc: number;

  @Column({ type: 'numeric' })
  lastVoltage: number;

  @Column({ type: 'timestamp' })
  lastUpdatedAt: Date;
}
