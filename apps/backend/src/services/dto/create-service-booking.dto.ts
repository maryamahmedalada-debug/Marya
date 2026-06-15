import { IsString, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateServiceBookingDto {
  @ApiProperty() @IsString() providerId: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() scheduledDate?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() notes?: string;
}
