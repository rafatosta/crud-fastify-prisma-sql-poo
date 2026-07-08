import cors from '@fastify/cors';
import fastify from 'fastify';
import { ZodError } from 'zod';
import { categoryRoutes } from './http/routes/categoryRoutes.js';
import { bookRoutes } from './http/routes/bookRoutes.js';
import { PrismaConnection } from './infra/database/PrismaConnection.js';
import { SqlCategoryRepository } from './infra/repositories/SqlCategoryRepository.js';
import { SqlBookRepository } from './infra/repositories/SqlBookRepository.js';
import { AppError } from './shared/errors/AppError.js';

export async function buildApp() {
  const app = fastify({ logger: true });
  const prisma = PrismaConnection.getClient();

  const categoryRepository = new SqlCategoryRepository(prisma);
  const bookRepository = new SqlBookRepository(prisma);

  await app.register(cors, { origin: true });

  app.get('/health', async () => {
    return { status: 'ok' };
  });

  await app.register(async (api) => {
    await categoryRoutes(api, categoryRepository);
    await bookRoutes(api, bookRepository, categoryRepository);
  }, { prefix: '/api' });

  app.setErrorHandler((error, _request, reply) => {
    if (error instanceof ZodError) {
      return reply.status(400).send({
        message: 'Erro de validação.',
        issues: error.issues
      });
    }

    if (error instanceof AppError) {
      return reply.status(error.statusCode).send({ message: error.message });
    }

    app.log.error(error);
    return reply.status(500).send({ message: 'Erro interno do servidor.' });
  });

  return app;
}
