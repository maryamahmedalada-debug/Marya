import { IsString, IsOptional, IsEnum, IsArray, IsNumber, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { FacilityType } from '../../common/enums';

export class UpdateFacilityDto {
  @ApiProperty({ required: false }) @IsString() @IsOptional() name?: string;
  @ApiProperty({ enum: FacilityType, required: false }) @IsEnum(FacilityType) @IsOptional() type?: FacilityType;
  @ApiProperty({ required: false }) @IsNumber() @IsOptional() capacity?: number;
  @ApiProperty({ required: false }) @IsString() @IsOptional() description?: string;
  @ApiProperty({ type: [String], required: false }) @IsArray() @IsOptional() images?: string[];
  @ApiProperty({ required: false }) @IsString() @IsOptional() communityId?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() openTime?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() closeTime?: string;
  @ApiProperty({ required: false }) @IsBoolean() @IsOptional() isActive?: boolean;
}
