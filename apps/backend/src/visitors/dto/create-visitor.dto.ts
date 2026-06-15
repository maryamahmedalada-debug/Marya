import { IsString, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateVisitorDto {
  @ApiProperty() @IsString() name: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() phone?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() purpose?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() expectedDate?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() notes?: string;
}
