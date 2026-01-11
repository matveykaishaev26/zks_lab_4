import { Role } from 'prisma/generated/enums';

export class RegisterDto {
  email: string;
  password: string;
  role?: Role;
}
