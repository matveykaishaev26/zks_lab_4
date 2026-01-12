// src/common/decorators/roles.decorator.ts
import { SetMetadata } from '@nestjs/common';
import { Role } from 'generated/prisma/enums';

export const ROLES_KEY = 'roles';  // <-- вот этот ключ
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);
