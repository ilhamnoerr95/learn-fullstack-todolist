import { Injectable } from '@nestjs/common';
import { CreateExampleDto } from './dto/create-example.dto';
import { UpdateExampleDto } from './dto/update-example.dto';
import { PrismaService } from 'src/infrastructure/prisma/prisma.service';
import { Task } from 'generated/prisma/client';

@Injectable()
export class ExampleService {
  constructor(private readonly prisma: PrismaService) {}

  create(createExampleDto: CreateExampleDto) {
    return createExampleDto;
  }

  findAll() {
    return `This action returns all example`;
  }

  findOne(id: number) {
    return `This action returns a #${id} example`;
  }

  update(id: number, updateExampleDto: UpdateExampleDto) {
    return `This action updates a #${id} example`;
  }

  remove(id: number) {
    return `This action removes a #${id} example`;
  }

  // exampleCreatePrisma(body: {
  //   title: string;
  //   description: string;
  // }): Promise<Task> {
  //   return this.prisma.task.create({ data: body });
  // }
}
