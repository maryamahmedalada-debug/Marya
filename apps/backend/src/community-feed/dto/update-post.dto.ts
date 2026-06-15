import { IsString, IsOptional, IsEnum, IsArray, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { PostType } from '../../common/enums';

export class UpdatePostDto {
  @ApiProperty({ required: false }) @IsString() @IsOptional() title?: string;
  @ApiProperty({ required: false }) @IsString() @IsOptional() content?: string;
  @ApiProperty({ enum: PostType, required: false }) @IsEnum(PostType) @IsOptional() type?: PostType;
  @ApiProperty({ required: false }) @IsString() @IsOptional() communityId?: string;
  @ApiProperty({ type: [String], required: false }) @IsArray() @IsOptional() images?: string[];
  @ApiProperty({ required: false }) @IsBoolean() @IsOptional() isPinned?: boolean;
  @ApiProperty({ required: false }) @IsString() @IsOptional() eventDate?: string;
}
