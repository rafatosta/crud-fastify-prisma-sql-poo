import type { FastifyInstance } from 'fastify';
import { CategoryController } from '../controllers/CategoryController.js';
import { CategoryUseCases } from '../../application/use-cases/CategoryUseCases.js';
import type { CategoryRepository } from '../../domain/repositories/CategoryRepository.js';

export async function categoryRoutes(app: FastifyInstance, categoryRepository: CategoryRepository) {
  const categoryUseCases = new CategoryUseCases(categoryRepository);
  const categoryController = new CategoryController(categoryUseCases);

  app.get('/categories', categoryController.index.bind(categoryController));
  app.get('/categories/:id', categoryController.show.bind(categoryController));
  app.post('/categories', categoryController.store.bind(categoryController));
  app.put('/categories/:id', categoryController.update.bind(categoryController));
  app.delete('/categories/:id', categoryController.delete.bind(categoryController));
}
