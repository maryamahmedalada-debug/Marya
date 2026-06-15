import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Community } from '../entities/community.entity';
import { CreateCommunityDto } from './dto/create-community.dto';
import { UpdateCommunityDto } from './dto/update-community.dto';

@Injectable()
export class CommunitiesService {
  constructor(
    @InjectRepository(Community)
    private readonly communitiesRepository: Repository<Community>,
  ) {}

  async findAll(): Promise<Community[]> {
    return this.communitiesRepository.find({ order: { createdAt: 'DESC' } });
  }

  async findOne(id: string): Promise<Community> {
    const community = await this.communitiesRepository.findOne({ where: { id } });
    if (!community) {
      throw new NotFoundException(`Community with id ${id} not found`);
    }
    return community;
  }

  async create(dto: CreateCommunityDto): Promise<Community> {
    const community = this.communitiesRepository.create(dto);
    return this.communitiesRepository.save(community);
  }

  async update(id: string, dto: UpdateCommunityDto): Promise<Community> {
    const community = await this.findOne(id);
    Object.assign(community, dto);
    return this.communitiesRepository.save(community);
  }

  async remove(id: string): Promise<{ deleted: boolean }> {
    const community = await this.findOne(id);
    await this.communitiesRepository.remove(community);
    return { deleted: true };
  }
}
