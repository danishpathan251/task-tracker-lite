import { Table, Column, Model, DataType } from 'sequelize-typescript';

@Table
export class Task extends Model {
  @Column
  title: string;

  @Column
  description: string;

  @Column({
    type: DataType.ENUM('Todo', 'Doing', 'Done'),
    defaultValue: 'Todo',
  })
  status: string;

  @Column
  dueDate: Date;
}
