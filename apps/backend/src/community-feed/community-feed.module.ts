import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CommunityFeedService } from './community-feed.service';
import { CommunityFeedController } from './community-feed.controller';
import { CommunityPost } from '../entities/community-post.entity';
import { User } from '../entities/user.entity';
import { Community } from '../entities/community.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CommunityPost, User, Community])],
  providers: [CommunityFeedService],
  controllers: [CommunityFeedController],
  exports: [CommunityFeedService],
})
export class CommunityFeedModule {}
