import { PrismaClient } from '@/lib/generated/prisma';

let cachedPrisma;

let prisma;

if (process.env.NODE_ENV === 'production') {
  prisma = new PrismaClient();
} else {
  if (!cachedPrisma) {
    cachedPrisma = new PrismaClient();
  }
  prisma = cachedPrisma;
}

export const db = prisma;
