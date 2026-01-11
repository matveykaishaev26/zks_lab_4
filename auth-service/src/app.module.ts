import { Module } from '@nestjs/common';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { RabbitMQModule } from '@golevelup/nestjs-rabbitmq';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
     ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    AuthModule,
    UsersModule,
    RabbitMQModule.forRoot({
      exchanges: [{ name: 'auth_exchange', type: 'topic' }],
      uri: process.env.RABBITMQ_URL,  
      connectionInitOptions: { wait: false },
      enableControllerDiscovery: true,
    }),
  ],
})
export class AppModule {}
