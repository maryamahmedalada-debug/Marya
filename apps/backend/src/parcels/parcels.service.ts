import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Parcel } from '../entities/parcel.entity';
import { User } from '../entities/user.entity';
import { Unit } from '../entities/unit.entity';
import { CreateParcelDto } from './dto/create-parcel.dto';
import { ParcelStatus } from '../common/enums';

@Injectable()
export class ParcelsService {
  constructor(
    @InjectRepository(Parcel)
    private readonly parcelsRepository: Repository<Parcel>,
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
    @InjectRepository(Unit)
    private readonly unitsRepository: Repository<Unit>,
  ) {}

  async findAll(query: { residentId?: string; status?: ParcelStatus }): Promise<Parcel[]> {
    const qb = this.parcelsRepository
      .createQueryBuilder('parcel')
      .leftJoinAndSelect('parcel.resident', 'resident')
      .leftJoinAndSelect('parcel.unit', 'unit')
      .orderBy('parcel.createdAt', 'DESC');

    if (query.residentId) {
      qb.andWhere('resident.id = :residentId', { residentId: query.residentId });
    }
    if (query.status) {
      qb.andWhere('parcel.status = :status', { status: query.status });
    }

    return qb.getMany();
  }

  async findOne(id: string): Promise<Parcel> {
    const parcel = await this.parcelsRepository.findOne({
      where: { id },
      relations: ['resident', 'unit'],
    });
    if (!parcel) {
      throw new NotFoundException(`Parcel with id ${id} not found`);
    }
    return parcel;
  }

  async create(dto: CreateParcelDto): Promise<Parcel> {
    const { residentId, unitId, ...rest } = dto;
    const parcel = this.parcelsRepository.create(rest);
    parcel.resident = await this.usersRepository.findOne({ where: { id: residentId } });
    if (unitId) {
      parcel.unit = await this.unitsRepository.findOne({ where: { id: unitId } });
    }
    return this.parcelsRepository.save(parcel);
  }

  async markCollected(id: string): Promise<Parcel> {
    const parcel = await this.findOne(id);
    parcel.status = ParcelStatus.COLLECTED;
    parcel.collectedAt = new Date();
    return this.parcelsRepository.save(parcel);
  }
}
