import { IsString, IsOptional, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { UnitType } from '../../common/enums';

export class CreateUnitDto {
  @ApiProperty() @IsString() unitNumber: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() floor?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() building?: string;
  @ApiProperty({ enum: UnitType, required: false }) @IsEnum(UnitType) @IsOptional() type?: UnitType;
  @ApiProperty({ required: false }) @IsString() @IsOptional() communityId?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() residentId?: string;
}
