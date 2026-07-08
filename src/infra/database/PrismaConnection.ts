import { PrismaClient } from '@prisma/client';

export class PrismaConnection {
  private static instance: PrismaClient | null = null;

  static getClient(): PrismaClient {
    if (!process.env.DATABASE_URL) {
      process.env.DATABASE_URL = 'file:./dev.db';
    }

    if (!PrismaConnection.instance) {
      PrismaConnection.instance = new PrismaClient();
    }

    return PrismaConnection.instance;
  }

  static async disconnect(): Promise<void> {
    if (PrismaConnection.instance) {
      await PrismaConnection.instance.$disconnect();
      PrismaConnection.instance = null;
    }
  }
}
