export type CategoryProps = {
  id?: number;
  name: string;
  description?: string | null;
  createdAt?: string;
  updatedAt?: string;
};

export class Category {
  private readonly props: CategoryProps;

  constructor(props: CategoryProps) {
    if (!props.name || props.name.trim().length < 3) {
      throw new Error('O nome da categoria deve possuir pelo menos 3 caracteres.');
    }

    this.props = {
      ...props,
      name: props.name.trim(),
      description: props.description?.trim() || null
    };
  }

  get id(): number | undefined {
    return this.props.id;
  }

  get name(): string {
    return this.props.name;
  }

  get description(): string | null | undefined {
    return this.props.description;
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
      name: this.name,
      description: this.description,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    };
  }
}
