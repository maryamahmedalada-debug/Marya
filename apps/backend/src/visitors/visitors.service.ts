import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { randomUUID } from 'crypto';
import { Visitor } from '../entities/visitor.entity';
import { User } from '../entities/user.entity';
import { CreateVisitorDto } from './dto/create-visitor.dto';
import { VisitorStatus } from '../common/enums';

@Injectable()
export class VisitorsService {
  constructor(
    @InjectRepository(Visitor)
    private readonly visitorsRepository: Repository<Visitor>,
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  async findAll(query: { status?: VisitorStatus; hostId?: string }): Promise<Visitor[]> {
    const qb = this.visitorsRepository
      .createQueryBuilder('visitor')
      .leftJoinAndSelect('visitor.host', 'host')
      .orderBy('visitor.createdAt', 'DESC');

    if (query.status) {
      qb.andWhere('visitor.status = :status', { status: query.status });
    }
    if (query.hostId) {
      qb.andWhere('host.id = :hostId', { hostId: query.hostId });
    }

    return qb.getMany();
  }

  async findOne(id: string): Promise<Visitor> {
    const visitor = await this.visitorsRepository.findOne({
      where: { id },
      relations: ['host'],
    });
    if (!visitor) {
      throw new NotFoundException(`Visitor with id ${id} not found`);
    }
    return visitor;
  }

  async create(dto: CreateVisitorDto, userId: string): Promise<Visitor> {
    const visitor = this.visitorsRepository.create(dto);
    visitor.host = await this.usersRepository.findOne({ where: { id: userId } });
    visitor.qrCode = randomUUID();
    return this.visitorsRepository.save(visitor);
  }

  async checkin(id: string): Promise<Visitor> {
    const visitor = await this.findOne(id);
    visitor.status = VisitorStatus.CHECKED_IN;
    visitor.checkedInAt = new Date();
    return this.visitorsRepository.save(visitor);
  }

  async checkout(id: string): Promise<Visitor> {
    const visitor = await this.findOne(id);
    visitor.status = VisitorStatus.CHECKED_OUT;
    visitor.checkedOutAt = new Date();
    return this.visitorsRepository.save(visitor);
  }
}
