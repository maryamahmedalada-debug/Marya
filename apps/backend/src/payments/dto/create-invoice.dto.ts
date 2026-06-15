import { IsString, IsOptional, IsEnum, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { InvoiceType } from '../../common/enums';

export class CreateInvoiceDto {
  @ApiProperty() @IsString() residentId: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() unitId?: string;
  @ApiProperty({ enum: InvoiceType }) @IsEnum(InvoiceType) type: InvoiceType;
  @ApiProperty() @IsNumber() amount: number;
  @ApiProperty() @IsString() dueDate: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() description?: string;
}
