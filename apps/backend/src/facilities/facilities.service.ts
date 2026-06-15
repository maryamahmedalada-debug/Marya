import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Facility } from '../entities/facility.entity';
import { Booking } from '../entities/booking.entity';
import { User } from '../entities/user.entity';
import { CreateFacilityDto } from './dto/create-facility.dto';
import { UpdateFacilityDto } from './dto/update-facility.dto';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { BookingStatus } from '../common/enums';

@Injectable()
export class FacilitiesService {
  constructor(
    @InjectRepository(Facility)
    private readonly facilitiesRepository: Repository<Facility>,
    @InjectRepository(Booking)
    private readonly bookingsRepository: Repository<Booking>,
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  async findAll(): Promise<Facility[]> {
    return this.facilitiesRepository
      .createQueryBuilder('facility')
      .leftJoinAndSelect('facility.community', 'community')
      .orderBy('facility.createdAt', 'DESC')
      .getMany();
  }

  async findOne(id: string): Promise<Facility> {
    const facility = await this.facilitiesRepository.findOne({
      where: { id },
      relations: ['community'],
    });
    if (!facility) {
      throw new NotFoundException(`Facility with id ${id} not found`);
    }
    return facility;
  }

  async create(dto: CreateFacilityDto): Promise<Facility> {
    const { communityId, ...rest } = dto;
    const facility = this.facilitiesRepository.create(rest);
    if (communityId) {
      facility.community = { id: communityId } as any;
    }
    return this.facilitiesRepository.save(facility);
  }

  async update(id: string, dto: UpdateFacilityDto): Promise<Facility> {
    const facility = await this.findOne(id);
    const { communityId, ...rest } = dto;
    Object.assign(facility, rest);
    if (communityId !== undefined) {
      facility.community = communityId ? ({ id: communityId } as any) : null;
    }
    return this.facilitiesRepository.save(facility);
  }

  async createBooking(dto: CreateBookingDto, userId: string): Promise<Booking> {
    const { facilityId, ...rest } = dto;
    const facility = await this.findOne(facilityId);
    const booking = this.bookingsRepository.create(rest);
    booking.facility = facility;
    booking.resident = await this.usersRepository.findOne({ where: { id: userId } });
    return this.bookingsRepository.save(booking);
  }

  async findBookings(query: {
    facilityId?: string;
    residentId?: string;
    status?: BookingStatus;
  }): Promise<Booking[]> {
    const qb = this.bookingsRepository
      .createQueryBuilder('booking')
      .leftJoinAndSelect('booking.facility', 'facility')
      .leftJoinAndSelect('booking.resident', 'resident')
      .orderBy('booking.createdAt', 'DESC');

    if (query.facilityId) {
      qb.andWhere('facility.id = :facilityId', { facilityId: query.facilityId });
    }
    if (query.residentId) {
      qb.andWhere('resident.id = :residentId', { residentId: query.residentId });
    }
    if (query.status) {
      qb.andWhere('booking.status = :status', { status: query.status });
    }

    return qb.getMany();
  }

  async updateBookingStatus(id: string, dto: UpdateBookingDto): Promise<Booking> {
    const booking = await this.bookingsRepository.findOne({
      where: { id },
      relations: ['facility', 'resident'],
    });
    if (!booking) {
      throw new NotFoundException(`Booking with id ${id} not found`);
    }
    Object.assign(booking, dto);
    return this.bookingsRepository.save(booking);
  }
}
