import { IsString, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateParcelDto {
  @ApiProperty({ required: false }) @IsString() @IsOptional() trackingNumber?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() description?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() carrier?: string;
  @ApiProperty() @IsString() residentId: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() unitId?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() photo?: string;
}
