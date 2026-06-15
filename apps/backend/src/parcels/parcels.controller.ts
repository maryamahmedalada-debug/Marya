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
import { ParcelsService } from './parcels.service';
import { CreateParcelDto } from './dto/create-parcel.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { ParcelStatus } from '../common/enums';

@ApiTags('Parcels')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('parcels')
export class ParcelsController {
  constructor(private readonly parcelsService: ParcelsService) {}

  @Get()
  @ApiOperation({ summary: 'List parcels with optional filters' })
  @ApiQuery({ name: 'residentId', required: false })
  @ApiQuery({ name: 'status', enum: ParcelStatus, required: false })
  findAll(
    @Query('residentId') residentId?: string,
    @Query('status') status?: ParcelStatus,
  ) {
    return this.parcelsService.findAll({ residentId, status });
  }

  @Post()
  @ApiOperation({ summary: 'Log a parcel' })
  create(@Body() dto: CreateParcelDto) {
    return this.parcelsService.create(dto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a parcel by id' })
  findOne(@Param('id') id: string) {
    return this.parcelsService.findOne(id);
  }

  @Patch(':id/collected')
  @ApiOperation({ summary: 'Mark a parcel as collected' })
  markCollected(@Param('id') id: string) {
    return this.parcelsService.markCollected(id);
  }
}
