import { Table, Column, Model, DataType } from 'sequelize-typescript';

@Table
export class User extends Model {
  @Column
  name: string;

  @Column({ unique: true })
  email: string;

  @Column
  password: string;

  @Column({
    type: DataType.ENUM('ADMIN', 'USER'),
    defaultValue: 'USER',
  })
  role: string;
}
