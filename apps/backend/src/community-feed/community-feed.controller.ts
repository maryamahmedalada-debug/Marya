import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { CommunityFeedService } from './community-feed.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { PostType } from '../common/enums';

@ApiTags('Community Feed')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('community-feed')
export class CommunityFeedController {
  constructor(private readonly communityFeedService: CommunityFeedService) {}

  @Get()
  @ApiOperation({ summary: 'List community posts with optional filters' })
  @ApiQuery({ name: 'type', enum: PostType, required: false })
  @ApiQuery({ name: 'communityId', required: false })
  findAll(
    @Query('type') type?: PostType,
    @Query('communityId') communityId?: string,
  ) {
    return this.communityFeedService.findAll({ type, communityId });
  }

  @Post()
  @ApiOperation({ summary: 'Create a community post' })
  create(@Body() dto: CreatePostDto, @CurrentUser() user: any) {
    return this.communityFeedService.create(dto, user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a community post by id' })
  findOne(@Param('id') id: string) {
    return this.communityFeedService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a community post' })
  update(@Param('id') id: string, @Body() dto: UpdatePostDto) {
    return this.communityFeedService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a community post' })
  remove(@Param('id') id: string) {
    return this.communityFeedService.remove(id);
  }
}
