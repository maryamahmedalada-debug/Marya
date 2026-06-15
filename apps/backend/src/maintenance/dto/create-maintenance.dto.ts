import { IsString, IsOptional, IsEnum, IsArray } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { MaintenanceCategory, Priority } from '../../common/enums';

export class CreateMaintenanceDto {
  @ApiProperty() @IsString() title: string;
  @ApiProperty() @IsString() description: string;
  @ApiProperty({ enum: MaintenanceCategory, required: false })
  @IsEnum(MaintenanceCategory)
  @IsOptional()
  category?: MaintenanceCategory;
  @ApiProperty({ enum: Priority, required: false })
  @IsEnum(Priority)
  @IsOptional()
  priority?: Priority;
  @ApiProperty({ type: [String], required: false })
  @IsArray()
  @IsOptional()
  photos?: string[];
  @ApiProperty({ required: false }) @IsString() @IsOptional() unitId?: string;
}
