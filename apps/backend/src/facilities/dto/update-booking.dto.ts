import { IsString, IsOptional, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { BookingStatus } from '../../common/enums';

export class UpdateBookingDto {
  @ApiProperty({ enum: BookingStatus, required: false }) @IsEnum(BookingStatus) @IsOptional() status?: BookingStatus;
  @ApiProperty({ required: false }) @IsString() @IsOptional() notes?: string;
}
