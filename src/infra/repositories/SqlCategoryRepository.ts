import type { PrismaClient } from '@prisma/client';
import { Category } from '../../domain/entities/Category.js';
import type { CategoryRepository } from '../../domain/repositories/CategoryRepository.js';

type CategoryRow = {
  id: number;
  name: string;
  description: string | null;
  created_at: string;
  updated_at: string;
};

export class SqlCategoryRepository implements CategoryRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async findAll(): Promise<Category[]> {
    const rows = await this.prisma.$queryRaw<CategoryRow[]>`
      SELECT id, name, description, created_at, updated_at
      FROM categories
      ORDER BY name ASC
    `;

    return rows.map(this.toEntity);
  }

  async findById(id: number): Promise<Category | null> {
    const rows = await this.prisma.$queryRaw<CategoryRow[]>`
      SELECT id, name, description, created_at, updated_at
      FROM categories
      WHERE id = ${id}
      LIMIT 1
    `;

    return rows[0] ? this.toEntity(rows[0]) : null;
  }

  async findByName(name: string): Promise<Category | null> {
    const rows = await this.prisma.$queryRaw<CategoryRow[]>`
      SELECT id, name, description, created_at, updated_at
      FROM categories
      WHERE lower(name) = lower(${name})
      LIMIT 1
    `;

    return rows[0] ? this.toEntity(rows[0]) : null;
  }

  async create(category: Category): Promise<Category> {
    const rows = await this.prisma.$queryRaw<CategoryRow[]>`
      INSERT INTO categories (name, description)
      VALUES (${category.name}, ${category.description ?? null})
      RETURNING id, name, description, created_at, updated_at
    `;

    return this.toEntity(rows[0]);
  }

  async update(category: Category): Promise<Category> {
    const rows = await this.prisma.$queryRaw<CategoryRow[]>`
      UPDATE categories
      SET name = ${category.name},
          description = ${category.description ?? null},
          updated_at = CURRENT_TIMESTAMP
      WHERE id = ${category.id}
      RETURNING id, name, description, created_at, updated_at
    `;

    return this.toEntity(rows[0]);
  }

  async delete(id: number): Promise<void> {
    await this.prisma.$executeRaw`
      DELETE FROM categories
      WHERE id = ${id}
    `;
  }

  private toEntity(row: CategoryRow): Category {
    return new Category({
      id: row.id,
      name: row.name,
      description: row.description,
      createdAt: row.created_at,
      updatedAt: row.updated_at
    });
  }
}
