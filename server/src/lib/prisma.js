import 'dotenv/config'

import { PrismaPg } from '@prisma/adapter-pg'

import { PrismaClient } from '../../generated/prisma/client.ts'

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
})

// Reuse one client (and one connection pool) per process.
export const prisma = new PrismaClient({ adapter })
