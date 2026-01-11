import {
  IsEmail,
  IsEnum,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';
import { Role } from 'prisma/generated/enums';

export class RegisterResponseDto {
  @IsEmail()
  email: string;

  @IsString()
  id: string;

  @IsOptional()
  @IsEnum(Role)
  role?: Role;
}
