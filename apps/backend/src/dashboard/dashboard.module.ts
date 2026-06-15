import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DashboardService } from './dashboard.service';
import { DashboardController } from './dashboard.controller';
import { User } from '../entities/user.entity';
import { Community } from '../entities/community.entity';
import { Unit } from '../entities/unit.entity';
import { MaintenanceRequest } from '../entities/maintenance-request.entity';
import { Booking } from '../entities/booking.entity';
import { Invoice } from '../entities/invoice.entity';
import { Parcel } from '../entities/parcel.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      User,
      Community,
      Unit,
      MaintenanceRequest,
      Booking,
      Invoice,
      Parcel,
    ]),
  ],
  providers: [DashboardService],
  controllers: [DashboardController],
  exports: [DashboardService],
})
export class DashboardModule {}
