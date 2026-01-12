import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { RegisterResponseDto } from './dto/register-response.dto';
import { LoginResponseDto } from './dto/login-response.dto';
import { RabbitMQService } from 'src/common/rabbitmq/rabbitmq.service';
import { EventTypes } from 'src/common/events/event-types.enum';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly rabbitService: RabbitMQService,
  ) {}

  async register({
    email,
    password,
    role,
  }: RegisterDto): Promise<RegisterResponseDto> {
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await this.usersService.createUser({
      email,
      passwordHash,
      role,
    });

    await this.rabbitService.publish(EventTypes.USER_REGISTERED, {
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    // const payload = { sub: user.id, role: user.role };

    return { id: user.id, email: user.email, role: user.role };
  }

  async login({ email, password }: LoginDto): Promise<LoginResponseDto> {
    const user = await this.usersService.findByEmail(email);
    if (!user)
      throw new UnauthorizedException('Пользователя с таким email нет!');

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) throw new UnauthorizedException('Неверный пароль');
    const payload = { sub: user.id, role: user.role };
    const accessToken = this.jwtService.sign(payload);

    return { accessToken };
  }
  async validateUser(userId: string) {
    return this.usersService.findById(userId);
  }
}
