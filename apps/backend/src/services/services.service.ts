import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ServiceProvider } from '../entities/service-provider.entity';
import { ServiceBooking } from '../entities/service-booking.entity';
import { User } from '../entities/user.entity';
import { CreateProviderDto } from './dto/create-provider.dto';
import { CreateServiceBookingDto } from './dto/create-service-booking.dto';
import { ServiceCategory, ServiceBookingStatus } from '../common/enums';

@Injectable()
export class ServicesService {
  constructor(
    @InjectRepository(ServiceProvider)
    private readonly providersRepository: Repository<ServiceProvider>,
    @InjectRepository(ServiceBooking)
    private readonly serviceBookingsRepository: Repository<ServiceBooking>,
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  async findAllProviders(query: { category?: ServiceCategory }): Promise<ServiceProvider[]> {
    const qb = this.providersRepository
      .createQueryBuilder('provider')
      .leftJoinAndSelect('provider.community', 'community')
      .orderBy('provider.createdAt', 'DESC');

    if (query.category) {
      qb.andWhere('provider.category = :category', { category: query.category });
    }

    return qb.getMany();
  }

  async findOneProvider(id: string): Promise<ServiceProvider> {
    const provider = await this.providersRepository.findOne({
      where: { id },
      relations: ['community'],
    });
    if (!provider) {
      throw new NotFoundException(`Service provider with id ${id} not found`);
    }
    return provider;
  }

  async createProvider(dto: CreateProviderDto): Promise<ServiceProvider> {
    const { communityId, ...rest } = dto;
    const provider = this.providersRepository.create(rest);
    if (communityId) {
      provider.community = { id: communityId } as any;
    }
    return this.providersRepository.save(provider);
  }

  async createServiceBooking(
    dto: CreateServiceBookingDto,
    userId: string,
  ): Promise<ServiceBooking> {
    const { providerId, ...rest } = dto;
    const provider = await this.findOneProvider(providerId);
    const booking = this.serviceBookingsRepository.create(rest);
    booking.provider = provider;
    booking.resident = await this.usersRepository.findOne({ where: { id: userId } });
    return this.serviceBookingsRepository.save(booking);
  }

  async findServiceBookings(query: {
    residentId?: string;
    status?: ServiceBookingStatus;
  }): Promise<ServiceBooking[]> {
    const qb = this.serviceBookingsRepository
      .createQueryBuilder('booking')
      .leftJoinAndSelect('booking.provider', 'provider')
      .leftJoinAndSelect('booking.resident', 'resident')
      .orderBy('booking.createdAt', 'DESC');

    if (query.residentId) {
      qb.andWhere('resident.id = :residentId', { residentId: query.residentId });
    }
    if (query.status) {
      qb.andWhere('booking.status = :status', { status: query.status });
    }

    return qb.getMany();
  }
}
