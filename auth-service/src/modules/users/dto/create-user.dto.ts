import { Role } from 'prisma/generated/enums';

export class CreateUserDto {
  email: string;
  passwordHash: string;
  role?: Role;
}
