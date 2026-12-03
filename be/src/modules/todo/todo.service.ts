import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/infrastructure/prisma/prisma.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { Task } from 'generated/prisma/client';

export type CreateTaskResponse = Pick<
  Task,
  'id' | 'description' | 'title' | 'isDone'
>;

@Injectable()
export class TodoService {
  constructor(private readonly prismaService: PrismaService) {}

  async create(
    body: CreateTaskDto,
    userId: string,
  ): Promise<CreateTaskResponse> {
    return await this.prismaService.task.create({
      data: { ...body, userId },
    });
  }
}
