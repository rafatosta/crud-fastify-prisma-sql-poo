import type { FastifyInstance } from 'fastify';
import { BookController } from '../controllers/BookController.js';
import { BookUseCases } from '../../application/use-cases/BookUseCases.js';
import type { BookRepository } from '../../domain/repositories/BookRepository.js';
import type { CategoryRepository } from '../../domain/repositories/CategoryRepository.js';

export async function bookRoutes(
  app: FastifyInstance,
  bookRepository: BookRepository,
  categoryRepository: CategoryRepository
) {
  const bookUseCases = new BookUseCases(bookRepository, categoryRepository);
  const bookController = new BookController(bookUseCases);

  app.get('/books', bookController.index.bind(bookController));
  app.get('/books/:id', bookController.show.bind(bookController));
  app.post('/books', bookController.store.bind(bookController));
  app.put('/books/:id', bookController.update.bind(bookController));
  app.delete('/books/:id', bookController.delete.bind(bookController));
}
