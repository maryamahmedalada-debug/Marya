import { IsString, IsOptional, IsEnum, IsArray, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { FacilityType } from '../../common/enums';

export class CreateFacilityDto {
  @ApiProperty() @IsString() name: string;
  @ApiProperty({ enum: FacilityType }) @IsEnum(FacilityType) type: FacilityType;
  @ApiProperty({ required: false }) @IsNumber() @IsOptional() capacity?: number;
  @ApiProperty({ required: false }) @IsString() @IsOptional() description?: string;
  @ApiProperty({ type: [String], required: false }) @IsArray() @IsOptional() images?: string[];
  @ApiProperty({ required: false }) @IsString() @IsOptional() communityId?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() openTime?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() closeTime?: string;
}
