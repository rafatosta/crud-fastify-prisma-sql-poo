import type { FastifyReply, FastifyRequest } from 'fastify';
import { z } from 'zod';
import type { BookUseCases } from '../../application/use-cases/BookUseCases.js';

const idParamSchema = z.object({
  id: z.coerce.number().int().positive()
});

const bookBodySchema = z.object({
  title: z.string().min(2),
  author: z.string().min(3),
  publicationYear: z.number().int().min(1000),
  isbn: z.string().min(10),
  categoryId: z.number().int().positive()
});

export class BookController {
  constructor(private readonly bookUseCases: BookUseCases) {}

  async index(_request: FastifyRequest, reply: FastifyReply) {
    const books = await this.bookUseCases.list();
    return reply.send(books.map((book) => book.toJSON()));
  }

  async show(request: FastifyRequest, reply: FastifyReply) {
    const { id } = idParamSchema.parse(request.params);
    const book = await this.bookUseCases.getById(id);
    return reply.send(book.toJSON());
  }

  async store(request: FastifyRequest, reply: FastifyReply) {
    const body = bookBodySchema.parse(request.body);
    const book = await this.bookUseCases.create(body);
    return reply.status(201).send(book.toJSON());
  }

  async update(request: FastifyRequest, reply: FastifyReply) {
    const { id } = idParamSchema.parse(request.params);
    const body = bookBodySchema.parse(request.body);
    const book = await this.bookUseCases.update({ id, ...body });
    return reply.send(book.toJSON());
  }

  async delete(request: FastifyRequest, reply: FastifyReply) {
    const { id } = idParamSchema.parse(request.params);
    await this.bookUseCases.delete(id);
    return reply.status(204).send();
  }
}
