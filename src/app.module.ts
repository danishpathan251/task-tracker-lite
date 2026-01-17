import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core'; // Add this

import { User } from './users/user.model';
import { Task } from './tasks/task.model';
import { Category } from './categories/category.model';

import { AuthModule } from './auth/auth.module';
import { CategoriesModule } from './categories/categories.module';
import { RolesGuard } from './common/guards/roles.guard'; // Add this
import { TasksModule } from './tasks/tasks.module';
@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),

    SequelizeModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        dialect: 'postgres',
        host: config.get('DB_HOST'),
        port: Number(config.get('DB_PORT')) || 5432,
        username: config.get('DB_USER'),
        password: config.get('DB_PASS'),
        database: config.get('DB_NAME'),
        autoLoadModels: true,
        synchronize: true,
        models: [User, Task, Category],
      }),
    }),

    AuthModule,
    CategoriesModule,
    TasksModule,
  ],
})
export class AppModule {}
