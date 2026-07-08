export type BookProps = {
  id?: number;
  title: string;
  author: string;
  publicationYear: number;
  isbn: string;
  categoryId: number;
  categoryName?: string;
  createdAt?: string;
  updatedAt?: string;
};

export class Book {
  private readonly props: BookProps;

  constructor(props: BookProps) {
    if (!props.title || props.title.trim().length < 2) {
      throw new Error('O título deve possuir pelo menos 2 caracteres.');
    }

    if (!props.author || props.author.trim().length < 3) {
      throw new Error('O autor deve possuir pelo menos 3 caracteres.');
    }

    const currentYear = new Date().getFullYear();
    if (!Number.isInteger(props.publicationYear) || props.publicationYear < 1000 || props.publicationYear > currentYear) {
      throw new Error(`O ano de publicação deve estar entre 1000 e ${currentYear}.`);
    }

    if (!props.isbn || props.isbn.trim().length < 10) {
      throw new Error('O ISBN deve possuir pelo menos 10 caracteres.');
    }

    if (!Number.isInteger(props.categoryId) || props.categoryId <= 0) {
      throw new Error('A categoria informada é inválida.');
    }

    this.props = {
      ...props,
      title: props.title.trim(),
      author: props.author.trim(),
      isbn: props.isbn.trim()
    };
  }

  get id(): number | undefined {
    return this.props.id;
  }

  get title(): string {
    return this.props.title;
  }

  get author(): string {
    return this.props.author;
  }

  get publicationYear(): number {
    return this.props.publicationYear;
  }

  get isbn(): string {
    return this.props.isbn;
  }

  get categoryId(): number {
    return this.props.categoryId;
  }

  get categoryName(): string | undefined {
    return this.props.categoryName;
  }

  get createdAt(): string | undefined {
    return this.props.createdAt;
  }

  get updatedAt(): string | undefined {
    return this.props.updatedAt;
  }

  toJSON() {
    return {
      id: this.id,
      title: this.title,
      author: this.author,
      publicationYear: this.publicationYear,
      isbn: this.isbn,
      categoryId: this.categoryId,
      categoryName: this.categoryName,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    };
  }
}
