import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/common/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}
  async createUser({ email, passwordHash, role }: CreateUserDto) {
    return this.prisma.user.create({
      data: {
        email,
        passwordHash,
        role,
      },
    });
  }
  async findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: {
        email,
      },
    });
  }
  async findById(id: string) {
    return this.prisma.user.findUnique({
      where: { id },
    });
  }
}
