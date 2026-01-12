import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import * as amqp from 'amqplib';
import { PrismaService } from '../prisma/prisma.service';
import { EventTypes } from '../events/event-types.enum';

@Injectable()
export class RabbitMQService implements OnModuleInit, OnModuleDestroy {
  constructor(private readonly prismaService: PrismaService) {}
  private connection: amqp.Connection;
  private channel: amqp.Channel;

  async onModuleInit() {
    this.connection = await amqp.connect(
      process.env.RABBITMQ_URL || 'amqp://guest:guest@localhost:5672',
    );

    this.channel = await this.connection.createChannel();
    await this.channel.assertQueue(EventTypes.USER_REGISTERED, {
      durable: true,
    });

    console.log('Post Service is waiting for user_registered events...');

    this.channel.consume(EventTypes.USER_REGISTERED, async (msg) => {
      if (msg) {
        const data = JSON.parse(msg.content.toString());
        console.log('Received user_registered:', data);

        await this.prismaService.userCache.create({
          data: {
            id: data.id,
            email: data.email,
            role: data.role,
          },
        });

        this.channel.ack(msg);
      }
    });
  }

  async onModuleDestroy() {
    await this.channel.close();
    await this.connection.close();
  }

  async publish(queue: string, message: any) {
    await this.channel.assertQueue(queue, { durable: true });
    this.channel.sendToQueue(queue, Buffer.from(JSON.stringify(message)), {
      persistent: true,
    });
  }
}
