import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { Category } from './category.model';

@Injectable()
export class CategoriesService {
  
  async create(data: { name: string }) {
    try {
      const category = await Category.create(data);
      return {
        success: true,
        message: 'Category created successfully',
        data: category,
      };
    } catch (error) {
      throw new HttpException(
        {
          success: false,
          message: 'Failed to create category',
          error: error.message,
        },
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  async findAll() {
    try {
      const categories = await Category.findAll({ raw: true });
      return {
        success: true,
        message: 'Categories retrieved successfully',
        data: categories,
        count: categories.length,
      };
    } catch (error) {
      throw new HttpException(
        {
          success: false,
          message: 'Failed to retrieve categories',
          error: error.message,
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async delete(id: number) {
    try {
      const deletedCount = await Category.destroy({ where: { id } });
      
      if (deletedCount === 0) {
        throw new HttpException(
          {
            success: false,
            message: 'Category not found',
          },
          HttpStatus.NOT_FOUND,
        );
      }
      
      return {
        success: true,
        message: 'Category deleted successfully',
        data: { id },
      };
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        {
          success: false,
          message: 'Failed to delete category',
          error: error.message,
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async update(id: number, data: { name: string }) {
    try {
      const [affectedCount] = await Category.update(data, { where: { id } });
      
      if (affectedCount === 0) {
        throw new HttpException(
          {
            success: false,
            message: 'Category not found',
          },
          HttpStatus.NOT_FOUND,
        );
      }
      
      const updatedCategory = await Category.findByPk(id, { raw: true });
      
      return {
        success: true,
        message: 'Category updated successfully',
        data: updatedCategory,
      };
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        {
          success: false,
          message: 'Failed to update category',
          error: error.message,
        },
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  async findOne(id: number) {
    try {
      const category = await Category.findByPk(id, { raw: true });
      
      if (!category) {
        throw new HttpException(
          {
            success: false,
            message: 'Category not found',
          },
          HttpStatus.NOT_FOUND,
        );
      }
      
      return {
        success: true,
        message: 'Category retrieved successfully',
        data: category,
      };
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        {
          success: false,
          message: 'Failed to retrieve category',
          error: error.message,
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}