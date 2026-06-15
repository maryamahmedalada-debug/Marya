import { IsString, IsOptional, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { MaintenanceStatus, Priority } from '../../common/enums';

export class UpdateMaintenanceDto {
  @ApiProperty({ enum: MaintenanceStatus, required: false })
  @IsEnum(MaintenanceStatus)
  @IsOptional()
  status?: MaintenanceStatus;
  @ApiProperty({ required: false }) @IsString() @IsOptional() assignedToId?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() notes?: string;
  @ApiProperty({ enum: Priority, required: false })
  @IsEnum(Priority)
  @IsOptional()
  priority?: Priority;
}
