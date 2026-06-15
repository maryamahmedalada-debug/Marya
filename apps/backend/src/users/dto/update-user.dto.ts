import { IsString, IsOptional, IsEnum, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { UserRole } from '../../common/enums';

export class UpdateUserDto {
  @ApiProperty({ required: false }) @IsString() @IsOptional() firstName?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() lastName?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() avatar?: string;
  @ApiProperty({ enum: UserRole, required: false }) @IsEnum(UserRole) @IsOptional() role?: UserRole;
  @ApiProperty({ required: false }) @IsBoolean() @IsOptional() isActive?: boolean;
}
