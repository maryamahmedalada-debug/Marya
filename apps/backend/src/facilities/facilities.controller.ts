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
import { FacilitiesService } from './facilities.service';
import { CreateFacilityDto } from './dto/create-facility.dto';
import { UpdateFacilityDto } from './dto/update-facility.dto';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { BookingStatus } from '../common/enums';

@ApiTags('Facilities')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller()
export class FacilitiesController {
  constructor(private readonly facilitiesService: FacilitiesService) {}

  @Get('facilities')
  @ApiOperation({ summary: 'List facilities' })
  findAll() {
    return this.facilitiesService.findAll();
  }

  @Post('facilities')
  @ApiOperation({ summary: 'Create a facility' })
  create(@Body() dto: CreateFacilityDto) {
    return this.facilitiesService.create(dto);
  }

  @Get('facilities/:id')
  @ApiOperation({ summary: 'Get a facility by id' })
  findOne(@Param('id') id: string) {
    return this.facilitiesService.findOne(id);
  }

  @Patch('facilities/:id')
  @ApiOperation({ summary: 'Update a facility' })
  update(@Param('id') id: string, @Body() dto: UpdateFacilityDto) {
    return this.facilitiesService.update(id, dto);
  }

  @Post('bookings')
  @ApiOperation({ summary: 'Create a facility booking' })
  createBooking(@Body() dto: CreateBookingDto, @CurrentUser() user: any) {
    return this.facilitiesService.createBooking(dto, user.id);
  }

  @Get('bookings')
  @ApiOperation({ summary: 'List facility bookings with optional filters' })
  @ApiQuery({ name: 'facilityId', required: false })
  @ApiQuery({ name: 'residentId', required: false })
  @ApiQuery({ name: 'status', enum: BookingStatus, required: false })
  findBookings(
    @Query('facilityId') facilityId?: string,
    @Query('residentId') residentId?: string,
    @Query('status') status?: BookingStatus,
  ) {
    return this.facilitiesService.findBookings({ facilityId, residentId, status });
  }

  @Patch('bookings/:id')
  @ApiOperation({ summary: 'Update a booking status' })
  updateBooking(@Param('id') id: string, @Body() dto: UpdateBookingDto) {
    return this.facilitiesService.updateBookingStatus(id, dto);
  }
}
