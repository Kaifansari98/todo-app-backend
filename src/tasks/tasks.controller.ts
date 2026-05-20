import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@Controller('tasks')
@UseGuards(JwtAuthGuard)
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  getTasks(@CurrentUser() user: { userId: string }) {
    return this.tasksService.getTasksByUser(user.userId);
  }

  @Post()
  createTask(
    @Body() dto: CreateTaskDto,
    @CurrentUser() user: { userId: string },
  ) {
    return this.tasksService.createTask(user.userId, dto);
  }
}
