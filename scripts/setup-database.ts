import dotenv from 'dotenv';
import { existsSync, copyFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { PrismaConnection } from '../src/infra/database/PrismaConnection.js';

function ensureEnvFile(rootDir: string): void {
  const envPath = join(rootDir, '.env');
  const envExamplePath = join(rootDir, '.env.example');

  if (!existsSync(envPath) && existsSync(envExamplePath)) {
    copyFileSync(envExamplePath, envPath);
    console.log('Arquivo .env criado automaticamente a partir de .env.example.');
  }
}

function splitSqlStatements(sql: string): string[] {
  return sql
    .split(';')
    .map((statement) => statement.trim())
    .filter((statement) => statement.length > 0);
}

async function executeSqlFile(filePath: string): Promise<void> {
  const prisma = PrismaConnection.getClient();
  const content = await readFile(filePath, 'utf-8');
  const statements = splitSqlStatements(content);

  for (const statement of statements) {
    await prisma.$executeRawUnsafe(statement);
  }
}

async function main(): Promise<void> {
  const rootDir = process.cwd();
  ensureEnvFile(rootDir);
  dotenv.config({ path: join(rootDir, '.env') });

  const schemaPath = join(rootDir, 'database', 'schema.sql');
  const seedPath = join(rootDir, 'database', 'seed.sql');

  console.log('Criando tabelas a partir de database/schema.sql...');
  await executeSqlFile(schemaPath);

  console.log('Inserindo dados iniciais a partir de database/seed.sql...');
  await executeSqlFile(seedPath);

  console.log('Banco de dados configurado com sucesso.');
}

main()
  .catch((error) => {
    console.error('Erro ao configurar o banco de dados:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await PrismaConnection.disconnect();
  });
