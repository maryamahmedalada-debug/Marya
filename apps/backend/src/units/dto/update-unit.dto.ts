import { IsString, IsOptional, IsEnum, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { UnitType } from '../../common/enums';

export class UpdateUnitDto {
  @ApiProperty({ required: false }) @IsString() @IsOptional() unitNumber?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() floor?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() building?: string;
  @ApiProperty({ enum: UnitType, required: false }) @IsEnum(UnitType) @IsOptional() type?: UnitType;
  @ApiProperty({ required: false }) @IsString() @IsOptional() communityId?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() residentId?: string;
  @ApiProperty({ required: false }) @IsBoolean() @IsOptional() isOccupied?: boolean;
}
