import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
  Unique,
} from 'typeorm';
import { Meter } from '../meter/meter.entity';

@Entity('vehicles')
@Unique(['meter'])
export class Vehicle {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  model: string;

  @OneToOne(() => Meter, (meter) => meter.vehicle, { eager: true })
  @JoinColumn({ name: 'meter_id' })
  meter: Meter;
}
