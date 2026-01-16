import { Injectable } from '@nestjs/common';
import { Category } from './category.model';

@Injectable()
export class CategoriesService {
  create(data) {
    return Category.create(data);
  }

  findAll() {
    return Category.findAll();
  }

  delete(id: number) {
    return Category.destroy({ where: { id } });
  }
}
