import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { Task } from './task.model';

@Injectable()
export class TasksService {
  // Create a new task
  create(data, userId) {
    return Task.create({ ...data, userId });
  }

  // Get tasks for a specific user
  findUserTasks(userId) {
    return Task.findAll({ where: { userId } });
  }

  // Get all tasks (admin)
  findAll() {
    return Task.findAll();
  }

async update(id: number, data: any) {
  const [count] = await Task.update(
    {
      title: data.title,
      description: data.description,
      categoryId: data.categoryId,
      dueDate: data.dueDate,
    },
    { where: { id } },
  );

  if (count === 0) {
    throw new NotFoundException('Task not found or no changes');
  }

  return Task.findByPk(id);
}



  // Update status (before due date)
async updateStatus(id: number, status: string) {
  const task = await Task.findByPk(id);

  if (!task) throw new NotFoundException('Task not found');

  if (new Date() > new Date(task.dueDate)) {
    throw new BadRequestException('Cannot update status after due date');
  }

  await Task.update(
    { status },
    { where: { id } },
  );

  return Task.findByPk(id);
}


  // Delete task
  async delete(id: number) {
    const deleted = await Task.destroy({ where: { id } });
    if (!deleted) {
      throw new NotFoundException('Task not found');
    }
    return { message: 'Task deleted successfully' };
  }
}
