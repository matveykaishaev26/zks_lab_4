import {
  IsEmail,
  IsEnum,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';
import { Role } from 'prisma/generated/enums';

export class CreateUserDto {
  @IsEmail()
  email: string;

  @IsString()
  //   @MinLength(6)
  passwordHash: string;

  @IsOptional()
  @IsEnum(Role)
  role?: Role;
}
