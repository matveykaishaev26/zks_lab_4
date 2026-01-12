import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/common/prisma/prisma.service';
import { CreatePostDto } from './dto/create-post.dto';

@Injectable()
export class PostsService {
  constructor(private readonly prismaService: PrismaService) {}

  async createPost(userId: string, { title, content }: CreatePostDto) {
    return await this.prismaService.post.create({
      data: {
        authorId: userId,
        title,
        content,
      },
    });
  }

  async listPosts() {
    return await this.prismaService.post.findMany();
  }

  async deletePost(userId: string, role: string, postId: string) {
    const post = await this.prismaService.post.findUnique({
      where: { id: postId },
    });
    if (!post) throw new NotFoundException();
    if (post.authorId !== userId && role !== 'ADMIN')
      throw new ForbiddenException();

    return this.prismaService.post.delete({ where: { id: postId } });
  }
}
