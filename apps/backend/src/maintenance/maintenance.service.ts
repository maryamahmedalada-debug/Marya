import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MaintenanceRequest } from '../entities/maintenance-request.entity';
import { User } from '../entities/user.entity';
import { Unit } from '../entities/unit.entity';
import { CreateMaintenanceDto } from './dto/create-maintenance.dto';
import { UpdateMaintenanceDto } from './dto/update-maintenance.dto';
import { MaintenanceStatus, MaintenanceCategory } from '../common/enums';

@Injectable()
export class MaintenanceService {
  constructor(
    @InjectRepository(MaintenanceRequest)
    private readonly maintenanceRepository: Repository<MaintenanceRequest>,
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
    @InjectRepository(Unit)
    private readonly unitsRepository: Repository<Unit>,
  ) {}

  async findAll(query: {
    status?: MaintenanceStatus;
    category?: MaintenanceCategory;
    unitId?: string;
  }): Promise<MaintenanceRequest[]> {
    const qb = this.maintenanceRepository
      .createQueryBuilder('request')
      .leftJoinAndSelect('request.unit', 'unit')
      .leftJoinAndSelect('request.submittedBy', 'submittedBy')
      .leftJoinAndSelect('request.assignedTo', 'assignedTo')
      .orderBy('request.createdAt', 'DESC');

    if (query.status) {
      qb.andWhere('request.status = :status', { status: query.status });
    }
    if (query.category) {
      qb.andWhere('request.category = :category', { category: query.category });
    }
    if (query.unitId) {
      qb.andWhere('unit.id = :unitId', { unitId: query.unitId });
    }

    return qb.getMany();
  }

  async findOne(id: string): Promise<MaintenanceRequest> {
    const request = await this.maintenanceRepository.findOne({
      where: { id },
      relations: ['unit', 'submittedBy', 'assignedTo'],
    });
    if (!request) {
      throw new NotFoundException(`Maintenance request with id ${id} not found`);
    }
    return request;
  }

  async create(dto: CreateMaintenanceDto, userId: string): Promise<MaintenanceRequest> {
    const { unitId, ...rest } = dto;
    const request = this.maintenanceRepository.create(rest);

    request.submittedBy = await this.usersRepository.findOne({ where: { id: userId } });

    if (unitId) {
      request.unit = await this.unitsRepository.findOne({ where: { id: unitId } });
    }

    return this.maintenanceRepository.save(request);
  }

  async update(id: string, dto: UpdateMaintenanceDto): Promise<MaintenanceRequest> {
    const request = await this.findOne(id);
    const { assignedToId, ...rest } = dto;
    Object.assign(request, rest);

    if (assignedToId !== undefined) {
      request.assignedTo = assignedToId
        ? await this.usersRepository.findOne({ where: { id: assignedToId } })
        : null;
    }

    return this.maintenanceRepository.save(request);
  }

  async getStats(): Promise<Record<string, number>> {
    const stats: Record<string, number> = {};
    for (const status of Object.values(MaintenanceStatus)) {
      stats[status] = await this.maintenanceRepository.count({ where: { status } });
    }
    return stats;
  }
}
