import { Book } from '../entities/Book.js';

export interface BookRepository {
  findAll(): Promise<Book[]>;
  findById(id: number): Promise<Book | null>;
  findByIsbn(isbn: string): Promise<Book | null>;
  create(book: Book): Promise<Book>;
  update(book: Book): Promise<Book>;
  delete(id: number): Promise<void>;
}
