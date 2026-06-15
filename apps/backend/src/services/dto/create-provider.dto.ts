import { IsString, IsOptional, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { ServiceCategory } from '../../common/enums';

export class CreateProviderDto {
  @ApiProperty() @IsString() name: string;
  @ApiProperty({ enum: ServiceCategory }) @IsEnum(ServiceCategory) category: ServiceCategory;
  @ApiProperty({ required: false }) @IsString() @IsOptional() description?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() logo?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() phone?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() communityId?: string;
}
