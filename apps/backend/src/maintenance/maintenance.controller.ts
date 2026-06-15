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
import { MaintenanceService } from './maintenance.service';
import { CreateMaintenanceDto } from './dto/create-maintenance.dto';
import { UpdateMaintenanceDto } from './dto/update-maintenance.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { MaintenanceStatus, MaintenanceCategory } from '../common/enums';

@ApiTags('Maintenance')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('maintenance')
export class MaintenanceController {
  constructor(private readonly maintenanceService: MaintenanceService) {}

  @Get('stats')
  @ApiOperation({ summary: 'Get maintenance request counts per status' })
  getStats() {
    return this.maintenanceService.getStats();
  }

  @Get()
  @ApiOperation({ summary: 'List maintenance requests with optional filters' })
  @ApiQuery({ name: 'status', enum: MaintenanceStatus, required: false })
  @ApiQuery({ name: 'category', enum: MaintenanceCategory, required: false })
  @ApiQuery({ name: 'unitId', required: false })
  findAll(
    @Query('status') status?: MaintenanceStatus,
    @Query('category') category?: MaintenanceCategory,
    @Query('unitId') unitId?: string,
  ) {
    return this.maintenanceService.findAll({ status, category, unitId });
  }

  @Post()
  @ApiOperation({ summary: 'Create a maintenance request' })
  create(@Body() dto: CreateMaintenanceDto, @CurrentUser() user: any) {
    return this.maintenanceService.create(dto, user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a maintenance request by id' })
  findOne(@Param('id') id: string) {
    return this.maintenanceService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a maintenance request' })
  update(@Param('id') id: string, @Body() dto: UpdateMaintenanceDto) {
    return this.maintenanceService.update(id, dto);
  }
}
