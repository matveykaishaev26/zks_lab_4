import { Module } from '@nestjs/common';
import { PostsService } from './posts.service';
import { PostsController } from './posts.controller';
import { PrismaModule } from 'src/common/prisma/prisma.module';

@Module({
  controllers: [PostsController],
  providers: [PostsService],
    imports: [PrismaModule],
})
export class PostsModule {}
