# CRUD Biblioteca Técnica

Projeto didático de uma API REST para gerenciamento de **categorias** e **livros** de uma biblioteca técnica.

O tema foi escolhido porque é simples para alunos iniciantes entenderem e, ao mesmo tempo, permite representar conceitos importantes para um projeto maior:

- CRUD completo;
- relacionamento entre tabelas;
- validações de negócio;
- separação de responsabilidades;
- uso de classes, interfaces e encapsulamento;
- uso de SQL manual;
- uso do Prisma apenas como camada de conexão com o banco de dados.

## Tecnologias utilizadas

- TypeScript
- Fastify
- Prisma ORM
- SQLite
- SQL manual
- Zod

## Objetivo didático

Este projeto não utiliza os `models` do Prisma para manipular dados.

O Prisma aparece apenas como uma abstração para abrir e reutilizar a conexão com o banco de dados. Todas as operações de banco são feitas manualmente com SQL dentro dos repositórios.

Exemplo:

```ts
await this.prisma.$queryRaw`
  SELECT id, name, description
  FROM categories
  WHERE id = ${id}
`;
```

Isso permite que os alunos pratiquem SQL e, ao mesmo tempo, entendam uma arquitetura mais organizada usando Programação Orientada a Objetos.

## Estrutura do projeto

```text
.
├── database
│   ├── schema.sql          # Criação das tabelas
│   └── seed.sql            # Dados iniciais
├── prisma
│   └── schema.prisma       # Apenas datasource e client do Prisma
├── scripts
│   └── setup-database.ts   # Executa schema.sql e seed.sql
├── src
│   ├── application
│   │   └── use-cases       # Regras de aplicação
│   ├── domain
│   │   ├── entities        # Classes de domínio
│   │   └── repositories    # Interfaces dos repositórios
│   ├── http
│   │   ├── controllers     # Entrada das requisições HTTP
│   │   └── routes          # Rotas da API
│   ├── infra
│   │   ├── database        # Conexão com Prisma
│   │   └── repositories    # Repositórios com SQL manual
│   ├── shared
│   │   └── errors          # Erros da aplicação
│   ├── app.ts
│   └── server.ts
├── .env.example
├── package.json
└── tsconfig.json
```

## Conceitos de POO aplicados

### 1. Entidades

As entidades representam objetos importantes do domínio.

Exemplos:

- `Book`
- `Category`

Elas concentram validações básicas, como título obrigatório, ISBN mínimo e ano de publicação válido.

### 2. Interfaces

As interfaces definem contratos.

Exemplo:

```ts
export interface BookRepository {
  findAll(): Promise<Book[]>;
  findById(id: number): Promise<Book | null>;
  create(book: Book): Promise<Book>;
  update(book: Book): Promise<Book>;
  delete(id: number): Promise<void>;
}
```

A aplicação depende da interface, não da implementação concreta.

### 3. Repositórios

Os repositórios são responsáveis por acessar o banco de dados.

Neste projeto, os repositórios usam SQL manual:

- `SqlBookRepository`
- `SqlCategoryRepository`

### 4. Casos de uso

Os casos de uso concentram regras de aplicação.

Exemplos:

- verificar se uma categoria existe antes de cadastrar um livro;
- impedir cadastro de livros com ISBN repetido;
- impedir categorias com nomes duplicados.

### 5. Controllers

Os controllers recebem a requisição HTTP, validam os dados e chamam os casos de uso.

Eles não devem conter SQL nem regras de negócio complexas.

## Requisitos

Antes de executar o projeto, instale:

- Node.js 20 ou superior;
- npm;
- um cliente HTTP, como Postman, Insomnia, Thunder Client ou curl.

## Como executar

### 1. Instalar as dependências

```bash
npm install
```

### 2. Criar o arquivo `.env`

```bash
cp .env.example .env
```

Conteúdo esperado:

```env
DATABASE_URL="file:./dev.db"
PORT=3333
```

### 3. Gerar o Prisma Client

```bash
npm run prisma:generate
```

### 4. Criar e povoar o banco de dados

```bash
npm run db:setup
```

Esse comando executa:

- `database/schema.sql`
- `database/seed.sql`

O banco SQLite será criado na pasta `prisma/dev.db`.

### 5. Executar o servidor em modo desenvolvimento

```bash
npm run dev
```

A API ficará disponível em:

```text
http://localhost:3333
```

### 6. Testar se a API está ativa

```bash
curl http://localhost:3333/health
```

Resposta esperada:

```json
{
  "status": "ok"
}
```

## Rotas da API

### Categorias

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/categories` | Lista todas as categorias |
| GET | `/api/categories/:id` | Busca uma categoria pelo ID |
| POST | `/api/categories` | Cria uma categoria |
| PUT | `/api/categories/:id` | Atualiza uma categoria |
| DELETE | `/api/categories/:id` | Remove uma categoria |

### Livros

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/books` | Lista todos os livros |
| GET | `/api/books/:id` | Busca um livro pelo ID |
| POST | `/api/books` | Cria um livro |
| PUT | `/api/books/:id` | Atualiza um livro |
| DELETE | `/api/books/:id` | Remove um livro |

## Exemplos de uso com curl

### Listar categorias

```bash
curl http://localhost:3333/api/categories
```

### Criar categoria

```bash
curl -X POST http://localhost:3333/api/categories \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Engenharia de Software",
    "description": "Livros sobre análise, projeto, testes e manutenção de software."
  }'
```

### Listar livros

```bash
curl http://localhost:3333/api/books
```

### Criar livro

```bash
curl -X POST http://localhost:3333/api/books \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Use a Cabeça! Java",
    "author": "Kathy Sierra",
    "publicationYear": 2005,
    "isbn": "9788576081739",
    "categoryId": 1
  }'
```

### Atualizar livro

```bash
curl -X PUT http://localhost:3333/api/books/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Algoritmos: Teoria e Prática",
    "author": "Thomas H. Cormen",
    "publicationYear": 2012,
    "isbn": "9788535236996",
    "categoryId": 1
  }'
```

### Remover livro

```bash
curl -X DELETE http://localhost:3333/api/books/1
```

## Script SQL de criação do banco

O arquivo `database/schema.sql` contém toda a criação das tabelas.

Ele cria duas tabelas:

- `categories`
- `books`

A tabela `books` possui uma chave estrangeira para `categories`.

## Script SQL de povoamento

O arquivo `database/seed.sql` contém dados iniciais para teste.

Ele insere categorias como:

- Programação;
- Redes;
- Banco de Dados;
- Sistemas Operacionais.

Também insere alguns livros técnicos.

## Observação importante sobre o Prisma

Este projeto não usa comandos como:

```ts
prisma.book.findMany()
prisma.book.create()
prisma.category.update()
```

Esses métodos não existem neste projeto porque não há models definidos no `schema.prisma`.

A manipulação é feita com:

```ts
$queryRaw
$executeRaw
```

Assim, os alunos podem estudar SQL de forma explícita.

## Sugestões de expansão para um projeto maior

Depois que os alunos entenderem este CRUD, o projeto pode evoluir para um sistema maior de biblioteca escolar com:

- cadastro de alunos;
- cadastro de professores;
- empréstimo de livros;
- devolução de livros;
- multa por atraso;
- autenticação de usuários;
- perfis de acesso;
- relatórios com SQL;
- testes automatizados;
- frontend web.

## Possível atividade para os alunos

Implemente a entidade `Student` com os seguintes campos:

- `id`
- `name`
- `registration`
- `email`
- `created_at`
- `updated_at`

Requisitos da atividade:

1. Criar a tabela no `schema.sql`.
2. Criar dados iniciais no `seed.sql`.
3. Criar a entidade `Student`.
4. Criar a interface `StudentRepository`.
5. Criar o repositório `SqlStudentRepository` usando SQL manual.
6. Criar os casos de uso.
7. Criar o controller.
8. Criar as rotas REST.

## Documentação das rotas

A pasta `doc` contém exemplos para testar a API manualmente:

- `doc/rotas.http`: arquivo para usar com a extensão REST Client do VS Code, IntelliJ HTTP Client ou ferramentas compatíveis.
- `doc/rotas-curl.md`: exemplos equivalentes usando `curl` pelo terminal.

Também há uma cópia em `requests.http` na raiz do projeto para facilitar o uso direto no VS Code.
