import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Unit } from '../entities/unit.entity';
import { User } from '../entities/user.entity';
import { Community } from '../entities/community.entity';
import { CreateUnitDto } from './dto/create-unit.dto';
import { UpdateUnitDto } from './dto/update-unit.dto';

@Injectable()
export class UnitsService {
  constructor(
    @InjectRepository(Unit)
    private readonly unitsRepository: Repository<Unit>,
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
    @InjectRepository(Community)
    private readonly communitiesRepository: Repository<Community>,
  ) {}

  async findAll(query: { communityId?: string }): Promise<Unit[]> {
    const qb = this.unitsRepository
      .createQueryBuilder('unit')
      .leftJoinAndSelect('unit.community', 'community')
      .leftJoinAndSelect('unit.resident', 'resident')
      .orderBy('unit.createdAt', 'DESC');

    if (query.communityId) {
      qb.andWhere('community.id = :communityId', { communityId: query.communityId });
    }

    return qb.getMany();
  }

  async findOne(id: string): Promise<Unit> {
    const unit = await this.unitsRepository.findOne({
      where: { id },
      relations: ['community', 'resident'],
    });
    if (!unit) {
      throw new NotFoundException(`Unit with id ${id} not found`);
    }
    return unit;
  }

  async create(dto: CreateUnitDto): Promise<Unit> {
    const { communityId, residentId, ...rest } = dto;
    const unit = this.unitsRepository.create(rest);

    if (communityId) {
      unit.community = await this.communitiesRepository.findOne({ where: { id: communityId } });
    }

    if (residentId) {
      unit.resident = await this.usersRepository.findOne({ where: { id: residentId } });
      unit.isOccupied = true;
    }

    return this.unitsRepository.save(unit);
  }

  async update(id: string, dto: UpdateUnitDto): Promise<Unit> {
    const unit = await this.findOne(id);
    const { communityId, residentId, ...rest } = dto;
    Object.assign(unit, rest);

    if (communityId !== undefined) {
      unit.community = communityId
        ? await this.communitiesRepository.findOne({ where: { id: communityId } })
        : null;
    }

    if (residentId !== undefined) {
      unit.resident = residentId
        ? await this.usersRepository.findOne({ where: { id: residentId } })
        : null;
      unit.isOccupied = !!residentId;
    }

    return this.unitsRepository.save(unit);
  }

  async assignResident(unitId: string, residentId: string): Promise<Unit> {
    const unit = await this.findOne(unitId);
    const resident = await this.usersRepository.findOne({ where: { id: residentId } });
    if (!resident) {
      throw new NotFoundException(`User with id ${residentId} not found`);
    }
    unit.resident = resident;
    unit.isOccupied = true;
    return this.unitsRepository.save(unit);
  }
}
