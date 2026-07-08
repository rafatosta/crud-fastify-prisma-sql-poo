import 'dotenv/config';
import { buildApp } from './app.js';
import { PrismaConnection } from './infra/database/PrismaConnection.js';

async function main(): Promise<void> {
  const port = Number(process.env.PORT ?? 3333);
  const host = '0.0.0.0';
  const app = await buildApp();

  process.on('SIGINT', async () => {
    await app.close();
    await PrismaConnection.disconnect();
    process.exit(0);
  });

  try {
    await app.listen({ port, host });
    console.log(`Servidor HTTP executando em http://localhost:${port}`);
  } catch (error) {
    app.log.error(error);
    await PrismaConnection.disconnect();
    process.exit(1);
  }
}

main();
