import { IsBoolean, IsOptional, IsString, IsEnum} from 'class-validator';
import { Priority } from '@prisma/client';

export class CreateWishDto {
  @IsString()
  title: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsOptional()
  link?: string;

  @IsBoolean()
  isCompleted: boolean;

  @IsEnum(Priority)
  priority: Priority;
}