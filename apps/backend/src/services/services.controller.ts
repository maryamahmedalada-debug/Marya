import {
  Controller,
  Get,
  Post,
  Param,
  Body,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { ServicesService } from './services.service';
import { CreateProviderDto } from './dto/create-provider.dto';
import { CreateServiceBookingDto } from './dto/create-service-booking.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { ServiceCategory, ServiceBookingStatus } from '../common/enums';

@ApiTags('Services')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller()
export class ServicesController {
  constructor(private readonly servicesService: ServicesService) {}

  @Get('service-providers')
  @ApiOperation({ summary: 'List service providers with optional category filter' })
  @ApiQuery({ name: 'category', enum: ServiceCategory, required: false })
  findAllProviders(@Query('category') category?: ServiceCategory) {
    return this.servicesService.findAllProviders({ category });
  }

  @Post('service-providers')
  @ApiOperation({ summary: 'Create a service provider' })
  createProvider(@Body() dto: CreateProviderDto) {
    return this.servicesService.createProvider(dto);
  }

  @Get('service-providers/:id')
  @ApiOperation({ summary: 'Get a service provider by id' })
  findOneProvider(@Param('id') id: string) {
    return this.servicesService.findOneProvider(id);
  }

  @Post('service-bookings')
  @ApiOperation({ summary: 'Create a service booking' })
  createServiceBooking(@Body() dto: CreateServiceBookingDto, @CurrentUser() user: any) {
    return this.servicesService.createServiceBooking(dto, user.id);
  }

  @Get('service-bookings')
  @ApiOperation({ summary: 'List service bookings with optional filters' })
  @ApiQuery({ name: 'residentId', required: false })
  @ApiQuery({ name: 'status', enum: ServiceBookingStatus, required: false })
  findServiceBookings(
    @Query('residentId') residentId?: string,
    @Query('status') status?: ServiceBookingStatus,
  ) {
    return this.servicesService.findServiceBookings({ residentId, status });
  }
}
