import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { CurrentUser } from 'src/common/decorators/current-user/current-user.decorator';
import { AuthGuard } from 'src/shared/auth/guard/auth.guard';
import { TodoService } from './todo.service';

@Controller({ path: 'todo', version: '1' })
export class TodoController {
  constructor(private readonly todoService: TodoService) {}

  @UseGuards(AuthGuard)
  @Post('task')
  async createTask(
    @Body() request: CreateTaskDto,
    @CurrentUser('id') userId: string,
  ) {
    return this.todoService.create(request, userId);
  }
}
