import { Book } from '../../domain/entities/Book.js';
import type { BookRepository } from '../../domain/repositories/BookRepository.js';
import type { CategoryRepository } from '../../domain/repositories/CategoryRepository.js';
import { AppError } from '../../shared/errors/AppError.js';

export type CreateBookInput = {
  title: string;
  author: string;
  publicationYear: number;
  isbn: string;
  categoryId: number;
};

export type UpdateBookInput = CreateBookInput & {
  id: number;
};

export class BookUseCases {
  constructor(
    private readonly bookRepository: BookRepository,
    private readonly categoryRepository: CategoryRepository
  ) {}

  async list(): Promise<Book[]> {
    return this.bookRepository.findAll();
  }

  async getById(id: number): Promise<Book> {
    const book = await this.bookRepository.findById(id);

    if (!book) {
      throw new AppError('Livro não encontrado.', 404);
    }

    return book;
  }

  async create(input: CreateBookInput): Promise<Book> {
    await this.ensureCategoryExists(input.categoryId);

    const bookWithSameIsbn = await this.bookRepository.findByIsbn(input.isbn);
    if (bookWithSameIsbn) {
      throw new AppError('Já existe um livro cadastrado com esse ISBN.', 409);
    }

    const book = new Book(input);
    return this.bookRepository.create(book);
  }

  async update(input: UpdateBookInput): Promise<Book> {
    const currentBook = await this.getById(input.id);
    await this.ensureCategoryExists(input.categoryId);

    const bookWithSameIsbn = await this.bookRepository.findByIsbn(input.isbn);
    if (bookWithSameIsbn && bookWithSameIsbn.id !== currentBook.id) {
      throw new AppError('Já existe outro livro cadastrado com esse ISBN.', 409);
    }

    const book = new Book(input);
    return this.bookRepository.update(book);
  }

  async delete(id: number): Promise<void> {
    await this.getById(id);
    await this.bookRepository.delete(id);
  }

  private async ensureCategoryExists(categoryId: number): Promise<void> {
    const category = await this.categoryRepository.findById(categoryId);

    if (!category) {
      throw new AppError('Categoria informada não existe.', 404);
    }
  }
}
