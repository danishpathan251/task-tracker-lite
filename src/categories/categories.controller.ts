import { Controller, Post, Body, UseGuards, Get, Delete, Param, Put } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from '../common/decorators/roles.decorator';
import { RolesGuard } from '../common/guards/roles.guard';
import { UpdateCategoryDto } from './update-category.dto';

@Controller('/categories')
@UseGuards(AuthGuard('jwt'), RolesGuard)
@Roles('ADMIN')
export class CategoriesController {
  constructor(private service: CategoriesService) {}

  @Post()
  create(@Body() body) {
    return this.service.create(body);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }
  @Put(':id')
  update(@Param('id') id: number, @Body() body: UpdateCategoryDto) {
    return this.service.update(id, body);
  }

  @Delete(':id')
  delete(@Param('id') id: number) {
    return this.service.delete(id);
  }
}
