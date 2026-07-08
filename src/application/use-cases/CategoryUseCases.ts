import { Category } from '../../domain/entities/Category.js';
import type { CategoryRepository } from '../../domain/repositories/CategoryRepository.js';
import { AppError } from '../../shared/errors/AppError.js';

export type CreateCategoryInput = {
  name: string;
  description?: string | null;
};

export type UpdateCategoryInput = CreateCategoryInput & {
  id: number;
};

export class CategoryUseCases {
  constructor(private readonly categoryRepository: CategoryRepository) {}

  async list(): Promise<Category[]> {
    return this.categoryRepository.findAll();
  }

  async getById(id: number): Promise<Category> {
    const category = await this.categoryRepository.findById(id);

    if (!category) {
      throw new AppError('Categoria não encontrada.', 404);
    }

    return category;
  }

  async create(input: CreateCategoryInput): Promise<Category> {
    const categoryAlreadyExists = await this.categoryRepository.findByName(input.name);

    if (categoryAlreadyExists) {
      throw new AppError('Já existe uma categoria com esse nome.', 409);
    }

    const category = new Category(input);
    return this.categoryRepository.create(category);
  }

  async update(input: UpdateCategoryInput): Promise<Category> {
    const currentCategory = await this.getById(input.id);
    const categoryWithSameName = await this.categoryRepository.findByName(input.name);

    if (categoryWithSameName && categoryWithSameName.id !== currentCategory.id) {
      throw new AppError('Já existe outra categoria com esse nome.', 409);
    }

    const category = new Category({
      id: input.id,
      name: input.name,
      description: input.description
    });

    return this.categoryRepository.update(category);
  }

  async delete(id: number): Promise<void> {
    await this.getById(id);
    await this.categoryRepository.delete(id);
  }
}
