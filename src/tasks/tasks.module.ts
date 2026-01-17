import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { TasksService } from './tasks.service';
import { TasksController } from './tasks.controller';
import { AdminController } from './admin.controller';
import { Task } from './task.model';
import { RolesGuard } from '../common/guards/roles.guard'; // ✅ ADD

@Module({
  imports: [
    SequelizeModule.forFeature([Task]),
  ],
  controllers: [
    TasksController,
    AdminController,
  ],
  providers: [
    TasksService,
  ],
})
export class TasksModule {}
