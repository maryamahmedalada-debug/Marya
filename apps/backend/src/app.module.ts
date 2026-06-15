import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { CommunitiesModule } from './communities/communities.module';
import { UnitsModule } from './units/units.module';
import { MaintenanceModule } from './maintenance/maintenance.module';
import { FacilitiesModule } from './facilities/facilities.module';
import { VisitorsModule } from './visitors/visitors.module';
import { CommunityFeedModule } from './community-feed/community-feed.module';
import { ServicesModule } from './services/services.module';
import { PaymentsModule } from './payments/payments.module';
import { ParcelsModule } from './parcels/parcels.module';
import { NotificationsModule } from './notifications/notifications.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { User } from './entities/user.entity';
import { Community } from './entities/community.entity';
import { Unit } from './entities/unit.entity';
import { MaintenanceRequest } from './entities/maintenance-request.entity';
import { Facility } from './entities/facility.entity';
import { Booking } from './entities/booking.entity';
import { Visitor } from './entities/visitor.entity';
import { CommunityPost } from './entities/community-post.entity';
import { ServiceProvider } from './entities/service-provider.entity';
import { ServiceBooking } from './entities/service-booking.entity';
import { Invoice } from './entities/invoice.entity';
import { Parcel } from './entities/parcel.entity';
import { Notification } from './entities/notification.entity';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT) || 5432,
      username: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASS || 'postgres',
      database: process.env.DB_NAME || 'marya_db',
      entities: [
        User,
        Community,
        Unit,
        MaintenanceRequest,
        Facility,
        Booking,
        Visitor,
        CommunityPost,
        ServiceProvider,
        ServiceBooking,
        Invoice,
        Parcel,
        Notification,
      ],
      synchronize: true,
    }),
    AuthModule,
    UsersModule,
    CommunitiesModule,
    UnitsModule,
    MaintenanceModule,
    FacilitiesModule,
    VisitorsModule,
    CommunityFeedModule,
    ServicesModule,
    PaymentsModule,
    ParcelsModule,
    NotificationsModule,
    DashboardModule,
  ],
})
export class AppModule {}
