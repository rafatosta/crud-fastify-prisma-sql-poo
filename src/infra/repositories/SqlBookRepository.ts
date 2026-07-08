import type { PrismaClient } from '@prisma/client';
import { Book } from '../../domain/entities/Book.js';
import type { BookRepository } from '../../domain/repositories/BookRepository.js';

type BookRow = {
  id: number;
  title: string;
  author: string;
  publication_year: number;
  isbn: string;
  category_id: number;
  category_name?: string;
  created_at: string;
  updated_at: string;
};

export class SqlBookRepository implements BookRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async findAll(): Promise<Book[]> {
    const rows = await this.prisma.$queryRaw<BookRow[]>`
      SELECT
        b.id,
        b.title,
        b.author,
        b.publication_year,
        b.isbn,
        b.category_id,
        c.name AS category_name,
        b.created_at,
        b.updated_at
      FROM books b
      INNER JOIN categories c ON c.id = b.category_id
      ORDER BY b.title ASC
    `;

    return rows.map(this.toEntity);
  }

  async findById(id: number): Promise<Book | null> {
    const rows = await this.prisma.$queryRaw<BookRow[]>`
      SELECT
        b.id,
        b.title,
        b.author,
        b.publication_year,
        b.isbn,
        b.category_id,
        c.name AS category_name,
        b.created_at,
        b.updated_at
      FROM books b
      INNER JOIN categories c ON c.id = b.category_id
      WHERE b.id = ${id}
      LIMIT 1
    `;

    return rows[0] ? this.toEntity(rows[0]) : null;
  }

  async findByIsbn(isbn: string): Promise<Book | null> {
    const rows = await this.prisma.$queryRaw<BookRow[]>`
      SELECT
        b.id,
        b.title,
        b.author,
        b.publication_year,
        b.isbn,
        b.category_id,
        c.name AS category_name,
        b.created_at,
        b.updated_at
      FROM books b
      INNER JOIN categories c ON c.id = b.category_id
      WHERE b.isbn = ${isbn}
      LIMIT 1
    `;

    return rows[0] ? this.toEntity(rows[0]) : null;
  }

  async create(book: Book): Promise<Book> {
    const rows = await this.prisma.$queryRaw<BookRow[]>`
      INSERT INTO books (title, author, publication_year, isbn, category_id)
      VALUES (${book.title}, ${book.author}, ${book.publicationYear}, ${book.isbn}, ${book.categoryId})
      RETURNING id, title, author, publication_year, isbn, category_id, created_at, updated_at
    `;

    const created = rows[0];
    return (await this.findById(created.id)) as Book;
  }

  async update(book: Book): Promise<Book> {
    const rows = await this.prisma.$queryRaw<BookRow[]>`
      UPDATE books
      SET title = ${book.title},
          author = ${book.author},
          publication_year = ${book.publicationYear},
          isbn = ${book.isbn},
          category_id = ${book.categoryId},
          updated_at = CURRENT_TIMESTAMP
      WHERE id = ${book.id}
      RETURNING id, title, author, publication_year, isbn, category_id, created_at, updated_at
    `;

    const updated = rows[0];
    return (await this.findById(updated.id)) as Book;
  }

  async delete(id: number): Promise<void> {
    await this.prisma.$executeRaw`
      DELETE FROM books
      WHERE id = ${id}
    `;
  }

  private toEntity(row: BookRow): Book {
    return new Book({
      id: row.id,
      title: row.title,
      author: row.author,
      publicationYear: row.publication_year,
      isbn: row.isbn,
      categoryId: row.category_id,
      categoryName: row.category_name,
      createdAt: row.created_at,
      updatedAt: row.updated_at
    });
  }
}
