import type { FastifyReply, FastifyRequest } from 'fastify';
import { z } from 'zod';
import type { CategoryUseCases } from '../../application/use-cases/CategoryUseCases.js';

const idParamSchema = z.object({
  id: z.coerce.number().int().positive()
});

const categoryBodySchema = z.object({
  name: z.string().min(3),
  description: z.string().optional().nullable()
});

export class CategoryController {
  constructor(private readonly categoryUseCases: CategoryUseCases) {}

  async index(_request: FastifyRequest, reply: FastifyReply) {
    const categories = await this.categoryUseCases.list();
    return reply.send(categories.map((category) => category.toJSON()));
  }

  async show(request: FastifyRequest, reply: FastifyReply) {
    const { id } = idParamSchema.parse(request.params);
    const category = await this.categoryUseCases.getById(id);
    return reply.send(category.toJSON());
  }

  async store(request: FastifyRequest, reply: FastifyReply) {
    const body = categoryBodySchema.parse(request.body);
    const category = await this.categoryUseCases.create(body);
    return reply.status(201).send(category.toJSON());
  }

  async update(request: FastifyRequest, reply: FastifyReply) {
    const { id } = idParamSchema.parse(request.params);
    const body = categoryBodySchema.parse(request.body);
    const category = await this.categoryUseCases.update({ id, ...body });
    return reply.send(category.toJSON());
  }

  async delete(request: FastifyRequest, reply: FastifyReply) {
    const { id } = idParamSchema.parse(request.params);
    await this.categoryUseCases.delete(id);
    return reply.status(204).send();
  }
}
