import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/common/prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { Role } from 'prisma/generated/enums';
import { User } from 'prisma/generated/client';

@Injectable()
export class UsersService {
  constructor(private prismaService: PrismaService) {}
  async createUser(dto: CreateUserDto): Promise<User> {
    return this.prismaService.user.create({
      data: {
        email: dto.email,
        passwordHash: dto.passwordHash,
        role: dto.role || Role.USER,
      },
    });
  }
  async findByEmail(email: string): Promise<User | null> {
    return this.prismaService.user.findUnique({
      where: {
        email,
      },
    });
  }
  async findById(id: string): Promise<User | null> {
    return this.prismaService.user.findUnique({
      where: { id },
    });
  }
}
