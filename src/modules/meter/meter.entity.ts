import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
} from 'typeorm';
import { Vehicle } from '../vehicle/vehicle.entity';

@Entity('meters')
export class Meter {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  location: string;

  @OneToOne(() => Vehicle, (vehicle) => vehicle.meter)
  vehicle: Vehicle;
}
