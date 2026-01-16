import { Controller, Post, Body, UseGuards, Get, Req, Patch, Param } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('tasks')
@UseGuards(AuthGuard('jwt'))
export class TasksController {
  constructor(private service: TasksService) {}

  @Post()
  create(@Body() body, @Req() req) {
    return this.service.create(body, req.user.id);
  }

  @Get('me')
  myTasks(@Req() req) {
    return this.service.findUserTasks(req.user.id);
  }

  @Patch(':id/status')
  updateStatus(@Param('id') id, @Body() body) {
    return this.service.updateStatus(id, body.status);
  }
}
