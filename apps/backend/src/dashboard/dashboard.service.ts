import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In, Not } from 'typeorm';
import { User } from '../entities/user.entity';
import { Community } from '../entities/community.entity';
import { Unit } from '../entities/unit.entity';
import { MaintenanceRequest } from '../entities/maintenance-request.entity';
import { Booking } from '../entities/booking.entity';
import { Invoice } from '../entities/invoice.entity';
import { Parcel } from '../entities/parcel.entity';
import {
  MaintenanceStatus,
  BookingStatus,
  InvoiceStatus,
  ParcelStatus,
} from '../common/enums';

@Injectable()
export class DashboardService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
    @InjectRepository(Community)
    private readonly communitiesRepository: Repository<Community>,
    @InjectRepository(Unit)
    private readonly unitsRepository: Repository<Unit>,
    @InjectRepository(MaintenanceRequest)
    private readonly maintenanceRepository: Repository<MaintenanceRequest>,
    @InjectRepository(Booking)
    private readonly bookingsRepository: Repository<Booking>,
    @InjectRepository(Invoice)
    private readonly invoicesRepository: Repository<Invoice>,
    @InjectRepository(Parcel)
    private readonly parcelsRepository: Repository<Parcel>,
  ) {}

  async getAdminStats(): Promise<{
    activeResidents: number;
    openTickets: number;
    pendingBookings: number;
    pendingPayments: number;
    parcelsAwaitingCollection: number;
    totalCommunities: number;
    totalUnits: number;
  }> {
    const activeResidents = await this.usersRepository.count({ where: { isActive: true } });
    const openTickets = await this.maintenanceRepository.count({
      where: { status: Not(In([MaintenanceStatus.COMPLETED, MaintenanceStatus.CLOSED])) },
    });
    const pendingBookings = await this.bookingsRepository.count({
      where: { status: BookingStatus.PENDING },
    });
    const pendingPayments = await this.invoicesRepository.count({
      where: { status: InvoiceStatus.PENDING },
    });
    const parcelsAwaitingCollection = await this.parcelsRepository.count({
      where: { status: Not(ParcelStatus.COLLECTED) },
    });
    const totalCommunities = await this.communitiesRepository.count();
    const totalUnits = await this.unitsRepository.count();

    return {
      activeResidents,
      openTickets,
      pendingBookings,
      pendingPayments,
      parcelsAwaitingCollection,
      totalCommunities,
      totalUnits,
    };
  }

  async getResidentStats(userId: string): Promise<{
    myTickets: number;
    myBookings: number;
    myInvoices: number;
    myParcels: number;
  }> {
    const myTickets = await this.maintenanceRepository.count({
      where: { submittedBy: { id: userId } },
    });
    const myBookings = await this.bookingsRepository.count({
      where: { resident: { id: userId } },
    });
    const myInvoices = await this.invoicesRepository.count({
      where: { resident: { id: userId } },
    });
    const myParcels = await this.parcelsRepository.count({
      where: { resident: { id: userId } },
    });

    return { myTickets, myBookings, myInvoices, myParcels };
  }

  async getMaintenanceByStatus(): Promise<Array<{ status: string; count: number }>> {
    const result: Array<{ status: string; count: number }> = [];
    for (const status of Object.values(MaintenanceStatus)) {
      const count = await this.maintenanceRepository.count({ where: { status } });
      result.push({ status, count });
    }
    return result;
  }
}
