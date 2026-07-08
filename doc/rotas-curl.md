# URLs para teste manual das rotas

Este arquivo contém exemplos com `curl` para testar manualmente a API.

Antes de executar os comandos, inicie o projeto:

```bash
npm run dev
```

A API será executada em:

```text
http://localhost:3333
```

## Health check

```bash
curl http://localhost:3333/health
```

## Categorias

### Listar categorias

```bash
curl http://localhost:3333/api/categories
```

### Buscar categoria por ID

```bash
curl http://localhost:3333/api/categories/1
```

### Criar categoria

```bash
curl -X POST http://localhost:3333/api/categories \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Programação",
    "description": "Livros sobre lógica, algoritmos e linguagens de programação."
  }'
```

### Atualizar categoria

```bash
curl -X PUT http://localhost:3333/api/categories/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Programação e Algoritmos",
    "description": "Livros sobre lógica, algoritmos, estruturas de dados e linguagens de programação."
  }'
```

### Remover categoria

```bash
curl -X DELETE http://localhost:3333/api/categories/3
```

## Livros

### Listar livros

```bash
curl http://localhost:3333/api/books
```

### Buscar livro por ID

```bash
curl http://localhost:3333/api/books/1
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
curl -X DELETE http://localhost:3333/api/books/2
```
