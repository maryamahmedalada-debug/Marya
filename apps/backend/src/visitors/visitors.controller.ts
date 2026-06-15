import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Body,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { VisitorsService } from './visitors.service';
import { CreateVisitorDto } from './dto/create-visitor.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { VisitorStatus } from '../common/enums';

@ApiTags('Visitors')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('visitors')
export class VisitorsController {
  constructor(private readonly visitorsService: VisitorsService) {}

  @Get()
  @ApiOperation({ summary: 'List visitors with optional filters' })
  @ApiQuery({ name: 'status', enum: VisitorStatus, required: false })
  @ApiQuery({ name: 'hostId', required: false })
  findAll(
    @Query('status') status?: VisitorStatus,
    @Query('hostId') hostId?: string,
  ) {
    return this.visitorsService.findAll({ status, hostId });
  }

  @Post()
  @ApiOperation({ summary: 'Register a visitor' })
  create(@Body() dto: CreateVisitorDto, @CurrentUser() user: any) {
    return this.visitorsService.create(dto, user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a visitor by id' })
  findOne(@Param('id') id: string) {
    return this.visitorsService.findOne(id);
  }

  @Patch(':id/checkin')
  @ApiOperation({ summary: 'Check in a visitor' })
  checkin(@Param('id') id: string) {
    return this.visitorsService.checkin(id);
  }

  @Patch(':id/checkout')
  @ApiOperation({ summary: 'Check out a visitor' })
  checkout(@Param('id') id: string) {
    return this.visitorsService.checkout(id);
  }
}
