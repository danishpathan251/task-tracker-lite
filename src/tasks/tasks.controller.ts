import {
  Controller,
  Post,
  Get,
  Put,
  Patch,
  Delete,
  Body,
  Param,
  Req,
  UseGuards,
  ParseIntPipe,
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('tasks')
@UseGuards(AuthGuard('jwt'))
export class TasksController {
  constructor(private service: TasksService) {}

  // ✅ Create Task
  @Post()
  async create(@Body() body, @Req() req) {
    const task = await this.service.create(body, req.user.id);
    return {
      success: true,
      message: 'Task created successfully',
      data: task,
    };
  }

  // ✅ Get my tasks
  @Get('me')
  async myTasks(@Req() req) {
    const tasks = await this.service.findUserTasks(req.user.id);
    return {
      success: true,
      message: 'My tasks fetched successfully',
      data: tasks,
    };
  }

  // ✅ Update task
  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body,
  ) {
    const result = await this.service.update(id, body);
    return {
      success: true,
      message: 'Task updated successfully',
      data: result,
    };
  }

  // ✅ Update status (with due-date validation in service)
  @Patch(':id/status')
  async updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() body,
  ) {
    const result = await this.service.updateStatus(id, body.status);
    return {
      success: true,
      message: 'Task status updated successfully',
      data: result,
    };
  }

  // ✅ Delete task
  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    const result = await this.service.delete(id);
    return {
      success: true,
      message: 'Task deleted successfully',
      data: result,
    };
  }
}
