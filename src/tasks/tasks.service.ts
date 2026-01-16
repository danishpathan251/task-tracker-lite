import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { Task } from './task.model';

@Injectable()
export class TasksService {
  create(data, userId) {
    return Task.create({ ...data, userId });
  }

  findUserTasks(userId) {
    return Task.findAll({ where: { userId } });
  }

async updateStatus(id: number, status: string) {
  const task = await Task.findByPk(id);

  if (!task) {
    throw new NotFoundException('Task not found');
  }

  if (new Date() > new Date(task.dueDate)) {
    throw new BadRequestException('Due date passed');
  }

  task.status = status;
  return task.save();
}


  findAll() {
    return Task.findAll();
  }
}
