import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { ServiceProvider } from './service-provider.entity';
import { User } from './user.entity';
import { ServiceBookingStatus } from '../common/enums';

@Entity('service_bookings')
export class ServiceBooking {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => ServiceProvider)
  @JoinColumn({ name: 'provider_id' })
  provider: ServiceProvider;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'resident_id' })
  resident: User;

  @Column({ name: 'scheduled_date', type: 'date', nullable: true })
  scheduledDate: string;

  @Column({ type: 'enum', enum: ServiceBookingStatus, default: ServiceBookingStatus.PENDING })
  status: ServiceBookingStatus;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @Column({ name: 'total_amount', type: 'decimal', precision: 10, scale: 3, nullable: true })
  totalAmount: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
