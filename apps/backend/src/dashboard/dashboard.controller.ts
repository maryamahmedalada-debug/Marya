import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { DashboardService } from './dashboard.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@ApiTags('Dashboard')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('stats')
  @ApiOperation({ summary: 'Get admin dashboard statistics' })
  getAdminStats() {
    return this.dashboardService.getAdminStats();
  }

  @Get('resident-stats')
  @ApiOperation({ summary: 'Get resident dashboard statistics' })
  getResidentStats(@CurrentUser() user: any) {
    return this.dashboardService.getResidentStats(user.id);
  }

  @Get('maintenance-chart')
  @ApiOperation({ summary: 'Get maintenance request counts by status for charts' })
  getMaintenanceChart() {
    return this.dashboardService.getMaintenanceByStatus();
  }
}
