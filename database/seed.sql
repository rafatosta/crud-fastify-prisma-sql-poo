PRAGMA foreign_keys = ON;

INSERT INTO categories (name, description) VALUES
  ('Programação', 'Livros sobre lógica, algoritmos e linguagens de programação.'),
  ('Redes', 'Livros sobre redes de computadores e infraestrutura.'),
  ('Banco de Dados', 'Livros sobre modelagem, SQL e sistemas gerenciadores de banco de dados.'),
  ('Sistemas Operacionais', 'Livros sobre processos, memória, arquivos e sistemas operacionais.');

INSERT INTO books (title, author, publication_year, isbn, category_id) VALUES
  ('Algoritmos: Teoria e Prática', 'Thomas H. Cormen', 2012, '9788535236996', 1),
  ('Código Limpo', 'Robert C. Martin', 2009, '9788576082675', 1),
  ('Redes de Computadores', 'Andrew S. Tanenbaum', 2021, '9788582605608', 2),
  ('Sistemas de Banco de Dados', 'Ramez Elmasri', 2019, '9788543025001', 3),
  ('Sistemas Operacionais Modernos', 'Andrew S. Tanenbaum', 2016, '9788543005676', 4);
