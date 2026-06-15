import { IsString, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateBookingDto {
  @ApiProperty() @IsString() facilityId: string;
  @ApiProperty() @IsString() date: string;
  @ApiProperty() @IsString() startTime: string;
  @ApiProperty() @IsString() endTime: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() notes?: string;
}
