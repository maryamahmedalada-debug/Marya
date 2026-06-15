import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Community } from './community.entity';
import { User } from './user.entity';
import { UnitType } from '../common/enums';

@Entity('units')
export class Unit {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'unit_number' })
  unitNumber: string;

  @Column({ nullable: true })
  floor: string;

  @Column({ nullable: true })
  building: string;

  @Column({ type: 'enum', enum: UnitType, default: UnitType.APARTMENT })
  type: UnitType;

  @ManyToOne(() => Community, { nullable: true })
  @JoinColumn({ name: 'community_id' })
  community: Community;

  @OneToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'resident_id' })
  resident: User;

  @Column({ name: 'is_occupied', default: false })
  isOccupied: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
