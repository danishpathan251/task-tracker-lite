import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { User } from './users/user.model';
import { Task } from './tasks/task.model';
import { Category } from './categories/category.model';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    SequelizeModule.forRoot({
      dialect: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: 5432,
      username: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASS || 'postgres',
      database: process.env.DB_NAME || 'taskdb',
      autoLoadModels: true,
      synchronize: true,
      models: [User, Task, Category],
    }),
    AuthModule,
  ],
})
export class AppModule {}
