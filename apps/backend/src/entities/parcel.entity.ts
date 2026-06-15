import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { User } from './user.entity';
import { Unit } from './unit.entity';
import { ParcelStatus } from '../common/enums';

@Entity('parcels')
export class Parcel {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'tracking_number', nullable: true })
  trackingNumber: string;

  @Column({ nullable: true })
  description: string;

  @Column({ nullable: true })
  carrier: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'resident_id' })
  resident: User;

  @ManyToOne(() => Unit, { nullable: true })
  @JoinColumn({ name: 'unit_id' })
  unit: Unit;

  @Column({ name: 'logged_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  loggedAt: Date;

  @Column({ type: 'enum', enum: ParcelStatus, default: ParcelStatus.RECEIVED })
  status: ParcelStatus;

  @Column({ name: 'collected_at', nullable: true })
  collectedAt: Date;

  @Column({ nullable: true })
  photo: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
