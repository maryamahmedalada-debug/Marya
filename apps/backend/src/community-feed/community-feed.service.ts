import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CommunityPost } from '../entities/community-post.entity';
import { User } from '../entities/user.entity';
import { Community } from '../entities/community.entity';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { PostType } from '../common/enums';

@Injectable()
export class CommunityFeedService {
  constructor(
    @InjectRepository(CommunityPost)
    private readonly postsRepository: Repository<CommunityPost>,
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
    @InjectRepository(Community)
    private readonly communitiesRepository: Repository<Community>,
  ) {}

  async findAll(query: { type?: PostType; communityId?: string }): Promise<CommunityPost[]> {
    const qb = this.postsRepository
      .createQueryBuilder('post')
      .leftJoinAndSelect('post.author', 'author')
      .leftJoinAndSelect('post.community', 'community')
      .orderBy('post.isPinned', 'DESC')
      .addOrderBy('post.createdAt', 'DESC');

    if (query.type) {
      qb.andWhere('post.type = :type', { type: query.type });
    }
    if (query.communityId) {
      qb.andWhere('community.id = :communityId', { communityId: query.communityId });
    }

    return qb.getMany();
  }

  async findOne(id: string): Promise<CommunityPost> {
    const post = await this.postsRepository.findOne({
      where: { id },
      relations: ['author', 'community'],
    });
    if (!post) {
      throw new NotFoundException(`Post with id ${id} not found`);
    }
    return post;
  }

  async create(dto: CreatePostDto, userId: string): Promise<CommunityPost> {
    const { communityId, eventDate, ...rest } = dto;
    const post = this.postsRepository.create(rest);
    post.author = await this.usersRepository.findOne({ where: { id: userId } });
    if (communityId) {
      post.community = await this.communitiesRepository.findOne({ where: { id: communityId } });
    }
    if (eventDate) {
      post.eventDate = new Date(eventDate);
    }
    return this.postsRepository.save(post);
  }

  async update(id: string, dto: UpdatePostDto): Promise<CommunityPost> {
    const post = await this.findOne(id);
    const { communityId, eventDate, ...rest } = dto;
    Object.assign(post, rest);
    if (communityId !== undefined) {
      post.community = communityId
        ? await this.communitiesRepository.findOne({ where: { id: communityId } })
        : null;
    }
    if (eventDate !== undefined) {
      post.eventDate = eventDate ? new Date(eventDate) : null;
    }
    return this.postsRepository.save(post);
  }

  async remove(id: string): Promise<{ deleted: boolean }> {
    const post = await this.findOne(id);
    await this.postsRepository.remove(post);
    return { deleted: true };
  }
}
